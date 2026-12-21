#!/usr/bin/env bash
# Used only by the trusted main-branch image workflow. Never logs credentials.
set -euo pipefail
: "${LIGHTSAIL_HOST:?}" "${LIGHTSAIL_SSM_TARGET:?}" "${KEY_PATH:?}" "${KNOWN_HOSTS_FILE:?}"
[[ "$LIGHTSAIL_HOST" =~ ^[a-zA-Z0-9.:-]+$ ]]
[[ "$LIGHTSAIL_SSM_TARGET" =~ ^mi-[a-f0-9]{17}$ ]]
ssh_args=(-i "$KEY_PATH" -o BatchMode=yes -o StrictHostKeyChecking=yes
  -o "UserKnownHostsFile=$KNOWN_HOSTS_FILE" -o ConnectTimeout=60
  -o ServerAliveInterval=15 -o ServerAliveCountMax=3
  -o "ProxyCommand=aws ssm start-session --region us-west-2 --target $LIGHTSAIL_SSM_TARGET --document-name AWS-StartSSHSession --parameters portNumber=%p --reason image-sync")
remote="ubuntu@$LIGHTSAIL_HOST"
case "${1:-}" in
  export)
    # Read only existing backend state in the worker's memory budget; export closes before runner transfers start.
    ssh "${ssh_args[@]}" "$remote" 'release=$(readlink -f /opt/cardboarddex/current) && APP_ENV_FILE=/etc/cardboarddex/app.env BACKEND_IMAGE=$(cat "$release/image.txt") flock -s -w 120 /opt/cardboarddex/deploy.lock docker compose -p app --env-file /etc/cardboarddex/app.env -f "$release/docker-compose.prod.yml" run --rm --no-deps -T celery-worker python -m jobs.export_image_catalog </dev/null'
    ;;
  publish)
    # Same lock as deployments; stdin contains JSON only, never shell input.
    ssh "${ssh_args[@]}" "$remote" 'cat > /opt/cardboarddex/publish_image_manifest.py.tmp && mv /opt/cardboarddex/publish_image_manifest.py.tmp /opt/cardboarddex/publish_image_manifest.py' < backend/jobs/publish_image_manifest.py
    ssh "${ssh_args[@]}" "$remote" 'flock -w 120 /opt/cardboarddex/deploy.lock python3 /opt/cardboarddex/publish_image_manifest.py /opt/cardboarddex/images' < manifest.json
    ;;
  *) echo 'Usage: remote.sh export|publish' >&2; exit 2 ;;
esac
