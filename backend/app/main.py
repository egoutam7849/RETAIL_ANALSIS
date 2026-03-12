from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.db.mongodb import init_db
from app.routes.analytics import router as analytics_router
from app.routes.auth import router as auth_router
from app.routes.campaigns import router as campaigns_router
from app.routes.churn import router as churn_router
from app.routes.customers import router as customers_router
from app.routes.health import router as health_router
from app.routes.products import router as products_router
from app.routes.recommendations import router as recommendations_router
from app.routes.transactions import router as transactions_router

app = FastAPI(
    title="Predictive Analytics for Personalized Retail Marketing",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def _startup():
    await init_db()


app.include_router(health_router)
app.include_router(auth_router)
app.include_router(customers_router)
app.include_router(products_router)
app.include_router(transactions_router)
app.include_router(campaigns_router)
app.include_router(recommendations_router)
app.include_router(churn_router)
app.include_router(analytics_router)

