from app.services.observation_stats import card_observation_stats, dashboard_observation_snapshot
from app.config import get_settings
from app.services.image_delivery import card_image_url, image_generation, has_card_image
from app.common.cache import TTLCache
import heapq
import logging
import re
import time
import uuid
from datetime import UTC, datetime, timedelta
from typing import Any, Literal

from fastapi import HTTPException
from redis.exceptions import RedisError
from sqlalchemy import func, not_, or_, select, text
from sqlalchemy.orm import Session

from app.common.redis import get_redis
from app.common.response_cache import _RELEASE
from app.database import SessionLocal
from app.services.market_snapshots import _PUBLISH_PARTS
from app.services.site_analytics_service import entity_view_counts
from app.services.passive_refresh import record_card_interest
from app.models import Card, PriceObservation, ProviderCardState, Set
from app.schemas.cards import (
    TrendingCardItem,
    TrendingDashboardResponse,
    TrendingPokemonItem,
)
from app.common.formatters import escape_like
from app.services.catalog_service import (
    SpeciesTotals,
    add_species_row,
    POKEMON_DEX_NUMBERS,
    POKEMON_TOP_50_NAMES,
    calculate_top_pokemon_volume,
    canonical_pokemon_name,
    match_to_pokemon,
    query_species_totals,
)

logger = logging.getLogger(__name__)

# Redis Analytics Keys
REDIS_KEY_CARD_CLICKS = "cardboarddex:analytics:card_clicks"
REDIS_KEY_POKE_CLICKS = "cardboarddex:analytics:pokemon_clicks"
REDIS_KEY_SEARCHES = "cardboarddex:analytics:searches"
TRENDING_CACHE_TTL = 180  # 3 minutes

# In-memory fallback if Redis is unavailable with size bounds to prevent memory bloat
_MAX_ANALYTICS_ENTRIES = 2000
_IN_MEMORY_CARD_CLICKS: dict[str, int] = {}
_IN_MEMORY_POKE_CLICKS: dict[str, int] = {}
_IN_MEMORY_SEARCHES: dict[str, int] = {}
_TRENDING_CACHE = TTLCache(max_entries=64, ttl=180)

# Worker-published default dashboard. Public reads never rebuild it: a full
# history aggregation cannot fit the API's 15-second budget on production data.
SNAPSHOT_MAX_SECONDS = 1800
# Kept past the fresh window so a stopped worker shows dated data, not a 503.
SNAPSHOT_RETAIN_SECONDS = 86400
SNAPSHOT_LEASE_SECONDS = 120
# Set before each build and cleared on success. The host kills an overlong build outright,
# so a marker written on failure would never be saved and the build would restart every minute.
SNAPSHOT_BACKOFF_SECONDS = 600
SNAPSHOT_TIMEFRAME = "7d"
# Windowed click columns count page views from site analytics (analytics_events);
# "all_time" keeps the Redis counters. Other timeframes are served the all-time snapshot.
VIEW_WINDOWS = {"24h": timedelta(hours=24), "7d": timedelta(days=7), "30d": timedelta(days=30)}
SNAPSHOT_TIMEFRAMES = (*VIEW_WINDOWS, "all_time")
# Worker-only bound; public SQL keeps its five-second deadline.
SNAPSHOT_STATEMENT_TIMEOUT = "30000ms"

_SEALED_RE = re.compile(
    r"\b(booster[\s\-_]*(?:box|pack|bundle)|elite[\s\-_]+trainer[\s\-_]+box|\betb\b|blister|collection[\s\-_]*box|premium[\s\-_]*collection|special[\s\-_]*collection|mini[\s\-_]*tin|\btin\b|theme[\s\-_]*deck|battle[\s\-_]*deck|build[\s\-_]*&[\s\-_]*battle|display[\s\-_]*box|case)\b",
    re.IGNORECASE,
)


