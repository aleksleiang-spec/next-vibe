#!/usr/bin/env bash
set -euo pipefail

usage() {
  printf 'Usage: %s COMPANY_UUID FROM_DAY THROUGH_DAY [--prepare-sales | --correct-cash-revenue | --supplier-bills FILE | --supplier-documents FILE --reviewer UUID] [--apply REVIEWED_PLAN_SHA256]\n' "$0" >&2
  exit 2
}

[[ $# -ge 3 && $1 =~ ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$ ]] || usage
company_id=$1
from_day=$2
through_day=$3
shift 3
supplier_bills=
supplier_documents=
reviewer=
prepare_sales=
approved_digest=
while [[ $# -gt 0 ]]; do
  if [[ $1 == --prepare-sales || $1 == --correct-cash-revenue ]]; then
    [[ -z "$prepare_sales" ]] || usage
    prepare_sales=$1
    shift
    continue
  fi
  [[ $# -ge 2 && -n $2 ]] || usage
  case $1 in
    --supplier-bills) [[ -z "$supplier_bills" && -r $2 && -f $2 ]] || usage; supplier_bills=$2 ;;
    --supplier-documents) [[ -z "$supplier_documents" && -r $2 && -f $2 ]] || usage; supplier_documents=$2 ;;
    --reviewer) [[ -z "$reviewer" && $2 =~ ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$ ]] || usage; reviewer=$2 ;;
    --apply) [[ -z "$approved_digest" && $2 =~ ^[a-f0-9]{64}$ ]] || usage; approved_digest=$2 ;;
    *) usage ;;
  esac
  shift 2
done

if [[ -n "$supplier_documents" ]]; then
  [[ -n "$reviewer" && -z "$supplier_bills" && -z "$prepare_sales" ]] || usage
else
  [[ -z "$reviewer" && ( -z "$prepare_sales" || -z "$supplier_bills" ) ]] || usage
fi
backfill=(bun scripts/erp-accounting-backfill.ts)
if [[ -n "$prepare_sales" ]]; then
  backfill+=("$prepare_sales")
fi
backfill+=("$company_id" "$from_day" "$through_day")

app_container=${ERP_APP_CONTAINER:-next-vibe-app}
pg_container=${ERP_PG_CONTAINER:-prod-postgres}
docker exec "$app_container" test -r /app/scripts/erp-accounting-backfill.ts
if [[ "$prepare_sales" == --correct-cash-revenue ]]; then
  docker exec "$app_container" test -r /app/scripts/erp-accounting-cash-revenue.ts
fi
if [[ -n "$supplier_documents" ]]; then
  docker exec "$app_container" test -r /app/scripts/erp-accounting-supplier-import.ts
fi
app_args=(-w /app)
pg_args=(-e "ERP_PG_USER=${ERP_PG_USER:-}" -e "ERP_PG_DATABASE=${ERP_PG_DATABASE:-}")

verify_primary() {
  local app_fingerprint pg_fingerprint
  app_fingerprint=$(docker exec -w /app "$app_container" bun scripts/erp-accounting-backfill.ts --database-fingerprint "$company_id")
  pg_fingerprint=$(docker exec -i "${pg_args[@]}" "$pg_container" sh -ec '
    user=${ERP_PG_USER:-${POSTGRES_USER:-postgres}}
    database=${ERP_PG_DATABASE:-${POSTGRES_DB:-$user}}
    exec psql -X -U "$user" -d "$database" -v ON_ERROR_STOP=1 -At -v company_id="$1"
  ' sh "$company_id" <<'SQL'
select md5(current_database() || '|' || extract(epoch from pg_postmaster_start_time())::text || '|' || id::text)
from companies where id = :'company_id'::uuid and not pg_is_in_recovery();
SQL
  )
  if [[ ! "$app_fingerprint" =~ ^[a-f0-9]{32}$ || "$app_fingerprint" != "$pg_fingerprint" ]]; then
    printf 'The app and backup target must use the same writable database and company.\n' >&2
    exit 2
  fi
  printf '%s\n' "$app_fingerprint"
}

if [[ -n "$supplier_bills" ]]; then
  reviewed_bills=$(< "$supplier_bills")
  supplier_state() {
    printf '%s\n' "$reviewed_bills" | docker exec -i "${app_args[@]}" "$app_container" \
      bun scripts/erp-accounting-backfill.ts --supplier-plan-state "$company_id" "$from_day" "$through_day"
  }
  reviewed_state=$(supplier_state)
  [[ "$reviewed_state" =~ ^[a-f0-9]{64}$ ]] || usage
  supplier_args=(bun src/vibe/platforms/cli/vibe-runtime.ts supplier-costs-run
    "--companyId=$company_id" "--from=$from_day" "--through=$through_day"
    '--scanMailbox=false' "--reviewedBills=$reviewed_bills" -o json)
  supplier_digest=$(printf '%s\n' "$reviewed_state" "$reviewed_bills" | sha256sum)
  supplier_digest=${supplier_digest%% *}
  if [[ -n "$approved_digest" && "$approved_digest" != "$supplier_digest" ]]; then
    printf 'The supplier review list or accounting state changed. Run the preview again.\n' >&2
    exit 2
  fi
  docker exec "${app_args[@]}" "$app_container" "${supplier_args[@]}" --dryRun=true
  if [[ $(supplier_state) != "$reviewed_state" ]]; then
    printf 'The bills or accounting state changed during preview.\n' >&2
    exit 2
  fi
  printf 'Supplier review list digest %s\n' "$supplier_digest"
  if [[ -z "$approved_digest" ]]; then
    exit 0
  fi
fi

if [[ -n "$approved_digest" ]]; then
  fingerprint=$(verify_primary)
  umask 077
  backup_dir=${ERP_BACKUP_DIR:-/root/erp-accounting-backups}
  install -d -m 0700 -- "$backup_dir"
  backup=$(mktemp --suffix=.dump "$backup_dir/pre-backfill-XXXXXXXXXX")
  docker exec "${pg_args[@]}" "$pg_container" sh -ec '
    user=${ERP_PG_USER:-${POSTGRES_USER:-postgres}}
    database=${ERP_PG_DATABASE:-${POSTGRES_DB:-$user}}
    exec pg_dump -U "$user" -d "$database" --format=custom
  ' > "$backup"
  test -s "$backup"
  docker exec -i "$pg_container" pg_restore --file=/dev/null < "$backup"
  sha256sum -- "$backup" > "$backup.sha256"
  sha256sum --check --status "$backup.sha256"
  if [[ $(verify_primary) != "$fingerprint" ]]; then
    printf 'The primary database changed while taking the backup.\n' >&2
    exit 2
  fi
  printf 'Verified pre-backfill archive %s\n' "$backup"
  app_args+=(-e ERP_BACKFILL_BACKUP_VERIFIED=true -e "ERP_SUPPLIER_BACKUP_FINGERPRINT=$fingerprint")
  backfill+=("$approved_digest")
fi

if [[ -n "$supplier_documents" ]]; then
  supplier_import=(bun scripts/erp-accounting-supplier-import.ts)
  if [[ -n "$approved_digest" ]]; then
    supplier_import+=(--apply "$company_id" "$from_day" "$through_day" "$reviewer" "$approved_digest")
  else
    supplier_import+=(--preview "$company_id" "$from_day" "$through_day" "$reviewer")
  fi
  exec docker exec -i "${app_args[@]}" "$app_container" "${supplier_import[@]}" < "$supplier_documents"
fi

if [[ -n "$supplier_bills" ]]; then
  if [[ $(supplier_state) != "$reviewed_state" ]]; then
    printf 'The bills or accounting state changed after the backup.\n' >&2
    exit 2
  fi
  exec docker exec "${app_args[@]}" "$app_container" "${supplier_args[@]}" --dryRun=false
fi
exec docker exec "${app_args[@]}" "$app_container" "${backfill[@]}"
