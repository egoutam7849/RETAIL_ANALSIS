from __future__ import annotations

from fastapi import APIRouter

from app.db.mongodb import get_db
from app.models.common import clean_mongo_doc

router = APIRouter(prefix="/churn_predictions", tags=["churn"])


@router.get("")
async def list_churn_predictions(limit: int = 50, offset: int = 0):
    db = get_db()
    cursor = db.churn_predictions.find({}).skip(offset).limit(limit).sort("churn_probability", -1)
    return [clean_mongo_doc(d) async for d in cursor]


@router.get("/{customer_id}")
async def get_churn_prediction(customer_id: str):
    db = get_db()
    doc = await db.churn_predictions.find_one({"customer_id": customer_id})
    return clean_mongo_doc(doc) or {"customer_id": customer_id, "churn_probability": None}

