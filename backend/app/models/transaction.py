from __future__ import annotations

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field

from app.models.common import MongoModel


class TransactionCreate(BaseModel):
    customer_id: str
    product_id: str
    quantity: int = 1
    total_amount: float
    channel: str = "online"
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class Transaction(MongoModel):
    customer_id: str
    product_id: str
    quantity: int
    total_amount: float
    channel: str
    timestamp: datetime

