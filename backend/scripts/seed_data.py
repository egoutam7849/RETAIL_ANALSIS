"""
Seed script – populates MongoDB with realistic demo data for every page.
Run from the backend directory with the venv activated:
    python scripts/seed_data.py
"""
from __future__ import annotations

import asyncio
from datetime import datetime, timedelta
import random

import motor.motor_asyncio

MONGO_URI = "mongodb://localhost:27017"
DB_NAME   = "retail_analytics"

# ── helpers ────────────────────────────────────────────────────────────────────
def randdate(days_ago_min: int, days_ago_max: int) -> datetime:
    delta = random.randint(days_ago_min, days_ago_max)
    return datetime.utcnow() - timedelta(days=delta)


# ── data ───────────────────────────────────────────────────────────────────────
CUSTOMER_IDS = [f"cust_{i:03d}" for i in range(1, 31)]
PRODUCT_IDS  = [f"prod_{i:03d}" for i in range(1, 21)]

CUSTOMERS = [
    {"_id": "cust_001", "full_name": "Aarav Sharma",    "email": "aarav.sharma@example.com",    "location": "Mumbai",    "segment": "premium",   "status": "premium",  "created_at": randdate(180, 365)},
    {"_id": "cust_002", "full_name": "Priya Iyer",      "email": "priya.iyer@example.com",      "location": "Bangalore", "segment": "regular",   "status": "active",   "created_at": randdate(60, 179)},
    {"_id": "cust_003", "full_name": "Rohan Mehta",     "email": "rohan.mehta@example.com",     "location": "Delhi",     "segment": "regular",   "status": "active",   "created_at": randdate(30, 60)},
    {"_id": "cust_004", "full_name": "Sneha Nair",      "email": "sneha.nair@example.com",      "location": "Chennai",   "segment": "new",       "status": "active",   "created_at": randdate(5, 29)},
    {"_id": "cust_005", "full_name": "Vikram Singh",    "email": "vikram.singh@example.com",    "location": "Hyderabad", "segment": "premium",   "status": "premium",  "created_at": randdate(200, 400)},
    {"_id": "cust_006", "full_name": "Ananya Bose",     "email": "ananya.bose@example.com",     "location": "Kolkata",   "segment": "regular",   "status": "inactive", "created_at": randdate(180, 365)},
    {"_id": "cust_007", "full_name": "Karan Kapoor",    "email": "karan.kapoor@example.com",    "location": "Pune",      "segment": "regular",   "status": "active",   "created_at": randdate(30, 90)},
    {"_id": "cust_008", "full_name": "Divya Pillai",    "email": "divya.pillai@example.com",    "location": "Kochi",     "segment": "new",       "status": "active",   "created_at": randdate(1, 14)},
    {"_id": "cust_009", "full_name": "Rahul Verma",     "email": "rahul.verma@example.com",     "location": "Jaipur",    "segment": "premium",   "status": "premium",  "created_at": randdate(300, 500)},
    {"_id": "cust_010", "full_name": "Meera Krishnan",  "email": "meera.krishnan@example.com",  "location": "Mysore",    "segment": "regular",   "status": "active",   "created_at": randdate(90, 200)},
    {"_id": "cust_011", "full_name": "Arjun Reddy",     "email": "arjun.reddy@example.com",     "location": "Vizag",     "segment": "regular",   "status": "active",   "created_at": randdate(45, 90)},
    {"_id": "cust_012", "full_name": "Pooja Desai",     "email": "pooja.desai@example.com",     "location": "Surat",     "segment": "new",       "status": "active",   "created_at": randdate(3, 20)},
    {"_id": "cust_013", "full_name": "Suresh Pandey",   "email": "suresh.pandey@example.com",   "location": "Lucknow",   "segment": "regular",   "status": "inactive", "created_at": randdate(180, 300)},
    {"_id": "cust_014", "full_name": "Nandita Roy",     "email": "nandita.roy@example.com",     "location": "Patna",     "segment": "new",       "status": "active",   "created_at": randdate(7, 30)},
    {"_id": "cust_015", "full_name": "Aditya Kumar",    "email": "aditya.kumar@example.com",    "location": "Nagpur",    "segment": "premium",   "status": "premium",  "created_at": randdate(200, 450)},
    {"_id": "cust_016", "full_name": "Lakshmi Menon",   "email": "lakshmi.menon@example.com",   "location": "Thrissur",  "segment": "regular",   "status": "active",   "created_at": randdate(60, 180)},
    {"_id": "cust_017", "full_name": "Hemant Shah",     "email": "hemant.shah@example.com",     "location": "Ahmedabad", "segment": "regular",   "status": "active",   "created_at": randdate(30, 75)},
    {"_id": "cust_018", "full_name": "Ishaan Tiwari",   "email": "ishaan.tiwari@example.com",   "location": "Bhopal",    "segment": "new",       "status": "active",   "created_at": randdate(1, 10)},
    {"_id": "cust_019", "full_name": "Geetanjali Das",  "email": "geetanjali.das@example.com",  "location": "Bhubaneswar","segment": "regular",   "status": "inactive", "created_at": randdate(150, 300)},
    {"_id": "cust_020", "full_name": "Naveen Joshi",    "email": "naveen.joshi@example.com",    "location": "Dehradun",  "segment": "premium",   "status": "premium",  "created_at": randdate(250, 500)},
]

