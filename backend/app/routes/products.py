from __future__ import annotations

from fastapi import APIRouter, HTTPException, Query

from app.db.mongodb import get_db
from app.models.common import clean_mongo_doc
from app.models.product import Product, ProductCreate

router = APIRouter(prefix="/products", tags=["products"])


@router.get("", response_model=list[Product])
async def list_products(
    q: str | None = Query(default=None, description="Search by name/category/sku"),
    limit: int = 50,
    offset: int = 0,
):
    db = get_db()
    query: dict = {}
    if q:
        query = {
            "$or": [
                {"name": {"$regex": q, "$options": "i"}},
                {"category": {"$regex": q, "$options": "i"}},
                {"sku": {"$regex": q, "$options": "i"}},
            ]
        }
    cursor = db.products.find(query).skip(offset).limit(limit).sort("name", 1)
    return [clean_mongo_doc(d) async for d in cursor]


@router.post("", response_model=Product)
async def create_product(payload: ProductCreate):
    db = get_db()
    doc = payload.model_dump()
    try:
        res = await db.products.insert_one(doc)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to create product: {e}")
    created = await db.products.find_one({"_id": res.inserted_id})
    return clean_mongo_doc(created)