def _is_trending_card_eligible(r: Any) -> bool:
    name = getattr(r, "name", "") or ""
    if _SEALED_RE.search(name) or "code card" in name.lower():
        return False
    rarity = (getattr(r, "rarity", None) or "").strip().lower()
    if rarity in ("sealed", "sealed product"):
        return False
    if getattr(r, "product_type", None) == "Sealed Products":
        return False
    cid = getattr(r, "id", None) or getattr(r, "card_id", None)
    if not cid:
        return False
    img_val = (getattr(r, "image_url", None) or "").strip().lower()
    if img_val and ("placeholder" in img_val or "image-pending" in img_val or "no-image" in img_val or "no image" in img_val):
        return False
    img_url = card_image_url(cid)
    if img_url and ("placeholder" in img_url.lower() or "image-pending" in img_url.lower()):
        return False
    return True


def _safe_increment_in_memory(store: dict[str, int], key: str) -> None:
    """Increment count in bounded in-memory store, evicting lowest entry if full."""
    if key not in store and len(store) >= _MAX_ANALYTICS_ENTRIES:
        min_key = min(store, key=store.get)  # type: ignore[arg-type]
        store.pop(min_key, None)
    store[key] = store.get(key, 0) + 1


def invalidate_trending_cache() -> None:
    """Clear memory cache and delete Redis cache keys for trending dashboard using non-blocking SCAN."""
    _TRENDING_CACHE.clear()
    r = get_redis()
    if r is not None:
        try:
            keys = list(r.scan_iter(match="cardboarddex:*:trending:identity-v2:*", count=100))
            if keys:
                r.delete(*keys)
        except (RedisError, Exception) as exc:
            logger.warning(
                "Failed to invalidate trending Redis cache error=%s: %s",
                type(exc).__name__,
                exc,
            )


def reset_trending_analytics() -> None:
    """Reset all click and search counters to zero and invalidate cached dashboards."""
    _IN_MEMORY_CARD_CLICKS.clear()
    _IN_MEMORY_POKE_CLICKS.clear()
    _IN_MEMORY_SEARCHES.clear()
    _TRENDING_CACHE.clear()
    r = get_redis()
    if r is not None:
        try:
            r.delete(REDIS_KEY_CARD_CLICKS, REDIS_KEY_POKE_CLICKS, REDIS_KEY_SEARCHES)
        except (RedisError, Exception) as exc:
            logger.warning(
                "Failed to reset trending Redis analytics error=%s: %s",
                type(exc).__name__,
                exc,
            )
    invalidate_trending_cache()


def record_action(
    entity_type: Literal["card", "pokemon", "search"],
    entity_id: str,
    action: Literal["click", "search", "view"] = "click",
) -> None:
    """Record a user click, search, or view action for trending analytics with bounded memory."""
    clean_id = entity_id.strip()[:100]
    if not clean_id:
        return

    # In-memory and Redis updates
    r = get_redis()

    if action == "search" or entity_type == "search":
        canonical = canonical_pokemon_name(clean_id)
        if canonical is None:
            return
        term = canonical.lower()
        _safe_increment_in_memory(_IN_MEMORY_SEARCHES, term)
        if r is not None:
            try:
                r.zincrby(REDIS_KEY_SEARCHES, 1, term)
                if r.zcard(REDIS_KEY_SEARCHES) > 2500:
                    r.zremrangebyrank(REDIS_KEY_SEARCHES, 0, -2001)
            except (RedisError, Exception) as exc:
                logger.warning(
                    "Failed to record analytics action in Redis entity_type=%s id=%s error=%s: %s",
                    entity_type,
                    clean_id,
                    type(exc).__name__,
                    exc,
                )
    elif entity_type == "card":
        _safe_increment_in_memory(_IN_MEMORY_CARD_CLICKS, clean_id)
        if r is not None:
            try:
                record_card_interest(r, clean_id)
                r.zincrby(REDIS_KEY_CARD_CLICKS, 1, clean_id)
                if r.zcard(REDIS_KEY_CARD_CLICKS) > 2500:
                    r.zremrangebyrank(REDIS_KEY_CARD_CLICKS, 0, -2001)
            except (RedisError, Exception) as exc:
                logger.warning(
                    "Failed to record analytics action in Redis entity_type=%s id=%s error=%s: %s",
                    entity_type,
                    clean_id,
                    type(exc).__name__,
                    exc,
                )
    elif entity_type == "pokemon":
        norm_poke = canonical_pokemon_name(clean_id)
        if norm_poke is None:
            return
        _safe_increment_in_memory(_IN_MEMORY_POKE_CLICKS, norm_poke)
        if r is not None:
            try:
                r.zincrby(REDIS_KEY_POKE_CLICKS, 1, norm_poke)
                if r.zcard(REDIS_KEY_POKE_CLICKS) > 2500:
                    r.zremrangebyrank(REDIS_KEY_POKE_CLICKS, 0, -2001)
            except (RedisError, Exception) as exc:
                logger.warning(
                    "Failed to record analytics action in Redis entity_type=%s id=%s error=%s: %s",
                    entity_type,
                    clean_id,
                    type(exc).__name__,
                    exc,
                )

    # Local fallback only; the shared snapshot picks up clicks on its next refresh.
    # Never SCAN/delete shared Redis entries on every click.
    _TRENDING_CACHE.clear()


