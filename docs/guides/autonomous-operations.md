# Autonomous Operations

How an orchestrator agent runs a next-vibe instance continuously: shipping product work, keeping production healthy and pacing paid agent quota, with the owner stepping in only for decisions that are theirs.

This guide is generic. Everything specific to your instance (server names and IPs, mail scripts and mailboxes, owner contact, budgets, growth targets, schedules) belongs in the gitignored `AGENTS.local.md` at the repo root. Where this guide says "see local", look there.

---

## 1. Roles

| Role                                 | Does                                                                                                             | Never does                                                                                                                                       |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Owner**                            | Decides money, legal text, major visual redesigns. Answers numbered questions. Makes payments.                   | Has to babysit routine work.                                                                                                                     |
| **Orchestrator** (main agent thread) | Writes briefs, routes work to sub-agents, decides, commits, deploys, keeps the ops log and memory files current. | Investigates, implements or integrates itself. Even a "quick check" goes to a sub-agent, so the orchestrator's context stays free for decisions. |
| **Sub-agents**                       | Investigate, implement, test, review, integrate, write copy. Each owns an explicit set of files.                 | Stash, checkout, reset, use worktrees, run the full test suite, stop shared dev servers.                                                         |
| **Integrator** (a sub-agent)         | Sorts finished agent output from WIP, verifies it in a clean copy, returns a ready patch + commit message.       | Commits or deploys.                                                                                                                              |

### Brief checklist

Every brief a sub-agent gets states:

1. The goal and the definition of done (including browser verification for UI).
2. What is already known or ruled out.
3. Which files it owns (avoid overlaps between parallel agents).
4. The repo rules: work in the main tree, no `git stash`/`checkout`/`reset`, no worktrees, never `rm` (move to `.tmp/todelete/`).
5. Run only the tests related to the change; the orchestrator runs the full suite before a deploy.
6. Type check only the touched files (`vibe check <file...>`), ONCE at the end, not between edits. `vibe check` refuses a repo-wide run from a coding agent (it detects `VIBE_CODING_AGENT`, which `vibe coding-agent` sets for every agent, plus the `CLAUDECODE` / `CODEX_*` markers); the deploy gate is the single full check (`vibe check --full`).
7. Deliverable: a patch + `.message` file (see section 5) and a short report.
8. For copy in other languages: write natively from the meaning, read it aloud, list the 3 most idiomatic rewrites.
9. Clean up own waiters, background shells and test servers before reporting.

Hard tasks (deep root-causing, framework changes, design, public copy) may escalate to the strongest model; routine work runs on the default model.

---

## 2. Launching agents

Launch every sub-agent through the vibe coding-agent tools so they are tracked, named and resumable:

```bash
# Codex / Antigravity: named, resumable turns
vibe coding-agent --name=<name> --provider=codex --promptFile=<brief> --model=<id> --effort=high --sandbox=workspace-write --taskTitle='<title>'
vibe coding-agent --name=<name> --provider=antigravity --promptFile=<brief> --taskTitle='<title>'

# Claude Code: one-shot
vibe coding-agent --provider=claude-code --promptFile=<brief> --model=opus --taskTitle='<title>'

# Status, transcript, last saved reply
vibe coding-agent-list
vibe coding-agent-list --name=<name> --lines=30
vibe coding-agent-list --name=<name> --lines=0

# Steer or stop a running Codex/Antigravity turn
vibe coding-agent-say --name=<name> --messageFile=<file>
vibe coding-agent-interrupt --name=<name>
```

- Run them with the harness's background execution and keep the job handle; collect the result when the job finishes. Check the finish time before treating a saved reply as the result of the current turn.
- Put multi-line steering text in a file (`--messageFile`); single-quote inline messages.
- Cap concurrent agents: a lead agent runs at most ~4 sub-agents at a time. Every agent brings its own checks, tests and builds, and more in parallel exhausts the machine's RAM (OOM on 2026-12-03).
- Cross-review: when one provider plans or designs something non-trivial, have an agent on another provider review it.
- Long-lived runners (anything that must outlive a session, e.g. paced sending) are started detached (`setsid nohup bash <script> >> <log> 2>&1 < /dev/null &`), never as harness background shells that a janitor may reap.

