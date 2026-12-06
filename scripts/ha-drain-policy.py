"""Deploy drain policy: should a draining node keep waiting for its work?

`scripts/ha-node-drain.sh app-wait` pipes the app's two drain status files
(`status-next.json`, `status-server.json`, one JSON object per line, written
every second by src/vibe/platforms/web/drain.ts) into this script and acts on
the first word of the single output line:

    <verdict> <busy> <wsClients> <hubDrained 0|1> <summary...>

Verdicts:
    unknown   fewer than two fresh status files (the script keeps polling and
              fails once no fresh status arrived for the stall limit)
    idle      no busy work at all
    wait      busy, and every item still makes progress
    stalled   at least one item made no progress for --stall seconds: a leak
              (or a hung item). The summary starts with STALLED[...] naming
              the ids. The deploy fails fast and leaves the app running.
    ceiling   everything still progresses, but the node has drained for
              --max-wait seconds: the safety net. The deploy fails loudly.

Progress signals per item (from the status files):
    AI loops  idleMs = time since the last stream part or phase change. A loop
              that awaits a dispatched tool call (pendingTools) streams
              nothing by design; it is reported as waiting on that tool and
              is bounded only by the ceiling.
    AI runs   judged through the loop with the same id when one is active
              (the run wraps the loop), otherwise by their own idleMs.
    HTTP      the request that went longest without progress (start or last
              streamed body chunk).
    tasks     async tool tasks and cron attempts carry no progress signal:
              judged by their age.
HTTP, tasks and counters without detail are judged only while no AI loop or
run on the node is alive: they often wait on that AI work (a headless run's
request, a loop's async tool task). Once the AI work is gone, they are judged.
Status files of an image without idleMs fall back to min(age, drain elapsed),
i.e. the old fixed-timeout behaviour.

No dependencies beyond the standard library (runs on the HA hosts).
Tests: scripts/test-ha-drain-policy.py.
"""
import argparse
import datetime
import json
import sys

FRESH_SECONDS = 10


