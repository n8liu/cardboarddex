#!/usr/bin/env bash
# Invoked over SSH after a complete release has been uploaded.
set -euo pipefail
: "${1:?Release directory required}"
release=$(realpath "$1")
[[ "$release" == /opt/cardboarddex/releases/* ]] || { echo 'Invalid release path' >&2; exit 1; }
exec 9>/opt/cardboarddex/deploy.lock
# Stored-data maintenance takes this same lock in shared mode. Give its short
# refresh time to finish; never bypass a real deployment or unlink the lock file.
echo 'Waiting up to 120 seconds for deployment/maintenance lock...'
flock -w 120 9 || {
  echo 'Could not acquire deployment/maintenance lock within 120 seconds; no services changed.' >&2
  echo 'Inspect: sudo lslocks -o PID,COMMAND,MODE,PATH; systemctl status cardboarddex-live-stats.service' >&2
  exit 1
}
# Explicit unlock also releases this open-file-description lock if a child
# inherited FD 9. Install before setup so early failures release it too.
trap 'flock -u 9' EXIT
export APP_ENV_FILE=/etc/cardboarddex/app.env
export BACKEND_IMAGE
BACKEND_IMAGE=$(cat "$release/image.txt")
[[ "$BACKEND_IMAGE" =~ @sha256:[a-f0-9]{64}$ ]] || { echo 'Require an immutable image digest' >&2; exit 1; }
compose=(docker compose -p app --env-file "$APP_ENV_FILE" -f "$release/docker-compose.prod.yml")
"${compose[@]}" config --quiet
mkdir -p /opt/cardboarddex/images
sudo -n bash "$release/scripts/lightsail/install_zram.sh"
old=$(readlink -f /opt/cardboarddex/current || true)
pause_file=/opt/cardboarddex/ingestion.paused
ingestion_paused=false
ingestion_started=false
# A pause observed at any point holds for the rest of this release, including
# rollback. Omitting an already-started service from compose up won't stop it.
check_pause() {
  [[ ! -e "$pause_file" ]] || ingestion_paused=true
  if [[ "$ingestion_paused" == true && "$ingestion_started" == true ]]; then
    # Match the monitor's bounded shutdown, stopping dispatch first.
    local failed=false
    "${compose[@]}" stop -t 5 celery-beat || failed=true
    "${compose[@]}" stop -t 20 celery-worker || failed=true
    if [[ "$failed" == true ]]; then
      echo 'Failed to stop paused ingestion' >&2
      return 1
    fi
    ingestion_started=false
  fi
}
check_pause
# Roll back application configuration only: no schema changes run here.
rollback() {
  status=$?
  if (( status != 0 )) && [[ -n "$old" && -f "$old/image.txt" ]]; then
    echo 'Deployment failed; restoring previous release' >&2
    BACKEND_IMAGE=$(cat "$old/image.txt")
    export BACKEND_IMAGE
    compose=(docker compose -p app --env-file "$APP_ENV_FILE" -f "$old/docker-compose.prod.yml")
    restore_services=(postgres redis redis-cache backend cloudflared)
    check_pause || true
    if [[ "$ingestion_paused" == false ]]; then
      restore_services+=(celery-worker celery-beat)
      ingestion_started=true
    fi
    "${compose[@]}" up -d --remove-orphans "${restore_services[@]}" || true
  fi
  check_pause || true
  flock -u 9 || echo 'Warning: failed to explicitly release deployment lock' >&2
  exit "$status"
}
trap rollback EXIT
"${compose[@]}" stop celery-beat
"${compose[@]}" stop -t 3600 celery-worker
# Image downloads and the schema-check process need headroom on the 1 GB host.
# Keep the API serving while ingestion drains; restore it on any later failure.
COMPOSE_PARALLEL_LIMIT=1 "${compose[@]}" pull
[[ $(docker image inspect "$BACKEND_IMAGE" --format '{{.Architecture}}') == amd64 ]]
"${compose[@]}" run --rm --no-deps backend python -m jobs.check_revision
"${compose[@]}" up -d --wait --wait-timeout 180 postgres redis redis-cache backend
# Seed the worker-published Trending snapshot in the worker's memory budget (never
# docker exec in the API). Non-fatal: public smoke tests report a missing snapshot.
"${compose[@]}" run --rm --no-deps -T celery-worker python -m jobs.refresh_trending </dev/null \
  || echo 'Warning: Trending snapshot seed failed; /cards/trending returns 503 until a refresh succeeds' >&2
# Snapshot seeds are never fatal: a release that repairs a failing publisher must be
# able to ship. Missing snapshots return a fast 503, and the CI live tests report them.
"${compose[@]}" run --rm --no-deps -T celery-worker python -m jobs.refresh_live_stats </dev/null \
  || echo 'Warning: Live Comps totals seed failed; homepage counters return 503 until a refresh succeeds' >&2
# The overview snapshot reuses the Live Comps totals published above.
"${compose[@]}" run --rm --no-deps -T celery-worker python -m jobs.refresh_market_snapshots </dev/null \
  || echo 'Warning: market snapshot seed failed; Beat rebuilds missing snapshots within 15 minutes' >&2
# Check the origin before resuming ingestion, even if the edge has a copy.
probe=(curl -fsS --connect-timeout 5 --max-time 15)
"${probe[@]}" http://127.0.0.1:8000/home/overview > /dev/null \
  || echo 'Warning: /home/overview is unavailable; check the snapshot seed logs above' >&2
check_pause
if [[ "$ingestion_paused" == false ]]; then
  "${compose[@]}" run --rm --no-deps --user 0 celery-beat chown -R 1001:1001 /beat
  check_pause
fi
if [[ "$ingestion_paused" == false ]]; then
  ingestion_started=true
  "${compose[@]}" up -d celery-worker
  for attempt in {1..12}; do
    check_pause
    # Ping from the idle Beat budget, not a second Python in the live worker.
    if [[ "$ingestion_paused" == true ]] || \
        "${compose[@]}" run --rm --no-deps -T celery-beat celery -A app.celery_app inspect ping --timeout=5; then
      break
    fi
    (( attempt < 12 )) || exit 1
    sleep 5
  done
fi
ready=("${probe[@]}" --retry 5 --retry-delay 3 --retry-max-time 60)
"${ready[@]}" http://127.0.0.1:8000/ready
"${compose[@]}" up -d cloudflared
check_pause
if [[ "$ingestion_paused" == false ]]; then
  "${compose[@]}" up -d celery-beat
  check_pause
  if [[ "$ingestion_paused" == false ]]; then
    [[ $("${compose[@]}" ps --status running -q celery-beat | wc -l) -eq 1 ]]
  fi
fi
actual=$(docker inspect --format '{{.Image}}' "$("${compose[@]}" ps -q backend)")
[[ "$actual" == "$(docker image inspect --format '{{.Id}}' "$BACKEND_IMAGE")" ]]
"${ready[@]}" https://api.cardboarddex.app/ready
"${probe[@]}" --get --data-urlencode q=pikachu --data-urlencode limit=1 https://api.cardboarddex.app/cards/search > /dev/null
"${probe[@]}" https://api.cardboarddex.app/cards/live-updates/stats > /dev/null \
  || echo 'Warning: Live Comps totals are unavailable; check the snapshot seed logs above' >&2
# Releases run as the SSH deployment user; system services require root.
# Keep failures visible rather than declaring success with backups disabled.
sudo -n bash "$release/scripts/lightsail/install_host_ops.sh" "$release"
sudo -n systemctl enable --now cardboarddex-backup.timer
systemctl is-active --quiet cardboarddex-backup.timer
check_pause
if [[ "$ingestion_paused" == true ]]; then
  echo "Ingestion remains paused by $pause_file"
fi
if [[ -n "$old" && "$old" != "$release" ]]; then
  ln -sfn "$old" /opt/cardboarddex/previous
fi
ln -sfn "$release" /opt/cardboarddex/current
trap 'flock -u 9' EXIT
echo 'Verified deployment completed'
