from __future__ import annotations

from typing import List

import numpy as np
from sklearn.cluster import KMeans


def segment_customers(feature_rows: List[list[float]], k: int = 3, random_state: int = 42) -> list[int]:
    if not feature_rows:
        return []
    X = np.array(feature_rows, dtype=float)
    if len(feature_rows) < k:
        k = max(1, len(feature_rows))
    model = KMeans(n_clusters=k, random_state=random_state, n_init="auto")
    labels = model.fit_predict(X)
    return labels.tolist()

