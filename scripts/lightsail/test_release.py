"""Run the release orchestration against disposable paths and fake host services."""
import json
import os
from pathlib import Path
import subprocess
import sys

import pytest


LOCAL_READY = 'http://127.0.0.1:8000/ready'
HOME = 'http://127.0.0.1:8000/home/overview'
PUBLIC_READY = 'https://api.cardboarddex.app/ready'
SEARCH = 'https://api.cardboarddex.app/cards/search'
STATS = 'https://api.cardboarddex.app/cards/live-updates/stats'


def run_release(tmp_path, release_failure='', paused=False, pause_at=''):
    root = tmp_path / 'cardboarddex'
    old = root / 'releases' / ('a' * 40)
    new = root / 'releases' / ('b' * 40)
    for release in (old, new):
        release.mkdir(parents=True)
        (release / 'image.txt').write_text('example.invalid/backend@sha256:' + 'c' * 64)
    (root / 'current').symlink_to(old)
    if paused:
        (root / 'ingestion.paused').touch()
    # Only relocate the absolute production directory; execute the real flow.
    script = tmp_path / 'release.sh'
    script.write_text(Path(__file__).with_name('release.sh').read_text().replace(
        '/opt/cardboarddex', str(root),
    ))
    events = tmp_path / 'events.jsonl'
    bin_dir = tmp_path / 'bin'
    bin_dir.mkdir()
    mock = f'#!{sys.executable}\n' + '''
import json
import os
from pathlib import Path
import sys
command = Path(sys.argv[0]).name
args = sys.argv[1:]
with Path(os.environ['EVENTS']).open('a') as f:
    f.write(json.dumps([command, *args]) + '\\n')
if args[-1] == os.environ['PAUSE_AT']:
    Path(os.environ['PAUSE_FILE']).touch()
if command == 'docker':
    if args[-1] == 'pull':
        assert os.environ['COMPOSE_PARALLEL_LIMIT'] == '1'
        if os.environ['RELEASE_FAILURE'] == 'pull':
            raise SystemExit(1)
    elif args[-1] == 'jobs.refresh_live_stats' and os.environ['RELEASE_FAILURE'] == args[-1]:
        raise SystemExit(1)
    elif 'ping' in args and os.environ['RELEASE_FAILURE'] == 'ping':
        raise SystemExit(1)
    elif args[:2] == ['image', 'inspect']:
        print('amd64' if '{{.Architecture}}' in args else 'sha256:runtime')
    elif args[0] == 'inspect':
        print('sha256:runtime')
    elif 'ps' in args:
        print('beat' if args[-1] == 'celery-beat' else 'backend')
elif command == 'curl':
    if os.environ['RELEASE_FAILURE'] == args[-1]:
        raise SystemExit(28)
elif command == 'flock':
    if args == ['-w', '120', '9'] and os.environ['RELEASE_FAILURE'] == 'lock':
        raise SystemExit(1)
elif command == 'sudo':
    if args[:2] == ['-n', 'bash'] and args[-1].endswith('/scripts/lightsail/install_zram.sh'):
        raise SystemExit(0)
    if args[:2] == ['-n', 'bash'] and args[2].endswith('/scripts/lightsail/install_host_ops.sh'):
        assert args[3] == str(Path(args[2]).parents[2])
        raise SystemExit(0)
    assert args == ['-n', 'systemctl', 'enable', '--now', 'cardboarddex-backup.timer']
    if os.environ['RELEASE_FAILURE'] == 'enable':
        print('sudo: a password is required', file=sys.stderr)
        raise SystemExit(1)
elif command == 'systemctl':
    assert args == ['is-active', '--quiet', 'cardboarddex-backup.timer']
    if os.environ['RELEASE_FAILURE'] == 'inactive':
        raise SystemExit(3)
'''
    for name in ('docker', 'curl', 'flock', 'sudo', 'systemctl', 'sleep'):
        path = bin_dir / name
        path.write_text(mock)
        path.chmod(0o755)
    result = subprocess.run(
        ['bash', str(script), str(new)], capture_output=True, text=True, timeout=15,
        env={**os.environ, 'PATH': str(bin_dir) + os.pathsep + os.environ['PATH'],
             'EVENTS': str(events), 'RELEASE_FAILURE': release_failure,
             'PAUSE_AT': pause_at, 'PAUSE_FILE': str(root / 'ingestion.paused')},
    )
    calls = [json.loads(line) for line in events.read_text().splitlines()]
    assert calls[0] == ['flock', '-w', '120', '9']
    if release_failure != 'lock':
        assert calls[-1] == ['flock', '-u', '9']
    return root, old, new, result, calls


