from __future__ import annotations

from typing import List, Optional

from pydantic import BaseModel

from app.models.common import MongoModel


class ProductCreate(BaseModel):
    sku: str
    name: str
    category: str
    price: float
    rating: float = 4.2
    image_url: Optional[str] = None
    tags: List[str] = []


class Product(MongoModel):
    sku: str
    name: str
    category: str
    price: float
    rating: float
    image_url: Optional[str] = None
    tags: List[str] = []

