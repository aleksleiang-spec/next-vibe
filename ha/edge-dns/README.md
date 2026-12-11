# HA edge — self-hosted PowerDNS failover + round-robin LB (cross-datacenter)

Prepare `ha/ha.local.env` and `zone.records.local` as described in the
[HA configuration guide](../README.md#deployment-configuration). Run
`edge-up.sh s1` or `edge-up.sh s2` with that configuration. The tracked
`zone.tmpl` provides the managed records. The local records file is appended
before PowerDNS and the health daemon read the rendered files.

The public edge for `example.com` across TWO servers in **different datacenters**
(S1 Düsseldorf `203.0.113.10`, S2 Frankfurt `198.51.100.20`). No Cloudflare, no
provider floating IP (an L2 VIP can't bridge two datacenters), no reliance on the
registrar's slow DNS API for failover.

## Why DNS (and not keepalived/VIP)

A floating IP needs both nodes on one L2 segment — impossible here. So failover
is done at the **DNS layer**, by nameservers WE run, with a TTL low enough to
re-point fast. The registrar's hosttech DNS publishes changes to its own NS
slowly (minutes) — fine for static records, too slow to DRIVE failover — so we
don't drive failover through it; we make our own NS authoritative and edit the
apex A set locally in sub-second.

## Design

```
                       registrar delegation (.ai)
                    NS ns1.example.com  NS ns2.example.com
                         │                     │
            ┌────────────┘                     └────────────┐
            ▼                                                ▼
   S1  ha-edge-pdns :53  (authoritative)          S2  ha-edge-pdns :53 (authoritative)
   S1  ha-dns-health ────probes BOTH boxes───►    S2  ha-dns-health ────probes BOTH boxes
        │ writes S1's apex A set                        │ writes S2's apex A set
        ▼                                                ▼
   apex A = {healthy boxes}  (TTL 10s)             apex A = {healthy boxes} (TTL 10s)
            │                                                │
            └───────── round-robin across both public IPs ───┘
                              │
                    each box's Caddy LB
                              │
                 N local app replicas (all cores)
```

- **Two authoritative nameservers**, one per box (`ns1`=S1, `ns2`=S2), each a
  PowerDNS (BIND backend) serving the SAME zone. Static records (NS, glue, MX,
  SPF, DKIM, DMARC, `*`, `s2`) mirror the hosttech zone <zone-id> EXACTLY — cutting
  the delegation here changes NOTHING except who answers.
- **Round-robin apex A** across both public IPs = load spread between boxes.
  **TTL 10s** = resolvers re-fetch fast.
- Each daemon probes `GET /_ha/ready` over verified public TLS on each fixed IP. A 200, the ready marker and the expected local `X-HA-Upstream` are required. The endpoint checks the app's own writable PostgreSQL path and its renderer. It cannot fall through to the other app. A sweep runs two seconds after the preceding sweep; each request has a two-second timeout. One failure removes a node, two successes restore it. A manual drain takes precedence, including when neither probe passes. Direct WG and fixed-cookie probes are legacy options.

### The "a box dies → it loses an app AND a nameserver" risk — handled

Each box runs its OWN pdns + its OWN health daemon, independently. When S1 dies:

- Resolvers still have `ns2` (S1 app down, S1 NS down). They query `ns2`.
- Until PostgreSQL is promoted and the S2 app reconnects to its local backends, both probes can fail. The survivor then publishes the eligible addresses. Once S2 is ready, ns2 publishes only S2. End-to-end service recovery includes promotion, origin readiness and recursive resolver behaviour.

## Failover timing

Caddy checks every 2 seconds and also checks admission before dispatch. The DNS sweep takes the two sequential public probe durations plus a 2-second interval. Install `ha-dns-publish.path` and `ha-dns-publish.service` under `/etc/systemd/system` on each host and enable the path unit. An atomic zone rename triggers an immediate zone reload and an exact cache purge for apex and www. PowerDNS also checks the zone at 5-second intervals. Apex/www records carry a 10-second TTL. Resolver floors and existing connections can extend client convergence. Verify the actual server via `X-HA-Upstream` on a request pinned to the old edge. Tune `EDGE_CHECK_INTERVAL`, `EDGE_FAIL_THRESHOLD` and `EDGE_APEX_TTL` in the health Compose file.

## Files

| File                          | What                                                                                                                        |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `zone.tmpl`                   | zone template; `;;APEX_A_RECORDS;;` + `@@SERIAL@@` filled by the daemon                                                     |
| `pdns/pdns.conf`              | PowerDNS auth config (BIND backend, auto-reload, binds node IPs only)                                                       |
| `pdns/named.conf`             | BIND zone list                                                                                                              |
| `health/ha-dns-health.sh`     | the failover daemon (probe → rewrite apex A)                                                                                |
| `docker-compose.edge-dns.yml` | PowerDNS container (publishes `:53` on the node's public + WG IP ONLY, never 0.0.0.0 — systemd-resolved owns 127.0.0.53:53) |
| `docker-compose.health.yml`   | the health-daemon container (alpine + curl)                                                                                 |
| `edge-up.sh`                  | stage/start the edge on one box: `./edge-up.sh s1\|s2 [--dry-run]`                                                          |

## Status (2026-11-13: hardened, :53 open, DELEGATED ~13:25 UTC)

- **Both boxes run pdns + health daemon** (S1 ns1, S2 ns2), same files as this
  dir under `/opt/next-vibe/ha/edge-dns/`, zone in `/srv/ha-edge/zones/`.
- **Hardening** (`pdns/pdns.conf`): authoritative only (other names REFUSED),
  `any-to-tcp` (ANY over UDP -> empty 41-byte TC reply), UDP answers capped at
  1232 bytes (largest real answer: DKIM TXT, 491 bytes), AXFR refused,
  `version-string=anonymous`, no webserver/API, no security polling, bounded
  TCP. Rate limits live in `ha/scripts/ha-host-fw.sh` (iptables hashlimit on
  the docker-published :53): 30 q/s per source IP (burst 60), 1500 q/s UDP
  overall, 5 new TCP conns/s per IP. In a reflection attack the spoofed source
  IS the victim, so one victim can get at most ~15 KB/s from each box.
- **Verified from outside** (home line, both IPs): SOA/apex/www answer,
  recursion REFUSED, AXFR refused, version.bind hidden, ANY->TC 41 B, a
  300-query burst gets 60 answers then drops, recovers immediately. Every
  static record matches hosttech zone <zone-id> (DKIM equal after joining the
  string chunks); the wildcard `*` was removed (hosttech has none).
- **www is health-managed** like the apex (`;;WWW_A_RECORDS;;`).
- **Probe is readiness-backed** (`GET /_ha/ready`, `CHECK_INTERVAL=2`, `PROBE_TIMEOUT=2`, `FAIL_THRESHOLD=2` (~4 s detection; 1 withdrew S1 on single CPU-steal readiness blips), `RISE_THRESHOLD=2`, `APEX_TTL=10`, `DIRECT_SCOPE=off`, defined in `docker-compose.health.yml` and as script defaults in `health/ha-dns-health.sh`). The legacy Nov 13 credits probe (`GET /api/en-US/credits` with `/opt/next-vibe/ha/edge-dns/probe-cookie`, `CHECK_INTERVAL=10`, `FAIL_THRESHOLD=2`, `DIRECT_SCOPE=self`) remains supported via env overrides when needed; after updating `docker-compose.health.yml` on a host, recreate `ha-edge-dns-health` (`docker compose -f docker-compose.edge-dns.yml -f docker-compose.health.yml up -d --no-deps ha-dns-health`) so the container picks up the new env.
- **Manual drain:** `touch /srv/ha-edge/zones/drain.<s1|s2>` on BOTH boxes
  removes that node immediately; `rm` it to let the probes re-add it. Use it
  while the boxes run different app builds (chunk 404s otherwise).
- Rollback of the hardening: `/root/ha-dns-harden-20261113/` on each box holds
  the previous pdns.conf, daemon, template, zone, `ha-host-fw.sh` and an
  `iptables-save`; `DNS_OPEN=0` in `/etc/default/ha-host-fw` +
  `systemctl restart ha-host-fw` closes :53 again.

## Registrar action Max must make (the ONE manual step)

The `.ai` registry (registrar Key-Systems, resold by hosttech; DNSSEC
unsigned) currently delegates `example.com` to `ns1/2/3.hosttech.ch`. To make the
self-hosted edge authoritative, at the registrar for `example.com` set the
nameservers to our two boxes, WITH GLUE (because the NS names are inside the
delegated zone):

```
ns1.example.com    (glue A 203.0.113.10)
ns2.example.com    (glue A 198.51.100.20)
```

- Both glue A records are REQUIRED (in-bailiwick NS need glue or resolution
  can't bootstrap). The zone already serves matching `ns1`/`ns2` A records.
- Do this ONLY after `./edge-up.sh` is running on BOTH boxes and both answer
  `dig @<ip> example.com SOA` correctly, and after each box's Caddy serves the
  `example.com` vhost (ha/edge-lb/) so the health probe sees both boxes as 200.
- Keep the hosttech delegation as a documented rollback: revert the registrar
  NS to hosttech's and the zone (still intact at hosttech, see below) serves
  again within the registrar's propagation window.
- Where: the `.ai` registrar's domain panel (NOT hosttech's DNS panel — that
  only edits zone contents; the delegation lives at the registrar). If the
  registrar is hosttech itself, it's the domain's "nameserver" setting, separate
  from the DNS-zone editor.

## NS-hygiene note (task item #4) — NO CHANGE MADE, flag for the operator

The in-zone apex NS records at hosttech (zone <zone-id>) point to
`ns1/2/3.hostserv.eu`. Investigation (every other hosttech zone + the API's own
validation) shows this is **hosttech's canonical in-zone nameserver naming** —
`hostserv.eu` IS hosttech's nameserver infrastructure (SOA MNAME = dns.hosttech.eu),
and the hosttech API **rejects `ns1.hosttech.ch` as an in-zone NS targetname**
(HTTP 422 "targetname ist ungültig"). So the records are NOT stale — changing
them to `hosttech.ch` would be a regression and is blocked by the API anyway.
The only cosmetic mismatch is that the registrar delegation lists both
hosttech.ch and hostserv.eu while the zone apex lists hostserv.eu — a
registrar-side matter, harmless, and moot once the delegation moves to the
self-hosted NS above. Left untouched; raised as a decision for the operator.

## Rollback

The hosttech zone <zone-id> still holds the complete, correct zone, and the
registrar delegation to hosttech is untouched. Reverting the registrar NS back
to hosttech's restores service through hosttech within its propagation window.
The self-hosted edge containers can be stopped (`docker compose ... down`) with
zero effect on anything until the delegation points at them.