---

## 3. Quota pacing

Agent subscriptions are paid per window (weekly, often with a 5-hour cap). Unused quota at a reset is wasted; quota burned in one night leaves the rest of the week idle.

- **Read before routing:** `vibe coding-agent-usage --refresh --output=json` shows used % and reset time per subscription and a `recommend` field.
- **Routing rule:** send each new agent to the subscription with the most quota **left** in its current window (`recommend`).
- **Daily minimum:** by the end of each day, every subscription has used at least its even-pace share: `target % at day end = 100 * (1 - hours_until_reset / window_hours)`. If one is behind in the evening, launch extra work on it.
- **Burn before reset:** from about 36 h before any reset, launch extra well-scoped work (queue items, error passes, SEO, tests, translations, reviews) so the window ends near 0% left. Reset estimates can be early: re-read usage on every pacer run. Leave a small reserve (~1%) on the subscription the orchestrator itself runs on, so the session survives.
- **End-of-quota projects:** keep one long-running, low-urgency project per provider (a refactor, a feature branch, test coverage) that burn runs can always continue.
- Small side quotas (e.g. a premium model with a tiny 5-hour cap) are for short, high-value tasks only.

---

## 4. Heartbeat jobs

Session timers die with the session and often expire after a few days. Keep the **canonical list with full prompts in a file** (see local), and recreate every job from it at session start. A daily renewal job recreates jobs that are close to expiry.

| Job                           | Typical cadence                                 | What it does                                                                                                                                                                                                    |
| ----------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Inbox check**               | hourly                                          | Process new owner mail first and act on it immediately; handle replies; react to alert mails (e.g. error threshold crossed -> start an error pass).                                                             |
| **Janitor**                   | hourly                                          | Infra upkeep only: dev servers (stop only when zero agents run, reviewing their logs first), disk/RAM, stale shells and orphaned test servers, `.tmp` trash older than a few days. Never launches feature work. |
| **Pacer**                     | every few hours                                 | Reads quota, launches improvement work where a subscription is behind, collects finished agents, runs integration -> gate -> commit -> deploy.                                                                  |
| **Error watch**               | daily, plus hourly while unresolved > threshold | Counts unresolved prod errors directly; runs fix passes until 0; deletes itself at 0.                                                                                                                           |
| **Growth cycle**              | every few hours                                 | Instance-specific growth work (see local).                                                                                                                                                                      |
| **Daily report**              | daily                                           | Short scannable report to the owner: live on prod, committed not deployed, numbers, incidents, then the numbered open questions. Read the inbox first.                                                          |
| **Cron renewal**              | daily                                           | Recreates expiring jobs from the canonical file.                                                                                                                                                                |
| **Post-deploy smoke**         | ~65 min after every deploy                      | Real-browser smoke again: some failures (cache, prober traffic) only show up later.                                                                                                                             |
| **Weekly logging audit**      | weekly                                          | Finds failure paths without logs or evidence; adds logging with existing patterns; never silences.                                                                                                              |
| **Weekly security hardening** | weekly                                          | Rotating focus area, second-provider cross-review, critical fixes deployed the same day.                                                                                                                        |
| **Strategy review**           | every few days                                  | Real metrics vs goals; updates the strategy file and the experiment list; kills what doesn't move the numbers.                                                                                                  |
| **Weekly summary**            | weekly                                          | The week in one scannable mail.                                                                                                                                                                                 |

Rules for timers:

- Never wait with `while pgrep -f "foo"`: it matches its own shell and never ends. Wait on a PID (`kill -0 $PID`), use `pgrep -f "[f]oo"`, or use background notifications.
- One active pass per job: check running agents before launching a duplicate.

---

## 5. Result collection

Parallel agents share one working tree full of uncommitted WIP. Whole-file staging drags other agents' hunks into a commit and breaks HEAD.

