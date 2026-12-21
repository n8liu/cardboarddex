#!/usr/bin/env python3
"""Root systemd monitor: persist evidence and pause ingestion on instability."""
import fcntl
import json
import logging
import os
from pathlib import Path
import subprocess
import time

ROOT = Path('/var/lib/cardboarddex/ingestion-monitor')
PAUSE = Path('/opt/cardboarddex/ingestion.paused')
DEPLOY_LOCK = Path('/opt/cardboarddex/deploy.lock')
NAMES = ('backend', 'postgres', 'redis', 'redis-cache', 'cloudflared', 'celery-worker', 'celery-beat')
IOWAIT_LIMIT_PCT = 25
IOWAIT_SECONDS = 900
SAMPLE_FAILURE_LIMIT = 3


def run(args):
    result = subprocess.run(args, capture_output=True, text=True, timeout=30)
    if result.returncode:
        raise RuntimeError(f'{args[0]} failed exit={result.returncode}: {result.stderr.strip()}')
    return result.stdout


def regression(previous, sample):
    """Pure threshold evaluation, with sustained pressure and failure hysteresis."""
    reasons = []
    old = previous.get('containers', {})
    for name, current in sample['containers'].items():
        before = old.get(name, {})
        if not current['running'] or current['oom'] or current['oom_kill'] > before.get('oom_kill', 0):
            reasons.append(f'{name}: stopped or OOM')
        if current['restarts'] > before.get('restarts', current['restarts']):
            reasons.append(f'{name}: restarted')
    failures = previous.get('api_failures', 0) + 1 if not sample['api_ready'] else 0
    sample['api_failures'] = failures
    if failures >= 3: reasons.append('API failed three consecutive probes')
    pressure = sample['available_mib'] < 150 or sample['swap_in_mib_s'] > 1
    since = previous.get('pressure_since') or sample['at'] if pressure else None
    sample['pressure_since'] = since
    if since is not None and sample['at'] - since >= 300:
        reasons.append('Memory/swap pressure persisted for five minutes')
    # I/O wait alone slows the host without endangering it; normal load here is 9-15%.
    slow = sample['iowait_pct'] > IOWAIT_LIMIT_PCT
    io_since = previous.get('iowait_since') or sample['at'] if slow else None
    sample['iowait_since'] = io_since
    if io_since is not None and sample['at'] - io_since >= IOWAIT_SECONDS:
        reasons.append(f'I/O wait above {IOWAIT_LIMIT_PCT}% for fifteen minutes')
    if sample['backup_age_seconds'] is None or sample['backup_age_seconds'] > 23400:
        reasons.append('No completed backup within 6.5 hours')
    return reasons


