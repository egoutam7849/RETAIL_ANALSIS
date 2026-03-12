const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

async function request(path, { method = 'GET', token, body } = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  const text = await res.text()
  const data = text ? JSON.parse(text) : null
  if (!res.ok) {
    const msg = data?.detail || `Request failed (${res.status})`
    throw new Error(msg)
  }
  return data
}

export const api = {
  login(payload) {
    return request('/auth/login', { method: 'POST', body: payload })
  },
  analyticsOverview() {
    return request('/analytics')
  },
  salesTrend(days = 14) {
    return request(`/analytics/sales-trend?days=${days}`)
  },
  customers({ q } = {}) {
    const qp = q ? `?q=${encodeURIComponent(q)}` : ''
    return request(`/customers${qp}`)
  },
  products({ q } = {}) {
    const qp = q ? `?q=${encodeURIComponent(q)}` : ''
    return request(`/products${qp}`)
  },
  campaigns() {
    return request('/campaigns')
  },
  createCampaign(payload) {
    return request('/campaigns', { method: 'POST', body: payload })
  },
  churnPredictions() {
    return request('/churn_predictions')
  },
  recommendations(customerId) {
    return request(`/recommendations/${encodeURIComponent(customerId)}`)
  },
  transactions({ customerId } = {}) {
    const qp = customerId ? `?customer_id=${encodeURIComponent(customerId)}` : ''
    return request(`/transactions${qp}`)
  },
}

