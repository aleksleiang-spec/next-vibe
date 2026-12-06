#!/usr/bin/env bash
# ============================================================================
# Install unbottled HA cross-node browser smoke on S1 or S2.
#
# Safe on S2: installs only under /usr/local/sbin/ha-edge-smoke,
# /usr/local/lib/unbottled-ha/edge-smoke, /var/lib/ha-edge-smoke, and
# /etc/systemd/system/ha-edge-smoke.{service,timer}. Never touches
# heilpraktiker (next-vibe-app on S2), prod-postgres, Caddy, or ha-failover.
#
# Usage (run as root on S1 or S2):
#   bash ha/edge-smoke/install.sh [--dry-run] [--node s1|s2] [--skip-pull] [--skip-npm]
#
# Testing override:
#   STAGE_ROOT=/tmp/some-dir bash ha/edge-smoke/install.sh --node s1
# ============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
SMOKE_IMAGE="mcr.microsoft.com/playwright:v1.64.1-noble@sha256:2f05f8a734509a7b3f26a912639488ee08f58a7b292d14d62271bcff9038768f"

DRY_RUN=0
SKIP_PULL=0
SKIP_NPM=0
NODE_OVERRIDE=""

while [ "$#" -gt 0 ]; do
  case "$1" in
    --dry-run) DRY_RUN=1 ;;
    --skip-pull) SKIP_PULL=1 ;;
    --skip-npm) SKIP_NPM=1 ;;
    --node)
      NODE_OVERRIDE="${2:?--node requires s1 or s2}"
      shift
      ;;
    -h|--help)
      sed -n '2,15p' "$0"
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      exit 2
      ;;
  esac
  shift
done

STAGE_ROOT="${STAGE_ROOT:-}"
HA_ENV="${STAGE_ROOT}/etc/ha-failover/ha.env"
SECRETS_FILE="${STAGE_ROOT}/etc/ha-failover/secrets.env"
MAIL_BIN="${STAGE_ROOT}/usr/local/sbin/ha-mail"
SBIN_DIR="${STAGE_ROOT}/usr/local/sbin"
APP_DIR="${STAGE_ROOT}/usr/local/lib/unbottled-ha/edge-smoke"
STATE_DIR="${STAGE_ROOT}/var/lib/ha-edge-smoke"
SYSTEMD_DIR="${STAGE_ROOT}/etc/systemd/system"
DOCKER_BIN="${SMOKE_DOCKER_BIN:-docker}"
PYTHON_BIN="${SMOKE_PYTHON_BIN:-python3}"

# Determine node identity (s1 or s2)
NODE="$NODE_OVERRIDE"
if [ -z "$NODE" ] && [ -f "$HA_ENV" ]; then
  # shellcheck source=/dev/null
  NODE="$(bash -c '. "$1" && printf "%s" "${HA_NODE:-}"' _ "$HA_ENV")"
fi
case "$NODE" in
  s1)
    ON_CALENDAR="*:04/15:00"
    PEER_DESC="s2 (179.198.214.41)"
    ;;
  s2)
    ON_CALENDAR="*:11/15:00"
    PEER_DESC="s1 (72.61.156.49)"
    ;;
  *)
    echo "ERROR: could not determine HA node (expected s1 or s2 in ${HA_ENV} or via --node)." >&2
    exit 1
    ;;
esac

# Preflight: require existing ha-failover mailer + strict hi@/thea@ recipient allowlist.
if [ ! -f "$HA_ENV" ]; then
  echo "ERROR: missing ${HA_ENV} (install ha/failover first)" >&2
  exit 1
fi
if [ ! -x "$MAIL_BIN" ]; then
  echo "ERROR: missing executable ${MAIL_BIN} (install ha/failover/ha-mail.py first)" >&2
  exit 1
fi
"$PYTHON_BIN" "$SCRIPT_DIR/edge-smoke-state.py" validate-recipients --secrets-file "$SECRETS_FILE"

render_timer() {
  sed "s|^OnCalendar=.*|OnCalendar=${ON_CALENDAR}|" "$SCRIPT_DIR/ha-edge-smoke.timer"
}

if [ "$DRY_RUN" = "1" ]; then
  echo "[dry-run] node=${NODE} target=${PEER_DESC}"
  echo "[dry-run] image=${SMOKE_IMAGE}"
  echo "[dry-run] install binary:  ${SBIN_DIR}/ha-edge-smoke"
  echo "[dry-run] install app dir: ${APP_DIR}"
  echo "[dry-run] state dir:       ${STATE_DIR}"
  echo "[dry-run] service unit:    ${SYSTEMD_DIR}/ha-edge-smoke.service"
  echo "[dry-run] timer unit:      ${SYSTEMD_DIR}/ha-edge-smoke.timer (OnCalendar=${ON_CALENDAR})"
  echo ""
  echo "=== ha-edge-smoke.timer ==="
  render_timer
  exit 0
fi

mkdir -p "$SBIN_DIR" "$APP_DIR" "$STATE_DIR/out/screenshots" "$SYSTEMD_DIR"
install -m 0755 "$SCRIPT_DIR/ha-edge-smoke.sh" "$SBIN_DIR/ha-edge-smoke"
install -m 0644 "$SCRIPT_DIR/edge-smoke.mjs" "$APP_DIR/edge-smoke.mjs"
install -m 0755 "$SCRIPT_DIR/edge-smoke-state.py" "$APP_DIR/edge-smoke-state.py"
install -m 0644 "$SCRIPT_DIR/package.json" "$APP_DIR/package.json"
install -m 0644 "$SCRIPT_DIR/package-lock.json" "$APP_DIR/package-lock.json"
install -m 0644 "$SCRIPT_DIR/ha-edge-smoke.service" "$SYSTEMD_DIR/ha-edge-smoke.service"
render_timer > "$SYSTEMD_DIR/ha-edge-smoke.timer"
chmod 0644 "$SYSTEMD_DIR/ha-edge-smoke.timer"

chmod 0755 "$STATE_DIR"
if [ -z "$STAGE_ROOT" ] && [ "$(id -u)" -eq 0 ]; then
  chown -R 1001:1001 "$STATE_DIR/out"
fi

if [ -z "$STAGE_ROOT" ]; then
  if [ "$SKIP_PULL" != "1" ]; then
    echo "Pulling pinned Playwright image: ${SMOKE_IMAGE}"
    "$DOCKER_BIN" pull "$SMOKE_IMAGE"
  fi
  if [ "$SKIP_NPM" != "1" ]; then
    echo "Installing pinned playwright-core@1.64.1 inside ${APP_DIR} (zero browser download)..."
    "$DOCKER_BIN" run --rm \
      --memory=1g --memory-swap=1g \
      -e PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 \
      -v "$APP_DIR:/work:rw" \
      -w /work \
      "$SMOKE_IMAGE" \
      npm ci --ignore-scripts --no-audit --no-fund --omit=dev
  fi
  systemctl daemon-reload
  systemctl enable --now ha-edge-smoke.timer
  echo ""
  echo "Installed ha-edge-smoke on ${NODE} (target: ${PEER_DESC}, schedule: ${ON_CALENDAR})."
  systemctl list-timers --all --no-pager ha-edge-smoke.timer
  echo ""
  echo "Verify now (does not affect alert state): ha-edge-smoke test-run"
  echo "Check status:                             ha-edge-smoke status"
else
  echo "[stage] installed ha-edge-smoke for ${NODE} (schedule: ${ON_CALENDAR}) under ${STAGE_ROOT}"
fi
