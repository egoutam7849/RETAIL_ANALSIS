from __future__ import annotations

from collections import Counter, defaultdict
from typing import Dict, List, Tuple

import numpy as np


def build_customer_category_profile(transactions: List[dict], products_by_id: Dict[str, dict]) -> Dict[str, Counter]:
    profile: Dict[str, Counter] = defaultdict(Counter)
    for t in transactions:
        cid = str(t["customer_id"])
        pid = str(t["product_id"])
        product = products_by_id.get(pid)
        if not product:
            continue
        cat = product.get("category", "Other")
        profile[cid][cat] += int(t.get("quantity", 1))
    return profile


def recommend_products_for_customer(
    customer_id: str,
    customer_profile: Counter,
    products: List[dict],
    transactions: List[dict],
    top_k: int = 8,
) -> List[Tuple[str, float]]:
    purchased = {str(t["product_id"]) for t in transactions if str(t["customer_id"]) == customer_id}
    if not customer_profile:
        # cold start: trending by total quantity
        popularity = Counter()
        for t in transactions:
            popularity[str(t["product_id"])] += int(t.get("quantity", 1))
        recs = [(pid, float(score)) for pid, score in popularity.most_common(top_k)]
        return recs

    cats = dict(customer_profile)
    cat_sum = max(sum(cats.values()), 1)
    cat_pref = {k: v / cat_sum for k, v in cats.items()}

    scored: List[Tuple[str, float]] = []
    for p in products:
        pid = str(p["_id"])
        if pid in purchased:
            continue
        cat = p.get("category", "Other")
        base = cat_pref.get(cat, 0.05)
        rating = float(p.get("rating", 4.0))
        price = float(p.get("price", 50.0))
        # simple heuristic score
        score = base * 0.7 + (rating / 5.0) * 0.2 + (1.0 / (1.0 + np.log1p(price))) * 0.1
        scored.append((pid, float(score)))

    scored.sort(key=lambda x: x[1], reverse=True)
    return scored[:top_k]

