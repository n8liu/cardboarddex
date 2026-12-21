"""Exercise analytics retention with fake Docker, never a real host."""
import json
import os
from pathlib import Path
import subprocess
import sys


def test_analytics_cleanup_runs_in_isolated_worker(tmp_path):
    root = tmp_path / "app"
    release = root / "releases" / "reviewed"
    release.mkdir(parents=True)
    (release / "image.txt").write_text("example.invalid/backend@sha256:" + "c" * 64)
    (root / "current").symlink_to(release)
    source = Path(__file__).with_name("cleanup_analytics.sh")
    script = tmp_path / "cleanup.sh"
    script.write_text(source.read_text().replace("/opt/cardboarddex", str(root)))
    bin_dir = tmp_path / "bin"
    bin_dir.mkdir()
    events = tmp_path / "events"
    mock = f"#!{sys.executable}\n" + '''
import json, os, sys
from pathlib import Path
with Path(os.environ["EVENTS"]).open("a") as output:
    output.write(json.dumps([Path(sys.argv[0]).name, *sys.argv[1:]]) + "\\n")
'''
    for name in ["docker", "flock"]:
        executable = bin_dir / name
        executable.write_text(mock)
        executable.chmod(0o755)
    result = subprocess.run(["bash", str(script)], capture_output=True, text=True, timeout=10,
        env={**os.environ, "PATH": str(bin_dir) + os.pathsep + os.environ["PATH"], "EVENTS": str(events)})
    assert result.returncode == 0, result.stderr
    calls = [json.loads(line) for line in events.read_text().splitlines()]
    run = next(call for call in calls if "run" in call)
    assert run[-4:] == ["celery-worker", "python", "-m", "jobs.cleanup_analytics"]
    assert not any("exec" in call for call in calls)
