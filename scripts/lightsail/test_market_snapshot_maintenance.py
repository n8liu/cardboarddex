"""Exercise paused-mode maintenance with fake Docker, never a real host."""
import json
import os
from pathlib import Path
import subprocess
import sys

import pytest


SCRIPTS = ("refresh_live_stats.sh", "refresh_market_snapshots.sh")


@pytest.fixture
def maintenance(tmp_path):
    root = tmp_path / "app"
    release = root / "releases" / "reviewed"
    release.mkdir(parents=True)
    (release / "image.txt").write_text("example.invalid/backend@sha256:" + "c" * 64)
    (root / "current").symlink_to(release)
    bin_dir = tmp_path / "bin"
    bin_dir.mkdir()
    events = tmp_path / "events"
    events.touch()
    mock = f"#!{sys.executable}\n" + '''
import json, os, sys
from pathlib import Path
from types import SimpleNamespace

def record(*args):
    with Path(os.environ["EVENTS"]).open("a") as output:
        output.write(json.dumps(args) + "\\n")

command = Path(sys.argv[0]).name
args = sys.argv[1:]
record(command, *args)
failure = os.environ["FAILURE"]
if command == "flock":
    lock = Path(os.environ["LOCK"])
    if lock.is_file() and os.path.samefile(int(args[-1]), lock):
        raise SystemExit(1)
elif "ps" in args:
    if failure == "ps":
        raise SystemExit(1)
    if os.environ["ACTIVE"] in args:
        print("running-container-id")
elif args[-3:-1] == ["python", "-c"]:
    # Exercise the actual container command with isolated snapshot publishers.
    def refresh(name):
        record("refresh", name)
        return failure != name

    def ttl(key):
        return 86400 if key == "7d" else int(os.environ["TTL"])

    sys.modules["app.common.redis"] = SimpleNamespace(get_redis=lambda: SimpleNamespace(ttl=ttl))
    sys.modules["app.services"] = SimpleNamespace(
        live_stats=SimpleNamespace(refresh_snapshot=lambda: refresh("live")),
        trending_service=SimpleNamespace(
            SNAPSHOT_RETAIN_SECONDS=86400, SNAPSHOT_TIMEFRAMES=("7d", "30d"),
            snapshot_key=lambda timeframe: timeframe, refresh_snapshot=lambda: refresh("trending"),
        ),
    )
    exec(args[-1], {})
'''
    for name in ["docker", "flock"]:
        executable = bin_dir / name
        executable.write_text(mock)
        executable.chmod(0o755)

    def run(name, *, paused=True, lock="", active="", ttl=86400, failure=""):
        if paused:
            (root / "ingestion.paused").touch()
        script = tmp_path / name
        script.write_text(Path(__file__).with_name(name).read_text().replace("/opt/cardboarddex", str(root)))
        result = subprocess.run(
            ["bash", str(script)], capture_output=True, text=True, timeout=10,
            env={**os.environ, "PATH": str(bin_dir) + os.pathsep + os.environ["PATH"],
                 "EVENTS": str(events), "LOCK": str(root / lock), "ACTIVE": active,
                 "TTL": str(ttl), "FAILURE": failure},
        )
        calls = [json.loads(line) for line in events.read_text().splitlines()]
        return result, calls

    return run


@pytest.mark.parametrize("name", SCRIPTS)
@pytest.mark.parametrize("blocked", ["unpaused", "deploy.lock", "maintenance.lock"])
def test_maintenance_skips_without_pause_or_when_locked(maintenance, name, blocked):
    result, calls = maintenance(name, paused=blocked != "unpaused", lock=blocked)
    assert result.returncode == 0, result.stderr
    assert not any(call[0] == "docker" for call in calls)


@pytest.mark.parametrize("name", SCRIPTS)
@pytest.mark.parametrize("active", ["celery-worker", "celery-beat", "query-error"])
def test_pause_marker_does_not_override_celery_state(maintenance, name, active):
    failed = active == "query-error"
    result, calls = maintenance(name, active=active, failure="ps" if failed else "")
    assert (result.returncode != 0) == failed, result.stderr
    docker = [call for call in calls if call[0] == "docker"]
    assert len(docker) == 1 and "ps" in docker[0]


def assert_isolated_run(calls, container):
    run, = [call for call in calls if "run" in call]
    assert "--no-deps" in run and "--name" in run and "celery-worker" in run
    assert not any("up" in call or "exec" in call for call in calls)
    assert calls[-1] == ["docker", "rm", "-f", container]
    return run


def test_paused_market_maintenance_checks_due_snapshots(maintenance):
    result, calls = maintenance("refresh_market_snapshots.sh")
    assert result.returncode == 0, result.stderr
    run = assert_isolated_run(calls, "cardboarddex-market-snapshots-refresh")
    assert run[-4:] == ["celery-worker", "python", "-m", "jobs.refresh_market_snapshots"]


@pytest.mark.parametrize(("ttl", "failure", "expected"), [
    (86400 - 299, "", ["live"]),
    (86400 - 300, "", ["live", "trending"]),
    (-2, "", ["live", "trending"]),
    (-2, "live", ["live", "trending"]),
    (-2, "trending", ["live", "trending"]),
])
def test_live_totals_always_run_and_trending_only_when_due(maintenance, ttl, failure, expected):
    result, calls = maintenance("refresh_live_stats.sh", ttl=ttl, failure=failure)
    assert (result.returncode != 0) == bool(failure), result.stderr
    assert [call[1] for call in calls if call[0] == "refresh"] == expected
    assert_isolated_run(calls, "cardboarddex-live-stats-refresh")
