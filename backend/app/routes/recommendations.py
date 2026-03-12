from __future__ import annotations

from datetime import datetime

from fastapi import APIRouter

from app.db.mongodb import get_db
from app.models.common import clean_mongo_doc

router = APIRouter(prefix="/recommendations", tags=["recommendations"])


@router.get("/{customer_id}")
async def get_recommendations(customer_id: str):
    db = get_db()
    doc = await db.recommendations.find_one({"customer_id": customer_id})
    if doc:
        return clean_mongo_doc(doc)

    # fallback: empty structure
    return {"customer_id": customer_id, "items": [], "generated_at": datetime.utcnow().isoformat()}

