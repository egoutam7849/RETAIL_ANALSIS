from __future__ import annotations

from fastapi import APIRouter, HTTPException, Query

from app.db.mongodb import get_db
from app.models.common import clean_mongo_doc
from app.models.transaction import Transaction, TransactionCreate

router = APIRouter(prefix="/transactions", tags=["transactions"])


@router.get("", response_model=list[Transaction])
async def list_transactions(
    customer_id: str | None = Query(default=None),
    limit: int = 50,
    offset: int = 0,
):
    db = get_db()
    query: dict = {}
    if customer_id:
        query["customer_id"] = customer_id
    cursor = db.transactions.find(query).skip(offset).limit(limit).sort("timestamp", -1)
    return [clean_mongo_doc(d) async for d in cursor]


@router.post("", response_model=Transaction)
async def create_transaction(payload: TransactionCreate):
    db = get_db()
    doc = payload.model_dump()
    try:
        res = await db.transactions.insert_one(doc)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to create transaction: {e}")
    created = await db.transactions.find_one({"_id": res.inserted_id})
    return clean_mongo_doc(created)

