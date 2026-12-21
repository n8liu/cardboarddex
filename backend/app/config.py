from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import Field, field_validator, model_validator

PROJECT_ROOT = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=PROJECT_ROOT / ".env", extra="ignore")

    listing_image_checks_enabled: bool = False
    listing_image_acceptance_enabled: bool = False

    database_url: str = "sqlite:///./cardboarddex.db"
    redis_url: str = "redis://localhost:6379/0"
    cache_redis_url: str | None = None
    redis_socket_timeout: float = Field(default=2.0, gt=0, le=30)
    db_pool_size: int = Field(default=3, ge=1, le=10)
    db_max_overflow: int = Field(default=2, ge=0, le=10)
    api_thread_limit: int = Field(default=8, ge=1, le=40)
    postgres_host: str | None = None
    postgres_user: str = "cardboarddex"
    postgres_db: str = "cardboarddex"
    postgres_password: str | None = None

    @property
    def effective_database_url(self) -> str:
        if not self.postgres_host:
            url = self.database_url
            # psycopg (v3) is the only installed Postgres driver.
            if url.startswith(("postgresql://", "postgresql+psycopg2://")):
                return "postgresql+psycopg://" + url.split("://", 1)[1]
            return url
        if not self.postgres_password:
            raise ValueError("POSTGRES_PASSWORD is required when POSTGRES_HOST is set")
        from sqlalchemy.engine import URL
        return URL.create(
            "postgresql+psycopg", username=self.postgres_user,
            password=self.postgres_password, host=self.postgres_host,
            port=5432, database=self.postgres_db,
        ).render_as_string(hide_password=False)
    ppt_api_key: str | None = None
    ppt_ingestion_enabled: bool = False
    catalog_current_prices_enabled: bool = False
    ppt_primary_enabled: bool = False
    tcgapi_ingestion_enabled: bool = False  # Deprecated; cannot enable retired jobs
    ppt_daily_credit_limit: int = Field(default=20000, ge=1, le=20000)
    ppt_plan_daily_credits: int = Field(default=20000, ge=1)
    # Spread credits evenly to 22:00 UTC; off restores first-come spending.
    ppt_daily_pacing_enabled: bool = True
    ppt_minute_weight_limit: int = Field(default=55, ge=1, le=55)
    ppt_batch_size: int = Field(default=8, ge=1, le=15)
    ebay_client_id: str | None = None
    ebay_client_secret: str | None = None
    ebay_relay_url: str | None = None
    ebay_relay_key: str | None = None
    ebay_marketplace_id: str = "EBAY_US"
    ebay_daily_request_limit: int = 500
    market_history_enabled: bool = False
    # Local development only: rebuild a missing/stale Trending snapshot on request instead of
    # returning 503. Production keeps this off; the worker is the only snapshot publisher.
    trending_on_demand_fallback: bool = False
    # Local-only fallback for market rankings when cache Redis is unreachable.
    market_snapshots_on_demand_fallback: bool = False
    # Unfiltered first-page Live Comps polls share one query per 10s across viewers.
    live_feed_shared_cache_enabled: bool = True
    price_collection_card_limit: int = Field(default=8, ge=1, le=50)
    passive_refresh_enabled: bool = True
    passive_priority_card_count: int = Field(default=1500, ge=1, le=1500)
    ebay_scheduled_request_limit: int = Field(default=450, ge=1, le=450)
    backend_cors_origins: str = "http://localhost:3000,http://127.0.0.1:3000,http://localhost:3001,http://127.0.0.1:3001"
    psa_value_fee: float = 24.99
    image_cdn_enabled: bool = False
    image_cdn_base_url: str = Field(default="https://images.cardboarddex.app", pattern=r"^https://images\.cardboarddex\.app/?$")
    image_manifest_path: str = "/var/lib/cardboarddex/images/manifest.json"
    s3_bucket_name: str | None = None
    aws_region: str = "us-west-2"
    cloudfront_domain: str | None = None
    admin_api_key: str | None = None
    analytics_enabled: bool = False
    analytics_identity_secret: str | None = None
    # Only trust country/client headers from explicitly configured network peers.
    analytics_trusted_proxy_cidrs: str = ""
    admin_allowed_origins: str = "https://cardboarddex.app,https://www.cardboarddex.app,https://cardboarddex.nliu.org,http://localhost:3000,http://127.0.0.1:3000"
    admin_cookie_secure: bool = True
    enable_api_docs: bool = False
    rate_limit_per_minute: int = 300
    rate_limit_track_action_per_minute: int = 30
    rate_limit_heavy_per_minute: int = 60

    @field_validator("admin_api_key")
    @classmethod
    def strong_admin_key(cls, value: str | None) -> str | None:
        if value and len(value.strip()) < 32:
            raise ValueError("ADMIN_API_KEY must contain at least 32 characters")
        return value

    @field_validator("analytics_trusted_proxy_cidrs")
    @classmethod
    def valid_analytics_proxies(cls, value: str) -> str:
        from ipaddress import ip_network
        for cidr in value.split(","):
            if cidr.strip():
                ip_network(cidr.strip())
        return value

    @model_validator(mode="after")
    def valid_analytics_secret(self):
        if self.analytics_enabled and len(self.analytics_identity_secret or "") < 32:
            raise ValueError("ANALYTICS_IDENTITY_SECRET must contain at least 32 characters when tracking is enabled")
        return self

    @property
    def cors_origins(self) -> list[str]:
        origins: list[str] = []
        for raw in self.backend_cors_origins.split(","):
            cleaned = raw.strip().rstrip("/")
            if cleaned and cleaned not in origins:
                origins.append(cleaned)
        return origins


@lru_cache
def get_settings() -> Settings:
    return Settings()