def _get_redis_scores(redis_key: str, in_memory_fallback: dict[str, int]) -> dict[str, int]:
    scores = dict(in_memory_fallback)
    r = get_redis()
    if r is not None:
        try:
            entries = r.zrevrange(redis_key, 0, 500, withscores=True)
            for member, score in entries:
                key = member if isinstance(member, str) else member.decode("utf-8")
                scores[key] = max(scores.get(key, 0), int(score))
        except (RedisError, Exception) as exc:
            logger.warning("Failed to fetch Redis scores key=%s error=%s: %s", redis_key, type(exc).__name__, exc)
    return scores


def summarize_history(rows, clicked_ids) -> tuple[list[Any], dict[str, SpeciesTotals]]:
    """Reduce the streamed catalog to what Trending needs: rankable cards and per-Pokémon totals.

    Keeps only the 200 most observed eligible cards plus eligible clicked ones, so memory
    stays flat however large the catalog grows."""
    species: dict[str, SpeciesTotals] = {}
    clicked: dict[str, Any] = {}

    def eligible():
        for row in rows:
            add_species_row(species, row)
            if _is_trending_card_eligible(row):
                if row.id in clicked_ids:
                    clicked[row.id] = row
                yield row

    top = heapq.nsmallest(200, eligible(), key=lambda r: (-r.obs_cnt, r.id))
    return list({r.id: r for r in [*top, *clicked.values()]}.values()), species


