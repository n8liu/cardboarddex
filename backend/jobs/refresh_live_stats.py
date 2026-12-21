"""Refresh stored-only global totals; also runnable to seed before frontend rollout."""
import logging

from celery import shared_task
from app.services.live_stats import refresh_snapshot


@shared_task(name="jobs.refresh_live_stats.refresh_live_stats", time_limit=110)
def refresh_live_stats():
    return refresh_snapshot()


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    raise SystemExit(0 if refresh_snapshot(force=True) else 1)
