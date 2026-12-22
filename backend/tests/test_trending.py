"""Unit and integration tests for the Trending & Top 50 feature.

Verifies:
1. 3-column Trending Dashboard structure (Trending Cards, Popular Pokémon, Volume Leaders).
2. All timeframes (24h, 7d, 30d, all_time, 2026_ytd).
3. Click tracking: immediate in the local fallback; the worker snapshot picks clicks up on its next refresh.
4. Dual attribution: clicking a Pokémon card increments both the card and the Pokémon.
5. Zero-observation card inclusion: cards without price observations can still trend via user clicks.
6. Search query filtering on trending cards and Pokémon.
7. Ranking algorithm: active user velocity prioritizes items above passive catalog entries.
8. View tracking via GET /cards/{card_id}.
9. Payload validation on /cards/track-action.
10. Worker-published snapshot: public reads never rebuild it.
"""

from datetime import UTC, date, datetime, timedelta
from decimal import Decimal
from typing import Generator

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool

from app.database import Base, get_db
from app.main import app
from app.models import Card, PriceObservation, ProviderCardState, Set
from app.routers.cards import get_image_client
from app.common.redis import get_redis
from app.services.trending_service import (
    REDIS_KEY_CARD_CLICKS,
    REDIS_KEY_POKE_CLICKS,
    REDIS_KEY_SEARCHES,
    _IN_MEMORY_CARD_CLICKS,
    _IN_MEMORY_POKE_CLICKS,
    _IN_MEMORY_SEARCHES,
    _TRENDING_CACHE,
    calculate_trending_cards,
    calculate_trending_pokemon,
    invalidate_trending_cache,
    record_action,
)


class FakeImageClient:
    async def get_card_image(self, card_id: str) -> tuple[bytes, str]:
        return b"image-bytes", "image/jpeg"


def _reset_redis_and_memory() -> None:
    _IN_MEMORY_CARD_CLICKS.clear()
    _IN_MEMORY_POKE_CLICKS.clear()
    _IN_MEMORY_SEARCHES.clear()
    _TRENDING_CACHE.clear()
    invalidate_trending_cache()
    r = get_redis()
    if r is not None:
        try:
            r.delete(REDIS_KEY_CARD_CLICKS, REDIS_KEY_POKE_CLICKS, REDIS_KEY_SEARCHES)
        except Exception:
            pass


@pytest.fixture(autouse=True)
def clean_trending_state() -> Generator[None, None, None]:
    """Ensure in-memory analytics dictionaries and Redis sorted sets are clean before and after each test."""
    _reset_redis_and_memory()
    yield
    _reset_redis_and_memory()