def calculate_trending_cards(
    db: Session,
    *,
    limit: int = 50,
    q: str | None = None,
    _snapshot=None,
    card_clicks: dict[str, int] | None = None,
) -> list[TrendingCardItem]:
    """Calculate the top trending/most searched or clicked cards.
    `card_clicks` (highest first) replaces the all-time counters for a windowed snapshot."""
    if card_clicks is None:
        card_clicks = _get_redis_scores(REDIS_KEY_CARD_CLICKS, _IN_MEMORY_CARD_CLICKS)

    if _snapshot is None:
        stats = card_observation_stats()
        from app.services.product_metadata import sealed_product

        # Base query template excluding code cards, sealed products, and cards without an image
        base_stmt = (
            select(
                Card.id,
                Card.name,
                Card.number,
                Card.rarity,
                Card.image_url,
                Set.id.label("set_id"),
                Set.name.label("set_name"),
                func.coalesce(stats.c.obs_cnt, 0).label("obs_cnt"),
                stats.c.avg_price,
                stats.c.max_price,
            )
            .join(Set, Card.set_id == Set.id)
            .outerjoin(stats, stats.c.card_id == Card.id)
            .where(Card.name.not_ilike("%code card%"))
        )

        # 1. Top cards by observation count
        obs_stmt = base_stmt.order_by(func.coalesce(stats.c.obs_cnt, 0).desc(), Card.id).limit(200)
        if q and q.strip():
            pattern = f"%{escape_like(q.strip().lower())}%"
            obs_stmt = obs_stmt.where(or_(Card.name.ilike(pattern, escape="\\"), Set.name.ilike(pattern, escape="\\")))

        rows_map: dict[str, Any] = {r.id: r for r in db.execute(obs_stmt).all() if _is_trending_card_eligible(r)}

        # 2. Ensure all clicked cards are included even if low or 0 price observation count
        clicked_ids = [cid for cid, cnt in card_clicks.items() if cnt > 0 and cid not in rows_map]
        if clicked_ids:
            clicked_stmt = base_stmt.where(Card.id.in_(clicked_ids[:100]))
            if q and q.strip():
                pattern = f"%{escape_like(q.strip().lower())}%"
                clicked_stmt = clicked_stmt.where(or_(Card.name.ilike(pattern, escape="\\"), Set.name.ilike(pattern, escape="\\")))
            for r in db.execute(clicked_stmt).all():
                if _is_trending_card_eligible(r):
                    rows_map[r.id] = r

    else:
        # _snapshot holds the cards kept by summarize_history.
        eligible = {r.id: r for r in _snapshot if _is_trending_card_eligible(r)}
        rows_map = {r.id: r for r in heapq.nsmallest(200, eligible.values(), key=lambda r: (-r.obs_cnt, r.id))}
        clicked_ids = [cid for cid, count in card_clicks.items()
                       if count > 0 and cid in eligible and cid not in rows_map][:100]
        rows_map.update((cid, eligible[cid]) for cid in clicked_ids)

    rows = list(rows_map.values())
    card_ids = list(rows_map.keys())

    # Fetch provider state payload for market price and 7-day change
    payload_map: dict[str, dict[str, Any]] = {}
    if card_ids:
        state_rows = db.execute(
            select(ProviderCardState.card_id, ProviderCardState.payload)
            .where(ProviderCardState.card_id.in_(card_ids), ProviderCardState.payload.is_not(None))
        ).all()
        for cid, pl in state_rows:
            if pl and isinstance(pl, dict):
                payload_map[cid] = pl

    from app.services.ppt_prices import primary_quotes
    ppt_quotes = primary_quotes(db, card_ids)
    candidates: list[dict[str, Any]] = []
    for r in rows:
        cid = r.id
        if not _is_trending_card_eligible(r):
            continue
        img_url = card_image_url(cid)
        if not img_url or "placeholder" in img_url.lower() or "image-pending" in img_url.lower():
            continue

        clicks = card_clicks.get(cid, 0)
        obs_cnt = int(r.obs_cnt or 0)
        avg_price = float(r.avg_price or 0)
        pl = payload_map.get(cid, {})

        # Resolve market price
        market_price: float | None = None
        if pl.get("market_price") is not None:
            try:
                market_price = float(pl["market_price"])
            except (ValueError, TypeError):
                market_price = avg_price
        elif avg_price > 0:
            market_price = round(avg_price, 2)

        # Resolve 7-day change
        price_change_7d: float | None = None
        if pl.get("price_change_7d") is not None:
            try:
                price_change_7d = float(pl["price_change_7d"])
            except (ValueError, TypeError):
                price_change_7d = 0.0

        if cid in ppt_quotes:
            market_price = ppt_quotes[cid]["price"]
            price_change_7d = ppt_quotes[cid].get("price_change_7d")

        # Algorithmic Trending Score
        price_factor = min(market_price or 0, 500.0) * 0.08
        change_factor = abs(price_change_7d or 0.0) * 1.5
        obs_factor = min(obs_cnt, 150) * 1.5
        click_factor = clicks * 150.0
        trend_score = round(click_factor + obs_factor + price_factor + change_factor, 1)

        # Direction
        if (price_change_7d is not None and price_change_7d > 1.5) or clicks > 0:
            trend_direction: Literal["up", "down", "flat"] = "up"
        elif price_change_7d is not None and price_change_7d < -1.5:
            trend_direction = "down"
        else:
            trend_direction = "flat"

        candidates.append({
            "card_id": cid,
            "name": r.name,
            "set_name": r.set_name,
            "set_id": r.set_id,
            "number": r.number,
            "rarity": r.rarity,
            "image_url": img_url,
            "market_price": market_price,
            "price_change_7d": price_change_7d,
            "clicks_count": clicks,
            "trend_score": trend_score,
            "trend_direction": trend_direction,
        })

    # Sort by trending score descending (prioritizing actively clicked cards)
    candidates.sort(
        key=lambda x: (x["clicks_count"] > 0, x["trend_score"], x["clicks_count"], x["market_price"] or 0),
        reverse=True,
    )

    items: list[TrendingCardItem] = []
    for rank, c in enumerate(candidates[:limit], start=1):
        items.append(
            TrendingCardItem(
                rank=rank,
                card_id=c["card_id"],
                name=c["name"],
                set_name=c["set_name"],
                set_id=c["set_id"],
                number=c["number"],
                rarity=c["rarity"],
                image_url=c["image_url"],
                market_price=c["market_price"],
                price_change_7d=c["price_change_7d"],
                clicks_count=c["clicks_count"],
                trend_score=c["trend_score"],
                trend_direction=c["trend_direction"],
            )
        )
    return items


