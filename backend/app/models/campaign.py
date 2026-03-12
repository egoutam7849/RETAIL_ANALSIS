from __future__ import annotations

from datetime import datetime
from typing import Literal, Optional

from pydantic import BaseModel, Field

from app.models.common import MongoModel


class CampaignCreate(BaseModel):
    name: str
    target_audience: str
    offer: str
    channel: Literal["email", "sms", "app"] = "email"
    start_date: datetime
    end_date: Optional[datetime] = None
    status: Literal["draft", "scheduled", "active", "completed", "paused"] = "scheduled"


class Campaign(MongoModel):
    name: str
    target_audience: str
    offer: str
    channel: Literal["email", "sms", "app"]
    start_date: datetime
    end_date: Optional[datetime] = None
    status: Literal["draft", "scheduled", "active", "completed", "paused"]
    created_at: datetime = Field(default_factory=datetime.utcnow)

