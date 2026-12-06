#!/bin/bash
# ============================================================================
# ha-node-drain.sh: take ONE unbottled HA node out of rotation, let its
# in-flight work finish, and put it back. Runs ON a box (root), acts on that
# box only; `vibe image-push` calls it on both boxes in the right order:
#
#   both boxes:  preflight <node>     refuse if the other node is drained or
#                                     unhealthy (never drain both at once)
#   both boxes:  edge-on <node>       DNS drops <node> (drain file read by this
#                                     box's ha-dns-health); on <node>'s own box
#                                     Caddy also sends every NEW request and
#                                     WebSocket upgrade to the peer (file
#                                     matcher, no reload). Open connections
#                                     (AI streams over WS, in-flight requests)
#                                     stay where they are.
#   node's box:  app-wait             ask the app to report its in-flight work
#                                     (AI runs/loops, async tool tasks, cron
#                                     attempts; cron stops claiming), wait for
#                                     0 (stable for HA_DRAIN_STABLE s) as long
#                                     as the work makes progress; fail fast on
#                                     work without progress for HA_DRAIN_STALL
#                                     s (a leak: ids in the error), fail at the
#                                     HA_DRAIN_MAX_WAIT ceiling. Then close
#                                     every client WebSocket with 1012 so
#                                     browsers reconnect to the peer.
#                (deploy script recreates the app + health-checks it)
#   both boxes:  swap <node> <peer>   between the two node rolls: <node> (new
#                                     build) takes the traffic back and <peer>
#                                     (old build) is drained in the same step,
#                                     so the boxes never serve mixed builds
#                                     side by side (chunk 404s)
#   both boxes:  edge-off <node> [--wait]
#                                     undrain; --wait blocks until this box's
#                                     zone publishes <node> again
#
# Other verbs: status, app-undrain (abort without recreate), probe <node>
# (public IP, through Caddy), local-probe (this box's app, bypassing Caddy),
# revision (the commit the running app image was built from, read-only).
#
# App contract (src/vibe/platforms/web/drain.ts): files in /app/.tmp/drain of
# the app container: `request`, `ws-close`, `status-next.json`,
# `status-server.json`. scripts/ha-drain-policy.py turns the two status files
# into a verdict (idle / wait / stalled / ceiling, see its header). An image
# without that code never writes status: then the wait falls back to the DB
# (threads streaming at drain start must stop streaming) with a minimum wait
# of HA_DRAIN_FALLBACK_MIN seconds and HA_DRAIN_STALL as a fixed timeout.
#
# Config: /etc/ha-failover/ha.env (HA_NODE, HA_PEER, HA_SELF_PUBLIC,
# HA_PEER_PUBLIC, HA_LOCAL_PG), overridable via env. Never touches the
# co-hosted heilpraktiker containers on Server 2.
# ============================================================================
set -uo pipefail

[ -f /etc/ha-failover/ha.env ] && . /etc/ha-failover/ha.env

NODE="${HA_NODE:?HA_NODE unset (no /etc/ha-failover/ha.env?)}"
PEER="${HA_PEER:?HA_PEER unset}"
SELF_IP="${HA_SELF_PUBLIC:?HA_SELF_PUBLIC unset}"
PEER_IP="${HA_PEER_PUBLIC:?HA_PEER_PUBLIC unset}"
case "$NODE" in
s1)
  DEF_APP=next-vibe-app
  DEF_CADDY_DIR=/caddy/data/ha-drain
  DEF_APP_URL=http://127.0.0.1:3000
  ;;
*)
  DEF_APP=unbottled-app
  DEF_CADDY_DIR=/root/caddy_data/ha-drain
  DEF_APP_URL=http://10.88.0.2:3100
  ;;