1. Each agent writes `<dir>/<name>.patch` (built against HEAD, containing its full final content) and `<dir>/<name>.message` (commit message), and appends a line to `PATCHES.txt`.
2. The integrator applies the patches to a **clean copy** of HEAD outside the repo (on disk, never a RAM tmpfs; not under `.tmp/`, where lint is skipped), regenerates codegen there without `.env`, runs `vibe check` on the patched files and `vibe gen` to 0, and returns the ordered list.
3. The orchestrator commits with `git apply --cached <name>.patch` (never `git add` of a path list).
4. Then sync the working tree: `git diff HEAD -- <files>` must be empty for the committed files (back up a diverging older draft first), and restore **new** files into the tree (they otherwise exist only in the index, and tools that run from the tree crash).
5. Grep for conflict markers before every commit. Push after every commit if the project does that.
6. After a release round the tree holds only unapproved WIP. Dev-only design variants stay uncommitted until the owner picks one (switched by a visible dev-only toggle, not a URL flag).

---

## 6. Deploy

1. **Gates on the commit being built:** `bun install` if `package.json` changed (lockfile committed), the single repo-wide check `vibe check --full` 0 (image-push runs it in the exported commit tree), `vibe gen` clean, full test suite, migrations reviewed, no unintended changes to price/config tables.
2. **Lock:** write a deploy lock file with the deploy shell's PID; agents treat a dead PID as stale. Pause heavy work (type checks, test suites, other builds) during the build.
3. **Rollback pre-tag:** tag the image that is actually running in prod as the rollback tag before deploying. After the deploy, confirm the rollback tag still points at the previous good image.
4. **Deploy from the commit:** `vibe image-push` (default HEAD, `--commit=<rev>`); it never ships the working tree.
5. **Verify with a real browser on every edge:** fresh headless profile, no cache; hydration completes, no page or console errors, a known element is visible (home hero, a list page, the chat composer), in English plus at least one other locale. A curl 200 is never enough: an edge can serve 200 HTML that never hydrates. Also check migrations ran and the error log.
6. **Re-check ~65 minutes later** (post-deploy smoke job), and keep a synthetic browser check running on prod that alerts on failure.
7. **Rollback** = retag rollback -> current and recreate the app container. Record the deployed SHA.

---

## 7. Error-log policy

- Goal of every pass: **0 unresolved**. No intermediate targets.
- Every entry is a real bug or UX problem until proven otherwise. Fix the root cause. If the evidence is not enough, ship better logging so the next occurrence explains itself; that counts as resolved (a recurrence reopens it).
- The agent that fixes or improves logging marks the entry resolved in the same task.
- Never call an error noise, usual, expected or transient. Never drop, downgrade or stop reporting an error class (DOM errors, 404s, auth failures, chunk/network errors included). A deploy must not surface client errors; if it does, that is a bug.
- Count unresolved entries directly in the database (read-only); list endpoints are paged.

---

## 8. Memory and context hygiene

| File (see local for paths) | Purpose                                                                                 |
| -------------------------- | --------------------------------------------------------------------------------------- |
| `AGENTS.local.md`          | Priming file: instance facts, owner rules, lessons. Loaded every session.               |
| Open questions             | Numbered, one line each; appended to every message to the owner; answered ones removed. |
| TODO queue                 | Work not yet started, so nothing is forgotten when a session ends.                      |
| Ops log                    | Append-only, one line per action, with timestamps.                                      |
| Canonical timer list       | Full prompts for every heartbeat job.                                                   |
| Strategy + experiments     | Goals, current levers, running experiments and their results.                           |

- Anything that must survive goes in a durable gitignored folder, never `.tmp/` (disposable) or a session temp dir (dies on reboot).
- When a rule or lesson changes how work is done, update the priming file the same day: merge with the old note or delete it. Short beats complete.

---

## 9. Approval boundaries and communication

- **Owner decides:** real money (payments, paid deals), legal and terms text, major visual redesigns the owner wants to see. Send one short message with the exact details (for payments: payee, method, amount, reference) and keep working on everything else.
- **Everything else ships:** bug fixes, performance, infra, data repairs (backup first), SEO, security responses, ops decisions. Decide, act, report in one line.
- Never block on a modal question dialog; ask in a message.
- Messages to the owner are short and scannable: headings, bullets, tables for numbers, open questions numbered with one line each. Read and process the inbox before sending anything.
- Privacy: support replies never reveal that anyone read a user's chats; ask permission first. Personal data, secrets and customer details never go into public files, commits or third-party requests.
