# Trusted visitor addresses

The production entrypoint disables Uvicorn's automatic forwarding-header
rewriting. The application factory checks the original socket peer before
using the edge's visitor header (`CF-Connecting-IP` in production). Untrusted and private service peers retain their
socket address, regardless of their forwarding headers. Exactly one numeric
visitor address is required from a trusted peer; missing, duplicate, invalid
or comma-separated values are rejected. Other forwarding headers cannot
select a visitor bucket. The visitor address never grants operator access.

Production runs behind a Cloudflare Tunnel, which sends the visitor address
in `CF-Connecting-IP`. The Compose file sets
`COSCIENTIST_TRUSTED_PROXY_HEADER=cf-connecting-ip` and
`COSCIENTIST_TRUSTED_PROXY_CIDRS=172.30.0.0/24`, the Compose network that the
`cloudflared` container uses. Only `x-real-ip` (the default, for an edge such
as Railway's) and `cf-connecting-ip` are accepted; any other value fails
startup. Do not use a wildcard, an all-address network or a range that covers
peers other than the edge. `FORWARDED_ALLOW_IPS` does not configure this
adapter. With no trusted networks set, forwarding headers are ignored and the
original peer remains the host bucket.

Before opening public admission, verify the deployment's edge peer and
header behavior using `GET /api/proxy-status` with the operator's `X-Logs-Token`.
It returns only that request's socket peer, effective visitor address, one
validated numeric `header_ip` and whether the peer was trusted. The header
value is diagnostic, not authority when `trusted` is false. This permits
checking edge overwrite before configuring trust. Responses use `no-store`.
Public and wrong-token callers receive 404; an unset operator token grants
no access. An edge-controlled visitor address must remain unchanged
when the caller supplies forged `X-Real-IP`, `X-Forwarded-For` and `Forwarded`
values. Two independent visitors must have separate host buckets; repeated
requests from one visitor must keep the same bucket across edge peers.
Keep admission paused until the deployment passes that check.
The local tests establish adapter behavior, not an unseen deployment's
topology or header policy. No production data or provider call is required.