esac
APP="${HA_APP_CONTAINER:-$DEF_APP}"
APP_URL="${HA_APP_LOCAL_URL:-$DEF_APP_URL}"
CADDY_DRAIN_DIR="${HA_CADDY_DRAIN_DIR:-$DEF_CADDY_DIR}"
ZONE_DIR="${HA_ZONE_DIR:-/srv/ha-edge/zones}"
ZONE_FILE="${HA_ZONE_FILE:-$ZONE_DIR/unbottled.ai.zone}"
WARM_COOKIE_FILE="${HA_PROBE_COOKIE_FILE:-/root/ha-edge/edge-dns/probe-cookie}"
PROBE_HOST="${HA_PROBE_HOST:-unbottled.ai}"
PG_CONTAINER="${HA_LOCAL_PG:-}"
PG_DB="${HA_DRAIN_PG_DB:-postgres}"
# Progress-based drain policy: work that keeps progressing (AI stream parts,
# phase changes, streamed HTTP chunks) is waited for up to DRAIN_MAX_WAIT (the
# safety net, logged loudly); any item silent for DRAIN_STALL seconds is a
# leak and fails the drain at once. HA_DRAIN_TIMEOUT is the old name of the
# stall limit.
DRAIN_STALL="${HA_DRAIN_STALL:-${HA_DRAIN_TIMEOUT:-900}}"
DRAIN_MAX_WAIT="${HA_DRAIN_MAX_WAIT:-7200}"
DRAIN_POLL="${HA_DRAIN_POLL:-2}"
DRAIN_POLICY="$(dirname "${BASH_SOURCE[0]}")/ha-drain-policy.py"
DRAIN_STABLE="${HA_DRAIN_STABLE:-10}"
FALLBACK_MIN="${HA_DRAIN_FALLBACK_MIN:-60}"
WS_GRACE="${HA_DRAIN_WS_GRACE:-15}"
APP_DRAIN_DIR=/app/.tmp/drain

log() { printf '%s [ha-drain %s] %s\n' "$(date -u +%H:%M:%S)" "$NODE" "$*"; }
die() { log "ERROR: $*"; exit 1; }

node_ip() { [ "$1" = "$NODE" ] && echo "$SELF_IP" || echo "$PEER_IP"; }
check_node() { [ "$1" = "$NODE" ] || [ "$1" = "$PEER" ] || die "unknown node '$1' (this box: $NODE, peer: $PEER)"; }

# The DNS readiness route checks the addressed origin's renderer and DB.
# Require the exact status and body so a redirect or HTML cannot pass.
readiness_probe() {
  local response
  response="$(curl -fs --max-time 6 --noproxy '*' -A unbottled-ha-probe/1 \
    -w '%{http_code}' "$@")" || return 1
  [[ "$response" == $'ready\n200' ]]
}

probe() {
  local ip
  check_node "$1"
  ip="$(node_ip "$1")"
  readiness_probe --resolve "${PROBE_HOST}:443:${ip}" "https://${PROBE_HOST}/_ha/ready"
}

# The same DB-backed probe against THIS box's app directly (bypassing Caddy,
# which forwards a drained node's requests to the peer).
local_probe() {
  readiness_probe "${APP_URL}/_ha/ready"
}

# Warm a freshly started app before it takes traffic again: the first render
# of a route after a start can take seconds (seen: 15 s for /en-US on a new
# container). Best-effort, never fails the caller.
warm_up() {
  local p cookie
  cookie="$(head -1 "$WARM_COOKIE_FILE" 2>/dev/null || true)"
  if [ -z "$cookie" ]; then
    log "warm-up skipped (no probe cookie)"
    return 0
  fi
  for p in ${HA_WARM_PATHS:-/robots.txt /en-US /en-US/threads/private/new /en-US/story}; do
    curl -s -o /dev/null --max-time 60 -A unbottled-ha-warmup/1 \
      -H "Cookie: $cookie" "${APP_URL}${p}" || true
  done
  log "warm-up done ($APP_URL)"
}

zone_has() { grep -E '^@[[:space:]]+[0-9]+[[:space:]]+IN[[:space:]]+A' "$ZONE_FILE" 2>/dev/null | grep -qw "$(node_ip "$1")"; }

app_exec() { docker exec "$APP" sh -c "$1"; }

# --------------------------------------------------------------------------
cmd_status() {
  log "edge: dns-drain files: $(cd "$ZONE_DIR" 2>/dev/null && ls drain.* 2>/dev/null | tr '\n' ' ' || true)"
  log "edge: caddy drain flag for $NODE: $([ -f "$CADDY_DRAIN_DIR/$NODE" ] && echo ON || echo off)"
  log "edge: zone apex A: $(grep -E '^@[[:space:]]+[0-9]+[[:space:]]+IN[[:space:]]+A' "$ZONE_FILE" 2>/dev/null | awk '{print $NF}' | tr '\n' ' ')"
  for f in request ws-close status-next.json status-server.json; do
    printf '  %-20s %s\n' "$f" "$(app_exec "cat $APP_DRAIN_DIR/$f 2>/dev/null" 2>/dev/null || echo '-')"
  done
}