@pytest.fixture
def client() -> Generator[TestClient, None, None]:
    """Test client with an in-memory SQLite database seeded with representative cards and observations."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)
    with Session(engine) as session:
        # Sets
        session.add(Set(id="set-1", name="Base Set", series="Original", printed_total=102, release_date=date(1999, 1, 9)))
        session.add(Set(id="set-2", name="Team Up", series="Sun & Moon", printed_total=181, release_date=date(2019, 2, 1)))

        # Cards
        session.add(Card(id="pika-base", name="Pikachu", set_id="set-1", number="58", rarity="Common", image_url="https://img.test/pika.jpg"))
        session.add(Card(id="char-base", name="Charizard", set_id="set-1", number="4", rarity="Rare Holo", image_url="https://img.test/char.jpg"))
        session.add(Card(id="snorlax-1", name="Snorlax", set_id="set-2", number="158", rarity="Rare", image_url="https://img.test/snorlax.jpg"))
        session.add(Card(id="zero-obs-card", name="Snorlax Promo", set_id="set-2", number="SMP-01", rarity="Promo", image_url="https://img.test/promo.jpg"))

        # Provider Card State
        session.add(ProviderCardState(card_id="char-base", provider="tcgapi", provider_card_id="tcg-char", match_status="matched"))
        session.add(ProviderCardState(card_id="pika-base", provider="tcgapi", provider_card_id="tcg-pika", match_status="matched"))

        # Price Observations
        now = datetime.now(UTC)
        session.add(PriceObservation(
            fingerprint="obs-1", card_id="char-base", provider="tcgapi", provider_card_id="tcg-char",
            variant_id="holo", condition="Near Mint", printing="Holofoil", price=Decimal("350.00"), currency="USD",
            observed_at=now - timedelta(days=2), provider_updated_at=now,
        ))
        session.add(PriceObservation(
            fingerprint="obs-2", card_id="pika-base", provider="tcgapi", provider_card_id="tcg-pika",
            variant_id="nm", condition="Near Mint", printing="Normal", price=Decimal("25.00"), currency="USD",
            observed_at=now - timedelta(days=1), provider_updated_at=now,
        ))
        session.commit()

    def override_db() -> Generator[Session, None, None]:
        with Session(engine) as s:
            yield s

    app.dependency_overrides[get_db] = override_db
    app.dependency_overrides[get_image_client] = lambda: FakeImageClient()
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


# ---------------------------------------------------------------------------
# Test Cases
# ---------------------------------------------------------------------------

def test_trending_dashboard_structure(client: TestClient) -> None:
    """Verifies that GET /cards/trending returns all 3 pillars with valid structure."""
    res = client.get("/cards/trending?timeframe=7d")
    assert res.status_code == 200
    data = res.json()

    assert data["timeframe"] == "7d"
    assert "trending_cards" in data
    assert "trending_pokemon" in data
    assert "volume_pokemon" in data
    assert "total_volume_usd" in data
    assert "total_sales_count" in data
    assert "updated_at" in data

    # Verify at least one card and Pokemon returned
    assert len(data["trending_cards"]) >= 1
    assert len(data["trending_pokemon"]) >= 1
    assert len(data["volume_pokemon"]) >= 1

    # Check Card fields
    card = data["trending_cards"][0]
    assert "rank" in card
    assert "card_id" in card
    assert "name" in card
    assert "set_name" in card
    assert "trend_score" in card
    assert "clicks_count" in card

    # Check Pokemon fields
    poke = data["trending_pokemon"][0]
    assert "rank" in poke
    assert "pokemon_name" in poke
    assert "dex_number" in poke
    assert "sprite_url" in poke
    assert "trend_score" in poke
    assert "clicks_count" in poke


def test_trending_dashboard_timeframes(client: TestClient) -> None:
    """Verifies that all supported timeframe values function properly."""
    for tf in ["24h", "7d", "30d", "all_time", "2026_ytd"]:
        res = client.get(f"/cards/trending?timeframe={tf}")
        assert res.status_code == 200
        assert res.json()["timeframe"] == tf


def test_card_click_increments_counter_immediately(client: TestClient) -> None:
    """Verifies that tracking a card click immediately increments clicks_count on the very next fetch."""
    # 1. Fetch initial trending cards
    res1 = client.get("/cards/trending?timeframe=7d")
    assert res1.status_code == 200
    pika_card = next((c for c in res1.json()["trending_cards"] if c["card_id"] == "pika-base"), None)
    initial_clicks = pika_card["clicks_count"] if pika_card else 0

    # 2. Track click on pika-base
    track_res = client.post("/cards/track-action", json={
        "entity_type": "card",
        "entity_id": "pika-base",
        "action": "click",
    })
    assert track_res.status_code == 200
    assert track_res.json() == {"status": "ok"}

    # 3. Immediately fetch trending cards again
    res2 = client.get("/cards/trending?timeframe=7d")
    assert res2.status_code == 200
    pika_card_after = next((c for c in res2.json()["trending_cards"] if c["card_id"] == "pika-base"), None)
    assert pika_card_after is not None
    assert pika_card_after["clicks_count"] == initial_clicks + 1


def test_card_click_dual_attribution_to_pokemon(client: TestClient) -> None:
    """Verifies that clicking a card of 'Charizard' also increments Charizard's click counter in trending_pokemon."""
    # 1. Fetch initial Charizard stats
    res1 = client.get("/cards/trending?timeframe=7d")
    char_poke_before = next((p for p in res1.json()["trending_pokemon"] if p["pokemon_name"] == "Charizard"), None)
    initial_poke_clicks = char_poke_before["clicks_count"] if char_poke_before else 0

    # 2. User clicks on the Charizard card
    track_res = client.post("/cards/track-action", json={
        "entity_type": "card",
        "entity_id": "char-base",
        "action": "click",
    })
    assert track_res.status_code == 200

    # 3. Fetch trending dashboard: Charizard Pokemon clicks must increment
    res2 = client.get("/cards/trending?timeframe=7d")
    char_poke_after = next((p for p in res2.json()["trending_pokemon"] if p["pokemon_name"] == "Charizard"), None)
    assert char_poke_after is not None
    assert char_poke_after["clicks_count"] == initial_poke_clicks + 1


