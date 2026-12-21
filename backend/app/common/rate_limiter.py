import ipaddress
import logging
import time
from collections import OrderedDict
from collections.abc import Callable
from typing import Any

from fastapi import HTTPException, Request, status
from redis.exceptions import RedisError

from app.common.redis import get_redis
from app.config import get_settings

logger = logging.getLogger(__name__)

# Fallback in-process storage with size limit to prevent memory exhaustion
_IN_MEMORY_RATE_LIMITS: OrderedDict[str, list[float]] = OrderedDict()
_MAX_IN_MEMORY_KEYS = 5000


def trusted_proxy(request: Request) -> bool:
    if not request.client:
        return False
    try:
        peer = ipaddress.ip_address(request.client.host)
    except ValueError:
        return False
    return any(peer in ipaddress.ip_network(cidr.strip()) for cidr in
               get_settings().analytics_trusted_proxy_cidrs.split(",") if cidr.strip())


def get_client_ip(request: Request) -> str:
    """Client identity: validated cf-connecting-ip from a trusted proxy peer, else the socket peer."""
    peer = request.client.host if request.client else "unknown"
    if trusted_proxy(request):
        value = request.headers.get("cf-connecting-ip", "")
        try:
            return str(ipaddress.ip_address(value))
        except ValueError:
            return peer
    return peer


def _check_in_memory_rate_limit(key: str, max_requests: int, window_seconds: int) -> bool:
    """In-process sliding window rate limit fallback."""
    now = time.time()
    cutoff = now - window_seconds

    # Evict old keys if map exceeds max capacity
    while len(_IN_MEMORY_RATE_LIMITS) > _MAX_IN_MEMORY_KEYS:
        _IN_MEMORY_RATE_LIMITS.popitem(last=False)

    timestamps = _IN_MEMORY_RATE_LIMITS.get(key, [])
    # Filter timestamps within active window
    active_timestamps = [t for t in timestamps if t > cutoff]

    if len(active_timestamps) >= max_requests:
        _IN_MEMORY_RATE_LIMITS[key] = active_timestamps
        _IN_MEMORY_RATE_LIMITS.move_to_end(key)
        return False

    active_timestamps.append(now)
    _IN_MEMORY_RATE_LIMITS[key] = active_timestamps
    _IN_MEMORY_RATE_LIMITS.move_to_end(key)
    return True


def check_rate_limit(
    client_ip: str,
    bucket: str = "default",
    max_requests: int = 120,
    window_seconds: int = 60,
) -> tuple[bool, int]:
    """
    Check if a client IP has exceeded the allowed request velocity.
    Returns (is_allowed, retry_after_seconds).
    """
    now = int(time.time())
    window_bucket = now // window_seconds
    redis_key = f"cardboarddex:rl:{bucket}:{client_ip}:{window_bucket}"
    retry_after = max(1, window_seconds - (now % window_seconds))

    r = get_redis()
    if r is not None:
        try:
            current = r.incr(redis_key)
            if current == 1:
                r.expire(redis_key, window_seconds + 5)
            if current > max_requests:
                return False, retry_after
            return True, 0
        except (RedisError, Exception) as exc:
            logger.warning(
                "Redis rate limit check failed bucket=%s ip=%s error=%s: %s; falling back to in-memory",
                bucket,
                client_ip,
                type(exc).__name__,
                exc,
            )

    # Fallback in-process sliding window
    mem_key = f"{bucket}:{client_ip}"
    allowed = _check_in_memory_rate_limit(mem_key, max_requests, window_seconds)
    return allowed, (retry_after if not allowed else 0)


def rate_limit(
    max_requests: int = 120,
    window_seconds: int = 60,
    bucket: str = "default",
) -> Callable[[Request], None]:
    """FastAPI route dependency to enforce rate limiting on specific endpoints."""

    def dependency(request: Request) -> None:
        client_ip = get_client_ip(request)
        allowed, retry_after = check_rate_limit(
            client_ip=client_ip,
            bucket=bucket,
            max_requests=max_requests,
            window_seconds=window_seconds,
        )
        if not allowed:
            logger.warning("Rate limit exceeded for client_ip=%s on bucket=%s", client_ip, bucket)
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail="Too many requests. Please slow down and try again later.",
                headers={"Retry-After": str(retry_after)},
            )

    return dependency


async def check_rate_limit_async(
    client_ip: str, bucket: str = 'default', max_requests: int = 120,
    window_seconds: int = 60,
) -> tuple[bool, int]:
    """Nonblocking middleware equivalent of the synchronous dependency limiter."""
    from app.common.redis import get_async_redis
    now = int(time.time())
    retry_after = max(1, window_seconds - now % window_seconds)
    key = f'cardboarddex:rl:{bucket}:{client_ip}:{now // window_seconds}'
    try:
        client = get_async_redis()
        # Atomic increment + expiry: cancellation cannot leave an immortal key.
        current = await client.eval(
            "local n=redis.call('incr',KEYS[1]); if n==1 then redis.call('expire',KEYS[1],ARGV[1]) end; return n",
            1, key, window_seconds + 5,
        )
        return (False, retry_after) if current > max_requests else (True, 0)
    except Exception as exc:
        logger.warning('Async rate limit failed bucket=%s error=%s: %s; using local fallback', bucket, type(exc).__name__, exc)
    allowed = _check_in_memory_rate_limit(f'{bucket}:{client_ip}', max_requests, window_seconds)
    return allowed, 0 if allowed else retry_after
