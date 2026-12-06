"""Drain policy decisions (scripts/ha-drain-policy.py) and the app-wait loop of
scripts/ha-node-drain.sh against fixture status files."""
import datetime
import importlib.util
import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("ha_drain_policy", HERE / "ha-drain-policy.py")
policy = importlib.util.module_from_spec(spec)
spec.loader.exec_module(policy)

NOW = datetime.datetime(2026, 12, 4, 18, 0, 0, tzinfo=datetime.timezone.utc)
STALL = 900
MAX_WAIT = 7200


def status(role, counts, loops=(), runs=(), tasks=None, http=None, at=NOW, **extra):
    body = {"role": role, "at": at.isoformat().replace("+00:00", "Z"), "counts": counts,
            "activeAiWork": {"loops": list(loops), "runs": list(runs)}, **extra}
    if tasks is not None:
        body["tasksDetail"] = tasks
    if http is not None:
        body["stalestHttpRequest"] = http
    return body


def loop(id_, age_s, idle_s, phase="streaming", **extra):
    return {"id": id_, "phase": phase, "ageMs": age_s * 1000, "idleMs": idle_s * 1000, **extra}


def run(id_, age_s, idle_s, phase="executing", kind="interactive"):
    return {"id": id_, "kind": kind, "phase": phase, "ageMs": age_s * 1000, "idleMs": idle_s * 1000}


SERVER_IDLE = status("server", {"loops": 0, "runs": 0, "tasks": 0, "wsClients": 4})


def decide(next_status, server_status=SERVER_IDLE, elapsed=60):
    return policy.decide([next_status, server_status], elapsed, STALL, MAX_WAIT)