# Run on BOTH boxes before draining <target>: each box vouches for itself.
cmd_preflight() {
  local target="$1" other
  check_node "$target"
  bash scripts/ha-edge-canary.sh --rollout-config || die "release-aware edge routing is required on both nodes"
  other="$([ "$target" = "$NODE" ] && echo "$PEER" || echo "$NODE")"
  [ -f "$ZONE_DIR/drain.$other" ] && die "$other is drained in DNS on this box: never drain both nodes"
  if [ "$other" = "$NODE" ]; then
    [ -f "$CADDY_DRAIN_DIR/$NODE" ] && die "this box ($NODE) is drained at Caddy: never drain both nodes"
    local_probe || die "this box's app ($APP_URL) fails the DB-backed probe: refusing to move traffic onto it"
    bash scripts/ha-edge-canary.sh || die "peer edge preflight failed"
    log "preflight OK: $NODE healthy and serving, ready to take $target's traffic"
  else
    log "preflight OK: no conflicting drain on $NODE"
  fi
}

cmd_edge_on() {
  local target="$1" i
  check_node "$target"
  touch "$ZONE_DIR/drain.$target"
  if [ "$target" = "$NODE" ]; then
    mkdir -p "$CADDY_DRAIN_DIR"
    date -u +%FT%TZ > "$CADDY_DRAIN_DIR/$NODE"
    log "caddy: new requests for $NODE now go to $PEER"
  fi
  # The health daemon re-renders within one CHECK_INTERVAL (2 s default; 30 s cap covers legacy 10 s daemons).
  for i in $(seq 1 30); do
    zone_has "$target" || { log "dns: $target removed from this box's zone"; return 0; }
    sleep 1
  done
  log "WARN: $target still in this box's zone after 30 s (health daemon down?)"
}

cmd_edge_off() {
  local target="$1" wait="${2:-}" i
  check_node "$target"
  if [ "$target" = "$NODE" ]; then
    if [ -f "$CADDY_DRAIN_DIR/$NODE" ]; then
      warm_up
      stage_running_assets || die "running release assets could not be staged; keeping $NODE drained"
    fi
    bash scripts/ha-edge-canary.sh || die "edge canary failed; keeping $NODE drained"
    rm -f "$CADDY_DRAIN_DIR/$NODE"
    log "caddy: $NODE serves its own traffic again"
  fi
  rm -f "$ZONE_DIR/drain.$target"
  [ "$wait" = "--wait" ] || return 0
  # Re-added after RISE_THRESHOLD (2) passing probes (~4-6 s at 2 s sweep; 90 s cap covers legacy 10 s daemons).
  for i in $(seq 1 90); do
    zone_has "$target" && { log "dns: $target back in this box's zone"; return 0; }
    sleep 1
  done
  log "WARN: $target not back in this box's zone after 90 s (probe failing?)"
  return 1
}

# Hand the traffic from <to> back to <from> in one step (between the two node
# rolls): <from> runs the new build, <to> still the old one. Run on <from>'s
# box first, then on <to>'s, so the mixed-build window is one SSH round trip.
# DNS may publish both for one rise interval (never-dark guard); Caddy on both
# boxes already sends new requests to <from> meanwhile.
cmd_swap() {
  local from="$1" to="$2"
  check_node "$from"; check_node "$to"
  [ "$from" != "$to" ] || die "swap needs two different nodes"
  if [ "$NODE" = "$from" ]; then
    local_probe || die "this box's app fails the DB-backed probe: not taking traffic back"
    bash scripts/ha-edge-canary.sh || die "edge canary failed; refusing the swap"
    warm_up
    stage_running_assets || die "running release assets could not be staged; refusing the swap"
    rm -f "$CADDY_DRAIN_DIR/$NODE"
    log "caddy: $NODE serves its own traffic again"
  fi
  if [ "$NODE" = "$to" ]; then
    mkdir -p "$CADDY_DRAIN_DIR"
    date -u +%FT%TZ > "$CADDY_DRAIN_DIR/$NODE"
    log "caddy: new requests for $NODE now go to $PEER"
  fi
  touch "$ZONE_DIR/drain.$to"
  rm -f "$ZONE_DIR/drain.$from"
  log "dns: drain moved from $from to $to"
}

