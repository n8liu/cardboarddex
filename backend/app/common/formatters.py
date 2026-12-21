import logging
import re
from datetime import UTC, datetime
from decimal import Decimal, InvalidOperation
from typing import Any
from urllib.parse import urlparse

logger = logging.getLogger(__name__)


def to_decimal(value: Any) -> Decimal | None:
    """Safely convert value to Decimal quantized to 2 decimal places."""
    if value is None:
        return None
    try:
        return Decimal(str(value)).quantize(Decimal("0.01"))
    except (InvalidOperation, ValueError, TypeError) as exc:
        logger.warning("Invalid decimal value=%s error=%s: %s", value, type(exc).__name__, exc)
        return None


def parse_iso_datetime(value: Any) -> datetime | None:
    """Safely parse datetime from ISO string, epoch float/int, or datetime."""
    if value is None:
        return None
    if isinstance(value, datetime):
        return value
    if isinstance(value, (int, float)):
        return datetime.fromtimestamp(value, UTC)
    if isinstance(value, str):
        try:
            return datetime.fromisoformat(value.replace("Z", "+00:00"))
        except ValueError as exc:
            logger.warning("Invalid ISO datetime value=%s error=%s: %s", value, type(exc).__name__, exc)
    return None


def normalize_text(value: Any) -> str:
    """Normalize text by lowercasing and stripping non-alphanumeric characters."""
    return re.sub(r"[^a-z0-9]+", " ", str(value or "").lower()).strip()


def normalize_card_number(value: Any) -> str:
    """Normalize a card number by taking the first part before '/' and stripping leading zeros."""
    first = str(value or "").split("/", 1)[0].strip().lower()
    return first.lstrip("0") or "0"


def escape_like(value: str) -> str:
    """Escape wildcards for SQL LIKE / ILIKE queries."""
    return value.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")


def extract_float(payload: Any, key: str) -> float | None:
    """Extract a float from a dict payload safely."""
    if isinstance(payload, dict) and payload.get(key) is not None:
        try:
            return float(payload[key])
        except (ValueError, TypeError):
            return None
    return None


ALLOWED_MARKETPLACE_DOMAINS = frozenset({"ebay.com", "tcgplayer.com"})


def safe_marketplace_url(candidate: str | None) -> str | None:
    """Return the URL only when it is http(s) on an allowed marketplace host."""
    if not candidate:
        return None
    parsed = urlparse(str(candidate))
    host = (parsed.hostname or "").lower()
    if parsed.scheme in ("https", "http") and any(host == d or host.endswith(f".{d}") for d in ALLOWED_MARKETPLACE_DOMAINS):
        return str(candidate)
    return None


def extract_listing_url(item) -> str | None:
    """Marketplace listing URL for a price observation, restricted to allowed hosts."""
    candidate: str | None = None
    if isinstance(item.payload, dict):
        raw_item = item.payload.get("item")
        if isinstance(raw_item, dict) and raw_item.get("itemWebUrl"):
            candidate = str(raw_item["itemWebUrl"])
        elif item.payload.get("itemWebUrl"):
            candidate = str(item.payload["itemWebUrl"])
        elif item.payload.get("item_url"):
            candidate = str(item.payload["item_url"])
    if not candidate and item.provider == "ebay" and item.provider_card_id:
        clean_id = item.provider_card_id.replace("v1|", "").split("|")[0]
        if clean_id.isdigit():
            candidate = f"https://www.ebay.com/itm/{clean_id}"
    return safe_marketplace_url(candidate)
