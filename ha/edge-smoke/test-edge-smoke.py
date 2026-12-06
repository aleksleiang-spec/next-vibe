#!/usr/bin/env python3
"""Local tests for ha/edge-smoke (no servers or Docker required).

Run:
  python3 ha/edge-smoke/test-edge-smoke.py
"""

from __future__ import annotations

import importlib.util
import json
import os
import stat
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
STATE_MOD_PATH = HERE / "edge-smoke-state.py"
RUNNER_PATH = HERE / "ha-edge-smoke.sh"
INSTALL_PATH = HERE / "install.sh"
UNINSTALL_PATH = HERE / "uninstall.sh"
PINNED_IMAGE = (
    "mcr.microsoft.com/playwright:v1.64.1-noble"
    "@sha256:2f05f8a734509a7b3f26a912639488ee08f58a7b292d14d62271bcff9038768f"
)


def load_state_module():
    spec = importlib.util.spec_from_file_location("edge_smoke_state", STATE_MOD_PATH)
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


MOD = load_state_module()


def make_fail_summary(edge: str = "s1", paths: list[str] | None = None) -> dict:
    paths = paths or ["/en-US/story", "/fr-FR/story"]
    return {
        "ok": False,
        "edge": edge,
        "passed": 4,
        "failed": len(paths),
        "ms": 14200,
        "results": [
            {"edge": edge, "path": p, "ok": False, "errors": ["missing story hero h1"]}
            for p in paths
        ]
        + [{"edge": edge, "path": "/en-US/models", "ok": True, "errors": []}],
    }


def make_pass_summary(edge: str = "s1") -> dict:
    return {
        "ok": True,
        "edge": edge,
        "passed": 6,
        "failed": 0,
        "ms": 12800,
        "results": [{"edge": edge, "path": "/en-US/story", "ok": True, "errors": []}],
    }