# Both processes must report fresh status before the deploy can declare idle.
# Prints "<verdict> <busy> <wsClients> <hubDrained> <summary>" (see
# scripts/ha-drain-policy.py); $1 = seconds since the drain request.
app_busy() {
  app_exec "cat $APP_DRAIN_DIR/status-next.json 2>/dev/null; echo; cat $APP_DRAIN_DIR/status-server.json 2>/dev/null" 2>/dev/null |
    python3 "$DRAIN_POLICY" --elapsed "${1:-0}" --stall "$DRAIN_STALL" --max-wait "$DRAIN_MAX_WAIT"
}

# Fallback for an image without the drain code: threads streaming at drain
# start must leave streaming/aborting. Prints how many still do. Rows older
# than 20 min are skipped: a run never lives that long (900 s maxDuration),
# so those are stale leftovers of killed processes, not work in flight.
db_streaming() {
  [ -n "$PG_CONTAINER" ] || return 1
  docker exec "$PG_CONTAINER" psql -U postgres -d "$PG_DB" -Atc \
    "select count(*) from chat_threads where id in ($1) and streaming_state in ('streaming','aborting')" 2>/dev/null
}

cmd_app_wait() {
  docker inspect "$APP" >/dev/null 2>&1 || { log "no $APP container: nothing to drain"; return 0; }
  [ -f "$DRAIN_POLICY" ] || die "missing $DRAIN_POLICY (sync it with this script)"
  app_exec "mkdir -p $APP_DRAIN_DIR && rm -f $APP_DRAIN_DIR/ws-close && date -u +%FT%TZ > $APP_DRAIN_DIR/request" ||
    die "cannot write the drain request into $APP"
  log "app: drain requested in $APP (waits while work progresses; stall limit ${DRAIN_STALL}s, ceiling ${DRAIN_MAX_WAIT}s, stable ${DRAIN_STABLE}s)"

  local start now elapsed zero_since="" mode="" snapshot="" line verdict busy ws parts last_log=0 supports_status=0
  local last_status past_stall_logged=0
  if app_exec "test -f /app/src/vibe/platforms/web/drain.ts"; then
    supports_status=1
  fi
  start="$(date +%s)"
  last_status="$start"
  while :; do
    now="$(date +%s)"
    elapsed=$((now - start))
    verdict=""
    line="$(app_busy "$elapsed" || true)"
    if [ -n "$line" ] && [ "${line%% *}" != unknown ]; then
      mode=app
      supports_status=1
      last_status="$now"
      read -r verdict busy ws _ parts <<<"$line"
    elif [ "$supports_status" = 1 ]; then
      mode=app
      busy="?"; ws="?"; parts="waiting for both drain status files"
      # No fresh status = no progress signal at all.
      [ $((now - last_status)) -ge "$DRAIN_STALL" ] &&
        die "drain stalled: no fresh drain status from $APP for ${DRAIN_STALL}s; leaving the app running"
    elif [ -z "$mode" ] && [ "$elapsed" -lt 10 ]; then
      sleep "$DRAIN_POLL"; continue
    else
      if [ "$mode" != db ]; then
        mode=db
        [ -n "$PG_CONTAINER" ] || die "no PostgreSQL container for the legacy drain check"
        snapshot="$(docker exec "$PG_CONTAINER" psql -U postgres -d "$PG_DB" -Atc \
          "select string_agg(quote_literal(id::text), ',') from chat_threads where streaming_state in ('streaming','aborting') and updated_at > now() - interval '20 minutes'" 2>/dev/null)" ||
          die "could not read active threads for the legacy drain check"
        log "app: no drain status from $APP (image without drain support): DB fallback, ${snapshot:+$(echo "$snapshot" | tr ',' '\n' | wc -l) thread(s) streaming at start, }min wait ${FALLBACK_MIN}s, fixed timeout ${DRAIN_STALL}s"
      fi
      busy=0; ws="?"; parts="db"
      if [ -n "$snapshot" ]; then
        busy="$(db_streaming "$snapshot")" || die "could not check whether legacy streams finished"
      fi
      [ "$elapsed" -lt "$FALLBACK_MIN" ] && [ "$busy" = 0 ] && parts="db min-wait"
      # Legacy images report no progress: keep the old fixed timeout.
      [ "$busy" != 0 ] && [ "$elapsed" -ge "$DRAIN_STALL" ] && verdict=stalled
    fi

    if [ "$busy" = 0 ] && { [ "$mode" = app ] || [ "$elapsed" -ge "$FALLBACK_MIN" ]; }; then
      [ -n "$zero_since" ] || zero_since="$now"
      if [ $((now - zero_since)) -ge "$DRAIN_STABLE" ]; then
        log "app: idle for ${DRAIN_STABLE}s after ${elapsed}s (${parts})"
        break
      fi
    else
      zero_since=""
    fi
    case "$verdict" in
    stalled)
      die "drain stalled after ${elapsed}s: work without progress for >= ${DRAIN_STALL}s (likely leaked: see STALLED[...]) busy=${busy} ${parts}; leaving the app running" ;;
    ceiling)
      die "drain ceiling ${DRAIN_MAX_WAIT}s reached while work still progresses (HA_DRAIN_MAX_WAIT / --drainMaxWait) busy=${busy} ${parts}; leaving the app running" ;;
    esac
    if [ "$past_stall_logged" = 0 ] && [ "$elapsed" -ge "$DRAIN_STALL" ]; then
      past_stall_logged=1
      log "WARN: app: still draining after ${elapsed}s: every remaining item shows recent progress, waiting up to the ${DRAIN_MAX_WAIT}s ceiling"
    fi
    # Every 15 s for the first 5 min, then every minute (long agent runs).
    if [ $((now - last_log)) -ge "$([ "$elapsed" -lt 300 ] && echo 15 || echo 60)" ]; then
      last_log="$now"
      log "app: waiting (${elapsed}s) busy=${busy} wsClients=${ws} ${parts}"
    fi
    sleep "$DRAIN_POLL"
  done

  # Work done: move the WebSocket clients to the peer now, while this app is
  # still up (a recreate would drop them with a bare 1006 instead).
  app_exec "date -u +%FT%TZ > $APP_DRAIN_DIR/ws-close" || die "cannot request WebSocket migration"
  if [ "$supports_status" = 0 ]; then
    log "legacy drain: no app status available to confirm WebSocket migration"
    sleep "$WS_GRACE"
    return 0
  fi
  local i hub_drained hub_seen=0
  for i in $(seq 1 "$WS_GRACE"); do
    sleep 1
    line="$(app_busy 0 || true)"
    [ -n "$line" ] && [ "${line%% *}" != unknown ] || continue
    hub_seen=1
    read -r _ busy ws hub_drained parts <<<"$line"
    [ "$busy" = 0 ] || die "new work appeared during WebSocket migration; leaving the app running"
    if [ "$hub_drained" = 1 ]; then
      log "app: WS hub acknowledged the 1012 sweep and has zero clients"
      return 0
    fi
  done
  # The hub force-terminates sockets that ignore the 1012 close frame (it logs
  # how many, by client class and age), so leftovers here are never fatal: the
  # recreate drops them. Only an unreachable hub (no fresh status) fails.
  if [ "$hub_seen" = 1 ]; then
    log "WARN: WS hub still reports ${ws:-unknown} client(s) after ${WS_GRACE}s; continuing (stragglers are force-closed by the hub, the recreate drops the rest)"
    return 0
  fi
  die "WS hub unreachable: no fresh drain status within ${WS_GRACE}s of the 1012 sweep request"
}

