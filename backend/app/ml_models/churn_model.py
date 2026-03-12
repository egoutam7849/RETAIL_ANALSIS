from __future__ import annotations

from dataclasses import dataclass
from typing import List, Tuple

import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler


@dataclass
class ChurnFeatures:
    last_activity_days: int
    purchase_frequency_per_month: float
    lifetime_value: float


def train_churn_model(X: List[ChurnFeatures], y: List[int]) -> Pipeline:
    X_arr = np.array([[r.last_activity_days, r.purchase_frequency_per_month, r.lifetime_value] for r in X], dtype=float)
    clf = Pipeline([("scaler", StandardScaler()), ("lr", LogisticRegression(max_iter=200))])
    clf.fit(X_arr, np.array(y, dtype=int))
    return clf


def predict_churn_proba(model: Pipeline, rows: List[ChurnFeatures]) -> List[float]:
    X_arr = np.array([[r.last_activity_days, r.purchase_frequency_per_month, r.lifetime_value] for r in rows], dtype=float)
    proba = model.predict_proba(X_arr)[:, 1]
    return proba.tolist()