@pytest.mark.parametrize('release_failure', ['', 'enable', 'inactive', 'pull', 'lock'])
@pytest.mark.parametrize('paused', [False, True])
def test_release_and_rollback(tmp_path, release_failure, paused):
    root, old, new, result, calls = run_release(tmp_path, release_failure, paused)
    if release_failure == 'lock':
        assert result.returncode != 0
        assert 'deployment/maintenance lock within 120 seconds' in result.stderr
        assert 'no services changed' in result.stderr
        assert (root / 'current').resolve() == old
        assert calls == [['flock', '-w', '120', '9']]
        return
    stopped = next(i for i, call in enumerate(calls) if call[-4:] == ['stop', '-t', '3600', 'celery-worker'])
    pulled = next(i for i, call in enumerate(calls) if call[-1] == 'pull')
    assert stopped < pulled
    if release_failure != 'pull':
        # Trending is seeded in an isolated worker-budget container, never in the API.
        seed = next(call for call in calls if call[-3:] == ['python', '-m', 'jobs.refresh_trending'])
        assert 'run' in seed and 'celery-worker' in seed and 'exec' not in seed
        stats = next(c for c in calls if c[-3:] == ['python', '-m', 'jobs.refresh_live_stats'])
        assert 'run' in stats and '--no-deps' in stats and 'celery-worker' in stats and 'exec' not in stats
        snapshots = next(c for c in calls if c[-3:] == ['python', '-m', 'jobs.refresh_market_snapshots'])
        assert 'run' in snapshots and 'celery-worker' in snapshots and 'exec' not in snapshots
        home = next(c for c in calls if c[0] == 'curl' and c[-1] == HOME)
        assert calls.index(stats) < calls.index(snapshots) < calls.index(home)
    if paused:
        assert (root / 'ingestion.paused').exists()
        assert not any('up' in call and 'celery-worker' in call for call in calls)
        assert not any('up' in call and 'celery-beat' in call for call in calls)
        assert not any('ping' in call for call in calls)
        if release_failure:
            rollback = next(call for call in calls if str(old / 'docker-compose.prod.yml') in call and 'up' in call)
            assert rollback[-5:] == ['postgres', 'redis', 'redis-cache', 'backend', 'cloudflared']
    if release_failure:
        assert result.returncode != 0
        assert (root / 'current').resolve() == old
        assert 'Deployment failed; restoring previous release' in result.stderr
        assert 'Verified deployment completed' not in result.stdout
        assert any(str(old / 'docker-compose.prod.yml') in call and 'up' in call for call in calls)
        if release_failure == 'enable':
            assert 'sudo: a password is required' in result.stderr
    else:
        assert result.returncode == 0, result.stderr
        assert (root / 'current').resolve() == new
        assert (root / 'previous').resolve() == old
        assert 'Verified deployment completed' in result.stdout
        assert any(c[0] == 'curl' and c[-1] == STATS for c in calls)
        if not paused:
            worker = next(i for i, c in enumerate(calls) if c[-3:] == ['up', '-d', 'celery-worker'])
            ping = next(i for i, c in enumerate(calls) if 'ping' in c)
            beat = next(i for i, c in enumerate(calls) if c[-3:] == ['up', '-d', 'celery-beat'])
            assert calls.index(home) < worker < ping < beat
            assert 'run' in calls[ping] and 'celery-beat' in calls[ping] and 'exec' not in calls[ping]


@pytest.mark.parametrize('pause_at, failure', [
    ('pull', 'pull'),       # Rollback must not restart the old ingestion services.
    ('/beat', ''),          # Pause during volume setup, just before worker startup.
    (LOCAL_READY, ''),      # Worker running, Beat not yet started.
    (PUBLIC_READY, 'enable'),  # Both started before a late failure.
    (SEARCH, ''),           # Both started, release can still finish paused.
])
def test_release_honors_mid_deploy_pause(tmp_path, pause_at, failure):
    root, old, new, result, calls = run_release(tmp_path, failure, pause_at=pause_at)
    assert (root / 'ingestion.paused').exists()
    assert (root / 'current').resolve() == (old if failure else new)
    assert (result.returncode != 0) == bool(failure), result.stderr
    after_pause = calls[next(i for i, c in enumerate(calls) if c[-1] == pause_at) + 1:]
    assert not any('up' in c and ('celery-worker' in c or 'celery-beat' in c) for c in after_pause)
    if pause_at in (LOCAL_READY, PUBLIC_READY, SEARCH):
        stops = [c[-1] for c in after_pause if 'stop' in c]
        assert stops == ['celery-beat', 'celery-worker']
    if failure:
        assert any(str(old / 'docker-compose.prod.yml') in c and 'up' in c and 'backend' in c
                   for c in after_pause)
    else:
        assert 'Ingestion remains paused' in result.stdout


