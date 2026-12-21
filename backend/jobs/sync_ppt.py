"""Small, resumable PPT batches; no sleeping on the shared Celery worker."""
import logging
import time
import uuid
from datetime import UTC, datetime, timedelta
import httpx
from celery import shared_task
from sqlalchemy import func, or_, select, text
from app.common.redis import get_durable_redis
from app.config import get_settings
from app.database import SessionLocal
from app.models import Card, CatalogPriceCandidate, Set, PPTCheckpoint, PPTProduct
from sqlalchemy.exc import OperationalError
from app.providers.ppt import PPTBlocked, PPTClient, PREFIX, RELEASE
from app.services.ppt_ingestion import PPTIdentityIncomplete, map_product, index_legacy_identities, norm
from app.services.ppt_refresh import refresh_product
from app.services.passive_refresh import interest_scores, rank_priority, percentiles

logger = logging.getLogger(__name__)
SEGMENTS = ("english:cards", "japanese:cards", "english:sealed", "japanese:sealed")
POOL_LEASE_SECONDS = 300
# Worker-only bound for the weekly ranking; public SQL keeps its five-second deadline.
POOL_STATEMENT_TIMEOUT = "120000ms"


def pool_key(now):
    return "priority:" + (now.date() - timedelta(days=now.weekday())).isoformat()


def checkpoint(db, key, default):
    row = db.get(PPTCheckpoint, key)
    if row is None:
        row = PPTCheckpoint(key=key, payload=default)
        db.add(row)
        db.flush()
    return row


def rank_discovery_sets(db, sets, segment):
    """PPT set indices, most valuable unmapped catalog product first; PPT order breaks ties.

    Unmapped cards keep only legacy prices, so the costliest stale cards are mapped first.
    """
    language, kind = segment.split(":")
    number = func.coalesce(Card.number, "")
    mapped = select(PPTProduct.id).where(PPTProduct.card_id == Card.id, PPTProduct.status == "matched").exists()
    rows = db.execute(select(func.lower(Set.name), func.max(CatalogPriceCandidate.price))
        .join(Card, Card.set_id == Set.id).join(CatalogPriceCandidate, CatalogPriceCandidate.card_id == Card.id)
        .where(Set.series == "Pokemon Japan" if language == "japanese" else or_(Set.series.is_(None), Set.series != "Pokemon Japan"),
               number != "" if kind == "cards" else number == "", ~mapped)
        .group_by(func.lower(Set.name)))
    value = {name: price for name, price in rows if price is not None}
    return sorted(range(len(sets)), key=lambda i: (-value.get(norm(sets[i].get("name")), 0), i))


def discovery_order(db, sets, segment, pos):
    """Fix this scan's set order once; a cursor without one resumes its unfinished PPT-order sets."""
    remaining = [i for i in rank_discovery_sets(db, sets, segment) if i >= pos["set"]]
    if pos["offset"]:
        remaining.remove(pos["set"])
        remaining.insert(0, pos["set"])
    return {**pos, "order": remaining, "set": 0}