def test_pokemon_search_action_tracking(client: TestClient) -> None:
    """Verifies that tracking a search action increments searches_count and boosts trend score."""
    # 1. Track a search for Snorlax
    track_res = client.post("/cards/track-action", json={
        "entity_type": "pokemon",
        "entity_id": "Snorlax",
        "action": "search",
    })
    assert track_res.status_code == 200

    # 2. Verify Snorlax has searches_count >= 1
    res = client.get("/cards/trending?timeframe=7d")
    assert res.status_code == 200
    snorlax = next((p for p in res.json()["trending_pokemon"] if p["pokemon_name"] == "Snorlax"), None)
    assert snorlax is not None
    assert snorlax["searches_count"] >= 1
    assert snorlax["trend_score"] > 0


def test_zero_observation_card_enters_trending_on_click(client: TestClient) -> None:
    """Verifies that a card with 0 price observations still enters trending cards when clicked."""
    # Card 'zero-obs-card' has 0 PriceObservations in the fixture
    # Track 2 clicks on it
    client.post("/cards/track-action", json={"entity_type": "card", "entity_id": "zero-obs-card", "action": "click"})
    client.post("/cards/track-action", json={"entity_type": "card", "entity_id": "zero-obs-card", "action": "click"})

    # Fetch trending cards
    res = client.get("/cards/trending?timeframe=7d")
    assert res.status_code == 200
    card_ids = [c["card_id"] for c in res.json()["trending_cards"]]
    assert "zero-obs-card" in card_ids

    target = next(c for c in res.json()["trending_cards"] if c["card_id"] == "zero-obs-card")
    assert target["clicks_count"] == 2
    assert target["name"] == "Snorlax Promo"


def test_get_card_view_auto_records_action(client: TestClient) -> None:
    """Verifies that calling GET /cards/{card_id} automatically records a view action."""
    # Get initial clicks
    res_init = client.get("/cards/trending?timeframe=7d")
    char_before = next((c for c in res_init.json()["trending_cards"] if c["card_id"] == "char-base"), None)
    clicks_before = char_before["clicks_count"] if char_before else 0

    # View the card detail page
    detail_res = client.get("/cards/char-base")
    assert detail_res.status_code == 200
    assert detail_res.json()["name"] == "Charizard"

    # Immediately fetch trending: clicks_count should have incremented
    res_after = client.get("/cards/trending?timeframe=7d")
    char_after = next((c for c in res_after.json()["trending_cards"] if c["card_id"] == "char-base"), None)
    assert char_after is not None
    assert char_after["clicks_count"] == clicks_before + 1


def test_trending_search_filter(client: TestClient) -> None:
    """Verifies that ?q=... correctly filters trending cards and Pokemon."""
    res = client.get("/cards/trending?q=char")
    assert res.status_code == 200
    data = res.json()

    # Cards must match 'char'
    for card in data["trending_cards"]:
        assert "char" in card["name"].lower() or "char" in card["set_name"].lower()

    # Pokemon must match 'char'
    for poke in data["trending_pokemon"]:
        assert "char" in poke["pokemon_name"].lower()


def test_invalid_track_action_payload(client: TestClient) -> None:
    """Verifies that invalid payloads to /cards/track-action return 422 Unprocessable Entity."""
    # Invalid entity_type
    res_bad_type = client.post("/cards/track-action", json={
        "entity_type": "invalid_type",
        "entity_id": "123",
        "action": "click",
    })
    assert res_bad_type.status_code == 422

    # Missing entity_id
    res_missing_id = client.post("/cards/track-action", json={
        "entity_type": "card",
        "action": "click",
    })
    assert res_missing_id.status_code == 422


def test_cache_invalidation_lifecycle(client: TestClient) -> None:
    """Verifies that calling invalidate_trending_cache forces a fresh dashboard calculation."""
    res1 = client.get("/cards/trending?timeframe=7d")
    assert res1.status_code == 200

    # Manually record action in service
    record_action("card", "pika-base", "click")

    # Fetch again, verify new count is reflected without 3-minute delay
    res2 = client.get("/cards/trending?timeframe=7d")
    pika = next(c for c in res2.json()["trending_cards"] if c["card_id"] == "pika-base")
    assert pika["clicks_count"] >= 1