PRODUCTS = [
    {"_id": "prod_001", "sku": "SKU-E001", "name": "Wireless Noise-Cancelling Headphones", "category": "Electronics",  "price": 4999.0,  "rating": 4.7, "tags": ["audio", "wireless", "premium"]},
    {"_id": "prod_002", "sku": "SKU-E002", "name": "Smart Watch Pro 2",                   "category": "Electronics",  "price": 8999.0,  "rating": 4.5, "tags": ["wearable", "fitness", "smart"]},
    {"_id": "prod_003", "sku": "SKU-C001", "name": "Ethnic Silk Saree",                   "category": "Clothing",     "price": 2499.0,  "rating": 4.6, "tags": ["traditional", "silk", "women"]},
    {"_id": "prod_004", "sku": "SKU-C002", "name": "Men's Formal Blazer",                  "category": "Clothing",     "price": 3199.0,  "rating": 4.3, "tags": ["formal", "office", "men"]},
    {"_id": "prod_005", "sku": "SKU-H001", "name": "Non-Stick Cookware Set (5pc)",         "category": "Home & Kitchen","price": 1899.0, "rating": 4.4, "tags": ["kitchen", "cookware", "home"]},
    {"_id": "prod_006", "sku": "SKU-H002", "name": "Air Purifier 400 sq ft",               "category": "Home & Kitchen","price": 7499.0, "rating": 4.2, "tags": ["air", "health", "home"]},
    {"_id": "prod_007", "sku": "SKU-B001", "name": "Organic Green Tea (100g)",             "category": "Beauty & Health","price":  399.0, "rating": 4.8, "tags": ["organic", "health", "tea"]},
    {"_id": "prod_008", "sku": "SKU-B002", "name": "Moisturising Sunscreen SPF50",        "category": "Beauty & Health","price":  649.0, "rating": 4.5, "tags": ["skincare", "sunscreen", "uv"]},
    {"_id": "prod_009", "sku": "SKU-S001", "name": "Running Shoes Ultra Lite",            "category": "Sports",       "price": 2799.0,  "rating": 4.6, "tags": ["running", "sport", "shoes"]},
    {"_id": "prod_010", "sku": "SKU-S002", "name": "Yoga Mat Anti-Slip 6mm",              "category": "Sports",       "price":  799.0,  "rating": 4.4, "tags": ["yoga", "fitness", "mat"]},
    {"_id": "prod_011", "sku": "SKU-E003", "name": "Bluetooth Speaker 20W",               "category": "Electronics",  "price": 1799.0,  "rating": 4.3, "tags": ["audio", "bluetooth", "portable"]},
    {"_id": "prod_012", "sku": "SKU-E004", "name": "USB-C Hub 7-in-1",                    "category": "Electronics",  "price":  999.0,  "rating": 4.2, "tags": ["usb", "hub", "laptop"]},
    {"_id": "prod_013", "sku": "SKU-C003", "name": "Denim Jacket Classic",                "category": "Clothing",     "price": 1699.0,  "rating": 4.1, "tags": ["denim", "casual", "jacket"]},
    {"_id": "prod_014", "sku": "SKU-C004", "name": "Kurti Cotton Summer",                 "category": "Clothing",     "price":  899.0,  "rating": 4.5, "tags": ["cotton", "women", "summer"]},
    {"_id": "prod_015", "sku": "SKU-H003", "name": "Robot Vacuum Cleaner",                "category": "Home & Kitchen","price":12999.0,  "rating": 4.6, "tags": ["robot", "cleaning", "smart"]},
    {"_id": "prod_016", "sku": "SKU-B003", "name": "Vitamin C Serum 30ml",               "category": "Beauty & Health","price":  849.0, "rating": 4.7, "tags": ["skincare", "vitamin-c", "serum"]},
    {"_id": "prod_017", "sku": "SKU-S003", "name": "Resistance Bands Set (5 levels)",    "category": "Sports",       "price":  599.0,  "rating": 4.5, "tags": ["gym", "resistance", "fitness"]},
    {"_id": "prod_018", "sku": "SKU-E005", "name": "Laptop Stand Adjustable Aluminium",  "category": "Electronics",  "price": 1299.0,  "rating": 4.4, "tags": ["laptop", "stand", "ergonomic"]},
    {"_id": "prod_019", "sku": "SKU-H004", "name": "Electric Kettle 1.5L",               "category": "Home & Kitchen","price":  799.0,  "rating": 4.3, "tags": ["kettle", "kitchen", "electric"]},
    {"_id": "prod_020", "sku": "SKU-B004", "name": "Protein Whey Chocolate 1kg",         "category": "Beauty & Health","price": 1999.0, "rating": 4.6, "tags": ["protein", "gym", "health"]},
]

