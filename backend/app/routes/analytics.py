from __future__ import annotations

from fastapi import APIRouter, Query

from app.services.analytics import get_overview, sales_trend

router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.get("")
async def analytics_overview():
    return await get_overview()


@router.get("/sales-trend")
async def analytics_sales_trend(days: int = Query(default=14, ge=7, le=180)):
    return await sales_trend(days=days)

