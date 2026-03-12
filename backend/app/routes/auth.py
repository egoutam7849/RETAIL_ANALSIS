from __future__ import annotations

from pydantic import BaseModel, EmailStr
from fastapi import APIRouter, HTTPException

from app.core.security import create_access_token

router = APIRouter(prefix="/auth", tags=["auth"])


class LoginRequest(BaseModel):
    email: EmailStr
    password: str
    remember_me: bool = False


@router.post("/login")
async def login(payload: LoginRequest):
    # Demo auth: accept any non-empty password.
    if not payload.password:
        raise HTTPException(status_code=400, detail="Password required")

    role = "admin" if payload.email.endswith("@admin.com") else "marketing_manager"
    token = create_access_token(subject=str(payload.email), extra={"role": role})
    return {"access_token": token, "token_type": "bearer", "role": role, "email": str(payload.email)}

