import pytest

from app.config import get_settings


@pytest.fixture(autouse=True)
def no_trending_dev_fallback(monkeypatch):
    """A local .env may enable the dev-only Trending fallback; tests must never publish
    into the developer's real Redis/Postgres through it. Tests opt in explicitly."""
    monkeypatch.setattr(get_settings(), "trending_on_demand_fallback", False)


@pytest.fixture(autouse=True)
def no_live_feed_shared_cache(monkeypatch):
    """Feed tests read uncommitted rows through their own session; tests opt in explicitly."""
    monkeypatch.setattr(get_settings(), "live_feed_shared_cache_enabled", False)


@pytest.fixture(autouse=True)
def no_market_snapshot_redis(monkeypatch):
    """Movers/sealed/grading routes compute on request without Redis; a developer's local
    Redis must not turn that into 503s or receive test snapshots. Tests opt in explicitly."""
    monkeypatch.setattr("app.services.market_snapshots.get_redis", lambda: None)
    monkeypatch.setattr(get_settings(), "market_snapshots_on_demand_fallback", True)


@pytest.fixture(autouse=True)
def clear_in_memory_rate_limits():
    """The limiter falls back to a process-wide dict without Redis; isolate each test."""
    from app.common.rate_limiter import _IN_MEMORY_RATE_LIMITS
    _IN_MEMORY_RATE_LIMITS.clear()