class TestStateMachine(unittest.TestCase):
    def _eval(self, state, **kwargs):
        defaults = dict(
            outcome="fail",
            rc=1,
            now="2026-12-06T10:11:00Z",
            node="s2",
            target_edge="s1",
            target_ip="72.61.156.49",
            summary_json=make_fail_summary(),
            log_text="FAIL s1 /en-US/story",
            threshold=2,
            remind_every=16,
            held=False,
            hostname="srv2016195",
        )
        defaults.update(kwargs)
        return MOD.evaluate_run(state, **defaults)

    def test_single_failure_does_not_alert(self):
        d = self._eval(MOD.default_state())
        self.assertEqual(d["action"], "none")
        self.assertIsNone(d["subject"])
        self.assertEqual(d["state_on_ok"]["consecutive_failures"], 1)
        self.assertIsNone(d["state_on_ok"]["alerted_at"])

    def test_single_failure_flap_recovers_without_mail(self):
        d1 = self._eval(MOD.default_state())
        d2 = self._eval(
            d1["state_on_ok"],
            outcome="pass",
            rc=0,
            summary_json=make_pass_summary(),
            log_text="PASS 6/6",
        )
        self.assertEqual(d2["action"], "none")
        self.assertEqual(d2["state_on_ok"]["consecutive_failures"], 0)
        self.assertIsNone(d2["state_on_ok"]["alerted_at"])

    def test_two_consecutive_failures_alert_then_dedup_then_remind(self):
        st = MOD.default_state()
        # Fail #1: silent
        d1 = self._eval(st, now="2026-12-06T10:11:00Z")
        self.assertEqual(d1["action"], "none")
        st = d1["state_on_ok"]

        # Fail #2: initial alert
        d2 = self._eval(st, now="2026-12-06T10:26:00Z")
        self.assertEqual(d2["action"], "alert")
        self.assertIn("ALERT: s1 edge browser smoke failed (2x, from s2)", d2["subject"])
        self.assertIn("/en-US/story, /fr-FR/story", d2["subject"])
        self.assertIn("72.61.156.49", d2["body"])
        st = d2["state_on_ok"]
        self.assertEqual(st["alerted_at"], "2026-12-06T10:26:00Z")
        self.assertEqual(st["last_alert_fail_count"], 2)

        # Fails #3..#17: deduplicated (15 runs)
        for i in range(3, 18):
            di = self._eval(st, now=f"2026-12-06T11:{i:02d}:00Z")
            self.assertEqual(di["action"], "none", f"fail #{i} should be deduplicated")
            st = di["state_on_ok"]
            self.assertEqual(st["consecutive_failures"], i)

        # Fail #18 (2 + 16): reminder fires
        d18 = self._eval(st, now="2026-12-06T14:26:00Z")
        self.assertEqual(d18["action"], "remind")
        self.assertIn("STILL FAILING: s1 edge browser smoke failed (18x, from s2)", d18["subject"])
        st = d18["state_on_ok"]
        self.assertEqual(st["last_alert_fail_count"], 18)
        self.assertEqual(st["alerted_at"], "2026-12-06T10:26:00Z")

        # Fail #19: deduplicated again
        d19 = self._eval(st, now="2026-12-06T14:41:00Z")
        self.assertEqual(d19["action"], "none")

    def test_recovery_mail_sent_once_and_next_outage_alerts_again(self):
        st = MOD.default_state()
        st = self._eval(st, now="2026-12-06T10:11:00Z")["state_on_ok"]
        st = self._eval(st, now="2026-12-06T10:26:00Z")["state_on_ok"]
        self.assertEqual(st["alerted_at"], "2026-12-06T10:26:00Z")

        # First green pass -> ONE recovery email
        rec = self._eval(
            st,
            outcome="pass",
            rc=0,
            now="2026-12-06T10:41:00Z",
            summary_json=make_pass_summary(),
            log_text="PASS 6/6",
        )
        self.assertEqual(rec["action"], "recover")
        self.assertIn("RECOVERED: s1 edge browser smoke passing (from s2)", rec["subject"])
        self.assertIn("Alert raised: 2026-12-06T10:26:00Z", rec["body"])
        st = rec["state_on_ok"]
        self.assertEqual(st["consecutive_failures"], 0)
        self.assertIsNone(st["alerted_at"])

        # Second green pass -> silent
        pass2 = self._eval(
            st,
            outcome="pass",
            rc=0,
            now="2026-12-06T10:56:00Z",
            summary_json=make_pass_summary(),
        )
        self.assertEqual(pass2["action"], "none")

        # Next outage needs 2 consecutive failures again
        f1 = self._eval(pass2["state_on_ok"], now="2026-12-06T11:11:00Z")
        self.assertEqual(f1["action"], "none")
        f2 = self._eval(f1["state_on_ok"], now="2026-12-06T11:26:00Z")
        self.assertEqual(f2["action"], "alert")

    def test_offline_skip_preserves_counter_and_alert_state(self):
        st = self._eval(MOD.default_state())["state_on_ok"]
        self.assertEqual(st["consecutive_failures"], 1)

        skipped = self._eval(st, outcome="skipped_offline", rc=0)
        self.assertEqual(skipped["action"], "none")
        self.assertEqual(skipped["state_on_ok"]["consecutive_failures"], 1)
        self.assertEqual(skipped["state_on_ok"]["last_status"], "skipped_offline")

        # Next real failure reaches #2 and alerts
        f2 = self._eval(skipped["state_on_ok"])
        self.assertEqual(f2["action"], "alert")

        # Offline while alerted keeps alerted_at intact
        skipped2 = self._eval(f2["state_on_ok"], outcome="skipped_offline", rc=0)
        self.assertEqual(skipped2["action"], "none")
        self.assertEqual(skipped2["state_on_ok"]["alerted_at"], f2["state_on_ok"]["alerted_at"])

    def test_tool_error_and_timeout_exit_codes_alert(self):
        st = self._eval(MOD.default_state(), rc=124, summary_json=None)["state_on_ok"]
        d2 = self._eval(st, rc=124, summary_json=None)
        self.assertEqual(d2["action"], "alert")
        self.assertIn("timed out (rc=124)", d2["subject"])

        st2 = self._eval(MOD.default_state(), rc=125, summary_json=None)["state_on_ok"]
        d2b = self._eval(st2, rc=125, summary_json=None)
        self.assertEqual(d2b["action"], "alert")
        self.assertIn("smoke tool error (rc=125)", d2b["subject"])

    def test_smtp_failure_preserves_pending_alert_and_recovery(self):
        st = self._eval(MOD.default_state())["state_on_ok"]
        d2 = self._eval(st)
        self.assertEqual(d2["action"], "alert")
        # Simulate SMTP failure on #2 -> alerted_at stays None
        st_after_smtp_err = d2["state_on_mail_fail"]
        self.assertIsNone(st_after_smtp_err["alerted_at"])
        self.assertEqual(st_after_smtp_err["consecutive_failures"], 2)

        # Fail #3 retries initial alert
        d3 = self._eval(st_after_smtp_err, now="2026-12-06T10:41:00Z")
        self.assertEqual(d3["action"], "alert")
        st_alerted = d3["state_on_ok"]
        self.assertEqual(st_alerted["alerted_at"], "2026-12-06T10:41:00Z")

        # Recovery SMTP failure keeps alerted_at so next pass retries recovery mail
        rec1 = self._eval(st_alerted, outcome="pass", rc=0, summary_json=make_pass_summary())
        self.assertEqual(rec1["action"], "recover")
        st_rec_failed = rec1["state_on_mail_fail"]
        self.assertEqual(st_rec_failed["alerted_at"], "2026-12-06T10:41:00Z")
        self.assertEqual(st_rec_failed["consecutive_failures"], 0)

        rec2 = self._eval(st_rec_failed, outcome="pass", rc=0, summary_json=make_pass_summary())
        self.assertEqual(rec2["action"], "recover")
        self.assertIsNone(rec2["state_on_ok"]["alerted_at"])

    def test_hold_suppresses_mail(self):
        st = self._eval(MOD.default_state())["state_on_ok"]
        d2 = self._eval(st, held=True)
        self.assertEqual(d2["action"], "suppressed_hold")
        self.assertIsNone(d2["state_on_ok"]["alerted_at"])

        # Once unheld, fail #3 alerts immediately
        d3 = self._eval(d2["state_on_ok"], held=False)
        self.assertEqual(d3["action"], "alert")

    def test_recipient_allowlist_guard(self):
        with tempfile.TemporaryDirectory() as td:
            p = Path(td) / "secrets.env"
            p.write_text(
                'HA_MAIL_PASSWORD="super-secret-value"\n'
                "HA_MAIL_TO=hi@unbottled.ai,thea@unbottled.ai\n",
                encoding="utf-8",
            )
            self.assertEqual(
                MOD.validate_recipients(str(p)),
                ["hi@unbottled.ai", "thea@unbottled.ai"],
            )

            p.write_text(
                'HA_MAIL_PASSWORD="super-secret-value"\n'
                "HA_MAIL_TO=hi@unbottled.ai,private@example.com\n",
                encoding="utf-8",
            )
            with self.assertRaises(ValueError) as ctx:
                MOD.validate_recipients(str(p))
            self.assertIn("private@example.com", str(ctx.exception))
            self.assertNotIn("super-secret-value", str(ctx.exception))

            p.write_text("HA_MAIL_TO=\n", encoding="utf-8")
            with self.assertRaises(ValueError):
                MOD.validate_recipients(str(p))