@pytest.mark.parametrize('failure', ['jobs.refresh_live_stats', HOME, STATS])
def test_missing_snapshot_warns_without_blocking_the_release(tmp_path, failure):
    """Production already lacks these totals; a fatal check would block the release that repairs them."""
    root, old, new, result, calls = run_release(tmp_path, failure)
    assert result.returncode == 0, result.stderr
    assert (root / 'current').resolve() == new
    assert 'Warning: ' in result.stderr


@pytest.mark.parametrize('failure', ['ping', LOCAL_READY, PUBLIC_READY, SEARCH])
def test_release_rolls_back_on_unresponsive_worker_or_api(tmp_path, failure):
    root, old, new, result, calls = run_release(tmp_path, failure)
    assert result.returncode == (1 if failure == 'ping' else 28), result.stderr
    assert (root / 'current').resolve() == old
    rollback = next(c for c in calls if str(old / 'docker-compose.prod.yml') in c and 'up' in c)
    assert 'backend' in rollback and 'celery-worker' in rollback and 'celery-beat' in rollback
    if failure == 'ping':
        assert not any(str(new / 'docker-compose.prod.yml') in c and 'up' in c and 'celery-beat' in c
                       for c in calls)
    else:
        probe = next(c for c in calls if c[0] == 'curl' and c[-1] == failure)
        assert 0 < int(probe[probe.index('--connect-timeout') + 1]) <= 15
        assert 0 < int(probe[probe.index('--max-time') + 1]) <= 15
        if '--retry' in probe:
            assert int(probe[probe.index('--retry-max-time') + 1]) > 0


def test_release_waits_for_shared_maintenance_lock(tmp_path):
    """Exercise real advisory locking, not just mocked flock exit codes."""
    import fcntl
    import time
    root = tmp_path / 'cardboarddex'
    release = root / 'releases' / ('a' * 40)
    release.mkdir(parents=True)
    lock = root / 'deploy.lock'
    attempted = tmp_path / 'attempted'
    bin_dir = tmp_path / 'bin'
    bin_dir.mkdir()
    shim = bin_dir / 'flock'
    shim.write_text(f'#!{sys.executable}\n' + '''
import fcntl, os, sys
from pathlib import Path
fd = int(sys.argv[-1])
if sys.argv[1] == '-u':
    fcntl.flock(fd, fcntl.LOCK_UN)
else:
    assert sys.argv[1:3] == ['-w', '120']
    Path(os.environ['ATTEMPTED']).touch()
    fcntl.flock(fd, fcntl.LOCK_EX)
''')
    shim.chmod(0o755)
    prefix = Path(__file__).with_name('release.sh').read_text().split('export APP_ENV_FILE', 1)[0]
    script = tmp_path / 'locking.sh'
    script.write_text(prefix.replace('/opt/cardboarddex', str(root)) + "echo acquired\n")
    with lock.open('w') as holder:
        fcntl.flock(holder, fcntl.LOCK_SH)
        process = subprocess.Popen(['bash', str(script), str(release)], stdout=subprocess.PIPE,
            stderr=subprocess.PIPE, text=True, env={**os.environ, 'ATTEMPTED': str(attempted),
            'PATH': str(bin_dir) + os.pathsep + os.environ['PATH']})
        try:
            deadline = time.monotonic() + 3
            while not attempted.exists() and time.monotonic() < deadline:
                time.sleep(.01)
            assert attempted.exists()
            assert process.poll() is None  # A refresh holds the shared lock.
            fcntl.flock(holder, fcntl.LOCK_UN)
            stdout, stderr = process.communicate(timeout=3)
            assert process.returncode == 0, stderr
            assert 'acquired' in stdout
            fcntl.flock(holder, fcntl.LOCK_EX | fcntl.LOCK_NB)
        finally:
            if process.poll() is None:
                process.kill()
                process.wait()