def discovery_step(db, client, segment, now):
    """One bounded request, checkpointed in the same transaction as discoveries."""
    cursor = checkpoint(db, "discover:" + segment, {"set": 0, "offset": 0})
    pos = dict(cursor.payload)
    if pos.get("completed") == now.date().isoformat():
        raise PPTBlocked("discovery_complete")
    if not index_legacy_identities(db):
        return False
    language, kind = segment.split(":")
    sets_state = checkpoint(db, "sets:" + segment, {"offset": 0, "sets": [], "complete": False})
    state = dict(sets_state.payload)
    if not state["complete"]:
        db.commit()
        rows = client.request("sets", lane="discovery", language=language, limit=100, offset=state["offset"])
        state["fetched_at"] = now.isoformat()
        state["sets"] = state["sets"] + rows
        state["offset"] += len(rows)
        state["complete"] = len(rows) < 100
        sets_state.payload = state
        return True
    if "order" not in pos:
        pos = discovery_order(db, state["sets"], segment, pos)
        # Persist the order before I/O so even the first failing page can resume.
        cursor.payload = pos.copy()
    if pos["set"] >= len(pos["order"]):
        # Once a full scan completes, refresh the set index on the next UTC day.
        cursor.payload = {"set": 0, "offset": 0, "completed": now.date().isoformat()}
        sets_state.payload = {"offset": 0, "sets": [], "complete": False}
        return False
    metadata = state["sets"][pos["order"][pos["set"]]]
    set_id = metadata.get("tcgPlayerNumericId") or metadata.get("id")
    db.commit()
    rows = client.request("cards" if kind == "cards" else "sealed-products", lane="discovery",
                          language=language, setId=set_id, limit=25, offset=pos["offset"])
    for row in rows:
        try:
            map_product(db, row, language, kind, metadata)
        except PPTIdentityIncomplete as exc:
            logger.error("PPT discovery skipped row segment=%s set=%s tcgPlayerId=%r error=%s: %s",
                         segment, set_id, row.get("tcgPlayerId"), type(exc).__name__, exc)
            pos["skipped"] = pos.get("skipped", 0) + 1
    pos["offset"] += len(rows)
    if len(rows) < 25:
        pos["set"] += 1
        pos["offset"] = 0
    pos["failures"] = 0
    cursor.payload = pos
    return True


def rank_ppt_priority(db, popularity, limit=1500):
    rows = list(db.execute(select(PPTProduct.card_id, PPTProduct.primary_price, Set.release_date).join(
        Card, PPTProduct.card_id == Card.id).join(Set, Card.set_id == Set.id).where(PPTProduct.status == "matched")))
    if not rows:
        return rank_priority(db, popularity, limit)
    pop = percentiles({cid: popularity.get(cid) or None for cid, _, _ in rows})
    age = percentiles({cid: released.toordinal() if released else None for cid, _, released in rows})
    prices = percentiles({cid: amount for cid, amount, _ in rows})
    ranked = sorted(pop, key=lambda cid: (-(.5 * pop[cid] + .25 * age[cid] + .25 * prices[cid]), cid))
    # Preserve existing popular IDs while their mappings are still being discovered.
    if len(ranked) < limit:
        seen = set(ranked)
        ranked.extend(cid for cid in rank_priority(db, popularity, limit) if cid not in seen)
    return ranked[:limit]


def current_priority(db, now):
    """This week's pool, else the latest earlier pool, else none (rotation still runs)."""
    key = pool_key(now)
    row = db.get(PPTCheckpoint, key)
    if row is None or "cards" not in row.payload:
        row = db.scalar(select(PPTCheckpoint).where(PPTCheckpoint.key.like("priority:%"), PPTCheckpoint.key < key)
                        .order_by(PPTCheckpoint.key.desc()).limit(1))
        logger.warning("PPT priority pool %s not built; using %s", key, row.key if row else "no priority pool")
    return list((row.payload if row else {}).get("cards", []))


@shared_task(name="jobs.sync_ppt.build_priority_pool", time_limit=240, autoretry_for=(), max_retries=0)
def build_priority_pool():
    if not get_settings().ppt_ingestion_enabled:
        return {"status": "disabled"}
    now = datetime.now(UTC)
    key = pool_key(now)
    with SessionLocal() as db:
        existing = db.get(PPTCheckpoint, key)
        if existing is not None and "cards" in existing.payload:
            return {"status": "exists", "key": key}
    redis = get_durable_redis()
    token, lease = uuid.uuid4().hex, PREFIX + ":priority-build"
    if not redis.set(lease, token, nx=True, ex=POOL_LEASE_SECONDS):
        return {"status": "leased"}
    started = time.monotonic()
    try:
        with SessionLocal() as db:
            if db.get_bind().dialect.name == "postgresql":
                db.execute(text(f"SET LOCAL statement_timeout = '{POOL_STATEMENT_TIMEOUT}'"))
            cards = rank_ppt_priority(db, interest_scores(now.timestamp()), 1500)
            checkpoint(db, key, {}).payload = {"cards": cards}
            db.commit()
        logger.info("PPT priority pool built key=%s cards=%s duration_ms=%.1f", key, len(cards),
                    (time.monotonic() - started) * 1000)
        return {"status": "built", "key": key, "cards": len(cards)}
    except Exception as exc:
        logger.exception("PPT priority pool build failed key=%s duration_ms=%.1f error=%s: %s", key,
                         (time.monotonic() - started) * 1000, type(exc).__name__, exc)
        return {"status": "failed", "key": key}
    finally:
        redis.eval(RELEASE, 1, lease, token)


