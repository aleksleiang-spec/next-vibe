#!/usr/bin/env bash
# ============================================================================
# ha-edge-smoke: server-side cross-node real-browser smoke monitor.
#
# Installed on BOTH HA boxes as /usr/local/sbin/ha-edge-smoke.
#   - S1 checks S2's public edge (179.198.214.41)
#   - S2 checks S1's public edge (72.61.156.49)
#
# Runs a single headless Chromium browser inside the digest-pinned Playwright
# container with a hard 1 GiB memory cap, no parallel runs (flock), and alerts
# through /usr/local/sbin/ha-mail (hi@ and thea@ only) after 2 consecutive
# failures, with one recovery email once green.
#
# Usage:
#   ha-edge-smoke run [--edge <s1|s2|dns>] [--ip <ipv4>] [--dry-run]
#   ha-edge-smoke test-run [--edge <s1|s2|dns>] [--ip <ipv4>]
#   ha-edge-smoke status
#   ha-edge-smoke hold <reason>
#   ha-edge-smoke unhold
# ============================================================================
set -uo pipefail
umask 077

# Exact digest-pinned Playwright image (OCI multi-arch index).
# linux/amd64 manifest: sha256:ee15712262f017b8157421b212b12099146645f44b1bc5c0514cbbe6a229b1d0
DEFAULT_IMAGE="mcr.microsoft.com/playwright:v1.64.1-noble@sha256:2f05f8a734509a7b3f26a912639488ee08f58a7b292d14d62271bcff9038768f"

HA_ENV="${HA_EDGE_SMOKE_HA_ENV:-/etc/ha-failover/ha.env}"
SMOKE_ENV="${HA_EDGE_SMOKE_ENV:-/etc/ha-edge-smoke/smoke.env}"
# shellcheck source=/dev/null
[ -f "$HA_ENV" ] && . "$HA_ENV"
# shellcheck source=/dev/null
[ -f "$SMOKE_ENV" ] && . "$SMOKE_ENV"

NODE="${HA_NODE:-$(hostname -s)}"
TARGET_EDGE="${SMOKE_TARGET_EDGE:-${HA_PEER:-}}"
TARGET_IP="${SMOKE_TARGET_IP:-${HA_PEER_PUBLIC:-}}"
SMOKE_IMAGE="${SMOKE_IMAGE:-$DEFAULT_IMAGE}"
APP_DIR="${SMOKE_APP_DIR:-/usr/local/lib/unbottled-ha/edge-smoke}"
STATE_DIR="${SMOKE_STATE_DIR:-/var/lib/ha-edge-smoke}"
MAIL_BIN="${SMOKE_MAIL_BIN:-/usr/local/sbin/ha-mail}"
SECRETS_FILE="${SMOKE_SECRETS_FILE:-/etc/ha-failover/secrets.env}"
DOCKER_BIN="${SMOKE_DOCKER_BIN:-docker}"
PYTHON_BIN="${SMOKE_PYTHON_BIN:-python3}"
CONTAINER_NAME="${SMOKE_CONTAINER_NAME:-ha-edge-smoke}"
TIMEOUT_SEC="${SMOKE_TIMEOUT_SEC:-150}"
ALERT_THRESHOLD="${SMOKE_ALERT_THRESHOLD:-2}"
REMIND_EVERY="${SMOKE_REMIND_EVERY:-16}"
MEMORY_LIMIT="${SMOKE_MEMORY_LIMIT:-1g}"
CPUS_LIMIT="${SMOKE_CPUS_LIMIT:-1}"
PIDS_LIMIT="${SMOKE_PIDS_LIMIT:-256}"
SHM_SIZE="${SMOKE_SHM_SIZE:-256m}"
CONTAINER_UID="${SMOKE_CONTAINER_UID:-1001:1001}"
SKIP_NET_CHECK="${SMOKE_SKIP_NET_CHECK:-0}"

STATE_FILE="$STATE_DIR/state.json"
LOCK_FILE="$STATE_DIR/run.lock"
HOLD_FILE="$STATE_DIR/hold"
OUT_DIR="$STATE_DIR/out"
LOG_FILE="$STATE_DIR/last.txt"
JSON_FILE="$OUT_DIR/last.json"

log() {
  printf '%s [ha-edge-smoke %s->%s] %s\n' "$(date -u +%FT%TZ)" "$NODE" "${TARGET_EDGE:-?}" "$*"
}