CHANNELS = ["online", "in-store", "app", "phone"]

def make_transactions():
    txns = []
    base = datetime.utcnow()
    for i in range(200):
        ago = random.randint(0, 90)
        cust = random.choice(CUSTOMERS[:20])
        prod = random.choice(PRODUCTS)
        qty  = random.randint(1, 4)
        txns.append({
            "_id": f"txn_{i+1:04d}",
            "customer_id": cust["_id"],
            "product_id":  prod["_id"],
            "quantity":    qty,
            "total_amount": round(prod["price"] * qty * random.uniform(0.85, 1.05), 2),
            "channel":     random.choice(CHANNELS),
            "timestamp":   base - timedelta(days=ago, hours=random.randint(0, 23), minutes=random.randint(0, 59)),
        })
    return txns

CAMPAIGNS = [
    {"_id": "camp_001", "name": "Diwali Mega Sale",         "target_audience": "premium",  "offer": "20% off all electronics",        "channel": "email", "start_date": datetime.utcnow() - timedelta(days=10), "end_date": datetime.utcnow() + timedelta(days=5),  "status": "active",    "created_at": datetime.utcnow() - timedelta(days=15)},
    {"_id": "camp_002", "name": "New Year Kickstart",       "target_audience": "regular",  "offer": "Buy 2 get 1 free on clothing",    "channel": "sms",   "start_date": datetime.utcnow() + timedelta(days=10), "end_date": datetime.utcnow() + timedelta(days=30), "status": "scheduled", "created_at": datetime.utcnow() - timedelta(days=5)},
    {"_id": "camp_003", "name": "Win-Back Inactive",        "target_audience": "inactive", "offer": "Flat ₹500 off your next order",   "channel": "email", "start_date": datetime.utcnow() - timedelta(days=20), "end_date": datetime.utcnow() - timedelta(days=5),  "status": "completed", "created_at": datetime.utcnow() - timedelta(days=25)},
    {"_id": "camp_004", "name": "Summer Fitness Push",      "target_audience": "all",      "offer": "Up to 30% off sports & fitness",  "channel": "app",   "start_date": datetime.utcnow() - timedelta(days=3),  "end_date": datetime.utcnow() + timedelta(days=20), "status": "active",    "created_at": datetime.utcnow() - timedelta(days=7)},
    {"_id": "camp_005", "name": "Premium Member Rewards",   "target_audience": "premium",  "offer": "Double loyalty points this week", "channel": "email", "start_date": datetime.utcnow() - timedelta(days=1),  "end_date": datetime.utcnow() + timedelta(days=6),  "status": "active",    "created_at": datetime.utcnow() - timedelta(days=3)},
    {"_id": "camp_006", "name": "Referral Bonanza",         "target_audience": "all",      "offer": "₹200 for every referral",         "channel": "app",   "start_date": datetime.utcnow() - timedelta(days=30), "end_date": datetime.utcnow() - timedelta(days=1),  "status": "completed", "created_at": datetime.utcnow() - timedelta(days=35)},
    {"_id": "camp_007", "name": "Flash Sale – Beauty",      "target_audience": "women",    "offer": "40% off beauty & health",         "channel": "sms",   "start_date": datetime.utcnow() + timedelta(days=2),  "end_date": datetime.utcnow() + timedelta(days=3),  "status": "scheduled", "created_at": datetime.utcnow() - timedelta(days=1)},
    {"_id": "camp_008", "name": "Kitchen Upgrade Month",    "target_audience": "regular",  "offer": "EMI @ 0% for home appliances",    "channel": "email", "start_date": datetime.utcnow() - timedelta(days=5),  "end_date": datetime.utcnow() + timedelta(days=25), "status": "active",    "created_at": datetime.utcnow() - timedelta(days=8)},
    {"_id": "camp_009", "name": "Draft – Q2 Campaign",      "target_audience": "all",      "offer": "TBD",                             "channel": "email", "start_date": datetime.utcnow() + timedelta(days=60), "end_date": None,                                    "status": "draft",     "created_at": datetime.utcnow()},
    {"_id": "camp_010", "name": "Paused – Winter Sale",     "target_audience": "all",      "offer": "25% off winter collection",       "channel": "sms",   "start_date": datetime.utcnow() - timedelta(days=15), "end_date": datetime.utcnow() + timedelta(days=15), "status": "paused",    "created_at": datetime.utcnow() - timedelta(days=20)},
]