def sample(previous):
    now = time.time()
    memory = {line.split(':')[0]: int(line.split()[1]) for line in Path('/proc/meminfo').read_text().splitlines()}
    vm = {line.split()[0]: int(line.split()[1]) for line in Path('/proc/vmstat').read_text().splitlines()}
    cpu = [int(x) for x in Path('/proc/stat').read_text().splitlines()[0].split()[1:9]]
    elapsed = max(1, now - previous.get('at', now))
    delta_cpu = max(1, sum(cpu) - sum(previous.get('cpu_ticks', cpu)))
    result = {'at': now, 'available_mib': memory['MemAvailable'] / 1024,
              'swap_in_pages': vm['pswpin'], 'cpu_ticks': cpu,
              'swap_in_mib_s': max(0, vm['pswpin'] - previous.get('swap_in_pages', vm['pswpin'])) * os.sysconf('SC_PAGE_SIZE') / elapsed / 1048576,
              'iowait_pct': max(0, cpu[4] - previous.get('cpu_ticks', cpu)[4]) / delta_cpu * 100,
              'containers': {}}
    for name in NAMES:
        container = f'app-{name}-1'
        obj = json.loads(run(['docker', 'inspect', '--format', '{{json .}}', container]))
        state = obj['State']
        events = Path(f"/sys/fs/cgroup/system.slice/docker-{obj['Id']}.scope/memory.events")
        counts = dict(line.split() for line in events.read_text().splitlines()) if events.exists() else {}
        result['containers'][name] = {'running': state['Running'], 'oom': state['OOMKilled'],
                                     'oom_kill': int(counts.get('oom_kill', 0)), 'restarts': obj['RestartCount']}
    probe = subprocess.run(['curl', '-fsS', '--max-time', '10', 'http://127.0.0.1:8000/ready'], capture_output=True)
    result['api_ready'] = probe.returncode == 0
    if probe.returncode:
        logging.error('API probe failed exit=%s error=%s', probe.returncode, probe.stderr.decode(errors='replace'))
    backups = list(Path('/var/backups/cardboarddex').glob('*/manifest.json'))
    result['backup_age_seconds'] = now - max(p.stat().st_mtime for p in backups) if backups else None
    keys = ['cardboarddex:passive:v2:cycle', 'cardboarddex:passive:v2:ebay']
    values = run(['docker', 'exec', 'app-redis-1', 'redis-cli', '--raw', 'MGET', *keys]).splitlines()
    if len(values) >= 2 and all(values[:2]):
        cycle, *states = [json.loads(value) for value in values[:2]]
        result['coverage'] = {}
        for provider, progress in zip(('ebay',), states):
            checked = sum(progress['checked'].get(cid, 0) >= cycle['starts'] for cid in cycle['members'])
            result['coverage'][provider] = {'checked': checked, 'pool': len(cycle['members']),
                'deadline': cycle['ends'], 'overdue': len(cycle['members']) - checked if now >= cycle['ends'] else 0,
                'last_success': progress['last_success'], 'cursor': progress['cursor'],
                'catalog_advances': progress['catalog_advances'], 'retry_count': len(progress['retries'])}
        result['previous_cycles'] = cycle.get('history', [])[-2:]
    day = int(now // 86400)
    quota_keys = [f'cardboarddex:{p}:{kind}:{day}' for p in ('ebay',) for kind in ('requests', 'scheduled_requests')]
    quota_keys += [f'cardboarddex:ppt:v1:credits:{day}',
                   *[f'cardboarddex:ppt:v1:lane:{day}:{lane}' for lane in ('priority', 'rotation', 'graded', 'discovery', 'retry')]]
    quota_values = run(['docker', 'exec', 'app-redis-1', 'redis-cli', '--raw', 'MGET', *quota_keys]).splitlines()
    result['quota'] = {key: int(value or 0) for key, value in zip(quota_keys, quota_values)}
    health = run(['docker', 'exec', 'app-redis-1', 'redis-cli', '--raw', 'GET', 'cardboarddex:ppt:health:v1']).strip()
    result['ppt'] = json.loads(health) if health else {'status': 'report_unavailable'}
    return result


def main():
    os.umask(0o077)
    ROOT.mkdir(parents=True, exist_ok=True)
    with open(DEPLOY_LOCK, 'a') as lock:
        try:
            fcntl.flock(lock, fcntl.LOCK_SH | fcntl.LOCK_NB)
        except BlockingIOError:
            logging.info('Deployment in progress; skipping ingestion sample')
            return
        observe(ROOT / 'latest.json')


def save(path, state):
    temp = path.with_suffix('.tmp')
    temp.write_text(json.dumps(state, indent=2))
    temp.replace(path)


def stop_ingestion():
    """Attempt every step even if Docker is struggling; True only when all succeed."""
    stopped = True
    # Stop new dispatch first. Request graceful worker termination with a bounded
    # wait; a stuck provider must not prevent the memory protection action.
    for args in (['docker', 'update', '--restart', 'no', 'app-celery-beat-1', 'app-celery-worker-1'],
                 ['docker', 'stop', '-t', '5', 'app-celery-beat-1'],
                 ['docker', 'stop', '-t', '20', 'app-celery-worker-1']):
        try:
            run(args)
        except (OSError, RuntimeError, subprocess.SubprocessError) as exc:
            stopped = False
            logging.error('Pause step failed command=%s error=%s: %s', args[1], type(exc).__name__, exc)
    return stopped


def pause(path, state, reasons):
    """Record the intent first: systemd may kill this unit while Docker is stalled."""
    save(path, {**state, 'stop_pending': True})
    PAUSE.touch()
    logging.error('Ingestion paused for regression: %s', json.dumps(reasons))
    state['stop_pending'] = not stop_ingestion()


def observe(path):
    previous = json.loads(path.read_text()) if path.exists() else {}
    if PAUSE.exists():
        # Only finish a pause this monitor started; an operator's marker is left alone.
        if previous.get('stop_pending') and stop_ingestion():
            previous = {key: value for key, value in previous.items() if key != 'stop_pending'}
            save(path, previous)
        if previous.get('paused') is not True and not previous.get('stop_pending'):
            # Drop hysteresis and observation state so a resume starts fresh windows.
            save(path, {'paused': True, 'containers': previous.get('containers', {})})
        logging.info('Ingestion paused; monitor will not start services')
        return
    try:
        current = sample(previous)
    except Exception as exc:
        # A host too stalled to answer Docker is exactly when ingestion must stop.
        failures = previous.get('sample_failures', 0) + 1
        logging.exception('Health sample failed count=%s error=%s: %s', failures, type(exc).__name__, exc)
        state = {**previous, 'sample_failures': failures}
        if failures >= SAMPLE_FAILURE_LIMIT:
            pause(path, state, [f'Health sampling failed {failures} consecutive times'])
        save(path, state)
        raise
    current['observation_started'] = previous.get('observation_started', current['at'])
    current['observe_until'] = current['observation_started'] + 48 * 3600
    reasons = regression(previous, current)
    current['regressions'] = reasons
    if reasons:
        pause(path, current, reasons)
    save(path, current)
    # Journald retains timestamped samples; latest.json is the operator checkpoint.
    logging.info('ingestion_health %s', json.dumps(current, sort_keys=True))


if __name__ == '__main__':
    logging.basicConfig(level=logging.INFO, format='%(asctime)s %(levelname)s %(message)s')
    try:
        main()
    except Exception:
        logging.exception('Ingestion health monitor failed')
        raise SystemExit(1)
