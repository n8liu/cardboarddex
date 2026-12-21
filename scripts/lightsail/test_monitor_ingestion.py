import importlib.util
from pathlib import Path

spec=importlib.util.spec_from_file_location('monitor_ingestion',Path(__file__).with_name('monitor_ingestion.py'))
monitor=importlib.util.module_from_spec(spec);spec.loader.exec_module(monitor)


def healthy(now=1000):
    return {'at':now,'containers':{'worker':{'running':True,'oom':False,'oom_kill':0,'restarts':0}},
            'api_ready':True,'available_mib':200,'swap_in_mib_s':0,'iowait_pct':0,'backup_age_seconds':100}


def test_transient_pressure_and_probe_failure_do_not_pause():
    a=healthy();a.update(api_ready=False,available_mib=100)
    assert monitor.regression({},a)==[]
    b=healthy(1060)
    assert monitor.regression(a,b)==[]
    assert b['pressure_since'] is None and b['api_failures']==0


def test_sustained_pressure_api_failures_and_oom_are_visible():
    a=healthy();a.update(api_ready=False,available_mib=100)
    monitor.regression({},a)
    b=healthy(1060);b.update(api_ready=False,available_mib=100);monitor.regression(a,b)
    c=healthy(1301);c.update(api_ready=False,available_mib=100)
    c['containers']['worker']['oom_kill']=1
    reasons=monitor.regression(b,c)
    assert any('five minutes' in x for x in reasons)
    assert any('three consecutive' in x for x in reasons)
    assert any('OOM' in x for x in reasons)


def test_worker_restart_or_missing_backup_requires_pause():
    a=healthy();b=healthy(1060);b['containers']['worker']['restarts']=1;b['backup_age_seconds']=24000
    reasons=monitor.regression(a,b)
    assert len(reasons)==2


def test_normal_iowait_never_pauses():
    previous = {}
    for minute in range(31):  # production's normal 9-15% band, sustained
        current = healthy(1000 + minute * 60); current['iowait_pct'] = 15
        assert monitor.regression(previous, current) == []
        previous = current


def test_sustained_high_iowait_pauses_and_dip_resets():
    previous = {}
    for minute in range(15):
        current = healthy(1000 + minute * 60); current['iowait_pct'] = 30
        assert monitor.regression(previous, current) == []
        previous = current
    dip = healthy(1000 + 15 * 60); dip['iowait_pct'] = 20
    assert monitor.regression(previous, dip) == [] and dip['iowait_since'] is None
    previous = dip
    for minute in range(16, 32):
        current = healthy(1000 + minute * 60); current['iowait_pct'] = 30
        reasons = monitor.regression(previous, current)
        previous = current
    assert reasons == ['I/O wait above 25% for fifteen minutes']


def test_main_skips_sample_while_deploy_lock_is_held(tmp_path, monkeypatch):
    import fcntl
    lock_path = tmp_path / 'deploy.lock'
    monkeypatch.setattr(monitor, 'ROOT', tmp_path / 'root')
    monkeypatch.setattr(monitor, 'PAUSE', tmp_path / 'paused')
    monkeypatch.setattr(monitor, 'DEPLOY_LOCK', lock_path)
    def fail(previous):
        raise AssertionError('sampled during deployment')
    monkeypatch.setattr(monitor, 'sample', fail)
    with open(lock_path, 'a') as held:
        fcntl.flock(held, fcntl.LOCK_EX)
        monitor.main()
    assert not (tmp_path / 'root' / 'latest.json').exists()


def _host(tmp_path, monkeypatch, sample, docker):
    import json
    root = tmp_path / 'root'; root.mkdir()
    monkeypatch.setattr(monitor, 'ROOT', root)
    monkeypatch.setattr(monitor, 'PAUSE', tmp_path / 'paused')
    monkeypatch.setattr(monitor, 'DEPLOY_LOCK', tmp_path / 'deploy.lock')
    monkeypatch.setattr(monitor, 'sample', sample)
    monkeypatch.setattr(monitor, 'run', docker)
    return lambda: json.loads((root / 'latest.json').read_text())


def test_stalled_host_pauses_after_three_failed_samples(tmp_path, monkeypatch):
    import subprocess
    import pytest
    commands = []
    def stalled(previous):
        raise subprocess.TimeoutExpired('docker', 30)
    state = _host(tmp_path, monkeypatch, stalled, commands.append)
    for expected_pause in (False, False, True):
        with pytest.raises(subprocess.TimeoutExpired):
            monitor.main()
        assert monitor.PAUSE.exists() is expected_pause
    assert [c[-1] for c in commands] == ['app-celery-worker-1', 'app-celery-beat-1', 'app-celery-worker-1']
    assert state()['stop_pending'] is False


def test_one_good_sample_resets_failed_sample_count(tmp_path, monkeypatch):
    import pytest
    results = [RuntimeError('docker'), RuntimeError('docker'), None, RuntimeError('docker'), RuntimeError('docker')]
    def flaky(previous):
        error = results.pop(0)
        if error:
            raise error
        return healthy()
    _host(tmp_path, monkeypatch, flaky, lambda args: None)
    for error in list(results):
        if error:
            with pytest.raises(RuntimeError):
                monitor.main()
        else:
            monitor.main()
    assert not monitor.PAUSE.exists()


def test_incomplete_stop_is_retried_until_worker_is_down(tmp_path, monkeypatch):
    bad = healthy(); bad['backup_age_seconds'] = None
    commands, broken = [], [True]
    def docker(args):
        commands.append(args)
        if broken[0]:
            raise RuntimeError('daemon busy')
    state = _host(tmp_path, monkeypatch, lambda previous: dict(bad), docker)
    monitor.main()
    assert monitor.PAUSE.exists() and state()['stop_pending'] is True
    assert len(commands) == 3  # a failed first step never skips the stops
    broken[0] = False
    monitor.main()
    assert len(commands) == 6 and state()['paused'] is True
    monitor.main()
    assert len(commands) == 6  # finished; an operator's marker is not acted on again


def test_pause_resets_hysteresis_and_observation_state(tmp_path, monkeypatch):
    import json
    root = tmp_path / 'root'; root.mkdir()
    pause = tmp_path / 'paused'; pause.touch()
    monkeypatch.setattr(monitor, 'ROOT', root)
    monkeypatch.setattr(monitor, 'PAUSE', pause)
    monkeypatch.setattr(monitor, 'DEPLOY_LOCK', tmp_path / 'deploy.lock')
    containers = {'worker': {'running': True, 'oom': False, 'oom_kill': 0, 'restarts': 2}}
    (root / 'latest.json').write_text(json.dumps({'at': 1, 'pressure_since': 1, 'api_failures': 2,
        'observation_started': 1, 'containers': containers}))
    monitor.main()
    assert json.loads((root / 'latest.json').read_text()) == {'paused': True, 'containers': containers}
