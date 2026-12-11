# example.com HA: current state (2026-11-27)

## Deployment configuration

Copy `ha/ha.local.env.example` to `ha/ha.local.env` and set your domain, node addresses, SSH targets, Caddy paths and container names. The addresses in this guide are examples. Load the shared settings before calling Compose or rendering a template:

```bash
. ha/local-env.sh
docker compose -f ha/edge-lb/docker-compose.s2-edge.yml config --quiet
python3 ha/render-config.py ha/edge-lb/s1-site.caddy.tmpl > /path/to/candidate.caddy
```

- For a configured HA pair, `image-push` reads the ignored shared and per-node settings from the workstation before exporting or building the release. It passes the selected deployment values to the drain, canary, database check and deploy scripts for that SSH command and its children. The installed failover environment supplies host-specific settings. Set the secondary image tag explicitly. DNS zone records are only needed when provisioning DNS.
- **For standalone failover and smoke services**, merge `ha/failover/ha.env.s1.local` or `ha/failover/ha.env.s2.local` into that node's existing `/etc/ha-failover/ha.env`. Keep node-specific additions already on the host. This file configures the deploy driver, drain and canary scripts, failover watchdog and browser smoke monitor. Use mode 0600. Set the shared `HA_S1_WG`, `HA_S2_WG`, and `HA_DOMAIN` in the S2 Compose environment for standalone Compose calls.
- Copy `ha/ha.local.env` to the checkout on both nodes, or point `HA_LOCAL_ENV` to a protected copy. Keep SMTP credentials in the existing `/etc/ha-failover/secrets.env`. Set `HA_MAIL_ALLOWED_TO` in each node's settings to the operations inboxes eligible for smoke alerts.
- Copy `ha/edge-dns/zone.records.local` to both DNS source directories. For a new installation, start with `zone.records.example` and supply every existing static record. To preview, set `EDGE_ZONE_DIR` to a disposable directory and run `ha/edge-dns/edge-up.sh s1 --dry-run` (or `s2`). It renders the initial zone and named configuration. The health daemon then uses the rendered template in that directory for updates. Render the DNS publisher unit files with the same environment.
- Render Caddy, WireGuard, PgBouncer, keepalived, Redis, and readiness templates containing `@@HA_…@@` before installation. Stage the rendered Caddy site and the matching `routing/peer.caddy` together. The peer snippet now takes the remote edge address and the public hostname. Preserve the existing mounted Caddyfile inode when applying the validated result.
- For legacy logical replication, use the `HA_LOGICAL_*` settings to keep your existing database, role, publication, subscription and slot. The keepalived hook reads the existing `/etc/keepalived/pg-notify.env` and uses `HA_LOGICAL_REPLICA_DB` and `HA_LOGICAL_SUBSCRIPTION` from that file.
- Use `scripts/ha-fleet.local.conf` for `scripts/deploy-ha.sh`, or supply `HA_FLEET` or `HA_FLEET_FILE`. The fleet example is illustrative. For image-push, set `SSH_DEPLOY_SCRIPT`, `SSH_SERVER_ENV_PATH`, `SSH_SERVER2_DEPLOY_SCRIPT`, `SSH_SERVER2_IMAGE_TAG`, and `SSH_SERVER2_RELAY_ADDR` in the workstation's ignored `.env`. Set `NEXT_PUBLIC_PROJECT_URL` where the public project domain differs from the app URL.
- On a test runner, use `PRODUCTION_GUARD_HOSTS` to block the production domain, public and private node addresses, and any additional endpoints. The guard also protects non-loopback hosts from `NEXT_PUBLIC_APP_URL` and `NEXT_PUBLIC_PROJECT_URL`. Use `PRODUCTION_GUARD_DATABASES` for production database names.

Two boxes in two datacenters, both serving example.com from the same data.

