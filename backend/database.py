from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from sqlalchemy.orm import DeclarativeBase
import os
import logging

logger = logging.getLogger(__name__)

# Read DATABASE_URL from env — Neon format: postgresql+asyncpg://user:pass@host/db?sslmode=require
# Falls back to None; endpoints will return empty if no DB is configured
RAW_URL = os.environ.get("DATABASE_URL", "")

# Normalise driver prefix
if RAW_URL.startswith("postgres://"):
    DATABASE_URL = RAW_URL.replace("postgres://", "postgresql+asyncpg://", 1)
elif RAW_URL.startswith("postgresql://"):
    DATABASE_URL = RAW_URL.replace("postgresql://", "postgresql+asyncpg://", 1)
elif RAW_URL.startswith("postgresql+asyncpg://"):
    DATABASE_URL = RAW_URL
else:
    DATABASE_URL = RAW_URL  # might be empty

engine = None
SessionLocal = None

if DATABASE_URL:
    engine = create_async_engine(
        DATABASE_URL,
        echo=False,
        pool_size=5,
        max_overflow=10,
        pool_pre_ping=True,
    )
    SessionLocal = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)
    logger.info("Database engine created for Neon Postgres")
else:
    logger.warning("DATABASE_URL not set — running without database (mock fallback only)")


class Base(DeclarativeBase):
    pass


async def get_db():
    if SessionLocal is None:
        yield None
        return
    async with SessionLocal() as session:
        yield session


async def init_db():
    if engine is None:
        return
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    logger.info("Database tables created")
