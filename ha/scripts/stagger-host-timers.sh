#!/usr/bin/env bash
# ============================================================================
# Stagger host systemd maintenance timers off minute :00 and lower their
# CPU/IO priority so background OS jobs never stack on Hostinger's top-of-hour
# hypervisor CPU-steal window or compete with next-vibe-app / prod-postgres.
#
# Usage (run as root on S1 or S2; safe on S2 — never touches heilpraktiker):
#   bash ha/scripts/stagger-host-timers.sh --dry-run
#   bash ha/scripts/stagger-host-timers.sh --apply
#   bash ha/scripts/stagger-host-timers.sh --status
#   bash ha/scripts/stagger-host-timers.sh --rollback
#
# Testing override:
#   STAGE_ROOT=/tmp/some-dir bash ha/scripts/stagger-host-timers.sh --apply
#   (writes under $STAGE_ROOT/etc/systemd/system and skips systemctl calls)
# ============================================================================
set -euo pipefail

MODE="apply"
while [ "$#" -gt 0 ]; do
  case "$1" in
    --apply) MODE="apply" ;;
    --dry-run) MODE="dry-run" ;;
    --status) MODE="status" ;;
    --rollback) MODE="rollback" ;;
    -h|--help)
      sed -n '2,18p' "$0"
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
SYSTEMD_DIR="${STAGE_ROOT}/etc/systemd/system"
DROPIN_NAME="10-off-hour-stagger.conf"

# Format: unit_base|OnCalendar|RandomizedDelaySec
# Every window is off :00 and off :30, avoids Hostinger's daily 02:08 UTC
# qemu-ga fstrim, and uses FixedRandomDelay=true so S1 and S2 keep distinct,
# repeatable offsets derived from each host's machine-id.
TIMERS=(
  "apt-daily-upgrade|*-*-* 06:25:00|25m"
  "apt-daily|*-*-* 04:20,16:20:00|35m"
  "dpkg-db-backup|*-*-* 01:35:00|20m"
  "man-db|*-*-* 04:45:00|30m"
  "fstrim|Mon *-*-* 03:35:00|20m"
  "e2scrub_all|Sun *-*-* 03:17:00|15m"
)

render_timer_dropin() {
  local on_calendar="$1"
  local rand_delay="$2"
  cat <<EOF
# Managed by ha/scripts/stagger-host-timers.sh
# Keeps host maintenance off the :00 hypervisor CPU-steal window.
[Timer]
OnCalendar=
OnCalendar=${on_calendar}
RandomizedDelaySec=${rand_delay}
FixedRandomDelay=true
AccuracySec=1m
EOF
}

render_service_dropin() {
  cat <<'EOF'
# Managed by ha/scripts/stagger-host-timers.sh
# Yield CPU and disk I/O to live app, Caddy, and PostgreSQL workloads.
[Service]
Nice=19
IOSchedulingClass=idle
EOF
}

unit_exists_on_host() {
  local unit="$1"
  if [ -n "$STAGE_ROOT" ]; then
    return 0
  fi
  [ -e "/usr/lib/systemd/system/${unit}" ] || [ -e "/lib/systemd/system/${unit}" ] || [ -e "/etc/systemd/system/${unit}" ]
}

reload_systemd() {
  if [ -n "$STAGE_ROOT" ]; then
    echo "[stage] skipped systemctl daemon-reload (STAGE_ROOT=${STAGE_ROOT})"
    return 0
  fi
  systemctl daemon-reload
}

if [ "$MODE" = "status" ]; then
  for entry in "${TIMERS[@]}"; do
    IFS='|' read -r base _ _ <<< "$entry"
    t_file="${SYSTEMD_DIR}/${base}.timer.d/${DROPIN_NAME}"
    s_file="${SYSTEMD_DIR}/${base}.service.d/${DROPIN_NAME}"
    t_state="absent"
    s_state="absent"
    [ -f "$t_file" ] && t_state="installed"
    [ -f "$s_file" ] && s_state="installed"
    printf "%-20s timer=%-9s service=%-9s\n" "$base" "$t_state" "$s_state"
  done
  if [ -z "$STAGE_ROOT" ]; then
    echo ""
    systemctl list-timers --all --no-pager
  fi
  exit 0
fi

if [ "$MODE" = "rollback" ]; then
  removed=0
  for entry in "${TIMERS[@]}"; do
    IFS='|' read -r base _ _ <<< "$entry"
    for suffix in timer service; do
      target="${SYSTEMD_DIR}/${base}.${suffix}.d/${DROPIN_NAME}"
      if [ -f "$target" ]; then
        rm -f "$target"
        rmdir "${SYSTEMD_DIR}/${base}.${suffix}.d" 2>/dev/null || true
        echo "removed ${target}"
        removed=$((removed + 1))
      fi
    done
  done
  if [ "$removed" -gt 0 ]; then
    reload_systemd
  fi
  echo "Rollback complete (${removed} drop-ins removed)."
  exit 0
fi

# apply or dry-run
for entry in "${TIMERS[@]}"; do
  IFS='|' read -r base on_calendar rand_delay <<< "$entry"
  if ! unit_exists_on_host "${base}.timer"; then
    echo "skip ${base}.timer (unit not present on host)"
    continue
  fi

  t_dir="${SYSTEMD_DIR}/${base}.timer.d"
  t_file="${t_dir}/${DROPIN_NAME}"
  s_dir="${SYSTEMD_DIR}/${base}.service.d"
  s_file="${s_dir}/${DROPIN_NAME}"

  if [ "$MODE" = "dry-run" ]; then
    echo "=== ${t_file} ==="
    render_timer_dropin "$on_calendar" "$rand_delay"
    echo "=== ${s_file} ==="
    render_service_dropin
  else
    mkdir -p "$t_dir" "$s_dir"
    render_timer_dropin "$on_calendar" "$rand_delay" > "$t_file"
    render_service_dropin > "$s_file"
    chmod 0644 "$t_file" "$s_file"
    echo "installed ${t_file} and ${s_file}"
  fi
done

if [ "$MODE" = "apply" ]; then
  reload_systemd
  if [ -z "$STAGE_ROOT" ]; then
    echo ""
    systemctl list-timers --all --no-pager
  fi
fi
