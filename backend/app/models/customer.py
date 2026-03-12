from __future__ import annotations

from datetime import datetime
from typing import Literal, Optional

from pydantic import BaseModel, Field

from app.models.common import MongoModel


class CustomerCreate(BaseModel):
    full_name: str
    email: str
    location: Optional[str] = None
    segment: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)


class Customer(MongoModel):
    full_name: str
    email: str
    location: Optional[str] = None
    segment: Optional[str] = None
    status: Literal["active", "inactive", "premium"] = "active"
    created_at: datetime

