from __future__ import annotations

from datetime import datetime
from typing import List

from pydantic import BaseModel, Field

from app.models.common import MongoModel


class RecommendedItem(BaseModel):
    product_id: str
    score: float


class RecommendationDoc(MongoModel):
    customer_id: str
    items: List[RecommendedItem] = []
    generated_at: datetime = Field(default_factory=datetime.utcnow)

