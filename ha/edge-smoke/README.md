# Cross-node server-side browser smoke (`ha/edge-smoke/`)

Real headless Chromium monitoring that runs directly on S1 and S2 so broken hydration, missing JS chunks, console errors, or broken pages are caught even when the operator's PC is offline.

- **S1** checks **S2's public edge** (`179.198.214.41`) at `:04, :19, :34, :49` (`OnCalendar=*:04/15:00`).
- **S2** checks **S1's public edge** (`72.61.156.49`) at `:11, :26, :41, :56` (`OnCalendar=*:11/15:00`).

Both schedules stay off minute `:00` (Hostinger's top-of-hour hypervisor CPU-steal burst) and off each other so the two nodes never overlap.

## Pinned image & measured footprint

- **Image (exact digest):**
  `mcr.microsoft.com/playwright:v1.64.1-noble@sha256:2f05f8a734509a7b3f26a912639488ee08f58a7b292d14d62271bcff9038768f`
  (`linux/amd64` manifest: `sha256:ee15712262f017b8157421b212b12099146645f44b1bc5c0514cbbe6a229b1d0`)
- **Disk size:** ~990 MB compressed download, **2.54 GB** unpacked (`2,542,763,454` bytes) + **14 MB** for `playwright-core@1.64.1` (pinned in `package-lock.json`, installed once by `install.sh` with `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`).
- **Runtime footprint (measured locally against live S1 & S2, 6 pages across 3 locales):**
  - **S1 (`72.61.156.49`):** 6/6 passed in **13.0 s** (13.4 s container wall time), peak cgroup RAM **263 MiB** (`275,820,544` bytes).
  - **S2 (`179.198.214.41`):** 6/6 passed in **14.0 s** (14.5 s container wall time), peak cgroup RAM **263 MiB** (`275,763,200` bytes).
- **Resource caps & isolation:** single Chromium browser, sequential fresh contexts, `flock` lock prevents parallel runs, container runs as `pwuser` (`1001:1001`) with `--memory=1g --memory-swap=1g --cpus=1 --pids-limit=256 --shm-size=256m --read-only --security-opt=no-new-privileges:true`, systemd `Nice=15`, `IOSchedulingClass=idle`, `MemoryMax=1280M`, `TimeoutStartSec=4min`.

## What each run checks

`edge-smoke.mjs` pins `unbottled.ai` and `www.unbottled.ai` to the target edge IP via Chromium `--host-resolver-rules` (verifying `resp.serverAddr().ipAddress` matches the target IP) and checks 6 routes across `en-US`, `fr-FR`, and `sk-SK`:

1. `/en-US/story` — visible + React-hydrated `main h1, h1`
2. `/fr-FR/story` — visible + React-hydrated `main h1, h1`
3. `/en-US/models` — visible + React-hydrated model link
4. `/sk-SK/models` — visible + React-hydrated model link
5. `/en-US/threads/incognito/new` — visible + React-hydrated chat composer (or out-of-credits card)
6. `/en-US/subscription/buy` — visible + React-hydrated plan tier button + guest click selection + visible signup link

Every page fails on own-origin HTTP `>= 400` responses, `pageerror`, own-origin `console.error`, own-origin script/CSS/document `requestfailed`, missing/unhydrated target element (`__reactFiber$` / `__reactProps$`), or Next.js/app error boundary text.

## Alerting

Alerts go exclusively through the existing `/usr/local/sbin/ha-mail` (`ha/failover/ha-mail.py`). Before installing or mailing, `edge-smoke-state.py` verifies `HA_MAIL_TO` in `/etc/ha-failover/secrets.env` contains **only** `hi@unbottled.ai` and/or `thea@unbottled.ai` (without ever reading or printing credentials).

- **Flap guard:** 1 failure is logged silently; alert fires after **2 consecutive failures** (30 min).
- **Deduplication:** subsequent failures are suppressed with a reminder every 16 failures (4 h).
- **Recovery:** one recovery email is sent when a previously alerted target passes again.
- **Offline guard:** if the checking box itself loses public internet (fewer than 2 of `1.1.1.1`, `8.8.8.8`, `9.9.9.9` reachable on `:443`), the run is skipped without modifying the failure counter.
- **Maintenance mute:** `ha-edge-smoke hold "<reason>"` / `ha-edge-smoke unhold`.

## Install / uninstall (operator step on each node)

Safe on S2: never touches `heilpraktiker` (`next-vibe-app` on S2), `prod-postgres`, Caddy, or `/etc/ha-failover/`.

```bash
# Preview (writes nothing):
bash ha/edge-smoke/install.sh --dry-run

# Install, pull pinned image, install playwright-core@1.64.1, enable timer:
bash ha/edge-smoke/install.sh

# Verify one real check without modifying alert state:
ha-edge-smoke test-run
ha-edge-smoke status

# Uninstall (keeps /var/lib/ha-edge-smoke and image by default):
bash ha/edge-smoke/uninstall.sh
# Full cleanup including state and Playwright image:
bash ha/edge-smoke/uninstall.sh --purge-state --purge-image
```

## Local tests (no servers or Docker required)

```bash
python3 ha/edge-smoke/test-edge-smoke.py
```
