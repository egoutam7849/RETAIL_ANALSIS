from __future__ import annotations

from fastapi import APIRouter, HTTPException, Query

from app.db.mongodb import get_db
from app.models.common import clean_mongo_doc
from app.models.customer import Customer, CustomerCreate

router = APIRouter(prefix="/customers", tags=["customers"])

def _maybe_object_id(value: str):
    try:
        from bson import ObjectId  # type: ignore

        return ObjectId(value)
    except Exception:
        return None


@router.get("", response_model=list[Customer])
async def list_customers(
    q: str | None = Query(default=None, description="Search by name/email"),
    limit: int = 50,
    offset: int = 0,
):
    db = get_db()
    query: dict = {}
    if q:
        query = {"$or": [{"full_name": {"$regex": q, "$options": "i"}}, {"email": {"$regex": q, "$options": "i"}}]}
    cursor = db.customers.find(query).skip(offset).limit(limit).sort("created_at", -1)
    docs = [clean_mongo_doc(d) async for d in cursor]
    return docs


@router.get("/{customer_id}", response_model=Customer)
async def get_customer(customer_id: str):
    db = get_db()
    oid = _maybe_object_id(customer_id)
    doc = await db.customers.find_one({"_id": oid}) if oid is not None else None
    if not doc:
        doc = await db.customers.find_one({"_id": customer_id})
    if not doc:
        raise HTTPException(status_code=404, detail="Customer not found")
    return clean_mongo_doc(doc)


@router.post("", response_model=Customer)
async def create_customer(payload: CustomerCreate):
    db = get_db()
    doc = payload.model_dump()
    try:
        res = await db.customers.insert_one(doc)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to create customer: {e}")
    created = await db.customers.find_one({"_id": res.inserted_id})
    return clean_mongo_doc(created)

