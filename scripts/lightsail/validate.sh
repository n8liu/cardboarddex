#!/usr/bin/env bash
set -euo pipefail
repo=$(cd "$(dirname "$0")/../.." && pwd)
cd "$repo"
for script in scripts/*.sh scripts/lightsail/*.sh scripts/images/*.sh; do bash -n "$script"; done
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
cp deploy/lightsail/.env.example "$stage/app.env"
export APP_ENV_FILE="$stage/app.env" DATA_VOLUME=validation-only POSTGRES_PASSWORD=validation-only TUNNEL_TOKEN=validation-only
export BACKEND_IMAGE=example.invalid/backend@sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
export POSTGRES_IMAGE=example.invalid/postgres@sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
export REDIS_IMAGE=example.invalid/redis@sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
export CLOUDFLARED_IMAGE=example.invalid/cloudflared@sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
docker compose --env-file "$stage/app.env" -f docker-compose.prod.yml config --quiet
# Check the rendered service limits after YAML merges, not just the source defaults.
docker compose --env-file "$stage/app.env" -f docker-compose.prod.yml config --format json > "$stage/compose.json"
python3 - "$stage/compose.json" <<'PY'
import json
import sys

with open(sys.argv[1]) as config:
    services = json.load(config)["services"]
for name, ram, total in (("backend", 160, 224), ("celery-worker", 192, 256), ("celery-beat", 128, 160)):
    service = services[name]
    memory = int(service.get("mem_limit", 0))
    swap = int(service.get("memswap_limit", 0))
    if not (0 < memory <= ram * 2**20 and memory <= swap <= total * 2**20):
        raise SystemExit(f"{name}: missing or unsafe Lightsail RAM/swap limits")
if int(services["celery-beat"]["mem_limit"]) < 128 * 2**20:
    raise SystemExit("celery-beat: 64 MiB was OOM-killed on 2026-10-29; keep 128 MiB")
if not services["backend"]["environment"].get("ANALYTICS_TRUSTED_PROXY_CIDRS"):
    raise SystemExit("backend: without trusted proxies all visitors share one rate limit")
if "--concurrency=1" not in services["celery-worker"]["command"]:
    raise SystemExit("Lightsail requires a single ingestion worker process")
for flag in ("MARKET_SNAPSHOTS_ON_DEMAND_FALLBACK", "TRENDING_ON_DEMAND_FALLBACK"):
    if services["backend"]["environment"].get(flag) != "false":
        raise SystemExit(f"Public snapshot rebuilds must be disabled: {flag}")
PY
# Both existing IPv4 deployments and the opt-in IPv6 configuration must parse.
DOCKER_ENABLE_IPV6=true TUNNEL_EDGE_IP_VERSION=6 docker compose --env-file "$stage/app.env" -f docker-compose.prod.yml config --quiet
# A missing production password must fail before any service is started.
if POSTGRES_PASSWORD='' docker compose --env-file "$stage/app.env" -f docker-compose.prod.yml config --quiet 2> "$stage/error"; then
  echo 'Compose accepted a missing database password' >&2
  exit 1
fi
grep -q POSTGRES_PASSWORD "$stage/error"