**November 27 planned switchover.** Production moved from S1 to S2 and back to S1 with clean PostgreSQL fences, matching counts at both replay barriers and signed verification of new object versions. Both edges served the monitored public documents and authenticated reads. Queued writes took 13.31 s forward and 10.31 s on return. Fresh browsers saw tracking 401s during both cuts, and established WebSockets needed to reconnect. An unexpected S1 power loss still has no measured production recovery time. [Q104 measurements and recovery evidence](../scratchpad/incident/ha-review-2026-11-24.md#drill-results-2026-11-27)

|          | Server 1 (203.0.113.10, prod)                                                | Server 2 (198.51.100.20, co-hosts the co-hosted site)                                                                                                     |
| -------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| App      | `next-vibe-app` (split port 3000 + WS 4000), runs migrations + task runner   | `next-vibe-app-ha` (single port, `192.0.2.2:3100` WG only), no migrations/seeds/tasks                                                                     |
| Caddy    | `/caddy/Caddyfile`: local app first, pinned HTTPS to the S2 edge as fallback | caddy-docker-proxy; sites live on the `next-vibe-edge` container (`docker-compose.s2-edge.yml`): local app first, pinned HTTPS to the S1 edge as fallback |
| Postgres | `prod-postgres` primary, slot `s2_replica`, `max_slot_wal_keep_size=20GB`    | `next-vibe-pg-replica` hot standby streaming over WG (`ha/postgres/s2-streaming-replica.sh status`)                                                       |
| Redis    | `prod-redis` (shared pub/sub for both apps)                                  | (local `next-vibe-redis` idle, used only after failover)                                                                                                  |
| MinIO    | `prod-minio` bucket `chat-media` (shared by both apps)                       | `next-vibe-minio` = replication target of S1 (rule dbp1gq4es4tc78049v6g)                                                                                  |
| DNS      | PowerDNS `ns1` + health daemon                                               | PowerDNS `ns2` + health daemon                                                                                                                            |
| Certs    | Caddy HTTP-01                                                                | Caddy HTTP-01                                                                                                                                             |

- **Link:** plain WireGuard over UDP 51820 between the boxes' public addresses, IPv6 or IPv4 (192.0.2.1 / 192.0.2.2, PersistentKeepalive 25, `MTU = 1280` pinned in both wg0.conf since November 26, Endpoint in wg0.conf = the peer's IPv6). On 2026-11-13 the provider dropped ALL IPv4 UDP from S1 to S2 from ~13:14 to ~13:33 UTC (any port; ICMP, TCP and IPv6 UDP kept working), most likely DDoS mitigation after a multi-GB WG burst. The watchdog (`ha-failover watch`) flips the peer endpoint between the IPv6 and IPv4 address (`HA_WG_ENDPOINTS`) when the handshake is older than 300 s (a live link was seen at ~200 s under bulk traffic, so 180 s was too tight); WG roams, so one side flipping is enough. IPv4 is ~7x faster for bulk (relay 28 MB/s vs 4 MB/s over IPv6). S2's wg0 had MTU 65456 (wstunnel leftover), which fragmented big S2->S1 packets and wedged the S2 app's DB pool; fixed. Each box's `ha-host-fw.service` accepts UDP 51820 only from the peer (v4 and v6). Big transfers over WG (image relay) are what likely tripped the filter: keep them to one at a time.
- **NO tunnelling / relay binaries on these boxes, ever** (wstunnel, chisel, frp, ngrok, gost, cloudflared, socat, `nc -l` listeners, ...). Hostinger runs an hourly in-VM scanner through qemu-guest-agent (`/.hstgr-telemetry-* --threshold 20`) and hard-stops the VPS when it sees one: S1 was shut down for "malware, Process: wstunnel" on 2026-11-12 22:09 UTC. The old "WG over wstunnel TCP 8443" link was removed 2026-11-13; direct UDP was never actually blocked.
- **WG-IP forwarders:** `pg-wg-forward` (S1, `192.0.2.1:5432` -> `prod-postgres`) and `minio-wg-forward` (S2, `192.0.2.2:9000` -> `next-vibe-minio`) are `haproxy:3.2-alpine` TCP proxies using `wireguard/wg-forward.haproxy.cfg` (copy at `/root/ha-wg-forward/`), started with the `docker run` line in that file. They replaced ad-hoc socat containers (kept stopped as `*-socat-old` for rollback).
- **Host firewall:** `scripts/ha-host-fw.sh` + `scripts/ha-host-fw.service` on both boxes (peer IPs in `/etc/default/ha-host-fw`). Public surface: 22, 80, 443, plus 53 tcp/udp rate-limited per source IP (hashlimit: 30 q/s burst 60 UDP, 1500 q/s global UDP ceiling, 5 new TCP conns/s; `DNS_OPEN=0` in `/etc/default/ha-host-fw` drops 53 again). Drops public 3000/4000 (app ports that bypass Caddy), 5355 (LLMNR), and UDP 51820 from non-peers. The WG and docker-network paths are untouched. Rollback: `systemctl disable --now ha-host-fw`.
- **Image relay (deploys):** `vibe image-push` pipes `docker save [| delta layer filter] | pigz/gzip | ssh -T` from S1 to `root@198.51.100.20` (S2's PUBLIC IP, plain SSH/TCP, `SSH_SERVER2_RELAY_ADDR`) with S1's `/root/.ssh/ha-image-relay` key. On S2 that key is pinned in `/root/.ssh/authorized_keys` as `restrict,from="192.0.2.1,203.0.113.10,2001:db8:1::1",command="gunzip | docker load"`, so it can do nothing else and only from S1. Both workstation->S1 (using `zstd` when available) and S1->S2 (`pigz`->`gunzip` under the unchanged restricted key) omit shared ChainID prefix layers already anchored on the receiver (and verified in `ctr -n moby content ls` on S2's `overlayfs` containerd image store), with automatic full-image retry on any delta load failure. NOT over WireGuard since 2026-11-13: every multi-GB WG/UDP burst tripped Hostinger's "DDoS-Filterung" (S2 2026-11-09 18:39-19:42 UTC during the first WG data copies, S1 2026-11-13 09:09-09:20 UTC during a 1 GB WG speed test, S2 2026-11-13 13:14-13:25 + 13:34-ongoing UTC v4 and 13:30-13:40 v6 around the 6 GB image relays), which then drops ALL UDP between the boxes, i.e. WireGuard. Rule: no bulk copies over WG. Bulk goes over SSH/TCP between the public IPs with a restricted key; WG carries only replication + app traffic. Rejoin base backups over WG must be rate-limited (`pg_basebackup --max-rate=5M`). New box pair: `ssh-keygen -t ed25519 -N "" -f /root/.ssh/ha-image-relay` on the sender, add the pinned line on the receiver.
- **Edge and DNS:** both edges check the local app and writable PostgreSQL using `/_ha/ready`. The fallback hop uses verified HTTPS to the peer's fixed public IP. Each authoritative nameserver probes both local-only readiness routes, drops after one failed check and restores after two passes. Configured sweep interval 2 s, probe deadline 2 s, apex/www TTL 10 s. The host path unit reloads the changed zone and purges the two cached answers immediately; the BIND polling interval is 5 s as a fallback. Clients with cached records still enter through their original edge. Manual DNS drain uses `/srv/ha-edge/zones/drain.s1` or `drain.s2` on both boxes. The private deploy-drain flag also changes Caddy's origin preference.

- **ACME:** Let's Encrypt may reach either box. Each Caddy answers its own HTTP-01 tokens and relays unknown ones once to the peer over WG (`X-HA-Acme-Fwd` loop guard). TLS-ALPN-01 is disabled for these names. Verified by issuing S2's certs while DNS still pointed at S1. acme.sh/hosttech DNS-01 on S2 is retired (timer disabled).
- **Deploys:** `vibe image-push` relays the image to Server 2, then runs a **drain-based rolling deploy** (see "Drain-based rolling deploys" below): Server 1 leaves rotation, finishes its in-flight AI work, is recreated (`scripts/install-docker.sh`, migrations, auto-rollback to `:rollback`), then takes all traffic back while Server 2 drains and is recreated (`scripts/deploy-ha-node.sh`, tag `:unbottled`, never `:latest`; S1 .env merged with S2 overrides via `ha/scripts/merge-env.py`; auto-rollback to `:unbottled-rollback`), then Server 2 rejoins. `--drain=false` = the old immediate recreate.
- **Image retention (prod servers):** after each node deployed and passed its health check, image-push (`src/vibe/tooling/image-push/remote-retention.ts`, selection in `cleanup-selection.ts`) keeps on that node only: the image of any container (running or stopped), the pinned tags (S1 `:latest` `:rollback` `:prod-current-good`; S2 `:unbottled` `:unbottled-rollback` `:unbottled-prev` and the co-hosted site's `:latest`, always) and the newest 3 builds of `ghcr.io/techfreaque/next-vibe-app` by creation time. Everything else of that repository is untagged with plain `docker rmi` (never `-f`), then `docker image prune -f` (dangling only). Before loading a new image it checks free space on each node and runs the same retention below 30 GB. Only the configured HA boxes, never an explicit `--sshTarget`; `--remoteCleanup=false` = warn only. A failed listing removes nothing.
- **S2 env:** `/opt/next-vibe/.env` = S1's `.env` + S2 overrides; `HA_DATABASE_URL` comes from `/opt/next-vibe/.ha-database-url` (mode 600).

## Database path loss and edge recovery

The November 24 controlled drill returned 200 on all 200 pinned public requests and replayed 54 local 503s on S1. Both authorities withdrew S2 about two seconds after fault injection. [Incident evidence, limits and proposed power-off drill](../scratchpad/incident/ha-review-2026-11-24.md)

On November 26 the Q104 preflight verified all 4,788 current S1 media objects on S2 by signed SHA-256, restored a separate streaming return copy of PostgreSQL on S1, and proved a new S2 MinIO write and delete marker could replicate back to S1. A four-second S2-to-S1 role SSH timeout coincided with S1 renderer lag at 03:00 UTC. The operator aborted before fencing. S1 remained primary and the S2 hold was cleared. Both exercises were still outstanding at the close of that window. [Q104 results and retry windows](../scratchpad/incident/ha-review-2026-11-24.md#drill-results-2026-11-26)

Each host runs `ha-app-readiness@<app>.service`. Systemd starts the probe with `docker exec` inside the existing app container as UID 64193. It follows container recreation, uses the app's effective database credentials and performs one read at a time. A sample checks a 16 KiB response from writable PostgreSQL and the local HTTP renderer. A failed or stale sample returns 503. Caddy's origin listener applies that admission check before forwarding an original request. Both the local and peer listeners bind to loopback inside Caddy. The public peer hop verifies the example.com certificate and terminates after one hop. Each edge also verifies the source IP and a shared 256-bit relay credential. The receiving origin strips the relay credential before passing the request to the application.

A `v1-renderer-cpu-steal` sample rejects admission only while the peer admits requests: the origin asks the peer's `/_ha/admit` once (marked `X-HA-Steal-Check`, which the peer never forwards back) and admits locally with `X-HA-Readiness: v1-renderer-cpu-steal-peer-closed` when the peer is drained, stalled or unreachable. Before 2026-12-05 a sub-second steal sample on the only serving node during a deploy drain returned 503s for about 2 s (edge-1205). Caddy retries the admission GET before sending any request body. If an origin subsequently returns 500, 502, 503 or 504, it can replay GET/HEAD once on the other origin before headers reach the client. The response carries `X-HA-Retry-Status` on that replay and `X-HA-Upstream` identifies the actual app. An accepted payment, upload or other write can have committed before a disconnect: use provider or application idempotency to reconcile it. Committed headers and open streams require client reconnect or resume. A standby's first public page attempt has a 5 s header budget. The primary, terminal recovery attempt, APIs and streams retain their normal application deadlines.

Install `edge-lb/readiness.cjs` in `/usr/local/lib/next-vibe-ha/`, the service under `/etc/systemd/system/`, and `edge-lb/routing/*.caddy` in `/srv/caddy-primary/ha-routing/` (S1) or `/srv/caddy-secondary/ha-routing/` (S2) **before** enabling the edge configuration. Provision the same random hex credential on both boxes in root-only `/data/ha-relay` inside each Caddy mount: `accept.caddy` contains `header Proxy-Authorization "Bearer <value>"` and `send.caddy` contains `header_up Proxy-Authorization "Bearer <value>"`. Transfer through host-key-verified SSH; restrict the directory to 0700 and the files to 0600. Enable the service for `next-vibe-app` on S1 and `next-vibe-app-ha` on S2. Validate the S1 host and container Caddyfiles, write both in place, then reload. S2 changes only the `next-vibe-edge` label carrier. The S2 app overlay enables `HA_DB_ADMISSION` for images containing the Bun pre-header cancellation code. Verify writable-DB readiness on both edges before switching the DNS daemons. Install `edge-dns/ha-dns-publish.{path,service}` under `/etc/systemd/system/` on each authority, reload systemd, and enable `ha-dns-publish.path`. It watches the atomically replaced zone, calls `bind-reload-now example.com` inside the local PowerDNS container, then purges apex and www. In the November 24 drill the first S1-only answers appeared after approximately 2.4 s on both authorities; recursive resolvers may take longer.

With `probe.s2` temporarily present in S2's Caddy drain directory, an HTTPS GET to `/_ha/replay-check` **from S1's public IP** exercises a stale local selection against the real S2 origin and replays `/robots.txt` through S1 when admission fails. Keep the marker absent in normal operation. Install `edge-lb/drill-db-path.sh` at `/usr/local/lib/next-vibe-ha/drill-db-path.sh` on S2. Its `begin` command arms a 60-second independent timer before blocking only the readiness UID's application-namespace PG path. Its `undo` command restores the path early. Use an ordinary pinned public GET alongside the drill route. Check both authoritative answers during failure and recovery.

When S1 is suffering sustained CPU steal and S2 has spare capacity, install the current ingress routing file on S1, validate the Caddyfile and reload. Create `/srv/caddy-primary/ha-drain/prefer-peer.s1` to make S1's edge try S2 first for new dynamic requests. Both DNS answers and the normal admission checks stay active. The credits path used by older DNS daemons and `/robots.txt` used by the deploy canary keep local-first admission. S1 can serve a request if S2 is unavailable. Already accepted AI loops and sockets stay on their original origin. Check `/en-US` pinned to each edge and read the `X-HA-Upstream` response header. Run the existing edge canary and check both authoritative DNS answers after the next health sweep. Move the marker out of the drain directory to resume local-first routing. Deploy drains and a database handoff take precedence over this preference.

### Top-of-hour CPU steal, cron staggering, and host timer hygiene (2026-12-06)

Both Hostinger boxes observe sharp hypervisor CPU-steal bursts right after `:00:00 UTC` (`60–74%` steal peaking around `:00:02–:00:11` and decaying by `:00:25`; measured on S1 across Nov 26/27 and Dec 4–6, and on S2 at 2026-12-06 `02:00:06 UTC` at `74%` steal). When heavy app cron waves (`0 * * * *`, `0 2 * * *`, `0 6 * * *`, `0 0 * * 0`, plus `*/5`, `*/15`, `*/30` jobs) or OS maintenance timers fire inside that same window on S1, main-thread work compounds with hypervisor steal and pushes event-loop stalls past 500 ms (error threshold) and readiness probes past their 850 ms deadline.

- **App crons stay off minute 0 and yield:** system tasks in `src/**/task.ts` and default user Dreaming/Autopilot tasks are staggered off `:00..:04` across distinct 3-minute pulses (`PULSE_INTERVAL_MINUTES=3` on S1), and heavy storage/attribution loops yield full macrotask turns between items. S2 keeps `HA_TASK_RUNNER=false` while S1 is primary: S2 shares S1's primary Postgres and MinIO over WireGuard (where bulk transfers risk Hostinger's UDP DDoS filter, `s2app` is capped at 40 connections and 15 s statement timeout, and there is no separate read-replica DB pool) and S2 also experiences Hostinger `:00` steal.
- **Host systemd timers:** neither box runs `cron.service` (S1's `/etc/cron.d/docker-image-prune` and `/etc/cron.d/docker-builder-prune` are unexecuted leftovers; `vibe image-push` owns image retention). OS maintenance runs via systemd timers, several of which anchor at `00:00` or `06:00` (`apt-daily-upgrade.timer`, `apt-daily.timer`, `dpkg-db-backup.timer`, `man-db.timer`, `fstrim.timer`) or fire simultaneously on both boxes (`e2scrub_all.timer` at `Sun 03:10`). `qemu-guest-agent` also runs Hostinger's own `fstrim` at `02:08 UTC` daily and telemetry scans around `:06–:15` and `:35–:36`.
- **Apply / rollback on S1 and S2** (operator step; safe on S2, never touches `the co-hosted site`):
  - Preview: `bash ha/scripts/stagger-host-timers.sh --dry-run`
  - Install drop-ins (off-`:00` `OnCalendar`, `FixedRandomDelay=true`, `Nice=19`, `IOSchedulingClass=idle`): `bash ha/scripts/stagger-host-timers.sh --apply`
  - Check state: `bash ha/scripts/stagger-host-timers.sh --status`
  - Rollback (removes only `10-off-hour-stagger.conf`, preserving any pre-existing drop-ins): `bash ha/scripts/stagger-host-timers.sh --rollback`
  - Local test (temp `STAGE_ROOT`): `bash ha/scripts/test-stagger-host-timers.sh`

### Server-side cross-node browser smoke (`ha/edge-smoke/`, 2026-12-06)

So real-browser monitoring keeps working when the operator's workstation is off, each HA box checks the peer's public edge every 15 minutes in a headless Chromium container (S1 checks S2 `198.51.100.20` at `*:04/15:00`; S2 checks S1 `203.0.113.10` at `*:11/15:00`, both off Hostinger's `:00` CPU-steal window and staggered from each other). See [`ha/edge-smoke/README.md`](edge-smoke/README.md) for full details.

- **Pinned image:** `mcr.microsoft.com/playwright:v1.64.1-noble@sha256:2f05f8a734509a7b3f26a912639488ee08f58a7b292d14d62271bcff9038768f` (`linux/amd64` manifest `sha256:ee15712262f017b8157421b212b12099146645f44b1bc5c0514cbbe6a229b1d0`; ~990 MB download, 2.54 GB unpacked; +14 MB `playwright-core@1.64.1` installed once during setup with `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`). Not touched by `vibe image-push` retention (which only prunes `ghcr.io/techfreaque/next-vibe-app`).
- **Measured footprint & caps:** 6 routes across 3 locales (`en-US`, `fr-FR`, `sk-SK`, pinning `example.com` via `--host-resolver-rules`, checking hydration, console/network errors, visible elements, and guest plan selection) complete in ~13–14 s at **~263 MiB** peak cgroup RAM. Runs one sequential browser inside `--memory=1g --memory-swap=1g --cpus=1 --pids-limit=256 --shm-size=256m --user 1001:1001 --read-only --security-opt=no-new-privileges:true`, guarded by `flock` (no parallel runs) and systemd `Nice=15` / `IOSchedulingClass=idle` / `MemoryMax=1280M`.
- **Alerting:** invokes `/usr/local/sbin/ha-mail` (`ha/failover/ha-mail.py`) after validating `HA_MAIL_TO` in `/etc/ha-failover/secrets.env` contains only `hi@example.com` and/or `thea@example.com`. Alerts after **2 consecutive failures** (flap guard), reminds every 16 failures (4 h), sends one recovery email once green, and skips without incrementing on checker offline.
- **Install / uninstall on S1 and S2** (operator step; safe on S2, never touches `the co-hosted site`):
  - Preview: `bash ha/edge-smoke/install.sh --dry-run`
  - Install + enable timer: `bash ha/edge-smoke/install.sh`
  - Verify without altering alert state: `ha-edge-smoke test-run` and `ha-edge-smoke status`
  - Uninstall: `bash ha/edge-smoke/uninstall.sh` (add `--purge-state --purge-image` for full removal)
  - Local tests (no servers or Docker): `python3 ha/edge-smoke/test-edge-smoke.py`

## Drain-based rolling deploys (2026-11-13)

Goal: a deploy nobody notices, including AI answers being written while it runs. An interactive AI turn is NOT tied to its HTTP request: the POST returns at once and the loop runs on in the Next.js process of the node that took the POST, sending tokens over WebSocket (Redis pub/sub reaches the user's socket on either box). Killing that process kills the answer mid-sentence and leaves the thread stuck in `streaming` (no sweep clears it; prod had 11 such threads on 2026-11-13). So a node may only be recreated once it has no AI work left.

**Per node X (S1 first, then S2):**

1. **Preflight** (`ha-node-drain.sh preflight X` on both boxes): verify release-aware routing in both active Caddy configs, check that the other node is available and run its DB-backed probe. Stage the outgoing app's assets and the incoming image's immutable assets on both edges.
2. **Edge drain** (`edge-on X` on both boxes):
   - DNS: `drain.X` in `/srv/ha-edge/zones` on both boxes, the health daemons drop X from both nameservers after the next sweep and PowerDNS reload (10 s TTL).
   - Caddy on X's box: the file `/srv/caddy-primary/ha-drain/s1` (S1) or `/srv/caddy-secondary/ha-drain/s2` (S2) routes new dynamic requests and WebSocket upgrades to the peer. Requests and streams already admitted on X retain their connections. Static assets remain available from either edge.
3. **App drain** (`app-wait`, run by the deploy script when `HA_DRAIN_WAIT=1`): writes `/app/.tmp/drain/request`. The app stops claiming cron tasks. It writes one status file per process every second. The Next process counts AI loops, runs, async tasks, HTTP calls and streaming response bodies. The start process counts cron work, AI runs and WebSocket clients. After both reports show zero busy work for `HA_DRAIN_STABLE` (10 s), the script writes `ws-close` and the hub asks browsers to reconnect with code 1012. Legacy images without status files use the DB fallback to wait for recently streaming threads (with `HA_DRAIN_STALL` as a fixed timeout).
   - **Progress-based wait (2026-12-04).** Long agent runs (a coding session streaming for 28 min) are real work, so there is no fixed drain timeout. Each status file lists every AI loop and run with `idleMs` (time since its last stream part or phase change), the loop's `pendingTools`, the async tasks with their age and the HTTP request that went longest without a streamed chunk. `scripts/ha-drain-policy.py` turns that into a verdict. The node keeps waiting while every item progresses. Any item silent for `--drainStall` (`HA_DRAIN_STALL`, default 900 s) fails the rollout at once as stuck (a leak) and names its ids in `STALLED[...]`. A loop that awaits a dispatched tool (inline WAIT on a session) is reported as `waiting-on-tool=<name>`, not stuck. HTTP, tasks and counters without detail are judged only once no AI work on the node is alive, because they often wait on it. `--drainMaxWait` (`HA_DRAIN_MAX_WAIT`, default 7200 s) is the safety-net ceiling and fails loudly. Both failures leave the running app in place. Log lines show every remaining item as `next.loop=<id>[age=28m03s idle=2s phase=streaming holds=2]`, every 15 s for 5 min, then every minute. Status files from an image without `idleMs` count from the drain start, i.e. the old 900 s behaviour. Tests: `python3 scripts/test-ha-drain-policy.py` (decision function plus a dry run of `app-wait` against fixture status files).
   - **Hand-over (not built).** A loop cannot move between nodes today: the SIGTERM path aborts with `SERVER_SHUTDOWN`, saves partial content and shows the turn as interrupted. The pieces for a hand-over exist: assistant/tool messages are persisted per step, `wakeUp` revival resumes a thread from stored context via a resume-stream one-shot task, and cron tasks in the shared DB are claimed by whichever node is not draining. A hand-over would abort the loop at a step boundary with a new `HANDOVER` reason (no interruption message, credits settled for finished steps), schedule the resume one-shot for the thread and let the peer continue it. Open points: inline tool calls that are mid-flight (they would need a re-dispatch or the async task path), the client stream moving to the peer channel, and billing a turn split across instances.
4. **Recreate** with the new image + health check; on failure roll back to the previous image (S1 `:rollback`, S2 `:unbottled-rollback`).
5. **Rejoin:** run `swap s1 s2` on S1 first. It checks readiness and publishes the running app's patched assets before taking traffic. S2 serves any local asset miss through the authenticated peer hop during the overlap. After S2's recreate, run `edge-off s2 --wait` on both boxes. S2 publishes its running assets before reopening local admission.
6. **Failure:** a node whose deploy failed and whose app is unhealthy stays drained (the peer serves everything) and image-push fails with the exact `edge-off` command. S2 failing after S1 went live keeps S2 drained even if it rolled back (mixed builds).

**Release-aware edge activation.** Before the first image using `NEXT_DEPLOYMENT_ID`, install the matching `edge-lb/routing/*.caddy` on both hosts and the tracked S1 site section and S2 label carrier from the same commit. Back up the current files, validate both Caddy configs and reload the edges using the procedure above. Run `bash scripts/ha-edge-canary.sh --activation` and `bash scripts/ha-edge-canary.sh --rollout-config` on both hosts. Normal `image-push` syncs the drain, asset and canary scripts from the selected commit. Edge configuration activation is a separate operator step.

**WebSocket evidence activation.** Stage `edge-lb/routing/websocket-access.caddy` in the mounted routing directory on each host. On S1, apply the import in the public apex site from `edge-lb/s1-site.caddy.tmpl`. Remove the superseded `realtime_request` matcher and its `ws_request_id` append, preserve the other sites and write the mounted Caddyfile in place. Validate the candidate in the Caddy container, confirm the container sees the same contents as the host and reload Caddy. On S2, validate the Compose config and the generated Caddyfile with the staged import. Recreate only the `next-vibe-edge` label carrier using `docker compose -p next-vibe-edge -f docker-compose.s2-edge.yml up -d --no-deps --pull never --no-build next-vibe-edge` from `/opt/next-vibe` so caddy-docker-proxy loads the new labels.

Run `bash scripts/ha-edge-canary.sh --websocket-config` on each edge. Then pin one WebSocket handshake per edge, using a distinct synthetic lowercase UUID as `requestId`. Close an accepted socket before looking for its completed access entry. Verify the dedicated logger emits the matching ID, HTTP status and edge phase with request, response headers, user ID and upstream address removed. Use structured log counts for the readback. The app-image rollout can pass its routing check while WebSocket evidence is still waiting for this activation.

**WebSocket tunnel close attribution.** The files in `edge-lb/caddy-ws-close/` add one sanitized record per traced WebSocket tunnel. Apply `streaming.patch` to an extracted Caddy source release with `patch -p1 --fuzz=0` and copy both Go files into `modules/caddyhttp/reverseproxy/`. Use the live Caddy release for each edge (S1 v2.10.2, S2 v2.9.1 at introduction). Run `go test ./modules/caddyhttp/reverseproxy -run '^TestWsClose'`. Build from the patched Caddy module. Preserve S2's existing caddy-docker-proxy v2.9.1 module and modules required by any co-hosted site. Stage `ingress.caddy`, `origin.caddy` and `peer.caddy` together during the separate Caddy rollout.

**S2 WebSocket protocol.** Firefox clients behind proxies can omit `Origin` and `Cookie` on HTTP/2 extended CONNECT. Use `edge-lb/docker-compose.s2-caddy-ws.yml` with `/root/docker-compose.caddy.yml` on S2. Its `http2xconnect=0` setting disables the Go HTTP/2 server's extended CONNECT advertisement without changing HTTP/2 document traffic or WebSocket authentication. [Firefox bug 2037813](https://bugzilla.mozilla.org/show_bug.cgi?id=2037813) · [Go HTTP/2 setting](https://github.com/golang/net/blob/v0.33.0/http2/http2.go)

Stage the overlay at `/opt/next-vibe/ha/edge-lb/docker-compose.s2-caddy-ws.yml`. Validate with `docker compose -f /root/docker-compose.caddy.yml -f /opt/next-vibe/ha/edge-lb/docker-compose.s2-caddy-ws.yml config --quiet`. When no app rollout is in progress, drain S2 and recreate only `caddy` with the same Compose files and `up -d --no-deps --pull never caddy`. Keep the overlay in subsequent Caddy Compose invocations. Confirm the pinned S2 TLS connection still negotiates `h2` and its HTTP/2 `enableConnectProtocol` setting is false. Check the co-hosted site with a read-only request and exercise a browser WebSocket with its own session on S2 before undraining. To revert, use the base Compose file alone to recreate `caddy` while S2 is drained.

Join the `http.handlers.reverse_proxy.ws_close` record with the existing access and app evidence by `ws_request_id`. The `hop` names the logging tunnel. The `side` and `operation` name the first end observed by that tunnel, including a half-close, reset or proxy-initiated stop. An upstream EOF at the public edge can reflect a close propagated from another hop. Check the matching origin or relay observation to locate it. Use the existing application close-frame evidence to tell a normal WebSocket close from an unframed transport loss. The record carries no client address, header, URL or raw error text.

Next adds the OCI revision as `?dpl=` on build assets and detects navigation version skew before switching documents. Both edges retain approved immutable release files for seven days. The unversioned cache continues to serve old tabs and content-hashed fonts and images referenced by relative CSS URLs. Verify old and new asset URLs with pinned GETs to both edges and verify one saved API POST and an open stream across a drain before closing incident groups. Keep the release-aware edge configs in place when rolling back the image so pages from the newer release can still fetch their assets.

An edge admission rejection carries a JSON 503. The web client retries a marked pre-dispatch failure with the original body and request ID on a bounded schedule. The edge emits that marker only when the application did not receive the request. An application response or uncertain disconnect retains its normal handling. If a client disconnects or times out while uploading a request body before Caddy's request context cancels, `unavailable.caddy` maps the resulting `readfrom tcp ...` client-read error back to 499 instead of logging a 502/503 edge outage, while upstream write failures (`write tcp ...`) remain 503.

**SIGTERM path** (manual or unexpected container stop). The Next.js child runs with `NEXT_MANUAL_SIG_HANDLE=true`. `src/instrumentation.ts` closes the listener and waits up to `STREAM_DRAIN_TIMEOUT_MS` (90 s) for active loops, runs and tasks. It aborts any remaining work, allows up to 10 s for finalization and cancels surviving async tasks.

**Measured 2026-11-13** (re-roll of the running ca36ac1a1f images, old app code so the DB fallback was used, working-tree scripts; harness in the session scratchpad):

- Before (plain `image-push` S2 recreate, 16:30:35 UTC): a browser's WebSocket on S2 dropped with 1006 and one in-flight request failed (`ERR_HTTP2_PROTOCOL_ERROR`).
- Full roll S1 then S2 took 4 min 6 s (16:35:03-16:39:09; each node waited ~71 s, mostly the 60 s fallback minimum). A 22-paragraph AI answer running on S1 when S1 was drained finished completely (40 s). Chats started through S1's IP while S1 was drained, and through S2's IP while S2 was drained, both answered in about 6 s (served by the peer). A long answer started at the swap finished (28 paragraphs). The poller sent 1023 requests to both IPs and to DNS-picked IPs (`/robots.txt`, `/en-US`, `/api/en-US/credits`) with 0 errors. One request to S2's `/en-US` right after S2 rejoined took 15 s (cold first render), which is why `edge-off`/`swap` now warm the app up before Caddy routes to it. After that change, the S2-only cycle had 594 requests, 0 errors, none slower than 0.8 s.
- WebSocket: a browser with its socket on S2 stayed open through S2's drain + recreate. The socket closed at the recreate (1006 from the old image; the new code closes with 1012 while the app is still up, before the recreate; not yet observed in prod), reconnected after 1.0 s, resubscribed all 6 channels, and the next message was answered over the new socket in 5 s.
- Found on the way: `install-docker.sh` rebuilt and `up -d`'d the SHARED prod Postgres on every deploy. After the previous deploy's build-cache prune, the rebuild pulled newer apt packages, which recreated `prod-postgres` at 16:35:31 UTC (about 10 s DB restart for both nodes, no failed probe seen). Fixed: Postgres is left alone unless it is not running or `DEPLOY_POSTGRES=1`, and the app is recreated with `--no-deps`.

**Manual use** (on the boxes, `cd /opt/next-vibe` or `/opt/next-vibe`): `bash scripts/ha-node-drain.sh status`, `preflight s1`, `edge-on s1`, `app-wait`, `app-undrain`, `swap s1 s2`, `edge-off s2 --wait`, `local-probe`, `probe s2`. Node identity comes from `/etc/ha-failover/ha.env`.

**Rollback of the mechanism:** `vibe image-push --drain=false`. Caddy: S1 `cp /caddy/Caddyfile.bak.pre-drain-* /caddy/Caddyfile && docker exec caddy-caddy-1 caddy reload --config /etc/caddy/Caddyfile`; S2 `cd /opt/next-vibe && cp docker-compose.s2-edge.yml.bak.pre-drain-* docker-compose.s2-edge.yml && docker compose -p next-vibe-edge -f docker-compose.s2-edge.yml up -d`. A stuck drain: `rm -f /srv/ha-edge/zones/drain.s* /srv/caddy-primary/ha-drain/s1` (S1) and `rm -f /srv/ha-edge/zones/drain.s* /srv/caddy-secondary/ha-drain/s2` (S2).

## Server 1 total outage: failover, fencing, rejoin (2026-11-13)

Tooling (repo `ha/failover/`, installed on BOTH boxes):

| Box path                                    | Repo                                              | What                                                                         |
| ------------------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------- |
| `/usr/local/sbin/ha-failover`               | `failover/ha-failover.sh`                         | status / promote / hold / watch / drills                                     |
| `/usr/local/sbin/ha-peer-cmd`               | `failover/ha-peer-cmd.sh`                         | forced command of the peer's SSH key: `state`, `fence` (fence only on S1)    |
| `/usr/local/sbin/ha-mail`                   | `failover/ha-mail.py`                             | alert mail (SMTPS) to hi@ + thea@example.com only                            |
| `/etc/ha-failover/ha.env`                   | `failover/ha.env.s1.example`, `ha.env.s2.example` | per-box config (not secret)                                                  |
| `/etc/ha-failover/secrets.env` (600)        | `failover/secrets.env.example`                    | SMTP creds; S2 also the hosttech DNS token. Never in the repo.               |
| `ha-failover-watch.service`                 | `failover/ha-failover-watch.service`              | the watchdog (`ha-failover watch`)                                           |
| `/var/lib/ha-failover/`                     |                                                   | state: `role` (s1: primary/fenced, s2: standby/primary), `hold`, alert marks |
| `/root/.ssh/ha-peer` + peer authorized_keys |                                                   | `restrict,from="<peer WG IP>",command="/usr/local/sbin/ha-peer-cmd"`         |

### App self-heal (watchdog, since 2026-11-17)

**Incident 2026-11-17:** WireGuard S1<->S2 flapped 06:10-07:30 UTC. On S2 the app's server child crashed during the outage and was restarted by its supervisor; from then on its internal Next.js server exited with code 1 on every start (~980 restarts, Bun proxy `ECONNREFUSED` on internal port 3100, `nextEverResponded: false`) until a manual `docker restart next-vibe-app-ha` at 07:58, 30 min after the link was back. Not the DB pool: pg-pool reconnects per checkout and the same image worked at once in a fresh process tree. The DNS probe never saw it: it goes through S2's Caddy, which falls back to S1's app (S2 was "RESTORED" at 07:28 while its app was dead). The exact Next.js exit reason only reached docker stdout, wiped by the 08:13 recreate; the exit log now carries the last output lines (`lastOutput`).

Fixes in the app (`src/vibe/platforms/web/start/`): the Next.js restart loop reclaims its port before every respawn; Next.js unreachable for 5 min while restarting -> the server child exits so the supervisor starts a fresh one; the supervisor (container PID 1) SIGTERMs/SIGKILLs processes orphaned by a crashed child, and after 6 child crashes in 15 min exits so Docker (`restart: unless-stopped`) restarts the container; a child crash stops Next.js instead of orphaning it. DB pool (`src/vibe/database/pool.ts`): connect-phase retry with backoff on transient errors, `maxLifetimeSeconds` 1800. Redis pub/sub: reconnect forever, keepalive, re-subscribe on every `ready`. S3/MinIO: 5 s connect timeout.

On S2, `ha-failover watch` checks app readiness by default. Set `HA_APP_HEAL=1` to enable it on S1. The watcher and `ha-node-drain.sh local-probe` send a credential-free GET to the local app's `/_ha/ready` and require HTTP 200 with the `ready` marker. The readiness check covers the local renderer and writable database path. The public `ha-node-drain.sh probe <node>` pins the same route to the selected edge IP.

After `HA_APP_HEAL_AFTER` seconds of continuous failure (300 by default), the watcher may restart its app if the database path answers, WireGuard is healthy on the standby, the app is older than `HA_APP_HEAL_GRACE` (240 seconds), neither drain flag is set, and `/var/lib/ha-failover/app-heal-hold` is absent. A DB or link failure resets the timer. Restarts run in the background with at least 900 seconds between attempts and a limit of three per six hours. The watcher sends alerts on restart, recovery and exhaustion. It only restarts `next-vibe-app-ha` on S2 or `next-vibe-app` on S1. `ha-failover status` shows the current state.

### Postgres connection leak (incident 2026-11-18)

**What happened:** WireGuard S1<->S2 went lossy ~00:01-00:11 UTC (S1: "Server 2 unreachable" 00:06-00:11; small packets such as `pg_isready` passed, SSH and query traffic did not). S2's app hit `Query read timeout` on its S1 queries, destroyed those sockets and opened new ones. A destroyed socket's FIN sits behind the lost data segment, so it never reached HAProxy (`pg-wg-forward` on S1). HAProxy then had `timeout client/server 24h` and kernel-default keepalive (first probe after 2 h), so it kept every dead session and its Postgres backend open. The watchdog's self-heal restart at 00:06:43 (link still lossy) leaked the old container's whole pool the same way. Result: role `s2app` held 92 of 100 `max_connections`, all `idle`, from 00:07:38 on "remaining connection slots are reserved" / "too many clients" hit S1's own app too, until the idle `s2app` backends were terminated at ~01:00. Multiplier: the Next.js build inlines `src/vibe/database/client.ts` into 3 bundle layers (route handlers, middleware, one server chunk), and each copy opened its own pool, so one process could hold 3 x (10 + 3) connections.

**Fixes (2026-11-18, backups in `/root/incident-20261118-backup/` on both boxes):**

- S1 Postgres: `ALTER ROLE s2app CONNECTION LIMIT 40` and `ALTER ROLE s2app SET idle_session_timeout = '5min'`. The pool closes idle clients after 30 s anyway, so only leaked sessions hit the timeout. `max_connections` 100 -> 150 (`ALTER SYSTEM`, prod-postgres restarted 01:11 UTC; 16 GB RAM, `shared_buffers` 128 MB). A hot standby needs `max_connections` >= the primary's, so the standby went first: line 65 of `next-vibe-pg-replica`'s `postgresql.conf` (backup `postgresql.conf.bak-20261118` in its data dir), then a replica restart. A fresh `s2-streaming-replica.sh init` inherits 150 from the primary's `postgresql.auto.conf`. **Raise the standby first before any later increase.**
- `wireguard/wg-forward.haproxy.cfg` (S1 `pg-wg-forward` and S2 `minio-wg-forward`, both restarted): `clitcpka`/`srvtcpka` with idle 30 s / interval 10 s / count 3, so a dead peer is dropped about 60 s after its socket goes quiet. `timeout client/server` went from 24h to 20m, which is still above the longest legitimate silence (long-running pool statement timeout of 15 min; replication sends status messages every 10 s).
- App (`src/vibe/database/pool.ts` `processSharedPool`): one app pool and one long-running pool per process (a registry on `globalThis`), no matter how many bundle copies evaluate the client. S2 overlay (`edge-lb/docker-compose.s2-ha.yml`): `DATABASE_POOL_MAX=${HA_DATABASE_POOL_MAX:-8}`. Both take effect with the next S2 deploy.
- Alert (`ha-failover watch`, `pg_conn_check`): on the box with the writable primary, every 60 s. It mails hi@/thea@ once when the total or any single role reaches 70 % of `max_connections` (`HA_PG_CONN_ALERT_PCT`), with a per role/state/client breakdown, and clears below 50 %. Run it by hand with `ha-failover pg-conn-check`.

**Runbook when it fires:** `docker exec prod-postgres psql -U postgres -c "select usename,state,client_addr,count(*),min(backend_start) from pg_stat_activity where backend_type='client backend' group by 1,2,3 order by 4 desc"`. `s2app` sessions come through `pg-wg-forward` (client_addr = its docker IP). Free slots: `select pg_terminate_backend(pid) from pg_stat_activity where usename='s2app' and state='idle' and state_change < now()-interval '2 min'`. The app reconnects on its own.

**Still open:** the cause of the lossy WG window itself (same provider UDP filter pattern as 11-13 / 11-17). Also, the probe lead `6ff3d344-...` collects `ip_match` lead links (88 since 11-13, still growing), so every probe request's credit queries carry an ever-longer IN list.

### What happens when S1 dies (automatic)

1. **Traffic and DNS:** both applications initially depend on S1. If both readiness probes fail, the surviving nameserver keeps administratively eligible addresses until S2 becomes ready on its own writable database. There is a service interruption even for clients pinned to S2. After recovery, ns2 publishes S2 alone; resolver caching and retry behaviour add variable delay.
2. **t+60 s:** S2 watchdog mails "Server 1 UNREACHABLE".
3. **t+180 s (`HA_FAILOVER_AFTER`):** S2 promotes ONLY if S1 is unreachable on every path (WG icmp/ssh/5432, public 443/22), S2 itself has internet (2 of 1.1.1.1/8.8.8.8/9.9.9.9), the external witness check-host.net (4 probe nodes) gets at least three failures reaching S1:443 with nobody succeeding, and no hold is set. Otherwise it mails "Auto failover BLOCKED" with the manual command.
4. **promote** (`ha-failover promote --auto`, ~5 s + app recreate ~25 s): best-effort `fence` push to S1, waits for replay = receive LSN, `pg_ctl promote` on `next-vibe-pg-replica`, writes role=primary, rewrites `/opt/next-vibe/.ha-database-url` (s2app @ `pg-replica:5432`) + `/opt/next-vibe/.ha-overrides` (local Redis `next-vibe-redis`, local MinIO `next-vibe-minio` with S2's MinIO root creds, `HA_TASK_RUNNER=true`, `HA_DB_SETUP=false`), re-merges `.env`, recreates `next-vibe-app-ha` via `scripts/deploy-ha-node.sh` (`HA_NO_ROLLBACK=1`), DB-backed app verification and DNS step. A failed app or DNS check raises an incomplete-failover alert.
5. **Users see:** errors on S2-served requests from S1's death until the app recreate finishes (S2's app still talks to S1's Postgres until then): an estimated 4 to 6 min with the defaults and an available witness. Sessions/JWT survive (same secrets, same DB); WS clients reconnect; in-flight AI streams on S1 are lost.
6. **Data loss bound:** what S1 committed but had not streamed to S2 (replication lag, normally 0 bytes; `ha-failover status`). Media uploaded on S1 in the last seconds may miss the MinIO replica (S1->S2 replication is async; it was 2950 vs 2957 objects, 0 queued, at setup).

**Fencing.** S1's watchdog (every 10 s) asks S2 `state` over the restricted key; when S2 says `role=primary` S1 runs `ha-peer-cmd fence-local`: role=fenced, `docker update --restart=no` + stop `next-vibe-app` and `prod-postgres`. While fenced it re-stops them if anything starts them (reboot, manual start). S2 also pushes `fence` to S1 every loop once it can reach it. A fenced S1's Caddy keeps working and forwards to S2's public edge over verified HTTPS, so S1 stays a harmless edge. Residual window: if S1 boots while S2 is primary, the S1 app could take writes for the few seconds before the first watchdog loop (the app needs ~20 s to boot, the watchdog starts with docker), and S1's own crons during a pure network isolation are lost (they stay in S1's old data dir; see Rejoin step 1).

**Planned S1 work (reboot, maintenance): put S2 on hold first** or a long reboot becomes a failover:
`ssh S2 ha-failover hold "S1 kernel update"` ... `ha-failover unhold`.

### Manual commands (on S2)

- `ha-failover status` (also on S1): role, replication line, which S1 paths answer, what the peer reports.
- `ha-failover promote --dry-run` checks standby replay, app-role login, Compose, Redis, the signed storage bucket, delegation and witness without changing roles.
- `ha-failover promote` (asks for PROMOTE) / `--yes`. Refuses while S1 answers on any path; `--force` only after you stopped S1's app + Postgres yourself.
- `ha-failover witness [ip]`: check-host.net verdict (`down|up|unknown`).
- `ha-failover dns-failover`: just the hosttech A-record repoint.
- Disable auto failover: set `HA_AUTO_FAILOVER=0` in `/etc/ha-failover/ha.env`, `systemctl restart ha-failover-watch`. Stop all of it: `systemctl disable --now ha-failover-watch` (both boxes).

### Deploys while S1 is down

`vibe image-push --primary=false`: builds the commit, uploads straight from the workstation to S2 (slow, ~1 h for 6.5 GB on a home line), syncs `deploy-ha-node.sh`, `merge-env.py` and the s2-ha overlay from the commit, rolls only S2 (no S1 `.env` copy; `.ha-overrides` stays, so the app uses the replicated schema; a release with schema changes requires running migrations separately as the schema owner). After a healthy roll it puts S2 back into rotation (`edge-off s2 --wait`, S2's box first, then S1's), which clears the `drain.s2` marker a failed full roll leaves on both boxes. It keeps S2 as is when a healthy S1 serves a different build (`ha-node-drain.sh revision`), and only undrains on S2's box when S1 is unreachable (run `edge-off s2` on S1 once it is back). Normal `vibe image-push` must NOT be used while S1 is fenced (it would redeploy S1's app on the old data).

### Rejoin after failover (manual, planned; S2 stays primary meanwhile)

1. On S1 (fenced, app + Postgres stopped): keep the old data for forensics, never delete: `mv /next-vibe-db-data /root/.tmp/next-vibe-db-data-pre-rejoin-$(date +%F)` and `mkdir /next-vibe-db-data`.
2. On S2: expose the promoted DB on WG and allow S1 to replicate:
   `docker run -d --name pg-wg-forward-s2 --restart unless-stopped --network next-vibe-ha_app-network -p 192.0.2.2:5432:5432 -e FWD_PORT=5432 -e FWD_TARGET=next-vibe-pg-replica:5432 -v /root/ha-wg-forward/wg-forward.haproxy.cfg:/usr/local/etc/haproxy/haproxy.cfg:ro haproxy:3.2-alpine`;
   in `next-vibe-pg-replica` add `host replication replicator <subnet of next-vibe-ha_app-network> scram-sha-256` to pg_hba.conf if missing, `select pg_reload_conf()`.
3. On S1: base backup from S2 as a standby (same image `next-vibe-postgres`), slot `s1_replica`:
   `docker run --rm --network host -e PGPASSWORD=<replicator pw> -v /next-vibe-db-data:/var/lib/postgresql/data --entrypoint bash next-vibe-postgres -c "pg_basebackup -h 192.0.2.2 -p 5432 -U replicator -D /var/lib/postgresql/data -X stream -R -C -S s1_replica --checkpoint=fast --max-rate=5M -P && chown -R postgres:postgres /var/lib/postgresql/data && chmod 700 /var/lib/postgresql/data"`,
   then `docker update --restart unless-stopped prod-postgres && docker start prod-postgres` (starts as a hot standby because of `standby.signal`). Leave `next-vibe-app` stopped. S1 now mirrors S2.
4. MinIO back to S1: `mc mirror --overwrite --limit-upload 5MiB s2/chat-media s1/chat-media` (rate limit: bulk over WG trips the DDoS filter) (mc ships in `cgr.dev/chainguard/minio`; aliases with each box's MinIO root creds, see `minio/setup-replication.sh`), then add the S2->S1 replication rule so new uploads keep flowing.
5. Switchback is a separate supervised change. Keep S2 authoritative while rebuilding S1 from S2 and reconciling object versions, deletes and replication in the return direction. Require independent TCP/TLS and application reads from the new standby. Hold the watchdog, drain S2's active work, pause new admissions and fence S2's writer with restart disabled. Prove S1 replayed S2's final flush and clean shutdown checkpoint on the same timeline before promoting S1. Enable one runner and verify a disposable end-to-end write before releasing traffic. The Q104 helper implements only the S1-to-S2 direction. Keep S2 primary until the reverse procedure has its own verified fence.

### Drill results (2026-11-13, before the NS delegation went live)

- **Clone promote drill** (`ha-failover drill-promote`): base backup of the 1.3 GB standby 6 s, `pg_ctl promote` + write test 1 s, the real app image on the promoted clone with the post-failover env served `/robots.txt`, `/en-US`, `/en-US/models`, `/en-US/story/blog`, `/sitemap.xml` all 200 after 16 s, 383 users present, migrations (`--db-setup=true`) a no-op. Cleaned up automatically. (First run found a drill-only bug: `docker run --env-file` keeps quotes; fixed by a quote-stripped env copy. The real failover uses compose, which strips them.)
- **Partition drill** (`drill-partition 270 --witness=down`, watch mode): S1 seen as unreachable at +5 s, "Server 1 UNREACHABLE" mail at +87 s, "WOULD PROMOTE" at +4 min 3 s (180 s threshold + check-host round trip + probe timeouts), auto-undo on time. The real witness answered "up" (S1 was up), so without the drill override S2 would have refused to promote, which is the split-brain guard working.
- **Real incident found by the drill window:** S2's app DB pool hung (MTU 65456 on S2 wg0, then the provider's IPv4 UDP block). Led to: MTU fix, WG over IPv6 + endpoint flip, the DB-backed DNS probe, the drain switch.
- **Estimated real RTO for a dead S1** (delegated DNS): users routed to S2 get errors until the promote finishes, about 180 s detection + ~25 s witness + ~5 s promote + ~25 s app recreate = ~4 min; the DNS probe already removed S1 within ~20 s, and S2 re-enters DNS as soon as its app answers on the promoted DB. RPO: replication lag (0 bytes in every check).

### Drills

- `ha-failover drill-promote` (S2): base-backup clone of the live standby -> `unbottled-pg-drill` on an `--internal` docker network (no route out: no Stripe, mail or S1), the exact `promote_pg` path, a write test, then the real app image with the post-failover env on the clone (task runner OFF), page checks, auto cleanup (clone data moved to `/root/.tmp/todelete/`). Prod data and the live app are not touched.
- `ha-failover drill-partition <secs> [--witness=down] [--mode=full]` (S2): iptables hides S1 from S2 only, watchdog in dry-run (mails tagged `[unbottled HA DRILL]`, "WOULD PROMOTE" instead of promoting), S2's DNS health daemon frozen so ns2 keeps publishing S1; a systemd timer removes it all after `<secs>` (`ha-failover drill-partition-undo` by hand). Default mode hides S1 from S2's host stack only (WG encapsulation exempt): the watchdog sees a dead S1 while apps, replication and Caddy keep working, so it is user-safe any time. `--mode=full` also cuts containers and WG (a real S1 death as seen from S2): S2-served requests fail meanwhile, so only use it before the NS delegation or in a quiet window. `--witness=down` makes the dry run pretend check-host.net agrees (S1 is really up), to exercise the would-promote path.

## History

Everything below is the original design. The keepalived/VIP edge and the logical-replication data layer were superseded (two datacenters cannot share an L2 floating IP); the G1 stream-drain notes still apply.

# example.com — 2-node active-active HA

A 2-node active-active pair (Server 1 + Server 2) that survives EITHER node
dying, with zero-downtime rolling deploys and no in-flight AI-stream kills.

Built ON TOP of the already-done stateless-app foundation (self-hosted Redis +
MinIO, WS/storage adapters flipped — `docker-compose.prod.yml`,
`scripts/migrate-uploads-to-minio.sh`, the storage-serving route, the env
schema).

## Nodes

| Node     | Public             | WireGuard   | Role                                                                         |
| -------- | ------------------ | ----------- | ---------------------------------------------------------------------------- |
| Server 1 | example.com (srv1) | `192.0.2.1` | PG primary, Redis master, app #1                                             |
| Server 2 | node2.example.net  | `192.0.2.2` | PG logical replica, Redis replica, app #2 (coexists with the co-hosted site) |

- Private VIP `192.0.2.10` (keepalived) = the current DB/Redis primary.
- Public floating IP (keepalived) = the current live edge.

## Layers

| Layer    | Mechanism                                   | Failover                                                  | Dir                                                        |
| -------- | ------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------- |
| App      | 2 instances, portless on srv2 (WG-bound)    | LB health-checked; drain-safe deploys                     | `../docker-compose.ha.yml`                                 |
| Net      | WireGuard mesh `192.0.2.0/24`               | n/a (both always up)                                      | `wireguard/`                                               |
| Postgres | logical replication srv1→srv2 `unbottled`   | keepalived VIP + promote hook (auto); supervised failback | `postgres/`                                                |
| Redis    | master/replica + Sentinel + HAProxy front   | Sentinel promote; HAProxy routes to master                | `redis/`                                                   |
| MinIO    | two-way bucket replication                  | each app uses local MinIO (no promotion)                  | `minio/`                                                   |
| Edge     | keepalived floating IP + Caddy LB both apps | VRRP moves IP; Caddy health-checks apps                   | `keepalived/`, `caddy/`                                    |
| Deploy   | per-node drain → migrate → health → rejoin  | always ≥1 live node                                       | superseded: `vibe image-push` + `scripts/ha-node-drain.sh` |
| Stream   | G1 SIGTERM drain of in-flight StreamLoops   | finishes streams before exit                              | `src/instrumentation.ts`, app code                         |

## Build order (what to run)

Provisioning (safe, additive, done ahead of go-live):

```
ha/scripts/provision-node.sh server1      # wireguard-tools + keepalived + keys
ha/scripts/provision-node.sh server2
ha/scripts/wg-mesh-up.sh                   # bring up the private tunnel
# stage app image + configs on Server 2 (no public ports taken)
```

Go-live is then a SINGLE image deploy + flip — see `CUTOVER-RUNBOOK.md`.

## The stream-safe deploy (G1)

`src/instrumentation.ts` installs a SIGTERM handler in the Next.js runtime that
flips the health endpoint to `critical` (LB drains the node), waits for every
in-flight `StreamLoop` (tracked in
`src/vibe/agent/ai-stream/repository/loop/active-loops.ts`) up to
`STREAM_DRAIN_TIMEOUT_MS` (default 90s), then exits. `vibe start`'s supervisor
(`src/vibe/platforms/web/start/repository.ts`) forwards SIGTERM to that child and
waits for it (bounded) instead of hard-killing, and compose `stop_grace_period`
(120s) gives Docker time before SIGKILL. Result: a rolling deploy never severs a
half-written answer.

## App heap sizing (`NODE_OPTIONS`)

`vibe start` (`src/vibe/platforms/web/node-options.ts`) resolves the Next.js V8
heap limit in this order and logs the effective value once at startup
(`Next.js heap limit: ...`):

1. **Explicit `NODE_OPTIONS`**: any `--max-old-space-size` (or
   `--max_old_space_size`, `=N` or space-separated) passed in `NODE_OPTIONS`
   wins verbatim and is preserved across the supervisor -> child handoff.
2. **Cgroup memory limit**: when `NODE_OPTIONS` sets no heap cap, `vibe start`
   reads Linux cgroup v2 (`/sys/fs/cgroup/memory.max` and `/proc/self/cgroup`
   ancestors) or falls back to cgroup v1 (`memory.limit_in_bytes`), sizing the
   heap at up to 75% of the container limit with at least 384 MiB reserved for
   the Bun supervisor/proxy/OS (floored at 50% on small pods), capped at
   `8192` MiB.
3. **Uncapped default**: when the container has no memory limit (`max` /
   unlimited), `vibe start` defaults to `--max-old-space-size=8192`.

Both production containers (S1 `next-vibe-app` and S2 `next-vibe-app-ha`, 16 GB
hosts) run with uncapped cgroup memory (`memory.max = max`) and `NODE_OPTIONS`
unset in `Dockerfile` and compose, so they keep the `8192` MiB effective heap
without extra env vars. Leave `NODE_OPTIONS` unset in the image so
memory-capped deployments (e.g. PikaPods or self-hosted compose with
`mem_limit`) auto-size safely; set `NODE_OPTIONS=--max-old-space-size=<MB>` in
`.env` to pin a specific value on any node.

See each sub-directory's README for the layer detail, and `CUTOVER-RUNBOOK.md`
for the exact ordered switch.
