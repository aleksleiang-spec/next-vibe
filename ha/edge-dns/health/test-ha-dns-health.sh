#!/bin/sh
# Offline test of ha-dns-health.sh: stub curl, scripted responses, real
# sweep()/render() logic. Run in the same image as the daemon:
#   docker run --rm -v "$PWD/ha/edge-dns/health:/t:ro" alpine:3.20 sh /t/test-ha-dns-health.sh
set -u
T="$(cd "$(dirname "$0")" && pwd)"
W="$(mktemp -d)"; trap 'rm -rf "$W"' EXIT
mkdir -p "$W/bin"
cat > "$W/bin/curl" <<'STUB'
#!/bin/sh
# stub curl: response chosen by $SCEN/<key>, key = resolve IP (public) or host:port (direct)
hdr=""; key=""; url=""
while [ $# -gt 0 ]; do
  case "$1" in
    -D) hdr="$2"; shift ;;
    --resolve) key="${2##*:}"; shift ;;
    -w|--max-time|-A|-H) shift ;;
    -*) ;;
    *) url="$1" ;;
  esac; shift
done
[ -z "$key" ] && { key="${url#http://}"; key="${key%%/*}"; }
echo "$key $url" >> "$SCEN/calls"
f="$SCEN/$key"
[ -f "$f" ] || { printf '\n000 0.000000 0.000000 0.000000'; exit 7; }
code="$(sed -n 1p "$f")"; up="$(sed -n 2p "$f")"; body="$(sed -n 3p "$f")"
curl_exit="$(sed -n 4p "$f")"; timings="$(sed -n 5p "$f")"
[ "$code" = "000" ] && [ -z "$curl_exit" ] && curl_exit=28
if [ -n "$hdr" ]; then
  { printf 'HTTP/2 %s\r\n' "$code"; printf 'content-type: application/json\r\n'
    [ "$up" != "-" ] && printf 'X-Ha-Upstream: %s\r\n' "$up"; printf '\r\n'; } > "$hdr"
fi
printf '%s\n%s %s' "$body" "$code" "${timings:-0.000000 0.000000 0.000000}"
exit "${curl_exit:-0}"
STUB
chmod +x "$W/bin/curl"
printf '$TTL 300\n@ 300 IN SOA ns1 hostmaster @@SERIAL@@ 1 1 1 1\n;;APEX_A_RECORDS;;\n;;WWW_A_RECORDS;;\n' > "$W/tmpl"
export PATH="$W/bin:$PATH" SCEN="$W/run/scen"
fails=0
ok(){ echo "  ok   $*"; }
bad(){ echo "  FAIL $*"; fails=$((fails+1)); }
S1=72.61.156.49; S2=179.198.214.41
resp(){ printf '%s\n%s\n%s\n' "$2" "$3" "$4" > "$SCEN/$1"; }
good='{"success":true,"data":{}}'
apex(){ grep -E '^@[[:space:]]+[0-9]+[[:space:]]+IN[[:space:]]+A' $W/run/zones/z | awk '{print $NF}' | sort | tr '\n' ' '; }
setup(){ # setup <self_ip> [extra env assignments...]
  rm -rf "$W/run"; mkdir -p $W/run/zones $W/run/state "$SCEN"; : > "$SCEN/calls"
  export NODES="s1=$S1 s2=$S2" HEALTH_PATH=/api/en-US/credits HEALTH_EXPECT='"success":true' \
    ZONE_FILE=$W/run/zones/z ZONE_TMPL=$W/tmpl STATE_DIR=$W/run/state CHECK_INTERVAL=0 \
    FAIL_THRESHOLD=2 RISE_THRESHOLD=2 APEX_TTL=30 \
    SERVED_BY="s1=next-vibe-app:3000 s2=unbottled-app:3000" \
    DIRECT_URLS="s1=http://10.88.0.1:3000 s2=http://10.88.0.2:3100" DIRECT_SCOPE=self \
    SELF_IP="$1" SELF_NODE="" HA_DNS_HEALTH_LIB=1 PROBE_COOKIE_FILE=""
  shift; for a in "$@"; do export "$a"; done
  . $T/ha-dns-health.sh
  for n in $(node_names); do join "$n"; done
  # healthy baseline
  resp $S1 200 next-vibe-app:3000 "$good"; resp $S2 200 unbottled-app:3000 "$good"
  resp 10.88.0.1:3000 200 - "$good"; resp 10.88.0.2:3100 200 - "$good"
}
sweeps(){ i=0; while [ $i -lt $1 ]; do sweep >>$W/run/log 2>&1; i=$((i+1)); done; }
expect(){ got="$(apex)"; [ "$got" = "$2" ] && ok "$1 -> [$got]" || bad "$1: want [$2] got [$got]"; }