def test_trending_ref_exempt_from_view_tracking(client: TestClient) -> None:
    """Verifies that visiting a card or pokemon with ref=trending does NOT increment view/click counters."""
    # 1. Visit with ref=trending
    res_card = client.get("/cards/pika-base?ref=trending")
    assert res_card.status_code == 200

    res_poke = client.get("/cards/pokemon/Pikachu?ref=trending")
    assert res_poke.status_code == 200

    assert _IN_MEMORY_CARD_CLICKS.get("pika-base", 0) == 0
    assert _IN_MEMORY_POKE_CLICKS.get("Pikachu", 0) == 0

    # 2. Normal visit without ref=trending increments tracking
    res_card_normal = client.get("/cards/pika-base")
    assert res_card_normal.status_code == 200
    assert _IN_MEMORY_CARD_CLICKS.get("pika-base", 0) == 1
    assert _IN_MEMORY_POKE_CLICKS.get("Pikachu", 0) == 1


def test_reset_trending_endpoint(client: TestClient) -> None:
    """Verifies that POST /cards/trending/reset resets all counters and clears cache."""
    # Record some clicks
    record_action("card", "pika-base", "click")
    record_action("pokemon", "Charizard", "click")
    record_action("search", "pikachu", "search")

    assert _IN_MEMORY_CARD_CLICKS.get("pika-base", 0) >= 1
    assert _IN_MEMORY_POKE_CLICKS.get("Charizard", 0) >= 1

    # Reset without token should be rejected (401 or 403)
    unauth_res = client.post("/cards/trending/reset")
    assert unauth_res.status_code in (401, 403)

    # Reset with valid X-Admin-Token
    from app.config import get_settings
    settings = get_settings()
    original_key = settings.admin_api_key
    try:
        settings.admin_api_key = "test-secret-admin-token"
        res = client.post("/cards/trending/reset", headers={"X-Admin-Token": "test-secret-admin-token"})
        assert res.status_code == 200
        assert res.json()["status"] == "ok"
    finally:
        settings.admin_api_key = original_key

    assert len(_IN_MEMORY_CARD_CLICKS) == 0
    assert len(_IN_MEMORY_POKE_CLICKS) == 0
    assert len(_IN_MEMORY_SEARCHES) == 0

    # Dashboard should show 0 clicks
    dash = client.get("/cards/trending?timeframe=7d").json()
    for c in dash["trending_cards"]:
        assert c["clicks_count"] == 0
    for p in dash["trending_pokemon"]:
        assert p["clicks_count"] == 0
        assert p["searches_count"] == 0


def test_pokemon_data_dex_resolution_and_sprites() -> None:
    """Verifies that all Pokémon species have correct Dex numbers and valid sprite URLs."""
    from app.common.pokemon_data import (
        POKEMON_DEX_NUMBERS,
        get_pokemon_dex_number,
        get_pokemon_sprite_url,
    )
    from app.services.catalog_service import match_to_pokemon

    # Check that Zekrom has Dex #644
    assert POKEMON_DEX_NUMBERS["Zekrom"] == 644
    assert get_pokemon_dex_number("zekrom") == 644
    assert "644.png" in get_pokemon_sprite_url("Zekrom")

    # Check other generations
    assert POKEMON_DEX_NUMBERS["Rayquaza"] == 384
    assert POKEMON_DEX_NUMBERS["Greninja"] == 658
    assert POKEMON_DEX_NUMBERS["Miraidon"] == 1008

    # Check card title matching across species
    assert match_to_pokemon("Zekrom GX - 112/095") == "Zekrom"
    assert match_to_pokemon("Special Delivery Pikachu") == "Pikachu"
    assert match_to_pokemon("Shining Rayquaza - 56/73") == "Rayquaza"


def test_popular_pokemon_includes_clicked_species(client: TestClient) -> None:
    """Verifies that clicking any Pokémon (e.g. Zekrom) causes it to appear in Popular Pokémon with valid Dex and artwork."""
    # Simulate clicking Zekrom
    record_action("pokemon", "Zekrom", "click")

    dash = client.get("/cards/trending?timeframe=7d").json()
    trending_poke = dash["trending_pokemon"]
    zekrom_entry = next((p for p in trending_poke if p["pokemon_name"] == "Zekrom"), None)

    assert zekrom_entry is not None
    assert zekrom_entry["dex_number"] == 644
    assert "644.png" in zekrom_entry["sprite_url"]
    assert zekrom_entry["clicks_count"] >= 1