class DecideTest(unittest.TestCase):
    def test_idle_node(self):
        verdict, busy, ws, hub, _ = decide(status("next", {"loops": 0, "runs": 0, "tasks": 0, "http": 0}))
        self.assertEqual((verdict, busy, ws, hub), ("idle", 0, 4, False))

    def test_long_streaming_run_keeps_waiting_past_old_timeout(self):
        # r1204m: a coding session streaming for 28 min, last part 2 s ago.
        verdict, busy, _, _, summary = decide(
            status("next", {"loops": 1, "runs": 1, "tasks": 0, "http": 0},
                   loops=[loop("run-a", 28 * 60, 2, creditHoldIds=["h1", "h2"])],
                   runs=[run("run-a", 28 * 60, 28 * 60)]),
            elapsed=1500)
        self.assertEqual((verdict, busy), ("wait", 2))
        self.assertIn("next.loop=run-a[age=28m00s idle=2s phase=streaming holds=2]", summary)
        # The run's own phase is 28 min old; it is judged through its loop.
        self.assertIn("next.run=run-a[age=28m00s idle=2s kind=interactive phase=executing via-loop]", summary)

    def test_leaked_loop_fails_fast_with_its_id(self):
        verdict, _, _, _, summary = decide(
            status("next", {"loops": 2, "runs": 0, "tasks": 0, "http": 0},
                   loops=[loop("alive", 600, 1), loop("leak-1", 3000, 960)]))
        self.assertEqual(verdict, "stalled")
        self.assertTrue(summary.startswith("STALLED[next.loop=leak-1 no progress for >=15m00s]"), summary)
        # Stalest item first, so the log line leads with the problem.
        self.assertLess(summary.index("leak-1["), summary.index("alive["))

    def test_loop_waiting_on_a_tool_is_not_a_leak(self):
        verdict, _, _, _, summary = decide(
            status("next", {"loops": 1, "runs": 0, "tasks": 0, "http": 0},
                   loops=[loop("w", 3600, 3000, pendingTools=["coding-agent"])]),
            elapsed=3000)
        self.assertEqual(verdict, "wait")
        self.assertIn("waiting-on-tool=coding-agent", summary)

    def test_ceiling_is_the_safety_net(self):
        verdict, _, _, _, _ = decide(
            status("next", {"loops": 1, "runs": 0, "tasks": 0, "http": 0}, loops=[loop("x", 9000, 1)]),
            elapsed=MAX_WAIT)
        self.assertEqual(verdict, "ceiling")

    def test_stalled_run_without_loop(self):
        verdict, _, _, _, summary = decide(
            status("next", {"loops": 0, "runs": 1, "tasks": 0, "http": 0},
                   runs=[run("fin", 2000, 1000, phase="finalizing")]))
        self.assertEqual(verdict, "stalled")
        self.assertIn("next.run=fin", summary.split("]")[0])

    def test_http_and_tasks_wait_while_ai_work_is_alive(self):
        # A headless ai-run request blocks for the whole run; an async tool
        # task belongs to the loop. Neither is a leak while the loop streams.
        next_status = status("next", {"loops": 1, "runs": 0, "tasks": 1, "http": 1},
                             loops=[loop("l", 1800, 3)],
                             tasks=[{"id": "task-1", "label": "video gen", "ageMs": 1700_000}],
                             http={"endpoint": "agent/ai-run", "method": "POST", "requestId": "r1",
                                   "phase": "handler", "ageMs": 1800_000, "idleMs": 1800_000})
        self.assertEqual(decide(next_status)[0], "wait")

    def test_http_leak_is_reported_once_ai_work_is_gone(self):
        verdict, _, _, _, summary = decide(
            status("next", {"loops": 0, "runs": 0, "tasks": 0, "http": 1},
                   http={"endpoint": "v1/images", "method": "POST", "requestId": "req-9",
                         "phase": "response", "ageMs": 2000_000, "idleMs": 1000_000}))
        self.assertEqual(verdict, "stalled")
        self.assertIn("req=req-9", summary)

    def test_streaming_http_response_is_alive(self):
        verdict = decide(status("next", {"loops": 0, "runs": 0, "tasks": 0, "http": 1},
                                http={"endpoint": "e", "method": "GET", "requestId": None,
                                      "phase": "response", "ageMs": 5000_000, "idleMs": 1000}))[0]
        self.assertEqual(verdict, "wait")

    def test_old_task_without_ai_work_is_stalled(self):
        verdict, _, _, _, summary = decide(
            status("next", {"loops": 0, "runs": 0, "tasks": 0, "http": 0}),
            status("server", {"loops": 0, "runs": 0, "tasks": 1, "wsClients": 0},
                   tasks=[{"id": "cron-7", "label": "model catalog scan", "ageMs": 901_000}]))
        self.assertEqual(verdict, "stalled")
        self.assertIn("server.task=cron-7", summary)

    def test_legacy_status_without_idle_counts_from_drain_start(self):
        legacy = status("next", {"loops": 1, "runs": 0, "tasks": 0, "http": 0},
                        loops=[{"id": "old", "phase": "streaming", "ageMs": 5000_000}])
        self.assertEqual(decide(legacy, elapsed=600)[0], "wait")
        self.assertEqual(decide(legacy, elapsed=900)[0], "stalled")

    def test_counter_without_detail_counts_from_drain_start(self):
        s = status("server", {"loops": 0, "runs": 0, "tasks": 0, "cronAttempts": 1, "wsClients": 0})
        nxt = status("next", {"loops": 0, "runs": 0, "tasks": 0, "http": 0})
        self.assertEqual(decide(nxt, s, elapsed=100)[0], "wait")
        verdict, _, _, _, summary = decide(nxt, s, elapsed=900)
        self.assertEqual(verdict, "stalled")
        self.assertIn("server.cronAttempts=1", summary)

    def test_unknown_until_both_files_are_fresh(self):
        stale = status("server", {"loops": 0}, at=NOW - datetime.timedelta(seconds=30))
        fresh = policy.parse_statuses([json.dumps(status("next", {"loops": 0})), json.dumps(stale), "garbage"], NOW)
        self.assertEqual(len(fresh), 1)
        self.assertEqual(policy.decide(fresh, 10, STALL, MAX_WAIT)[0], "unknown")

    def test_hub_drained(self):
        server = status("server", {"loops": 0, "runs": 0, "tasks": 0, "wsClients": 0}, wsClosed=True)
        self.assertEqual(decide(status("next", {"loops": 0}), server)[3], True)

    def test_fmt_age(self):
        self.assertEqual([policy.fmt_age(s) for s in (5, 75, 3725)], ["5s", "1m15s", "1h02m"])


