#!/usr/bin/env bash
# Stored-data maintenance only; never starts Celery or provider ingestion.
set -euo pipefail
exec 9>/opt/cardboarddex/deploy.lock
flock -sn 9 || exit 0
[[ -e /opt/cardboarddex/ingestion.paused ]] || exit 0
# Only one maintenance container at a time on the memory-constrained host.
exec 8>/opt/cardboarddex/maintenance.lock
flock -n 8 || exit 0
release=$(readlink -f /opt/cardboarddex/current)
[[ "$release" == /opt/cardboarddex/releases/* ]]
export APP_ENV_FILE=/etc/cardboarddex/app.env
export BACKEND_IMAGE
BACKEND_IMAGE=$(cat "$release/image.txt")
[[ "$BACKEND_IMAGE" =~ @sha256:[a-f0-9]{64}$ ]]
compose=(docker compose -p app --env-file "$APP_ENV_FILE" -f "$release/docker-compose.prod.yml")
# The monitor writes the marker before draining Celery. A failed query must fail closed.
active=$("${compose[@]}" ps -q celery-worker celery-beat)
if [[ -n "$active" ]]; then
  echo 'Skipping paused maintenance: Celery worker or Beat is still active.'
  exit 0
fi
container=cardboarddex-market-snapshots-refresh
cleanup() { docker rm -f "$container" >/dev/null 2>&1 || true; }
trap cleanup EXIT
trap 'exit 143' TERM
trap 'exit 130' INT
# Use the worker service's independent memory budget, not docker exec in the API.
"${compose[@]}" run --rm --no-deps -T --name "$container" celery-worker \
  python -m jobs.refresh_market_snapshots </dev/null
