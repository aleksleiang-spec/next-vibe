# WireGuard private mesh (Server 1 ⇄ Server 2)

A point-to-point encrypted link so **all** replication traffic (Postgres logical
replication, Redis replication + Sentinel, MinIO site replication) and
inter-node control traffic travels over a private network, never the public
internet.

| Node     | Role           | WG address  | Public endpoint (example) |
| -------- | -------------- | ----------- | ------------------------- |
| Server 1 | primary / srv1 | `192.0.2.1` | `example.com:51820`       |
| Server 2 | replica / srv2 | `192.0.2.2` | `node2.example.net:51820` |

- Interface: `wg0`, UDP `51820`.
- Subnet: `192.0.2.0/24` (reserve `.1`/`.2` for nodes; `.10` is the keepalived
  **private VIP** that always points at the live Postgres/Redis primary — see
  `../keepalived/`).
- Keys are generated **on each node** (`wg genkey`); the private key never
  leaves its node. The templates below use `__PLACEHOLDERS__` the provisioning
  script fills in.

## Install (both nodes) — done by `ha/scripts/provision-node.sh`

```bash
apt-get update && apt-get install -y wireguard wireguard-tools
```

## Generate keys (each node)

```bash
umask 077
wg genkey | tee /etc/wireguard/privatekey | wg pubkey > /etc/wireguard/publickey
```

Exchange the two **public** keys between nodes (the provisioning script does
this over the existing SSH channel), then render `wg0.conf` from the matching
template and:

```bash
systemctl enable --now wg-quick@wg0
wg show            # verify handshake + transfer counters
ping -c3 192.0.2.2 # from srv1 (and 192.0.2.1 from srv2)
```

## Firewall

Open **only** UDP 51820 to the peer's public IP. Everything else
(5432/6379/9000/26379) binds to `192.0.2.0/24` and is never exposed publicly.

On the live boxes this is done by `../scripts/ha-host-fw.sh` (systemd unit
`ha-host-fw.service`), which also closes the other non-22/80/443 public ports.

Transport is **plain WireGuard over UDP, direct between the public IPs**. Never
wrap it in a TCP/WebSocket tunnel (wstunnel, chisel, frp, udp2raw, ...):
Hostinger's in-VM scanner treats those processes as malware and hard-stops the
VPS (S1, 2026-11-12, "Process: wstunnel"). Direct UDP between the two Hostinger
boxes was tested at ~520 Mbit/s with 0% loss; the "UDP anti-DDoS" concern that
led to wstunnel never materialised.

> Both boxes verified `modprobe wireguard` succeeds, so the kernel module is
> present; only `wireguard-tools` (the `wg`/`wg-quick` userspace) needs
> installing.