# ---------------------------------------------------------------------------
# Worker-published snapshot
# ---------------------------------------------------------------------------

from contextlib import nullcontext
from unittest.mock import Mock

from fastapi import HTTPException

from app.services import trending_service


@pytest.fixture
def seeded_db(client: TestClient) -> Generator[Session, None, None]:
    override = app.dependency_overrides[get_db]
    yield from override()


def _published(db: Session, *, age_seconds: float = 0) -> str:
    snapshot = trending_service.build_snapshots(db, datetime.now(UTC) - timedelta(seconds=age_seconds))["7d"]
    return snapshot.model_dump_json()


def test_default_dashboard_serves_snapshot_without_database(seeded_db: Session, monkeypatch) -> None:
    raw = _published(seeded_db)
    monkeypatch.setattr(trending_service, "get_redis", lambda: Mock(get=Mock(return_value=raw)))
    monkeypatch.setattr(trending_service, "card_image_url", lambda card_id: f"https://cdn.test/{card_id}")
    db = Mock()
    db.execute.side_effect = AssertionError("public reads must not query")

    default = trending_service.get_trending_dashboard(db, timeframe="7d")
    assert default.volume_pokemon and default.trending_cards
    assert all(c.image_url == f"https://cdn.test/{c.card_id}" for c in default.trending_cards)

    slim = trending_service.get_trending_dashboard(db, timeframe="30d", include_observation_volume=False)
    assert slim.timeframe == "30d" and slim.volume_pokemon == [] and slim.total_volume_usd == 0
    assert [c.card_id for c in slim.trending_cards] == [c.card_id for c in default.trending_cards]


def test_stale_snapshot_is_served_flagged_until_retention_ends(seeded_db: Session, monkeypatch) -> None:
    raw = _published(seeded_db, age_seconds=trending_service.SNAPSHOT_MAX_SECONDS + 1)
    fresh = _published(seeded_db)
    monkeypatch.setattr(trending_service, "get_redis", lambda: Mock(get=Mock(return_value=raw)))
    monkeypatch.setattr(trending_service, "dashboard_observation_snapshot", Mock(side_effect=AssertionError("must not build")))
    stale = trending_service.get_trending_dashboard(Mock(), timeframe="7d")
    assert stale.is_stale and stale.trending_cards

    monkeypatch.setattr(trending_service, "get_redis", lambda: Mock(get=Mock(return_value=fresh)))
    assert trending_service.get_trending_dashboard(Mock(), timeframe="7d").is_stale is False


def test_stale_snapshot_route_headers(client: TestClient, seeded_db: Session, monkeypatch) -> None:
    raw = _published(seeded_db, age_seconds=trending_service.SNAPSHOT_MAX_SECONDS + 1)
    monkeypatch.setattr(trending_service, "get_redis", lambda: Mock(get=Mock(return_value=raw)))
    res = client.get("/cards/trending?timeframe=7d")
    assert res.status_code == 200 and res.json()["is_stale"] is True
    assert res.headers["X-Cache-Status"] == "stale"
    assert "s-maxage=10" in res.headers["Cache-Control"]


@pytest.mark.parametrize("raw", [None, "corrupt", "expired"])
def test_missing_corrupt_or_expired_snapshot_returns_503_without_building(seeded_db: Session, monkeypatch, raw) -> None:
    if raw == "expired":
        raw = _published(seeded_db, age_seconds=trending_service.SNAPSHOT_RETAIN_SECONDS + 1)
    monkeypatch.setattr(trending_service, "get_redis", lambda: Mock(get=Mock(return_value=raw)))
    monkeypatch.setattr(trending_service, "dashboard_observation_snapshot", Mock(side_effect=AssertionError("must not build")))
    with pytest.raises(HTTPException) as error:
        trending_service.get_trending_dashboard(Mock(), timeframe="7d")
    assert error.value.status_code == 503
    assert error.value.headers["Retry-After"] == "60"


