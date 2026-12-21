"""Worker-published Pokémon volume rankings per timeframe; rebuilt every 30 minutes."""
import json

from app.services import market_snapshots
from app.services.catalog_service import VOLUME_SNAPSHOT_NAME, VOLUME_TIMEFRAMES, volume_rows

SNAPSHOT_NAME = VOLUME_SNAPSHOT_NAME
PARTS = list(VOLUME_TIMEFRAMES)
REFRESH_SECONDS = 1800


def build_parts(db, now):
    return {tf: json.dumps({"updated_at": now.isoformat(), "rows": volume_rows(db, tf, now)}) for tf in PARTS}


def refresh_snapshot(*, force=False) -> bool:
    return market_snapshots.refresh(SNAPSHOT_NAME, PARTS, build_parts, force=force, refresh_seconds=REFRESH_SECONDS)
