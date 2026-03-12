from __future__ import annotations

from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase

from app.core.config import settings

_client: AsyncIOMotorClient | None = None
_db: AsyncIOMotorDatabase | None = None


def get_client() -> AsyncIOMotorClient:
    global _client
    if _client is None:
        _client = AsyncIOMotorClient(settings.mongodb_uri)
    return _client


def get_db() -> AsyncIOMotorDatabase:
    global _db
    if _db is None:
        _db = get_client()[settings.mongodb_db]
    return _db


async def init_db() -> None:
    db = get_db()
    # Indexes to support demo queries/uniqueness
    await db.customers.create_index("email", unique=True)
    await db.products.create_index("sku", unique=True)
    await db.campaigns.create_index([("status", 1), ("start_date", 1)])
    await db.transactions.create_index([("customer_id", 1), ("timestamp", -1)])
    await db.recommendations.create_index([("customer_id", 1)], unique=True)
    await db.churn_predictions.create_index([("customer_id", 1)], unique=True)