def test_dev_fallback_publishes_missing_snapshot_once_then_serves_it(seeded_db: Session, monkeypatch) -> None:
    from app.config import get_settings
    monkeypatch.setattr(get_settings(), "trending_on_demand_fallback", True)
    store: dict[str, str] = {}
    redis = Mock(get=Mock(side_effect=lambda key: store.get(key)))
    monkeypatch.setattr(trending_service, "get_redis", lambda: redis)
    refresh = Mock(side_effect=lambda: store.update({trending_service.snapshot_key(): _published(seeded_db)}) or True)
    monkeypatch.setattr(trending_service, "refresh_snapshot", refresh)

    first = trending_service.get_trending_dashboard(Mock(), timeframe="7d")
    assert first.trending_cards and refresh.call_count == 1
    trending_service.get_trending_dashboard(Mock(), timeframe="7d")
    assert refresh.call_count == 1  # later reads use the published snapshot


def test_dev_fallback_still_503s_when_publishing_fails(monkeypatch) -> None:
    from app.config import get_settings
    monkeypatch.setattr(get_settings(), "trending_on_demand_fallback", True)
    monkeypatch.setattr(trending_service, "get_redis", lambda: Mock(get=Mock(return_value=None)))
    monkeypatch.setattr(trending_service, "refresh_snapshot", Mock(return_value=False))
    with pytest.raises(HTTPException) as error:
        trending_service.get_trending_dashboard(Mock(), timeframe="7d")
    assert error.value.status_code == 503


def test_unreachable_redis_falls_back_to_bounded_compute(client: TestClient, monkeypatch) -> None:
    monkeypatch.setattr(trending_service, "get_redis", lambda: Mock(get=Mock(side_effect=ConnectionError("offline"))))
    res = client.get("/cards/trending?timeframe=7d")
    assert res.status_code == 200
    assert res.json()["trending_cards"]


def test_refresh_requires_lease_and_publishes_atomically(seeded_db: Session, monkeypatch) -> None:
    redis = Mock(set=Mock(return_value=False), get=Mock(return_value=None))
    monkeypatch.setattr(trending_service, "get_redis", lambda: redis)
    sessions = Mock()
    monkeypatch.setattr(trending_service, "SessionLocal", sessions)
    assert trending_service.refresh_snapshot() is False
    sessions.assert_not_called()
    redis.eval.assert_not_called()

    redis.set.return_value = True
    sessions.side_effect = RuntimeError("database unavailable")
    assert trending_service.refresh_snapshot() is False
    assert redis.eval.call_count == 1  # release only; no overwrite
    assert redis.eval.call_args.args[0] == trending_service._RELEASE

    redis.reset_mock()
    redis.eval.return_value = 1
    monkeypatch.setattr(trending_service, "SessionLocal", lambda: nullcontext(seeded_db))
    assert trending_service.refresh_snapshot() is True
    publish = redis.eval.call_args_list[0].args
    timeframes = trending_service.SNAPSHOT_TIMEFRAMES
    assert publish[0] == trending_service._PUBLISH_PARTS
    assert publish[1] == 1 + len(timeframes)  # lock plus one key per timeframe, published together
    assert list(publish[3:3 + len(timeframes)]) == [trending_service.snapshot_key(tf) for tf in timeframes]
    assert publish[-1] == trending_service.SNAPSHOT_RETAIN_SECONDS
    assert all('"trending_cards"' in raw for raw in publish[-1 - len(timeframes):-1])


def test_snapshot_key_isolates_source_mode(monkeypatch) -> None:
    from app.config import get_settings
    monkeypatch.setattr(get_settings(), "ppt_primary_enabled", False)
    legacy = trending_service.snapshot_key()
    monkeypatch.setattr(get_settings(), "ppt_primary_enabled", True)
    assert trending_service.snapshot_key() != legacy


def test_clicks_never_scan_shared_redis(monkeypatch) -> None:
    redis = Mock(zcard=Mock(return_value=0))
    monkeypatch.setattr(trending_service, "get_redis", lambda: redis)
    record_action("card", "pika-base", "click")
    record_action("search", "pikachu", "search")
    redis.scan_iter.assert_not_called()
    redis.delete.assert_not_called()


# ---------------------------------------------------------------------------
# Windowed click counts (site analytics page views)
# ---------------------------------------------------------------------------

def _view(db: Session, path: str, age: timedelta, n: int = 1) -> None:
    import uuid
    from app.models.analytics import AnalyticsEvent
    for _ in range(n):
        db.add(AnalyticsEvent(id=str(uuid.uuid4()), visitor_id="v", session_id="s",
                              occurred_at=datetime.now(UTC) - age, path=path, country="US"))
    db.commit()