def calculate_trending_pokemon(
    db: Session,
    *,
    limit: int = 50,
    q: str | None = None,
    _species: dict[str, SpeciesTotals] | None = None,
    poke_clicks: dict[str, int] | None = None,
    searches: dict[str, int] | None = None,
) -> list[TrendingPokemonItem]:
    """Calculate the most clicked or searched on Pokémon characters.
    Passed counts replace the all-time counters for a windowed snapshot."""
    if poke_clicks is None:
        poke_clicks = _get_redis_scores(REDIS_KEY_POKE_CLICKS, _IN_MEMORY_POKE_CLICKS)
    if searches is None:
        searches = _get_redis_scores(REDIS_KEY_SEARCHES, _IN_MEMORY_SEARCHES)

    canon_clicks: dict[str, int] = {}
    for raw, cnt in poke_clicks.items():
        name = canonical_pokemon_name(raw)
        if name and cnt > 0:
            canon_clicks[name] = canon_clicks.get(name, 0) + cnt
    canon_searches: dict[str, int] = {}
    for raw, cnt in searches.items():
        name = canonical_pokemon_name(raw)
        if name and cnt > 0:
            canon_searches[name] = canon_searches.get(name, 0) + cnt
    active_pokemon_names = list(dict.fromkeys([*POKEMON_TOP_50_NAMES, *canon_clicks, *canon_searches]))

    if _species is None:
        _species = query_species_totals(db, card_observation_stats(), active_pokemon_names)

    search_filter = (q or "").strip().lower()
    candidates: list[dict[str, Any]] = []

    for poke_name in active_pokemon_names:
        if search_filter and search_filter not in poke_name.lower():
            continue

        dex = POKEMON_DEX_NUMBERS.get(poke_name, 0)
        clicks = canon_clicks.get(poke_name, 0)
        search_cnt = canon_searches.get(poke_name, 0)
        totals = _species.get(poke_name) or SpeciesTotals()
        cards_cnt = totals.cards
        top_card = totals.top_card
        top_price = top_card[2] if top_card else 0.0

        # Algorithmic Popularity Score
        # Algorithmic Popularity Score: Clicks + Searches + Card Depth + Top Comp Price
        card_factor = min(cards_cnt, 200) * 0.8
        price_factor = min(top_price, 2000.0) * 0.03
        click_factor = clicks * 150.0
        search_factor = search_cnt * 100.0
        trend_score = round(click_factor + search_factor + card_factor + price_factor, 1)

        trend_direction: Literal["up", "down", "flat"] = (
            "up" if (clicks > 0 or search_cnt > 0 or trend_score > 60.0) else "flat"
        )

        sprite_url = (
            f"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/"
            f"pokemon/other/official-artwork/{dex}.png"
        )

        candidates.append({
            "pokemon_name": poke_name,
            "dex_number": dex,
            "sprite_url": sprite_url,
            "clicks_count": clicks,
            "searches_count": search_cnt,
            "cards_count": cards_cnt,
            "trend_score": trend_score,
            "trend_direction": trend_direction,
            "top_card_name": top_card[1] if top_card else None,
            "top_card_price": top_card[2] if top_card else None,
            "top_card_id": top_card[0] if top_card else None,
        })

    # Sort by trend score descending (prioritizing actively clicked or searched species)
    candidates.sort(
        key=lambda x: (
            x["clicks_count"] > 0 or x["searches_count"] > 0,
            x["trend_score"],
            x["clicks_count"],
            x["cards_count"],
        ),
        reverse=True,
    )

    items: list[TrendingPokemonItem] = []
    for rank, c in enumerate(candidates[:limit], start=1):
        items.append(
            TrendingPokemonItem(
                rank=rank,
                pokemon_name=c["pokemon_name"],
                dex_number=c["dex_number"],
                sprite_url=c["sprite_url"],
                clicks_count=c["clicks_count"],
                searches_count=c["searches_count"],
                cards_count=c["cards_count"],
                trend_score=c["trend_score"],
                trend_direction=c["trend_direction"],
                top_card_name=c["top_card_name"],
                top_card_price=c["top_card_price"],
                top_card_id=c["top_card_id"],
            )
        )
    return items