echo "== A: S2 daemon (self=s2), both healthy"
setup $S2; sweeps 2; expect "baseline" "$S2 $S1 "
grep -q "^10.88.0.2:3100 " $SCEN/calls && ok "direct probe for self (s2)" || bad "no direct probe for s2"
grep -q "^10.88.0.1:3000 " $SCEN/calls && bad "direct probe hit peer s1 with scope=self" || ok "no direct probe of peer"

echo "== B: 2026-11-17 incident: S2 app dead, S2 Caddy falls back to S1 (public 200, served by 10.88.0.1:3000)"
resp $S2 200 10.88.0.1:3000 "$good"; resp 10.88.0.2:3100 000 - ""
sweeps 1; expect "after 1 fail (hysteresis keeps it)" "$S2 $S1 "
sweeps 1; expect "after 2 fails S2 removed" "$S1 "
grep -q "served by '10.88.0.1:3000'" $W/run/log && ok "reason logged" || bad "reason not logged"
[ "$(grep -c 'node s2 probe failing' $W/run/log)" = 1 ] && ok "reason logged once" || bad "reason logged $(grep -c 'node s2 probe failing' $W/run/log)x"
echo "   recovery:"
resp $S2 200 unbottled-app:3000 "$good"; resp 10.88.0.2:3100 200 - "$good"
sweeps 1; expect "1 pass not enough" "$S1 "
sweeps 1; expect "2 passes restore" "$S2 $S1 "
grep -q "node s2 probe passing again" $W/run/log && ok "recovery logged" || bad "no recovery log"

echo "== C: same incident seen from S1's daemon (self=s1, no direct probe of s2)"
setup $S1; sweeps 1
resp $S2 200 10.88.0.1:3000 "$good"
sweeps 2; expect "S1 drops S2 on header alone" "$S1 "

echo "== D: header missing (Caddy not updated) = fail"
setup $S1; resp $S1 200 - "$good"; sweeps 2; expect "S1 without header dropped" "$S2 "
grep -q "<no X-HA-Upstream header>" $W/run/log && ok "missing header reason" || bad "missing header reason"

echo "== E: S2 public path ok + own header, but direct app probe fails (self=s2)"
setup $S2; resp 10.88.0.2:3100 503 - "oops"; sweeps 2; expect "S2 dropped via direct" "$S1 "
grep -q "direct http://10.88.0.2:3100 http 503" $W/run/log && ok "direct reason logged" || bad "direct reason"

echo "== F: WG down from S2's view: direct to s1 fails, but scope=self ignores it"
setup $S2; resp 10.88.0.1:3000 000 - ""; sweeps 3; expect "S1 kept" "$S2 $S1 "
echo "   scope=all would drop it:"
setup $S2 DIRECT_SCOPE=all; resp 10.88.0.1:3000 000 - ""; sweeps 2; expect "S1 dropped (scope=all)" "$S2 "

echo "== G: drain file still wins, both fail -> never-dark"
setup $S1; touch $W/run/zones/drain.s2; sweeps 1; expect "drain.s2" "$S1 "
rm $W/run/zones/drain.s2; sweeps 2; expect "undrained after rise" "$S2 $S1 "
resp $S1 000 - ""; resp $S2 200 10.88.0.1:3000 "$good"; sweeps 2; expect "never-dark" "$S2 $S1 "

touch "$W/run/zones/drain.s2"; sweeps 1; expect "never-dark respects a drained node" "$S1 "
grep -q 'keeping administratively eligible addresses; origins: s1=probe-failed(3 consecutive) s2=drained' "$W/run/log" &&
  ok "fallback records probe failure and manual drain" || bad "missing fallback origin states"
resp $S1 200 next-vibe-app:3000 "$good"; sweeps 1
grep -q 'keeping administratively eligible addresses; origins: s1=awaiting-rise(1/2) s2=drained' "$W/run/log" &&
  ok "fallback records a passing origin awaiting restoration" || bad "missing fallback rise state"
touch "$W/run/zones/drain.s1"; sweeps 1; expect "both drained preserve the previous zone" "$S1 "
grep -q 'preserving last published zone; origins: s1=drained s2=drained' "$W/run/log" &&
  ok "both drained logs the actual fallback" || bad "missing retained-zone log"
rm "$W/run/zones/drain.s1"
APEX_TTL=10; sweeps 1
awk '$1=="@" && $3=="IN" && $4=="A" && $2==10 {found=1} END{exit !found}' "$ZONE_FILE" && ok "TTL-only update" || bad "TTL unchanged"

echo "== H: body / code checks unchanged"
setup $S1; resp $S2 200 unbottled-app:3000 '{"success":false}'; sweeps 2; expect "bad body" "$S1 "
setup $S1; resp $S2 502 unbottled-app:3000 "$good"; sweeps 2; expect "502" "$S1 "

echo "== I: SERVED_BY empty = old behaviour (fallback passes)"
setup $S1 SERVED_BY= DIRECT_SCOPE=off; resp $S2 200 10.88.0.1:3000 "$good"; sweeps 2; expect "legacy" "$S2 $S1 "

