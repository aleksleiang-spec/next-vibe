#!/usr/bin/env bash
# Self-contained test for ha/scripts/stagger-host-timers.sh using STAGE_ROOT.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET="${SCRIPT_DIR}/stagger-host-timers.sh"

TMP_STAGE="$(mktemp -d "${TMPDIR:-/tmp}/test-stagger-host-timers.XXXXXX")"
cleanup() {
  find "$TMP_STAGE" -delete 2>/dev/null || true
}
trap cleanup EXIT

# 1. Dry-run writes nothing
STAGE_ROOT="$TMP_STAGE" bash "$TARGET" --dry-run > "${TMP_STAGE}/dry-run.out"
if [ -d "${TMP_STAGE}/etc" ]; then
  echo "FAIL: --dry-run created files" >&2
  exit 1
fi
grep -q "FixedRandomDelay=true" "${TMP_STAGE}/dry-run.out"
grep -q "IOSchedulingClass=idle" "${TMP_STAGE}/dry-run.out"

# 2. Apply installs all 6 timer + service drop-ins off minute 0
STAGE_ROOT="$TMP_STAGE" bash "$TARGET" --apply > "${TMP_STAGE}/apply1.out"
for base in apt-daily-upgrade apt-daily dpkg-db-backup man-db fstrim e2scrub_all; do
  t_file="${TMP_STAGE}/etc/systemd/system/${base}.timer.d/10-off-hour-stagger.conf"
  s_file="${TMP_STAGE}/etc/systemd/system/${base}.service.d/10-off-hour-stagger.conf"
  [ -f "$t_file" ] || { echo "FAIL: missing $t_file" >&2; exit 1; }
  [ -f "$s_file" ] || { echo "FAIL: missing $s_file" >&2; exit 1; }
  # Ensure OnCalendar is cleared first and never set to :00:00
  grep -q "^OnCalendar=$" "$t_file"
  if grep -Eq "^OnCalendar=.*:00:00$" "$t_file"; then
    echo "FAIL: $t_file schedules at :00:00" >&2
    exit 1
  fi
  grep -q "^Nice=19$" "$s_file"
  grep -q "^IOSchedulingClass=idle$" "$s_file"
done

# 3. Pre-existing drop-ins in the same directory survive rollback
PREEXISTING="${TMP_STAGE}/etc/systemd/system/dpkg-db-backup.timer.d/override.conf"
printf "[Timer]\nRandomizedDelaySec=3h\n" > "$PREEXISTING"

# 4. Idempotent second apply
STAGE_ROOT="$TMP_STAGE" bash "$TARGET" --apply > "${TMP_STAGE}/apply2.out"
STAGE_ROOT="$TMP_STAGE" bash "$TARGET" --status > "${TMP_STAGE}/status.out"
[ "$(grep -c "timer=installed" "${TMP_STAGE}/status.out")" -eq 6 ]

# 5. Rollback removes only managed drop-ins and preserves pre-existing ones
STAGE_ROOT="$TMP_STAGE" bash "$TARGET" --rollback > "${TMP_STAGE}/rollback.out"
[ -f "$PREEXISTING" ] || { echo "FAIL: rollback removed pre-existing drop-in" >&2; exit 1; }
STAGE_ROOT="$TMP_STAGE" bash "$TARGET" --status > "${TMP_STAGE}/status-after.out"
[ "$(grep -c "timer=absent" "${TMP_STAGE}/status-after.out")" -eq 6 ]

echo "PASS: stagger-host-timers.sh dry-run, apply, idempotency, status, rollback"
