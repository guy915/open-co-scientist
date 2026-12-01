import os

from starlette.types import ASGIApp

from co_scientist.api.trusted_proxy import (
    TrustedProxyMiddleware,
    trusted_networks,
    visitor_header_name,
)


def create_app() -> ASGIApp:
    networks = trusted_networks(os.getenv("COSCIENTIST_TRUSTED_PROXY_CIDRS", ""))
    header = visitor_header_name(os.getenv("COSCIENTIST_TRUSTED_PROXY_HEADER", ""))
    from co_scientist.main import app

    return TrustedProxyMiddleware(app, networks, header)
