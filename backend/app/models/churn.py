from __future__ import annotations

from datetime import datetime
from typing import Literal, Optional

from pydantic import BaseModel, Field

from app.models.common import MongoModel


class ChurnPredictionDoc(MongoModel):
    customer_id: str
    churn_probability: float
    risk_level: Literal["low", "medium", "high"]
    last_activity_days: int
    purchase_frequency_per_month: float
    retention_suggestion: Optional[str] = None
    generated_at: datetime = Field(default_factory=datetime.utcnow)

