from __future__ import annotations

from fastapi import APIRouter, HTTPException, Query

from app.db.mongodb import get_db
from app.models.campaign import Campaign, CampaignCreate
from app.models.common import clean_mongo_doc

router = APIRouter(prefix="/campaigns", tags=["campaigns"])


@router.get("", response_model=list[Campaign])
async def list_campaigns(status: str | None = Query(default=None), limit: int = 50, offset: int = 0):
    db = get_db()
    query: dict = {}
    if status:
        query["status"] = status
    cursor = db.campaigns.find(query).skip(offset).limit(limit).sort("start_date", -1)
    return [clean_mongo_doc(d) async for d in cursor]


@router.post("", response_model=Campaign)
async def create_campaign(payload: CampaignCreate):
    db = get_db()
    doc = payload.model_dump()
    try:
        res = await db.campaigns.insert_one(doc)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to create campaign: {e}")
    created = await db.campaigns.find_one({"_id": res.inserted_id})
    return clean_mongo_doc(created)