tcp_ok() {
  timeout "${3:-3}" bash -c ": </dev/tcp/$1/$2" 2>/dev/null
}

internet_ok() {
  if [ "$SKIP_NET_CHECK" = "1" ]; then
    return 0
  fi
  if [ -n "${SMOKE_NET_CHECK_CMD:-}" ]; then
    eval "$SMOKE_NET_CHECK_CMD" >/dev/null 2>&1
    return $?
  fi
  local count
  count="$({
    for ip in 1.1.1.1 8.8.8.8 9.9.9.9; do
      (tcp_ok "$ip" 443 3 && echo online) &
    done
    wait
  } | wc -l)"
  [ "$count" -ge 2 ]
}

run_container() {
  local extra_args=("$@")
  mkdir -p "$OUT_DIR/screenshots"
  # Ensure pwuser (1001:1001) inside the container can write last.json and screenshots.
  chmod 0755 "$STATE_DIR" 2>/dev/null || true
  if [ "$(id -u)" -eq 0 ] && [ "$CONTAINER_UID" != "0:0" ]; then
    chown -R "$CONTAINER_UID" "$OUT_DIR" 2>/dev/null || true
  fi
  # Clean any stale exited container with our fixed name (safe: flock is held).
  "$DOCKER_BIN" rm -f "$CONTAINER_NAME" >/dev/null 2>&1 || true
  find "$OUT_DIR/screenshots" -maxdepth 1 -type f -name '*.png' -delete 2>/dev/null || true

  local cmd=(
    timeout --kill-after=15 "$TIMEOUT_SEC"
    "$DOCKER_BIN" run --rm --init
    --name "$CONTAINER_NAME"
    --user "$CONTAINER_UID"
    --memory="$MEMORY_LIMIT"
    --memory-swap="$MEMORY_LIMIT"
    --cpus="$CPUS_LIMIT"
    --pids-limit="$PIDS_LIMIT"
    --shm-size="$SHM_SIZE"
    --security-opt=no-new-privileges:true
    --read-only
    --tmpfs /tmp:rw,nosuid,size=128m
    -e HOME=/tmp
  )
  if [ -n "${SMOKE_DOCKER_NETWORK:-}" ]; then
    cmd+=(--network "$SMOKE_DOCKER_NETWORK")
  fi
  cmd+=(
    -v "$APP_DIR:/work:ro"
    -v "$OUT_DIR:/out:rw"
    -w /work
    "$SMOKE_IMAGE"
    node /work/edge-smoke.mjs
    --edge "$TARGET_EDGE"
    --json /out/last.json
    --out /out/screenshots
  )
  if [ -n "$TARGET_IP" ]; then
    cmd+=(--ip "$TARGET_IP")
  fi
  if [ "${#extra_args[@]}" -gt 0 ]; then
    cmd+=("${extra_args[@]}")
  fi
  local rc
  "${cmd[@]}"
  rc=$?
  if [ "$rc" -ne 0 ]; then
    # Ensure a timed-out or interrupted `docker run` client never leaves the container behind.
    "$DOCKER_BIN" rm -f "$CONTAINER_NAME" >/dev/null 2>&1 || true
  fi
  return "$rc"
}

CMD="${1:-run}"
if [ "$#" -gt 0 ]; then
  shift
fi

DRY_RUN=0
EXTRA_NODE_ARGS=()
while [ "$#" -gt 0 ]; do
  case "$1" in
    --edge)
      TARGET_EDGE="${2:?--edge requires a value}"
      shift 2
      ;;
    --ip)
      TARGET_IP="${2:?--ip requires a value}"
      shift 2
      ;;
    --dry-run)
      DRY_RUN=1
      shift
      ;;
    --page|--origin|--hosts)
      EXTRA_NODE_ARGS+=("$1" "${2:?$1 requires a value}")
      shift 2
      ;;
    --quiet)
      EXTRA_NODE_ARGS+=("$1")
      shift
      ;;
    -h|--help)
      sed -n '2,22p' "$0"
      exit 0
      ;;
    *)
      if [ "$CMD" = "hold" ]; then
        break
      fi
      echo "Unknown option: $1" >&2
      exit 2
      ;;
  esac
done