def test_timeframes_count_page_views_inside_their_window(seeded_db: Session) -> None:
    _view(seeded_db, "/cards/pika-base", timedelta(hours=2), n=3)
    _view(seeded_db, "/cards/pika-base", timedelta(days=3), n=2)
    _view(seeded_db, "/cards/char-base", timedelta(days=20), n=4)
    _view(seeded_db, "/cards/char-base", timedelta(days=45))  # outside every window
    _view(seeded_db, "/catalog", timedelta(hours=1))  # not an entity page
    snapshots = trending_service.build_snapshots(seeded_db, datetime.now(UTC))
    clicks = {tf: {c.card_id: c.clicks_count for c in snap.trending_cards} for tf, snap in snapshots.items()}
    assert clicks["24h"]["pika-base"] == 3 and clicks["24h"]["char-base"] == 0
    assert clicks["7d"]["pika-base"] == 5 and clicks["7d"]["char-base"] == 0
    assert clicks["30d"]["pika-base"] == 5 and clicks["30d"]["char-base"] == 4
    assert snapshots["30d"].trending_cards[0].card_id == "pika-base"
    assert {tf: snap.timeframe for tf, snap in snapshots.items()} == {tf: tf for tf in snapshots}


def test_windowed_pokemon_counts_include_card_views_and_dex_pages(seeded_db: Session) -> None:
    _view(seeded_db, "/pokemon/143", timedelta(hours=1), n=2)  # Snorlax by Dex number
    _view(seeded_db, "/pokemon/pikachu", timedelta(hours=1))  # slug
    _view(seeded_db, "/cards/snorlax-1", timedelta(hours=1), n=3)  # credited to Snorlax by card name
    _view(seeded_db, "/pokemon/99999", timedelta(hours=1))  # unknown Dex number is ignored
    cards, pokemon = trending_service.windowed_view_counts(seeded_db, datetime.now(UTC))["24h"]
    assert cards == {"snorlax-1": 3}
    assert pokemon == {"Snorlax": 5, "Pikachu": 1}
    snapshot = trending_service.build_snapshots(seeded_db, datetime.now(UTC))["24h"]
    snorlax = next(p for p in snapshot.trending_pokemon if p.pokemon_name == "Snorlax")
    assert snorlax.clicks_count == 5 and snorlax.searches_count == 0


def test_all_time_snapshot_keeps_redis_counters(seeded_db: Session) -> None:
    record_action("card", "char-base", "view")
    record_action("card", "char-base", "view")
    _view(seeded_db, "/cards/pika-base", timedelta(hours=1))
    snapshots = trending_service.build_snapshots(seeded_db, datetime.now(UTC))
    all_time = {c.card_id: c.clicks_count for c in snapshots["all_time"].trending_cards}
    day = {c.card_id: c.clicks_count for c in snapshots["24h"].trending_cards}
    assert all_time["char-base"] == 2 and all_time["pika-base"] == 0
    assert day["char-base"] == 0 and day["pika-base"] == 1


def test_each_timeframe_reads_its_own_snapshot(seeded_db: Session, monkeypatch) -> None:
    _view(seeded_db, "/cards/pika-base", timedelta(hours=1), n=2)
    _view(seeded_db, "/cards/char-base", timedelta(days=10), n=7)
    snapshots = trending_service.build_snapshots(seeded_db, datetime.now(UTC))
    store = {trending_service.snapshot_key(tf): snap.model_dump_json() for tf, snap in snapshots.items()}
    monkeypatch.setattr(trending_service, "get_redis", lambda: Mock(get=Mock(side_effect=store.get)))
    db = Mock()
    db.execute.side_effect = AssertionError("public reads must not query")

    def top(timeframe: str) -> tuple[str, int]:
        dash = trending_service.get_trending_dashboard(db, timeframe=timeframe, include_observation_volume=False)
        assert dash.timeframe == timeframe
        return dash.trending_cards[0].card_id, dash.trending_cards[0].clicks_count

    assert top("24h") == ("pika-base", 2)
    assert top("30d") == ("char-base", 7)
    # Timeframes without a window (2026_ytd) are served the all-time snapshot.
    assert trending_service.snapshot_key("2026_ytd") == trending_service.snapshot_key("all_time")