SUGGESTIONS = [
    "Send personalised discount coupon within 48 hours.",
    "Invite to loyalty tier upgrade with exclusive benefits.",
    "Trigger re-engagement email with top-rated products.",
    "Offer free shipping on next 3 orders.",
    "Schedule a friendly check-in call from support team.",
    "Provide early access to upcoming sale events.",
]

CHURN_PREDICTIONS = []
for i, cust in enumerate(CUSTOMERS):
    prob = round(random.uniform(0.05, 0.92), 3)
    risk = "high" if prob > 0.65 else ("medium" if prob > 0.35 else "low")
    CHURN_PREDICTIONS.append({
        "_id": f"churn_{i+1:03d}",
        "customer_id": cust["_id"],
        "churn_probability": prob,
        "risk_level": risk,
        "last_activity_days": random.randint(1, 120),
        "purchase_frequency_per_month": round(random.uniform(0.1, 5.0), 2),
        "retention_suggestion": random.choice(SUGGESTIONS),
        "generated_at": datetime.utcnow() - timedelta(days=random.randint(0, 3)),
    })

RECOMMENDATIONS = []
for cust in CUSTOMERS:
    sampled = random.sample(PRODUCTS, k=5)
    RECOMMENDATIONS.append({
        "_id": f"rec_{cust['_id']}",
        "customer_id": cust["_id"],
        "items": [
            {"product_id": p["_id"], "score": round(random.uniform(0.60, 0.99), 3)}
            for p in sampled
        ],
        "generated_at": datetime.utcnow() - timedelta(hours=random.randint(0, 48)),
    })


# ── seeder ─────────────────────────────────────────────────────────────────────
async def seed():
    client = motor.motor_asyncio.AsyncIOMotorClient(MONGO_URI)
    db = client[DB_NAME]

    collections = {
        "customers":        CUSTOMERS,
        "products":         PRODUCTS,
        "transactions":     make_transactions(),
        "campaigns":        CAMPAIGNS,
        "churn_predictions": CHURN_PREDICTIONS,
        "recommendations":  RECOMMENDATIONS,
    }

    for col_name, docs in collections.items():
        col = db[col_name]
        await col.delete_many({})          # clear existing
        if docs:
            await col.insert_many(docs, ordered=False)
        print(f"  ✔ {col_name:22s} → {len(docs):4d} documents inserted")

    client.close()
    print("\n✅ Seed complete. All collections populated.")


if __name__ == "__main__":
    asyncio.run(seed())