class TestRunnerAndInstaller(unittest.TestCase):
    def _write_exec(self, path: Path, content: str) -> None:
        path.write_text(content, encoding="utf-8")
        path.chmod(path.stat().st_mode | stat.S_IXUSR | stat.S_IXGRP | stat.S_IXOTH)

    def test_runner_lifecycle_docker_flags_dedup_and_flock(self):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            state_dir = root / "state"
            mail_log = root / "mails.jsonl"
            docker_args_log = root / "docker-args.log"
            mode_file = root / "docker-mode"
            ha_env = root / "ha.env"
            secrets = root / "secrets.env"
            stub_docker = root / "stub-docker"
            stub_mail = root / "stub-mail"

            ha_env.write_text(
                "HA_NODE=s2\nHA_PEER=s1\nHA_PEER_PUBLIC=72.61.156.49\n",
                encoding="utf-8",
            )
            secrets.write_text(
                "HA_MAIL_TO=hi@unbottled.ai,thea@unbottled.ai\n",
                encoding="utf-8",
            )

            self._write_exec(
                stub_mail,
                f"""#!/usr/bin/env python3
import json, sys
body = sys.stdin.read() if sys.argv[2] == "-" else sys.argv[2]
with open({str(mail_log)!r}, "a", encoding="utf-8") as fh:
    fh.write(json.dumps({{"subject": sys.argv[1], "body": body}}) + "\\n")
print("ha-mail: sent")
""",
            )

            self._write_exec(
                stub_docker,
                f"""#!/usr/bin/env python3
import json, pathlib, sys
args = sys.argv[1:]
if args and args[0] == "rm":
    sys.exit(0)
with open({str(docker_args_log)!r}, "a", encoding="utf-8") as fh:
    fh.write(json.dumps(args) + "\\n")
mode = pathlib.Path({str(mode_file)!r}).read_text(encoding="utf-8").strip()
out_mount = None
for i, a in enumerate(args):
    if a == "-v" and i + 1 < len(args) and ":/out:" in args[i + 1]:
        out_mount = pathlib.Path(args[i + 1].split(":", 1)[0])
if out_mount is not None:
    out_mount.mkdir(parents=True, exist_ok=True)
    if mode == "pass":
        (out_mount / "last.json").write_text(json.dumps({{
            "ok": True, "edge": "s1", "passed": 6, "failed": 0, "ms": 11500,
            "results": [{{"edge": "s1", "path": "/en-US/story", "ok": True, "errors": []}}]
        }}), encoding="utf-8")
        print("PASS 6/6")
        sys.exit(0)
    else:
        (out_mount / "last.json").write_text(json.dumps({{
            "ok": False, "edge": "s1", "passed": 5, "failed": 1, "ms": 12500,
            "results": [{{"edge": "s1", "path": "/en-US/story", "ok": False, "errors": ["missing story hero h1"]}}]
        }}), encoding="utf-8")
        print("FAIL s1 /en-US/story")
        sys.exit(1)
sys.exit(2)
""",
            )

            base_env = os.environ.copy()
            base_env.update(
                {
                    "HA_EDGE_SMOKE_HA_ENV": str(ha_env),
                    "HA_EDGE_SMOKE_ENV": str(root / "nonexistent.env"),
                    "SMOKE_APP_DIR": str(HERE),
                    "SMOKE_STATE_DIR": str(state_dir),
                    "SMOKE_MAIL_BIN": str(stub_mail),
                    "SMOKE_SECRETS_FILE": str(secrets),
                    "SMOKE_DOCKER_BIN": str(stub_docker),
                    "SMOKE_SKIP_NET_CHECK": "1",
                    "SMOKE_SKIP_SYSTEMCTL": "1",
                }
            )

            def run_smoke(env_extra=None):
                e = dict(base_env)
                if env_extra:
                    e.update(env_extra)
                return subprocess.run(
                    ["bash", str(RUNNER_PATH), "run"],
                    env=e,
                    text=True,
                    capture_output=True,
                    check=False,
                )

            def read_mails():
                if not mail_log.exists():
                    return []
                return [
                    json.loads(line)
                    for line in mail_log.read_text(encoding="utf-8").splitlines()
                    if line.strip()
                ]

            # 1. Fail #1 -> exit 1, 0 mails
            mode_file.write_text("fail", encoding="utf-8")
            r1 = run_smoke()
            self.assertEqual(r1.returncode, 1, r1.stderr + r1.stdout)
            self.assertEqual(len(read_mails()), 0)

            # Verify container hardening & resource cap flags
            docker_invocations = [
                json.loads(line)
                for line in docker_args_log.read_text(encoding="utf-8").splitlines()
            ]
            args0 = docker_invocations[0]
            self.assertIn("--memory=1g", args0)
            self.assertIn("--memory-swap=1g", args0)
            self.assertIn("--cpus=1", args0)
            self.assertIn("--pids-limit=256", args0)
            self.assertIn("--shm-size=256m", args0)
            self.assertIn("--read-only", args0)
            self.assertIn("--security-opt=no-new-privileges:true", args0)
            self.assertNotIn("--ipc=host", args0)
            self.assertIn(PINNED_IMAGE, args0)
            self.assertIn("--edge", args0)
            self.assertIn("s1", args0)
            self.assertIn("--ip", args0)
            self.assertIn("72.61.156.49", args0)

            # 2. Fail #2 -> exit 1, 1 ALERT mail
            r2 = run_smoke()
            self.assertEqual(r2.returncode, 1)
            mails = read_mails()
            self.assertEqual(len(mails), 1)
            self.assertIn("ALERT: s1 edge browser smoke failed (2x, from s2)", mails[0]["subject"])

            # 3. Fail #3 -> deduplicated (still 1 mail)
            r3 = run_smoke()
            self.assertEqual(r3.returncode, 1)
            self.assertEqual(len(read_mails()), 1)

            # 4. Offline skip -> exit 0, fail count stays 3, no mail
            r_off = run_smoke({"SMOKE_SKIP_NET_CHECK": "0", "SMOKE_NET_CHECK_CMD": "false"})
            self.assertEqual(r_off.returncode, 0)
            self.assertEqual(len(read_mails()), 1)
            st_off = json.loads((state_dir / "state.json").read_text(encoding="utf-8"))
            self.assertEqual(st_off["consecutive_failures"], 3)
            self.assertEqual(st_off["last_status"], "skipped_offline")

            # 5. Parallel run blocked by flock (docker NOT called again)
            docker_count_before = len(docker_args_log.read_text(encoding="utf-8").splitlines())
            locker = subprocess.Popen(
                [
                    sys.executable,
                    "-c",
                    f"import fcntl, time; f=open({str(state_dir / 'run.lock')!r}, 'w'); "
                    "fcntl.flock(f, fcntl.LOCK_EX); print('LOCKED', flush=True); time.sleep(10)",
                ],
                stdout=subprocess.PIPE,
                text=True,
            )
            try:
                assert locker.stdout and locker.stdout.readline().strip() == "LOCKED"
                r_locked = run_smoke()
                self.assertEqual(r_locked.returncode, 0)
                self.assertIn("already active", r_locked.stdout)
                docker_count_after = len(docker_args_log.read_text(encoding="utf-8").splitlines())
                self.assertEqual(docker_count_before, docker_count_after)
            finally:
                locker.terminate()
                locker.wait(timeout=5)
                if locker.stdout:
                    locker.stdout.close()

            # 6. Green pass -> ONE recovery mail
            mode_file.write_text("pass", encoding="utf-8")
            r_ok1 = run_smoke()
            self.assertEqual(r_ok1.returncode, 0)
            mails = read_mails()
            self.assertEqual(len(mails), 2)
            self.assertIn("RECOVERED: s1 edge browser smoke passing (from s2)", mails[1]["subject"])

            # 7. Second green pass -> NO duplicate recovery mail
            r_ok2 = run_smoke()
            self.assertEqual(r_ok2.returncode, 0)
            self.assertEqual(len(read_mails()), 2)

            # 8. Unauthorized recipient blocks mail even after 2 failures
            secrets.write_text("HA_MAIL_TO=hi@unbottled.ai,evil@example.com\n", encoding="utf-8")
            mode_file.write_text("fail", encoding="utf-8")
            run_smoke()
            r_blocked = run_smoke()
            self.assertEqual(r_blocked.returncode, 1)
            self.assertIn("recipient guard blocked mail", r_blocked.stderr)
            self.assertEqual(len(read_mails()), 2)

    def test_install_and_uninstall_stage_root_s1_and_s2(self):
        for node, expected_cal in [("s1", "*:04/15:00"), ("s2", "*:11/15:00")]:
            with self.subTest(node=node), tempfile.TemporaryDirectory() as td:
                stage = Path(td)
                (stage / "etc/ha-failover").mkdir(parents=True)
                (stage / "usr/local/sbin").mkdir(parents=True)
                (stage / "etc/ha-failover/ha.env").write_text(
                    f"HA_NODE={node}\nHA_PEER={'s2' if node == 's1' else 's1'}\n",
                    encoding="utf-8",
                )
                (stage / "etc/ha-failover/secrets.env").write_text(
                    "HA_MAIL_TO=hi@unbottled.ai,thea@unbottled.ai\n",
                    encoding="utf-8",
                )
                mail_bin = stage / "usr/local/sbin/ha-mail"
                self._write_exec(mail_bin, "#!/bin/sh\nexit 0\n")

                env = os.environ.copy()
                env["STAGE_ROOT"] = str(stage)

                # Dry-run writes nothing
                dr = subprocess.run(
                    ["bash", str(INSTALL_PATH), "--dry-run"],
                    env=env,
                    text=True,
                    capture_output=True,
                    check=False,
                )
                self.assertEqual(dr.returncode, 0, dr.stderr)
                self.assertFalse((stage / "etc/systemd/system/ha-edge-smoke.timer").exists())
                self.assertIn(f"OnCalendar={expected_cal}", dr.stdout)

                # Real staged install
                ins = subprocess.run(
                    ["bash", str(INSTALL_PATH)],
                    env=env,
                    text=True,
                    capture_output=True,
                    check=False,
                )
                self.assertEqual(ins.returncode, 0, ins.stderr)
                timer_text = (stage / "etc/systemd/system/ha-edge-smoke.timer").read_text(
                    encoding="utf-8"
                )
                self.assertIn(f"OnCalendar={expected_cal}", timer_text)
                self.assertNotIn("OnCalendar=*:00", timer_text)
                self.assertTrue((stage / "usr/local/sbin/ha-edge-smoke").is_file())
                self.assertTrue(
                    (stage / "usr/local/lib/unbottled-ha/edge-smoke/edge-smoke.mjs").is_file()
                )
                self.assertTrue(
                    (stage / "usr/local/lib/unbottled-ha/edge-smoke/package-lock.json").is_file()
                )

                # Uninstall preserves state by default and never touches ha-failover
                (stage / "var/lib/ha-edge-smoke/state.json").write_text("{}", encoding="utf-8")
                un1 = subprocess.run(
                    ["bash", str(UNINSTALL_PATH)],
                    env=env,
                    text=True,
                    capture_output=True,
                    check=False,
                )
                self.assertEqual(un1.returncode, 0, un1.stderr)
                self.assertFalse((stage / "etc/systemd/system/ha-edge-smoke.timer").exists())
                self.assertFalse((stage / "usr/local/sbin/ha-edge-smoke").exists())
                self.assertFalse((stage / "usr/local/lib/unbottled-ha/edge-smoke").exists())
                self.assertTrue((stage / "var/lib/ha-edge-smoke/state.json").exists())
                self.assertTrue((stage / "etc/ha-failover/secrets.env").exists())

                # Uninstall --purge-state deletes state dir
                un2 = subprocess.run(
                    ["bash", str(UNINSTALL_PATH), "--purge-state"],
                    env=env,
                    text=True,
                    capture_output=True,
                    check=False,
                )
                self.assertEqual(un2.returncode, 0, un2.stderr)
                self.assertFalse((stage / "var/lib/ha-edge-smoke").exists())
                self.assertTrue((stage / "etc/ha-failover/ha.env").exists())

    def test_install_rejects_unauthorized_recipient(self):
        with tempfile.TemporaryDirectory() as td:
            stage = Path(td)
            (stage / "etc/ha-failover").mkdir(parents=True)
            (stage / "usr/local/sbin").mkdir(parents=True)
            (stage / "etc/ha-failover/ha.env").write_text("HA_NODE=s1\n", encoding="utf-8")
            (stage / "etc/ha-failover/secrets.env").write_text(
                "HA_MAIL_TO=hi@unbottled.ai,someone@example.com\n",
                encoding="utf-8",
            )
            self._write_exec(stage / "usr/local/sbin/ha-mail", "#!/bin/sh\nexit 0\n")

            env = os.environ.copy()
            env["STAGE_ROOT"] = str(stage)
            res = subprocess.run(
                ["bash", str(INSTALL_PATH)],
                env=env,
                text=True,
                capture_output=True,
                check=False,
            )
            self.assertNotEqual(res.returncode, 0)
            self.assertIn("disallowed recipient", res.stderr)


if __name__ == "__main__":
    unittest.main(verbosity=2)