def due_query(now):
    start = now.replace(hour=0, minute=0, second=0, microsecond=0)
    return select(PPTProduct).where(PPTProduct.status == "matched",
        or_(PPTProduct.last_success_at.is_(None), PPTProduct.last_success_at < start),
        or_(PPTProduct.retry_at.is_(None), PPTProduct.retry_at <= now))


def select_product(db, now, lane, priority, backlogs):
    if lane == "priority" and not priority:
        return None
    query = due_query(now)
    if lane == "priority":
        query = query.where(PPTProduct.card_id.in_(priority), PPTProduct.failures == 0)
    elif lane == "retry":
        query = query.where(PPTProduct.failures > 0)
    else:
        query = query.where(PPTProduct.failures == 0)
        if now.hour < 22:
            query = query.where(PPTProduct.card_id.not_in(priority))
        if lane == "graded":
            query = query.where(PPTProduct.segment.in_(("english:cards", "japanese:cards")))
    # Only the segment weights are batch-local. Always recheck eligibility in SQL
    # before spending credits, including during late borrowing across lanes.
    key = (now.date(), now.hour >= 22, lane)
    if key not in backlogs:
        grouped = query.with_only_columns(PPTProduct.segment, func.count()).group_by(PPTProduct.segment)
        backlogs[key] = dict(db.execute(grouped).all())
    counts = backlogs[key]
    if not counts:
        return None
    progress = checkpoint(db, "rotation:" + now.date().isoformat(), {})
    served = dict(progress.payload)
    while counts:
        total = sum(counts.values())
        # Proportional backlog, reserving a 10% floor for each nonempty segment.
        shares = {s: .1 + (1 - .1 * len(counts)) * n / total for s, n in counts.items()}
        segment = min(counts, key=lambda s: (served.get(s, 0) / shares[s], s))
        product = db.scalar(query.where(PPTProduct.segment == segment).order_by(
            PPTProduct.last_success_at.asc().nullsfirst(), PPTProduct.id).limit(1))
        if product is None:
            del counts[segment]
            continue
        counts[segment] -= 1
        if not counts[segment]:
            del counts[segment]
        served[segment] = served.get(segment, 0) + 1
        progress.payload = served
        return product
    return None