echo "== J: multiple accepted upstreams, header case-insensitive"
setup $S1 "SERVED_BY=s1=next-vibe-app:3000,next-vibe-app-2:3000 s2=unbottled-app:3000"; resp $S1 200 next-vibe-app-2:3000 "$good"; sweeps 2; expect "alt upstream ok" "$S2 $S1 "

echo "== K: SELF_NODE explicit overrides SELF_IP"
setup "" SELF_NODE=s1; resp 10.88.0.1:3000 000 - ""; sweeps 2; expect "self=s1 direct fail" "$S2 "

echo "== L: transport failures record curl exit and stage"
setup "$S1" DIRECT_SCOPE=off; sweeps 1
printf '000\n-\n\n7\n0.000000 0.000000 0.000000\n' > "$SCEN/$S2"
sweeps 2; expect "connection refused drops S2" "$S1 "
grep -q 'public http 000 (curl_exit=7 phase=connect)' "$W/run/log" &&
  ok "refused connection classified" || bad "missing curl connect failure"
printf '000\n-\n\n28\n0.001000 0.000000 0.000000\n' > "$SCEN/$S2"
sweeps 1
grep -q 'public http 000 (curl_exit=28 phase=tls)' "$W/run/log" &&
  ok "TLS timeout classified" || bad "missing TLS timeout"
printf '000\n-\n\n28\n0.001000 0.005000 0.000000\n' > "$SCEN/$S2"
sweeps 2
[ "$(grep -c 'public http 000 (curl_exit=28 phase=response-headers)' "$W/run/log")" = 1 ] &&
  ok "header timeout classified and logged once" || bad "wrong header timeout log count"
printf '200\nunbottled-app:3000\n%s\n18\n0.001000 0.005000 0.010000\n' "$good" > "$SCEN/$S2"
sweeps 2; expect "partial HTTP 200 cannot restore S2" "$S1 "
grep -q 'public http 200 (curl_exit=18 phase=response-transfer)' "$W/run/log" &&
  ok "partial body classified" || bad "missing partial body failure"
resp "$S2" 200 unbottled-app:3000 "$good"
sweeps 2; expect "complete response restores S2" "$S2 $S1 "

echo "== M: script defaults match the 2 s /_ha/ready HA design"
rm -rf "$W/run"; mkdir -p "$W/run/zones" "$W/run/state" "$SCEN"; : > "$SCEN/calls"
unset HEALTH_PATH HEALTH_EXPECT CHECK_INTERVAL PROBE_TIMEOUT FAIL_THRESHOLD RISE_THRESHOLD APEX_TTL DIRECT_SCOPE
export NODES="s1=$S1 s2=$S2" ZONE_FILE="$W/run/zones/z" ZONE_TMPL="$W/tmpl" \
  STATE_DIR="$W/run/state" SERVED_BY="s1=next-vibe-app:3000 s2=unbottled-app:3000" \
  SELF_IP="$S1" SELF_NODE="" HA_DNS_HEALTH_LIB=1
. "$T/ha-dns-health.sh"
[ "$HEALTH_PATH" = "/_ha/ready" ] && [ "$HEALTH_EXPECT" = "ready" ] &&
  [ "$CHECK_INTERVAL" = "2" ] && [ "$PROBE_TIMEOUT" = "2" ] &&
  [ "$FAIL_THRESHOLD" = "2" ] && [ "$RISE_THRESHOLD" = "2" ] &&
  [ "$APEX_TTL" = "10" ] && [ "$DIRECT_SCOPE" = "off" ] &&
  ok "defaults match 2 s /_ha/ready config" ||
  bad "defaults mismatch: path=$HEALTH_PATH expect=$HEALTH_EXPECT interval=$CHECK_INTERVAL timeout=$PROBE_TIMEOUT fail=$FAIL_THRESHOLD rise=$RISE_THRESHOLD ttl=$APEX_TTL direct=$DIRECT_SCOPE"
for n in $(node_names); do join "$n"; done
resp "$S1" 200 next-vibe-app:3000 "ready"; resp "$S2" 200 unbottled-app:3000 "ready"
sweeps 1; expect "default baseline" "$S2 $S1 "
awk '$1=="@" && $3=="IN" && $4=="A" && $2==10 {found=1} END{exit !found}' "$ZONE_FILE" &&
  ok "default apex TTL is 10" || bad "default apex TTL not 10"
resp "$S2" 503 unbottled-app:3000 "unavailable"
sweeps 1; expect "1 failure keeps S2 under default fail=2 (single blip)" "$S2 $S1 "
sweeps 1; expect "2 failures drop S2 under default fail=2" "$S1 "
resp "$S2" 200 unbottled-app:3000 "ready"
sweeps 1; expect "1 pass keeps S2 out under default rise=2" "$S1 "
sweeps 1; expect "2 passes restore S2" "$S2 $S1 "

echo; [ $fails = 0 ] && echo "ALL PASSED" || { echo "$fails FAILED"; exit 1; }