class AppWaitShellTest(unittest.TestCase):
    """Dry-run `ha-node-drain.sh app-wait` with a fixture docker that serves status files."""

    def run_wait(self, scenario, extra_env=None):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "bin").mkdir()
            (root / "scripts").mkdir()
            for name in ("ha-node-drain.sh", "ha-drain-policy.py"):
                (root / "scripts" / name).write_text((HERE / name).read_text())
            conf = root / "ha.env"
            conf.write_text("HA_NODE=s2\nHA_PEER=s1\nHA_SELF_PUBLIC=192.0.2.2\nHA_PEER_PUBLIC=192.0.2.1\n")
            script = root / "scripts" / "ha-node-drain.sh"
            script.write_text(script.read_text().replace("/etc/ha-failover/ha.env", str(conf)))
            (root / "polls").write_text("0")
            # docker exec <app> sh -c "<cmd>": status reads go to the scenario
            # generator, everything else (request / ws-close writes) succeeds.
            docker = root / "bin" / "docker"
            docker.write_text("""#!/bin/bash
case "$1" in
  inspect) exit 0 ;;
  exec)
    shift 2
    [ "$1" = sh ] && shift 2
    case "$*" in
      *status-next.json*) python3 "$FIXTURE_GEN" ;;
      *'test -f /app/src/vibe/platforms/web/drain.ts'*) exit 0 ;;
      *) exit 0 ;;
    esac ;;
  *) exit 0 ;;
esac
""")
            docker.chmod(0o700)
            gen = root / "gen.py"
            gen.write_text("""
import datetime, json, os, pathlib
root = pathlib.Path(os.environ["FIXTURE_ROOT"])
polls = int((root / "polls").read_text()) + 1
(root / "polls").write_text(str(polls))
at = datetime.datetime.now(datetime.timezone.utc).isoformat().replace("+00:00", "Z")
scenario = os.environ["SCENARIO"]
busy = scenario == "leak" or (scenario == "progress" and polls < 4)
loops = []
if busy:
    idle = 2000 if scenario == "leak" else 1000
    loops = [{"id": "loop-" + scenario, "phase": "streaming", "ageMs": 1800000, "idleMs": idle * 1000 if scenario == "leak" else idle}]
nxt = {"role": "next", "at": at, "counts": {"loops": len(loops), "runs": 0, "tasks": 0, "http": 0},
       "activeAiWork": {"loops": loops, "runs": []}, "tasksDetail": []}
srv = {"role": "server", "at": at, "counts": {"loops": 0, "runs": 0, "tasks": 0, "wsClients": 0},
       "wsClosed": (root / "ws-closed").exists(), "activeAiWork": {"loops": [], "runs": []}}
if not busy:
    (root / "ws-closed").write_text("1")
print(json.dumps(nxt)); print(json.dumps(srv))
""")
            env = {**os.environ, "PATH": str(root / "bin") + ":" + os.environ["PATH"],
                   "FIXTURE_GEN": str(gen), "FIXTURE_ROOT": str(root), "SCENARIO": scenario,
                   "HA_DRAIN_STABLE": "1", "HA_DRAIN_WS_GRACE": "3", "HA_DRAIN_POLL": "0.2",
                   **(extra_env or {})}
            return subprocess.run(["bash", str(script), "app-wait"], cwd=root, env=env, timeout=60,
                                  stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)

    def test_progressing_work_finishes_and_drains(self):
        proc = self.run_wait("progress")
        self.assertEqual(proc.returncode, 0, proc.stdout)
        self.assertIn("next.loop=loop-progress[age=30m00s idle=1s", proc.stdout)
        self.assertIn("app: idle for 1s", proc.stdout)

    def test_leak_fails_fast_with_ids(self):
        proc = self.run_wait("leak")
        self.assertEqual(proc.returncode, 1, proc.stdout)
        self.assertIn("drain stalled", proc.stdout)
        self.assertIn("next.loop=loop-leak", proc.stdout)

    def test_ceiling_fails_loudly(self):
        proc = self.run_wait("leak", {"HA_DRAIN_STALL": "999999", "HA_DRAIN_MAX_WAIT": "1"})
        self.assertEqual(proc.returncode, 1, proc.stdout)
        self.assertIn("drain ceiling", proc.stdout)