@shared_task(name="jobs.sync_ppt.sync_ppt", autoretry_for=(), max_retries=0)
def sync_ppt():
    settings = get_settings()
    if not settings.ppt_ingestion_enabled:
        return {"status": "disabled"}
    redis = get_durable_redis()
    # Skip the database entirely during provider outages or a spent day.
    # The atomic reservation remains authoritative for each request.
    day = int(time.time() // 86400)
    cooldown, spent = redis.mget(PREFIX + ":cooldown", f"{PREFIX}:credits:{day}")
    if cooldown is not None or int(spent or 0) >= settings.ppt_daily_credit_limit:
        return {"status": "complete", "requests_completed": 0,
                "blocked": "cooldown" if cooldown is not None else "daily"}
    token = uuid.uuid4().hex
    lease = PREFIX + ":batch"
    if not redis.set(lease, token, nx=True, ex=240):
        return {"status": "leased"}
    client = None
    completed = 0
    blocked = None
    started = time.monotonic()
    try:
        client = PPTClient()
        backlogs = {}
        with SessionLocal() as db:
            now = datetime.now(UTC)
            # Ranking runs in build_priority_pool; provider work never waits on it.
            priority = current_priority(db, now)
            scheduling = checkpoint(db, "scheduler", {"turn": 0})
            turn = scheduling.payload["turn"]
            db.commit()
            # Priority gets 3/10 slots; rotation gets 5/10, discovery 1/10,
            # retries get 1/10. Extra graded credits attach to rotation requests. Exhausted/empty lanes yield.
            lanes = ("priority", "rotation", "rotation", "priority", "discovery",
                     "rotation", "priority", "rotation", "rotation", "retry")
            for _ in range(settings.ppt_batch_size):
                if time.monotonic() - started > 25:
                    break
                now = datetime.now(UTC)
                lane = lanes[turn % len(lanes)]
                segment = SEGMENTS[(turn // len(lanes)) % 4]
                product_id = None
                try:
                    if lane == "discovery":
                        requested = discovery_step(db, client, segment, now)
                    else:
                        product = select_product(db, now, lane, priority, backlogs)
                        if product is None and now.hour >= 22 and lane != "rotation":
                            lane = "rotation"
                            product = select_product(db, now, lane, priority, backlogs)
                        if product is None:
                            continue
                        product_id = product.id
                        _, kind = product.segment.split(":")
                        bonus_graded = (lane == "rotation" and kind == "cards" and int(redis.get(
                            f"{PREFIX}:lane:{int(now.timestamp() // 86400)}:graded") or 0) < 500)
                        requested = True
                        refresh_product(db, client, product, lane=lane, now=now, bonus_graded=bonus_graded,
                            include_graded=bonus_graded or lane in {"priority", "retry"})
                    db.commit()
                    completed += int(requested)
                except PPTBlocked as exc:
                    db.rollback()
                    blocked = (str(exc), lane)
                    if str(exc) in {"minute", "cooldown", "in_flight", "daily", "paced", "missing_api_key", "utc_rollover"}:
                        break
                except Exception as exc:
                    db.rollback()
                    logger.error("PPT batch failed product=%s lane=%s error=%s: %s", product_id, lane, type(exc).__name__, exc)
                    if isinstance(exc, httpx.HTTPStatusError) and exc.response.status_code in (401, 403, 429):
                        break
                    # Always back off the failing item and save the turn below: selection order
                    # is deterministic, so an unpenalized item would be retried forever.
                    if product_id:
                        product = db.get(PPTProduct, product_id)
                        product.failures += 1
                        product.retry_at = now + timedelta(minutes=min(1440, 15 * 2 ** min(product.failures, 7)))
                        db.commit()
                    elif lane == "discovery":
                        cursor = checkpoint(db, "discover:" + segment, {"set": 0, "offset": 0})
                        pos = dict(cursor.payload)
                        pos["failures"] = pos.get("failures", 0) + 1
                        # Outages are not the set's fault; allow more attempts before moving on.
                        outage = isinstance(exc, (httpx.TransportError, OperationalError)) or (
                            isinstance(exc, httpx.HTTPStatusError) and exc.response.is_server_error)
                        if pos["failures"] >= (10 if outage else 3) and "order" in pos:
                            logger.error("PPT discovery skipped set segment=%s index=%s after %s failures",
                                         segment, pos["set"], pos["failures"])
                            pos.update(set=pos["set"] + 1, offset=0, failures=0)
                        cursor.payload = pos
                        db.commit()
                    break
                finally:
                    turn += 1
            scheduling = db.get(PPTCheckpoint, "scheduler")
            scheduling.payload = {"turn": turn}
            db.commit()
        if blocked:
            logger.info("PPT batch yielded reason=%s lane=%s completed=%s", blocked[0], blocked[1], completed)
        return {"status": "complete", "requests_completed": completed, "blocked": blocked[0] if blocked else None}
    finally:
        try:
            if client is not None:
                client.close()
        finally:
            redis.eval(RELEASE, 1, lease, token)


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    print(sync_ppt())
