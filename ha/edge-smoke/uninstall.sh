#!/usr/bin/env bash
# ============================================================================
# Uninstall unbottled HA cross-node browser smoke from S1 or S2.
#
# Safe on S2: touches ONLY ha-edge-smoke units, scripts, state, and optionally
# the pinned Playwright image. Never touches heilpraktiker, prod-postgres,
# Caddy, or ha-failover.
#
# Usage (run as root on S1 or S2):
#   bash ha/edge-smoke/uninstall.sh [--purge-state] [--purge-image]
#
# Testing override:
#   STAGE_ROOT=/tmp/some-dir bash ha/edge-smoke/uninstall.sh [--purge-state]
# ============================================================================
set -euo pipefail

SMOKE_IMAGE="mcr.microsoft.com/playwright:v1.64.1-noble@sha256:2f05f8a734509a7b3f26a912639488ee08f58a7b292d14d62271bcff9038768f"
PURGE_STATE=0
PURGE_IMAGE=0

while [ "$#" -gt 0 ]; do
  case "$1" in
    --purge-state) PURGE_STATE=1 ;;
    --purge-image) PURGE_IMAGE=1 ;;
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
SBIN_FILE="${STAGE_ROOT}/usr/local/sbin/ha-edge-smoke"
APP_DIR="${STAGE_ROOT}/usr/local/lib/unbottled-ha/edge-smoke"
STATE_DIR="${STAGE_ROOT}/var/lib/ha-edge-smoke"
SYSTEMD_DIR="${STAGE_ROOT}/etc/systemd/system"
DOCKER_BIN="${SMOKE_DOCKER_BIN:-docker}"

if [ -z "$STAGE_ROOT" ]; then
  systemctl disable --now ha-edge-smoke.timer 2>/dev/null || true
  systemctl stop ha-edge-smoke.service 2>/dev/null || true
  "$DOCKER_BIN" rm -f ha-edge-smoke >/dev/null 2>&1 || true
fi

for f in \
  "${SYSTEMD_DIR}/ha-edge-smoke.timer" \
  "${SYSTEMD_DIR}/ha-edge-smoke.service" \
  "$SBIN_FILE"; do
  if [ -e "$f" ]; then
    find "$f" -maxdepth 0 -delete
    echo "removed $f"
  fi
done

if [ -d "$APP_DIR" ]; then
  find "$APP_DIR" -delete
  echo "removed $APP_DIR"
fi

if [ "$PURGE_STATE" = "1" ] && [ -d "$STATE_DIR" ]; then
  find "$STATE_DIR" -delete
  echo "removed $STATE_DIR"
elif [ -d "$STATE_DIR" ]; then
  echo "kept state dir $STATE_DIR (pass --purge-state to delete)"
fi

if [ -z "$STAGE_ROOT" ]; then
  systemctl daemon-reload
  if [ "$PURGE_IMAGE" = "1" ]; then
    "$DOCKER_BIN" rmi "$SMOKE_IMAGE" 2>/dev/null || true
    echo "removed image $SMOKE_IMAGE (if unused)"
  else
    echo "kept Playwright image $SMOKE_IMAGE (pass --purge-image to remove)"
  fi
fi

echo "ha-edge-smoke uninstall complete."