def fmt_age(seconds):
    """Compact duration for log lines: 45s, 28m03s, 1h02m."""
    seconds = max(0, int(seconds))
    if seconds < 60:
        return "%ds" % seconds
    if seconds < 3600:
        return "%dm%02ds" % (seconds // 60, seconds % 60)
    return "%dh%02dm" % (seconds // 3600, (seconds % 3600) // 60)


def _seconds(ms):
    return ms / 1000.0 if isinstance(ms, (int, float)) else None


class Item:
    """One piece of busy work and how long it has gone without progress."""

    def __init__(self, label, idle, age=None, ai=False, tool_wait=None, extra=""):
        self.label = label
        self.idle = idle
        self.age = age
        self.ai = ai
        self.tool_wait = tool_wait
        self.extra = extra

    def describe(self):
        parts = []
        if self.age is not None:
            parts.append("age=" + fmt_age(self.age))
        parts.append("idle=" + fmt_age(self.idle))
        if self.tool_wait:
            parts.append("waiting-on-tool=" + ",".join(self.tool_wait))
        if self.extra:
            parts.append(self.extra)
        return "%s[%s]" % (self.label, " ".join(parts))


def parse_statuses(lines, now):
    """Fresh status objects (written within FRESH_SECONDS) from raw lines."""
    fresh = []
    for line in lines:
        line = line.strip()
        if not line:
            continue
        try:
            status = json.loads(line)
            at = datetime.datetime.fromisoformat(status["at"].replace("Z", "+00:00"))
        except (ValueError, KeyError, TypeError, AttributeError):
            continue
        if (now - at).total_seconds() > FRESH_SECONDS:
            continue
        fresh.append(status)
    return fresh


def _items(status, elapsed):
    """Busy items of one process. Legacy entries without idleMs count from drain start."""
    role = status.get("role", "?")
    counts = status.get("counts") or {}
    work = status.get("activeAiWork") or {}
    items = []

    def legacy_idle(entry):
        age = _seconds(entry.get("ageMs"))
        return min(age, elapsed) if age is not None else elapsed

    loops = work.get("loops") or []
    loop_by_id = {}
    for loop in loops:
        idle = _seconds(loop.get("idleMs"))
        holds = loop.get("creditHoldIds") or []
        item = Item(
            "%s.loop=%s" % (role, loop.get("id")),
            idle if idle is not None else legacy_idle(loop),
            _seconds(loop.get("ageMs")),
            ai=True,
            tool_wait=list(loop.get("pendingTools") or []) or None,
            extra="phase=%s%s" % (loop.get("phase"), " holds=%d" % len(holds) if holds else ""),
        )
        loop_by_id[loop.get("id")] = item
        items.append(item)

    runs = work.get("runs") or []
    for run in runs:
        loop = loop_by_id.get(run.get("id"))
        label = "%s.run=%s" % (role, run.get("id"))
        extra = "kind=%s phase=%s" % (run.get("kind"), run.get("phase"))
        if loop is not None:
            # The run wraps this loop: its liveness is the loop's.
            items.append(Item(label, loop.idle, _seconds(run.get("ageMs")), ai=True,
                              tool_wait=loop.tool_wait, extra=extra + " via-loop"))
            continue
        idle = _seconds(run.get("idleMs"))
        items.append(Item(label, idle if idle is not None else legacy_idle(run),
                          _seconds(run.get("ageMs")), ai=True, extra=extra))

    tasks = status.get("tasksDetail")
    if isinstance(tasks, list):
        for task in tasks:
            age = _seconds(task.get("ageMs")) or 0.0
            items.append(Item("%s.task=%s" % (role, task.get("id")), age, age,
                              extra="label=" + str(task.get("label", "?")).replace(" ", "_")))

    http_count = counts.get("http", 0)
    if http_count:
        stalest = status.get("stalestHttpRequest") or {}
        oldest = status.get("oldestHttpRequest") or {}
        source = stalest or oldest
        idle = _seconds(stalest.get("idleMs"))
        if idle is None:
            age = _seconds(oldest.get("ageMs"))
            idle = min(age, elapsed) if age is not None else elapsed
        items.append(Item(
            "%s.http=%d" % (role, http_count), idle, _seconds(source.get("ageMs")),
            extra="stalest=%s_%s_%s_req=%s" % (source.get("method", "?"), source.get("endpoint", "?"),
                                               source.get("phase", "?"), source.get("requestId")),
        ))

    # Counters the details above do not cover (new kinds, or detail missing):
    # no progress signal at all, so they count from drain start.
    detailed = {"loops": len(loops), "runs": len(runs), "http": http_count,
                "tasks": len(tasks) if isinstance(tasks, list) else 0}
    for key, value in counts.items():
        if key.startswith("ws") or not isinstance(value, (int, float)):
            continue
        missing = int(value) - detailed.get(key, 0)
        if missing > 0:
            items.append(Item("%s.%s=%d" % (role, key, missing), elapsed, ai=key in ("loops", "runs"),
                              extra="no-detail"))
    return items


def decide(statuses, elapsed, stall, max_wait):
    """Pure decision over the fresh statuses. Returns (verdict, busy, ws, hub, summary)."""
    busy, ws, hub_drained = 0, 0, False
    for status in statuses:
        counts = status.get("counts") or {}
        if status.get("role") == "server" and status.get("wsClosed") is True and counts.get("wsClients") == 0:
            hub_drained = True
        for key, value in counts.items():
            if not isinstance(value, (int, float)):
                continue
            if key.startswith("ws"):
                if key == "wsClients":
                    ws += int(value)
            else:
                busy += int(value)
    if len(statuses) != 2:
        return ("unknown", busy, ws, hub_drained, "waiting for both drain status files")
    if busy == 0:
        return ("idle", 0, ws, hub_drained, "idle")

    items = [item for status in statuses for item in _items(status, elapsed)]

    def is_stalled(item):
        return item.idle >= stall and not item.tool_wait

    ai_alive = any(item.ai and not is_stalled(item) for item in items)
    stalled = [item for item in items if is_stalled(item) and (item.ai or not ai_alive)]
    items.sort(key=lambda item: -item.idle)
    summary = " ".join(item.describe() for item in items) or "busy=%d (no detail)" % busy
    if stalled:
        ids = " ".join(item.label for item in stalled)
        return ("stalled", busy, ws, hub_drained,
                "STALLED[%s no progress for >=%s] %s" % (ids, fmt_age(stall), summary))
    if elapsed >= max_wait:
        return ("ceiling", busy, ws, hub_drained, summary)
    return ("wait", busy, ws, hub_drained, summary)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.split("\n", 1)[0])
    parser.add_argument("--elapsed", type=float, required=True, help="seconds since the drain request")
    parser.add_argument("--stall", type=float, required=True, help="no-progress limit (seconds)")
    parser.add_argument("--max-wait", type=float, required=True, help="hard ceiling (seconds)")
    args = parser.parse_args(argv)
    now = datetime.datetime.now(datetime.timezone.utc)
    verdict, busy, ws, hub, summary = decide(parse_statuses(sys.stdin, now), args.elapsed,
                                             args.stall, args.max_wait)
    print(verdict, busy, ws, int(hub), summary)


if __name__ == "__main__":
    main()
