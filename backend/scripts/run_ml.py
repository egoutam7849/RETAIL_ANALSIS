from __future__ import annotations

import os
from collections import Counter
from datetime import datetime

from dotenv import load_dotenv
from pymongo import MongoClient

from app.ml_models.churn_model import ChurnFeatures, predict_churn_proba, train_churn_model
from app.ml_models.recommender import build_customer_category_profile, recommend_products_for_customer
from app.ml_models.segmentation import segment_customers


def risk_level(p: float) -> str:
    if p >= 0.7:
        return "high"
    if p >= 0.35:
        return "medium"
    return "low"


def main():
    load_dotenv()
    uri = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
    db_name = os.getenv("MONGODB_DB", "retail_analytics")

    client = MongoClient(uri)
    db = client[db_name]

    customers = list(db.customers.find({}))
    products = list(db.products.find({}))
    transactions = list(db.transactions.find({}))

    products_by_id = {str(p["_id"]): p for p in products}

    # ---- Recommendations (heuristic recommender) ----
    profiles = build_customer_category_profile(transactions, products_by_id)
    db.recommendations.delete_many({})
    rec_docs = []
    for c in customers:
        cid = str(c["_id"])
        items = recommend_products_for_customer(
            customer_id=cid,
            customer_profile=profiles.get(cid, Counter()),
            products=products,
            transactions=transactions,
            top_k=8,
        )
        rec_docs.append(
            {
                "customer_id": cid,
                "items": [{"product_id": pid, "score": float(score)} for pid, score in items],
                "generated_at": datetime.utcnow(),
            }
        )
    if rec_docs:
        db.recommendations.insert_many(rec_docs)

    # ---- Segmentation (KMeans on simple RFM-ish features) ----
    # Feature rows: [orders, total_spend, distinct_categories]
    tx_by_customer = {}
    for t in transactions:
        tx_by_customer.setdefault(str(t["customer_id"]), []).append(t)

    feature_rows = []
    customer_ids = []
    for c in customers:
        cid = str(c["_id"])
        txs = tx_by_customer.get(cid, [])
        orders = len(txs)
        spend = sum(float(t.get("total_amount", 0.0)) for t in txs)
        cats = {products_by_id.get(str(t["product_id"]), {}).get("category", "Other") for t in txs}
        feature_rows.append([float(orders), float(spend), float(len(cats))])
        customer_ids.append(cid)

    labels = segment_customers(feature_rows, k=3)
    label_to_name = {0: "Promising", 1: "At Risk", 2: "Whales"}
    oid_by_str = {str(c["_id"]): c["_id"] for c in customers}
    for cid, lab in zip(customer_ids, labels):
        oid = oid_by_str.get(cid)
        if oid is None:
            continue
        db.customers.update_one({"_id": oid}, {"$set": {"segment": label_to_name.get(lab, "Promising")}})

    # ---- Churn Prediction (train on synthetic labels) ----
    # Create training data from current customers with heuristic label:
    # higher churn if last_activity_days high and freq low.
    now = datetime.utcnow()
    X = []
    y = []
    rows_for_pred = []
    pred_customer_ids = []

    for c in customers:
        cid = str(c["_id"])
        txs = sorted(tx_by_customer.get(cid, []), key=lambda x: x.get("timestamp"), reverse=True)
        if txs:
            last_ts = txs[0]["timestamp"]
            last_days = int(max(0, (now - last_ts).days))
        else:
            last_days = 999
        orders = len(txs)
        spend = sum(float(t.get("total_amount", 0.0)) for t in txs)
        months = 6.0
        freq = orders / months
        feat = ChurnFeatures(last_activity_days=last_days, purchase_frequency_per_month=float(freq), lifetime_value=float(spend))
        # synthetic churn label
        churn_label = 1 if (last_days > 45 and freq < 1.2) else 0
        X.append(feat)
        y.append(churn_label)
        rows_for_pred.append(feat)
        pred_customer_ids.append(cid)

    model = train_churn_model(X, y)
    probas = predict_churn_proba(model, rows_for_pred)

    db.churn_predictions.delete_many({})
    churn_docs = []
    for cid, feat, p in zip(pred_customer_ids, rows_for_pred, probas):
        lvl = risk_level(float(p))
        suggestion = None
        if lvl == "high":
            suggestion = "Send a win-back offer + loyalty reward. Recommend top category accessories."
        elif lvl == "medium":
            suggestion = "Send a limited-time discount and highlight trending products."
        churn_docs.append(
            {
                "customer_id": cid,
                "churn_probability": float(round(p, 4)),
                "risk_level": lvl,
                "last_activity_days": int(feat.last_activity_days),
                "purchase_frequency_per_month": float(round(feat.purchase_frequency_per_month, 2)),
                "retention_suggestion": suggestion,
                "generated_at": datetime.utcnow(),
            }
        )
    if churn_docs:
        db.churn_predictions.insert_many(churn_docs)

    print(f"Generated recommendations={db.recommendations.count_documents({})}, churn_predictions={db.churn_predictions.count_documents({})}")


if __name__ == "__main__":
    main()