def test_track_pokemon_with_internal_capitals_counts_canonical(client: TestClient) -> None:
    res = client.post("/cards/track-action", json={"entity_type": "pokemon", "entity_id": "mr. mime", "action": "click"})
    assert res.status_code == 200
    pokemon = client.get("/cards/trending?timeframe=all_time").json()["trending_pokemon"]
    names = [p["pokemon_name"] for p in pokemon]
    mime = next(p for p in pokemon if p["pokemon_name"] == "Mr. Mime")
    assert mime["dex_number"] == 122
    assert "Mr. mime" not in names


def test_track_unknown_pokemon_is_ignored(client: TestClient) -> None:
    res = client.post("/cards/track-action", json={"entity_type": "pokemon", "entity_id": "buy cheap cards", "action": "click"})
    assert res.status_code == 200 and res.json() == {"status": "ok"}
    names = [p["pokemon_name"].lower() for p in client.get("/cards/trending?timeframe=all_time").json()["trending_pokemon"]]
    assert "buy cheap cards" not in names
    assert not _IN_MEMORY_POKE_CLICKS


def test_track_unknown_card_is_ignored(client: TestClient) -> None:
    res = client.post("/cards/track-action", json={"entity_type": "card", "entity_id": "does-not-exist", "action": "click"})
    assert res.status_code == 200
    assert "does-not-exist" not in _IN_MEMORY_CARD_CLICKS


def test_killed_build_backs_off_until_forced_or_published(seeded_db: Session, monkeypatch) -> None:
    import fakeredis
    from contextlib import nullcontext
    redis = fakeredis.FakeRedis(decode_responses=True)
    monkeypatch.setattr(trending_service, "get_redis", lambda: redis)
    monkeypatch.setattr(trending_service, "SessionLocal", lambda: nullcontext(seeded_db))
    real_build = trending_service.build_snapshots
    # SystemExit skips `except Exception`, as a killed container does.
    killed = Mock(side_effect=SystemExit)
    monkeypatch.setattr(trending_service, "build_snapshots", killed)
    with pytest.raises(SystemExit):
        trending_service.refresh_snapshot()
    assert trending_service.refresh_snapshot() is False
    assert killed.call_count == 1  # the next minute's tick does not start over
    monkeypatch.setattr(trending_service, "build_snapshots", real_build)
    assert trending_service.refresh_snapshot(force=True) is True
    assert trending_service.refresh_snapshot() is True  # success clears the backoff


def test_history_pass_streams_the_catalog_once_and_keeps_few_rows(seeded_db: Session) -> None:
    """Production rebuilds died rescanning, then holding, 55k rows in a 192 MB container."""
    import gc
    import weakref
    reads = 0
    alive = weakref.WeakSet()
    most_alive = 0

    class Row:
        name, number, rarity, image_url = "Pikachu", "1", "Rare", "https://img.test/a.png"
        set_id, set_name, avg_price, max_price = "s", "Set", 1.0, 1.0
        total_price, price_count, current_volume, current_count, prior_volume = 1.0, 1, 0, 0, 0

        def __init__(self, n: int):
            self._id, self.obs_cnt = f"row-{n:04}", 2000 - n
            alive.add(self)

        @property
        def id(self) -> str:
            nonlocal reads
            reads += 1
            return self._id

    def stream():
        nonlocal most_alive
        for n in range(2000):
            most_alive = max(most_alive, len(alive))
            yield Row(n)

    clicks = {f"row-{n:04}": 1 for n in range(1999, 1799, -1)}
    cards, species = trending_service.summarize_history(stream(), clicks)
    gc.collect()
    assert len(alive) == len(cards) == 400 and most_alive < 450
    assert species["Pikachu"].cards == 2000
    items = calculate_trending_cards(seeded_db, limit=500, _snapshot=cards, card_clicks=clicks)
    assert reads < 10 * 2000
    # The 200 most observed cards, plus the first 100 clicked ones.
    ids = {item.card_id for item in items}
    assert ids == {f"row-{n:04}" for n in [*range(200), *range(1900, 2000)]}


def test_observation_windows_do_not_overlap() -> None:
    from app.services.observation_stats import observation_windows
    now = datetime(2026, 3, 1, tzinfo=UTC)
    assert observation_windows("2026_ytd", now) == (
        datetime(2026, 1, 1, tzinfo=UTC), now, datetime(2025, 1, 1, tzinfo=UTC), datetime(2025, 3, 1, tzinfo=UTC))
    assert observation_windows("all_time", now)[2:] == (None, now - timedelta(days=30))