class ReadinessProbeShellTest(unittest.TestCase):
    def test_watchdog_and_drain_expect_credential_free_readiness(self):
        drain = (HERE / "ha-node-drain.sh").read_text().replace("/etc/ha-failover/ha.env", "/dev/null")
        watchdog = (HERE.parent / "ha/failover/ha-failover.sh").read_text()
        watchdog = watchdog.split('case "${1:-status}" in')[0].replace(
            "CONF=/etc/ha-failover/ha.env", "CONF=/dev/null"
        ) + "\napp_probe\n"
        curl = r'''curl() {
    [ "$1" = -fs ] && [ "$2" = --max-time ] && [ "$3" = 6 ] || return 90
    shift 3
    [ "$1" = --noproxy ] && [ "$2" = '*' ] || return 90
    shift 2
    [ "$1" = -A ] && [ "$2" = unbottled-ha-probe/1 ] || return 90
    shift 2
    [ "$1" = -w ] && [ "$2" = '%{http_code}' ] || return 90
    shift 2
    if [ "$EXPECT_PUBLIC" = yes ]; then
        [ "$1" = --resolve ] && [ "$2" = unbottled.ai:443:192.0.2.1 ] || return 90
        shift 2
        [ "$#" = 1 ] && [ "$1" = https://unbottled.ai/_ha/ready ] || return 90
    else
        [ "$#" = 1 ] && [ "$1" = http://127.0.0.1:3100/_ha/ready ] || return 90
    fi
    printf '%s\n%s' "$BODY" "$STATUS"
    return "$CURL_EXIT"
}
'''
        with tempfile.TemporaryDirectory() as work:
            env = {
                **os.environ,
                "HA_NODE": "s2", "HA_PEER": "s1", "HA_SELF_PUBLIC": "192.0.2.2",
                "HA_PEER_PUBLIC": "192.0.2.1", "HA_PEER_WG": "192.0.2.1",
                "HA_STATE_DIR": work, "HA_APP_LOCAL_URL": "http://127.0.0.1:3100",
                "HA_PROBE_HOST": "unbottled.ai", "HA_PROBE_PATH": "/api/en-US/credits",
            }
            for script, args, public in (
                (drain, ["local-probe"], "no"),
                (drain, ["probe", "s1"], "yes"),
                (watchdog, [], "no"),
            ):
                for body, status, curl_exit, expected in (
                    ("ready", "200", "0", 0),
                    ("ready", "307", "0", 1),
                    ("ready", "503", "22", 1),
                    ("unavailable", "200", "0", 1),
                    ('{"success":true}', "200", "0", 1),
                ):
                    with self.subTest(args=args, body=body, status=status):
                        proc = subprocess.run(
                            ["bash", "-c", curl + script, "fixture", *args],
                            env={
                                **env, "EXPECT_PUBLIC": public, "BODY": body,
                                "STATUS": status, "CURL_EXIT": curl_exit,
                            },
                            capture_output=True, text=True, timeout=5,
                        )
                        self.assertEqual(proc.returncode, expected, proc.stderr)


if __name__ == "__main__":
    unittest.main()
