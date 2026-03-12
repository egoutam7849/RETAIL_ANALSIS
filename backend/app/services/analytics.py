from __future__ import annotations

from datetime import datetime, timedelta

from app.db.mongodb import get_db


async def get_overview() -> dict:
    db = get_db()
    total_customers = await db.customers.estimated_document_count()
    total_sales_agg = db.transactions.aggregate(
        [{"$group": {"_id": None, "total": {"$sum": "$total_amount"}}}]
    )
    total_sales = 0.0
    async for row in total_sales_agg:
        total_sales = float(row.get("total", 0.0))
        break

    active_campaigns = await db.campaigns.count_documents({"status": {"$in": ["active", "scheduled"]}})

    # Engagement proxy: customers with transaction in last 30 days / total
    since = datetime.utcnow() - timedelta(days=30)
    active_customer_ids = await db.transactions.distinct("customer_id", {"timestamp": {"$gte": since}})
    engagement_rate = (len(active_customer_ids) / max(total_customers, 1)) * 100.0

    return {
        "total_customers": int(total_customers),
        "total_sales": round(total_sales, 2),
        "active_campaigns": int(active_campaigns),
        "customer_engagement_rate": round(engagement_rate, 2),
    }


async def sales_trend(days: int = 7) -> list[dict]:
    db = get_db()
    start = datetime.utcnow() - timedelta(days=days)
    pipeline = [
        {"$match": {"timestamp": {"$gte": start}}},
        {
            "$group": {
                "_id": {"$dateToString": {"format": "%Y-%m-%d", "date": "$timestamp"}},
                "revenue": {"$sum": "$total_amount"},
                "orders": {"$sum": 1},
            }
        },
        {"$sort": {"_id": 1}},
    ]
    out: list[dict] = []
    async for row in db.transactions.aggregate(pipeline):
        out.append({"date": row["_id"], "revenue": round(float(row["revenue"]), 2), "orders": int(row["orders"])})
    return out