cmd_app_undrain() {
  app_exec "rm -f $APP_DRAIN_DIR/request $APP_DRAIN_DIR/ws-close" 2>/dev/null || true
  log "app: drain request removed"
}

verb="${1:-status}"; shift || true
stage_running_assets() {
  python3 scripts/ha-stage-next-assets.py "$APP" --running "$(dirname "$CADDY_DRAIN_DIR")"
}
case "$verb" in
status) cmd_status ;;
preflight) cmd_preflight "${1:?node}" ;;
stage-assets) python3 scripts/ha-stage-next-assets.py "$APP" "${1:?release image}" "$(dirname "$CADDY_DRAIN_DIR")" ;;
edge-on) cmd_edge_on "${1:?node}" ;;
edge-off) cmd_edge_off "${1:?node}" "${2:-}" ;;
swap) cmd_swap "${1:?from node}" "${2:?to node}" ;;
local-probe) local_probe && echo ok || { echo fail; exit 1; } ;;
app-wait) cmd_app_wait ;;
app-undrain) cmd_app_undrain ;;
probe) probe "${1:?node}" && echo ok || { echo fail; exit 1; } ;;
revision) docker inspect -f '{{index .Config.Labels "org.opencontainers.image.revision"}}' "$APP" ;;
*) die "usage: $0 status|preflight <node>|stage-assets <image>|edge-on <node>|edge-off <node> [--wait]|swap <from> <to>|app-wait|app-undrain|probe <node>|local-probe|revision" ;;
esac
