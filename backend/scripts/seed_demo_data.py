from __future__ import annotations

import os
import random
from datetime import datetime, timedelta

from dotenv import load_dotenv
from pymongo import MongoClient


def main():
    load_dotenv()
    uri = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
    db_name = os.getenv("MONGODB_DB", "retail_analytics")

    client = MongoClient(uri)
    db = client[db_name]

    # Clear demo collections (safe for demo only)
    for c in ["customers", "products", "transactions", "campaigns", "recommendations", "churn_predictions"]:
        db[c].delete_many({})

    locations = ["New York, USA", "London, UK", "Berlin, Germany", "Tokyo, Japan", "Bengaluru, India"]
    categories = [
        ("Sports Shoes", "Footwear"),
        ("Running Socks", "Accessories"),
        ("Yoga Mat", "Fitness"),
        ("Smart Watch", "Electronics"),
        ("Wireless Earbuds", "Electronics"),
        ("Denim Jacket", "Apparel"),
        ("Backpack", "Accessories"),
        ("Coffee Maker", "Home"),
        ("Skincare Set", "Beauty"),
        ("Gaming Mouse", "Electronics"),
        ("Office Chair", "Home"),
        ("Water Bottle", "Fitness"),
    ]

    # Products
    products = []
    for i, (name, cat) in enumerate(categories, start=1):
        products.append(
            {
                "sku": f"SKU-{i:04d}",
                "name": name,
                "category": cat,
                "price": round(random.uniform(12, 249), 2),
                "rating": round(random.uniform(3.6, 4.9), 1),
                "image_url": None,
                "tags": [cat.lower()],
            }
        )
    db.products.insert_many(products)
    products_by_id = list(db.products.find({}))

    # Customers
    customers = []
    for i in range(60):
        full_name = f"Customer {i+1:03d}"
        customers.append(
            {
                "full_name": full_name,
                "email": f"customer{i+1:03d}@example.com",
                "location": random.choice(locations),
                "segment": None,
                "status": random.choice(["active", "active", "active", "premium", "inactive"]),
                "created_at": datetime.utcnow() - timedelta(days=random.randint(0, 365)),
            }
        )
    db.customers.insert_many(customers)
    customers_by_id = list(db.customers.find({}))

    # Transactions (skewed preferences)
    now = datetime.utcnow()
    transactions = []
    for c in customers_by_id:
        cid = str(c["_id"])
        preference = random.choice(["Electronics", "Fitness", "Accessories", "Apparel", "Home", "Beauty"])
        num_orders = random.randint(1, 18)
        for _ in range(num_orders):
            # 70% from preferred category
            if random.random() < 0.7:
                pool = [p for p in products_by_id if p["category"] == preference]
                if not pool:
                    pool = products_by_id
            else:
                pool = products_by_id
            p = random.choice(pool)
            qty = random.randint(1, 3)
            ts = now - timedelta(days=random.randint(0, 180), hours=random.randint(0, 23))
            transactions.append(
                {
                    "customer_id": cid,
                    "product_id": str(p["_id"]),
                    "quantity": qty,
                    "total_amount": round(float(p["price"]) * qty, 2),
                    "channel": random.choice(["online", "app", "store"]),
                    "timestamp": ts,
                }
            )
    db.transactions.insert_many(transactions)

    # Campaigns
    campaigns = [
        {
            "name": "Summer Sale 2026",
            "target_audience": "New Customers",
            "offer": "20% OFF",
            "channel": "email",
            "start_date": now - timedelta(days=10),
            "end_date": now + timedelta(days=10),
            "status": "active",
            "created_at": now - timedelta(days=12),
        },
        {
            "name": "Loyalty Flash Sale",
            "target_audience": "VIP Members",
            "offer": "30% OFF",
            "channel": "app",
            "start_date": now + timedelta(days=3),
            "end_date": now + timedelta(days=8),
            "status": "scheduled",
            "created_at": now - timedelta(days=2),
        },
    ]
    db.campaigns.insert_many(campaigns)

    print(f"Seeded customers={db.customers.count_documents({})}, products={db.products.count_documents({})}, transactions={db.transactions.count_documents({})}, campaigns={db.campaigns.count_documents({})}")


if __name__ == "__main__":
    main()