case "$CMD" in
  status)
    echo "node:                 $NODE"
    echo "target_edge:          ${TARGET_EDGE:-unset}"
    echo "target_ip:            ${TARGET_IP:-unset}"
    echo "image:                $SMOKE_IMAGE"
    echo "memory_limit:         $MEMORY_LIMIT"
    echo "hold:                 $([ -f "$HOLD_FILE" ] && cat "$HOLD_FILE" || echo no)"
    "$PYTHON_BIN" "$APP_DIR/edge-smoke-state.py" status --state-file "$STATE_FILE"
    "$PYTHON_BIN" "$APP_DIR/edge-smoke-state.py" validate-recipients --secrets-file "$SECRETS_FILE" 2>&1 | sed 's/^/mail_recipients:      /'
    if command -v systemctl >/dev/null 2>&1 && [ -z "${SMOKE_SKIP_SYSTEMCTL:-}" ]; then
      echo ""
      systemctl list-timers --all --no-pager ha-edge-smoke.timer 2>/dev/null || true
    fi
    exit 0
    ;;
  hold)
    mkdir -p "$STATE_DIR"
    reason="${*:-manual maintenance}"
    printf '%s %s\n' "$(date -u +%FT%TZ)" "$reason" > "$HOLD_FILE"
    log "alerts held: $reason"
    exit 0
    ;;
  unhold)
    if [ -f "$HOLD_FILE" ]; then
      find "$HOLD_FILE" -maxdepth 0 -delete 2>/dev/null || true
      log "alerts unheld"
    else
      log "no hold active"
    fi
    exit 0
    ;;
  test-run)
    if [ -z "$TARGET_EDGE" ]; then
      echo "ha-edge-smoke: TARGET_EDGE unset (configure $HA_ENV or pass --edge)" >&2
      exit 2
    fi
    mkdir -p "$STATE_DIR"
    exec 9>"$LOCK_FILE"
    if ! flock -n 9; then
      log "another ha-edge-smoke run is already active; skipping"
      exit 0
    fi
    run_container "${EXTRA_NODE_ARGS[@]}"
    exit $?
    ;;
  run)
    if [ -z "$TARGET_EDGE" ]; then
      echo "ha-edge-smoke: TARGET_EDGE unset (configure $HA_ENV or pass --edge)" >&2
      exit 2
    fi
    mkdir -p "$STATE_DIR" "$OUT_DIR"
    exec 9>"$LOCK_FILE"
    if ! flock -n 9; then
      log "another ha-edge-smoke run is already active; skipping"
      exit 0
    fi

    if ! internet_ok; then
      log "checker offline (public internet unreachable); skipping without touching fail count"
      printf '%s offline, skipped\n' "$(date -u +%FT%TZ)" > "$LOG_FILE"
      state_args=(
        record
        --state-file "$STATE_FILE"
        --outcome skipped_offline
        --rc 0
        --node "$NODE"
        --target-edge "$TARGET_EDGE"
        --target-ip "$TARGET_IP"
        --mail-bin "$MAIL_BIN"
        --secrets-file "$SECRETS_FILE"
        --threshold "$ALERT_THRESHOLD"
        --remind-every "$REMIND_EVERY"
      )
      [ "$DRY_RUN" = "1" ] && state_args+=(--dry-run)
      "$PYTHON_BIN" "$APP_DIR/edge-smoke-state.py" "${state_args[@]}"
      exit 0
    fi

    # Clear stale last.json before running so a tool crash cannot reuse an old report.
    find "$JSON_FILE" -maxdepth 0 -delete 2>/dev/null || true
    run_container "${EXTRA_NODE_ARGS[@]}" > "$LOG_FILE" 2>&1
    rc=$?

    outcome="fail"
    [ "$rc" -eq 0 ] && outcome="pass"

    state_args=(
      record
      --state-file "$STATE_FILE"
      --outcome "$outcome"
      --rc "$rc"
      --node "$NODE"
      --target-edge "$TARGET_EDGE"
      --target-ip "$TARGET_IP"
      --json-file "$JSON_FILE"
      --log-file "$LOG_FILE"
      --mail-bin "$MAIL_BIN"
      --secrets-file "$SECRETS_FILE"
      --threshold "$ALERT_THRESHOLD"
      --remind-every "$REMIND_EVERY"
    )
    [ -f "$HOLD_FILE" ] && state_args+=(--held)
    [ "$DRY_RUN" = "1" ] && state_args+=(--dry-run)

    result=$("$PYTHON_BIN" "$APP_DIR/edge-smoke-state.py" "${state_args[@]}")
    log "rc=$rc result=$result"
    exit "$rc"
    ;;
  *)
    echo "usage: ha-edge-smoke {run|test-run|status|hold|unhold} [options]" >&2
    exit 2
    ;;
esac