def snapshot_key(timeframe: str = SNAPSHOT_TIMEFRAME) -> str:
    # No image generation here: the worker does not mount the image manifest,
    # so card image URLs are resolved by the API at read time instead.
    source_key = "ppt" if get_settings().ppt_primary_enabled else "legacy"
    part = timeframe if timeframe in SNAPSHOT_TIMEFRAMES else "all_time"
    return f"cardboarddex:{source_key}:trending-snapshot:v2:{part}"


def _lock_key() -> str:
    return snapshot_key("all_time").rsplit(":", 1)[0] + ":lock"


def _pokedex_slugs() -> dict[str, str]:
    return {re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-"): name for name in POKEMON_DEX_NUMBERS}


def _highest_first(counts: dict[str, int]) -> dict[str, int]:
    return dict(sorted(counts.items(), key=lambda item: (-item[1], item[0])))


def windowed_view_counts(db: Session, now: datetime) -> dict[str, tuple[dict[str, int], dict[str, int]]]:
    """(card views, Pokémon views) per VIEW_WINDOWS timeframe, keyed like the Redis counters.

    A card view also counts for the Pokémon in its name, as record_action does for
    card reads. Mappings are ordered highest first."""
    views = entity_view_counts(db, {tf: now - window for tf, window in VIEW_WINDOWS.items()})
    viewed = sorted({card_id for tf in views for card_id in views[tf]["cards"]})
    card_pokemon: dict[str, str | None] = {}
    for start in range(0, len(viewed), 500):
        for card_id, card_name in db.execute(select(Card.id, Card.name).where(Card.id.in_(viewed[start:start + 500]))):
            card_pokemon[card_id] = match_to_pokemon(card_name)
    by_dex = {dex: name for name, dex in POKEMON_DEX_NUMBERS.items()}
    slugs = _pokedex_slugs()
    result = {}
    for tf, counts in views.items():
        pokemon: dict[str, int] = {}

        def credit(name: str | None, count: int) -> None:
            if name:
                pokemon[name] = pokemon.get(name, 0) + count

        for page_id, count in counts["pokemon"].items():
            credit(by_dex.get(int(page_id)) if page_id.isdigit() else slugs.get(page_id.lower()), count)
        for card_id, count in counts["cards"].items():
            credit(card_pokemon.get(card_id), count)
        result[tf] = (_highest_first(counts["cards"]), _highest_first(pokemon))
    return result


def build_snapshots(db: Session, now: datetime) -> dict[str, TrendingDashboardResponse]:
    """One history aggregation shared by every timeframe; only click counts differ."""
    windowed = windowed_view_counts(db, now)
    clicked_ids = set(_get_redis_scores(REDIS_KEY_CARD_CLICKS, _IN_MEMORY_CARD_CLICKS)).union(
        *(cards for cards, _ in windowed.values()))
    cards, species = summarize_history(dashboard_observation_snapshot(db, SNAPSHOT_TIMEFRAME, now), clicked_ids)
    volume = calculate_top_pokemon_volume(db, timeframe=SNAPSHOT_TIMEFRAME, sort_by="volume_desc", _species=species)
    snapshots: dict[str, TrendingDashboardResponse] = {}
    for timeframe in SNAPSHOT_TIMEFRAMES:
        if timeframe in VIEW_WINDOWS:
            card_clicks, poke_clicks = windowed[timeframe]
            # Searches are not stored with dates, so windowed views rank on page views only.
            counts = {"card_clicks": card_clicks, "poke_clicks": poke_clicks, "searches": {}}
        else:
            counts = {"card_clicks": None, "poke_clicks": None, "searches": None}
        snapshots[timeframe] = TrendingDashboardResponse(
            timeframe=timeframe,
            trending_cards=calculate_trending_cards(db, limit=50, _snapshot=cards, card_clicks=counts["card_clicks"]),
            trending_pokemon=calculate_trending_pokemon(db, limit=50, _species=species,
                                                        poke_clicks=counts["poke_clicks"], searches=counts["searches"]),
            volume_pokemon=volume.items,
            total_volume_usd=volume.total_volume_usd,
            total_sales_count=volume.total_sales_count,
            updated_at=now,
        )
    return snapshots


def _backoff_key() -> str:
    return _lock_key().removesuffix(":lock") + ":backoff"


def refresh_snapshot(*, force: bool = False) -> bool:
    started = time.monotonic()
    redis = get_redis()
    if redis is None:
        logger.warning("Trending refresh unavailable: Redis client unavailable")
        return False
    lock, token = _lock_key(), uuid.uuid4().hex
    acquired = False
    try:
        if not force and redis.get(_backoff_key()):
            logger.warning("Trending refresh skipped: backing off after an unfinished build")
            return False
        acquired = bool(redis.set(lock, token, nx=True, ex=SNAPSHOT_LEASE_SECONDS))
        if not acquired:
            return False
        redis.set(_backoff_key(), "building", ex=SNAPSHOT_BACKOFF_SECONDS)
        with SessionLocal() as db:
            if db.get_bind().dialect.name == "postgresql":
                db.execute(text("SET TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY"))
                db.execute(text(f"SET LOCAL statement_timeout = '{SNAPSHOT_STATEMENT_TIMEOUT}'"))
            snapshots = build_snapshots(db, datetime.now(UTC))
        # Every timeframe is published together, so toggles never mix refresh times.
        published = bool(redis.eval(_PUBLISH_PARTS, 1 + len(SNAPSHOT_TIMEFRAMES), lock,
                                    *[snapshot_key(tf) for tf in SNAPSHOT_TIMEFRAMES], token,
                                    *[snapshots[tf].model_dump_json() for tf in SNAPSHOT_TIMEFRAMES],
                                    SNAPSHOT_RETAIN_SECONDS))
        if published:
            redis.delete(_backoff_key())
        logger.info("Trending refresh published=%s duration_ms=%.1f", published,
                    (time.monotonic() - started) * 1000)
        return published
    except Exception as exc:
        logger.exception("Trending refresh failed error=%s: %s", type(exc).__name__, exc)
        return False
    finally:
        if acquired:
            try:
                redis.eval(_RELEASE, 1, lock, token)
            except Exception as exc:
                logger.warning("Trending lock release failed error=%s: %s", type(exc).__name__, exc)


def read_snapshot(redis, timeframe: str = SNAPSHOT_TIMEFRAME) -> TrendingDashboardResponse | None:
    """Return the published dashboard; None only when Redis itself is unreachable."""
    if redis is None:
        return None
    try:
        raw = redis.get(snapshot_key(timeframe))
    except Exception as exc:
        logger.warning("Trending snapshot read failed error=%s: %s", type(exc).__name__, exc)
        return None
    if raw:
        try:
            snapshot = TrendingDashboardResponse.model_validate_json(raw)
            age = (datetime.now(UTC) - snapshot.updated_at).total_seconds()
            if 0 <= age < SNAPSHOT_RETAIN_SECONDS:
                stale = age >= SNAPSHOT_MAX_SECONDS
                if stale:
                    logger.warning("Trending serving stale snapshot age_seconds=%.0f", age)
                return snapshot.model_copy(update={"is_stale": stale, "trending_cards": [
                    card.model_copy(update={"image_url": card_image_url(card.card_id)})
                    for card in snapshot.trending_cards]})
        except ValueError as exc:
            logger.warning("Trending snapshot invalid error=%s: %s", type(exc).__name__, exc)
    raise HTTPException(503, "Trending temporarily unavailable",
                        headers={"Retry-After": "60", "Cache-Control": "no-store"})


def get_trending_dashboard(
    db: Session,
    *,
    timeframe: Literal["24h", "7d", "30d", "all_time", "2026_ytd"] = "7d",
    q: str | None = None,
    include_observation_volume: bool = True,
) -> TrendingDashboardResponse:
    """Serve the worker snapshot by default; searches stay bounded and on demand."""
    clean_q = (q or "").strip().lower()
    r = get_redis()
    if not clean_q:
        # Each timeframe has its own published snapshot (windowed page views, or the
        # all-time counters). The volume column inside it is always the 7-day window.
        try:
            published = read_snapshot(r, timeframe)
        except HTTPException:
            if not get_settings().trending_on_demand_fallback:
                raise
            # Dev without a worker: publish through the normal leased path, then serve it.
            logger.warning("Trending snapshot missing; publishing on request (TRENDING_ON_DEMAND_FALLBACK)")
            refresh_snapshot()
            published = read_snapshot(r, timeframe)
        if published is not None and published.is_stale and get_settings().trending_on_demand_fallback:
            logger.warning("Trending snapshot stale; republishing on request (TRENDING_ON_DEMAND_FALLBACK)")
            if refresh_snapshot():
                published = read_snapshot(r, timeframe)
        if published is not None:
            if not include_observation_volume:
                return published.model_copy(update={"timeframe": timeframe, "volume_pokemon": [],
                                                    "total_volume_usd": 0, "total_sales_count": 0})
            if timeframe == SNAPSHOT_TIMEFRAME:
                return published
            volume = calculate_top_pokemon_volume(db, timeframe=timeframe, sort_by="volume_desc")
            return published.model_copy(update={"timeframe": timeframe, "volume_pokemon": volume.items,
                "total_volume_usd": volume.total_volume_usd, "total_sales_count": volume.total_sales_count})
        logger.warning("Trending serving on-demand fallback: Redis unavailable")
    return _compute_dashboard(db, timeframe=timeframe, q=q, include_observation_volume=include_observation_volume, r=r)


def _compute_dashboard(db, *, timeframe, q, include_observation_volume, r) -> TrendingDashboardResponse:
    """Calculate all three trending columns in a single unified payload with caching."""
    clean_q = (q or "").strip().lower()
    cache_key = f"{timeframe}:{clean_q}:observations={include_observation_volume}"
    cache_key = f"{image_generation()}:{get_settings().ppt_primary_enabled}:{cache_key}"
    source_key = "ppt" if get_settings().ppt_primary_enabled else "legacy"
    redis_key = f"cardboarddex:{source_key}:trending:identity-v2:{cache_key}"
    now = datetime.now(UTC)

    # 1. Redis Cache
    if r is not None:
        try:
            cached = r.get(redis_key)
            if cached:
                return TrendingDashboardResponse.model_validate_json(cached)
        except (RedisError, Exception) as exc:
            logger.warning("Redis read error for key=%s: %s", redis_key, exc)

    # 2. In-memory Fallback
    cached = _TRENDING_CACHE.get(cache_key)
    if cached is not None and (now - cached[0]).total_seconds() < TRENDING_CACHE_TTL:
        return cached[1]

    if db.get_bind().dialect.name == "postgresql":
        db.execute(text("SET LOCAL statement_timeout = '5000ms'"))
    cards = species = None
    if not clean_q:
        clicked_ids = _get_redis_scores(REDIS_KEY_CARD_CLICKS, _IN_MEMORY_CARD_CLICKS)
        cards, species = summarize_history(dashboard_observation_snapshot(db, timeframe, now), clicked_ids)

    # 3. Compute Column 1: Trending Cards
    trending_cards = calculate_trending_cards(db, limit=50, q=q, _snapshot=cards)

    # 4. Compute Column 2: Trending Pokémon
    trending_pokemon = calculate_trending_pokemon(db, limit=50, q=q, _species=species)

    # 5. Compute Column 3: Volume Leaders
    volume_res = calculate_top_pokemon_volume(db, timeframe=timeframe, sort_by="volume_desc", q=q, _species=species) if include_observation_volume else None

    response = TrendingDashboardResponse(
        timeframe=timeframe,
        trending_cards=trending_cards,
        trending_pokemon=trending_pokemon,
        volume_pokemon=volume_res.items if volume_res else [],
        total_volume_usd=volume_res.total_volume_usd if volume_res else 0,
        total_sales_count=volume_res.total_sales_count if volume_res else 0,
        updated_at=now,
    )

    # Store in Redis & in-memory cache
    if r is not None:
        try:
            r.setex(redis_key, TRENDING_CACHE_TTL, response.model_dump_json())
        except (RedisError, Exception) as exc:
            logger.warning("Redis write error for key=%s: %s", redis_key, exc)

    _TRENDING_CACHE[cache_key] = (now, response)
    return response
