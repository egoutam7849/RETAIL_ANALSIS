import { useEffect, useMemo, useState } from 'react'
import { api } from '../services/api.js'

export function ProductRecommendationsPage() {
  const [customers, setCustomers] = useState([])
  const [selectedId, setSelectedId] = useState('')
  const [products, setProducts] = useState([])
  const [rec, setRec] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const [cs, ps] = await Promise.all([api.customers(), api.products({})])
        if (!cancelled) {
          setCustomers(cs)
          setProducts(ps)
          if (cs[0]) setSelectedId(cs[0]._id || cs[0].id)
        }
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load data')
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!selectedId) return
    let cancelled = false
    async function load() {
      setLoading(true)
      setError('')
      try {
        const data = await api.recommendations(selectedId)
        if (!cancelled) setRec(data)
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load recommendations')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [selectedId])

  const productById = useMemo(
    () =>
      products.reduce((acc, p) => {
        acc[p._id || p.id] = p
        return acc
      }, {}),
    [products],
  )

  const recommendedItems = (rec?.items || []).map((item) => ({
    ...item,
    product: productById[item.product_id],
  }))

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">AI Product Recommendations</h1>
          <p className="text-xs text-slate-500">
            Select a customer to preview personalized product suggestions based on their behavioral profile.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-500">Customer</span>
          <select
            className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-800 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
          >
            {customers.map((c) => (
              <option key={c._id || c.id} value={c._id || c.id}>
                {c.full_name}
              </option>
            ))}
          </select>
        </div>
      </header>

      {error && (
        <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>
      )}

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3 rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-600">Recommended for this customer</p>
            {loading && <p className="text-[11px] text-slate-400">Refreshing recommendations…</p>}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {recommendedItems.map((item) => {
              const p = item.product
              if (!p) return null
              return (
                <div
                  key={item.product_id}
                  className="flex flex-col rounded-lg border border-slate-100 bg-slate-50/60 p-3 text-xs shadow-soft"
                >
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{p.name}</p>
                      <p className="text-[11px] text-slate-500">{p.category}</p>
                    </div>
                    <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-700">
                      Score {item.score.toFixed(2)}
                    </span>
                  </div>
                  <p className="mb-2 text-sm font-semibold text-slate-900">${p.price.toFixed(2)}</p>
                  <p className="text-[11px] text-slate-500">
                    Recommended based on similar customers who purchased {p.category.toLowerCase()} items.
                  </p>
                </div>
              )
            })}
            {!loading && recommendedItems.length === 0 && (
              <p className="col-span-full rounded-lg bg-slate-50 px-3 py-4 text-xs text-slate-500">
                No recommendations yet. Run the ML script to generate personalized product suggestions.
              </p>
            )}
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-100 bg-white p-4 shadow-soft text-xs">
          <p className="font-medium text-slate-600">How recommendations work</p>
          <p className="text-slate-500">
            This demo uses a lightweight collaborative filtering approach that blends customer category affinity,
            product popularity, and rating signals to generate a ranking.
          </p>
          <ul className="list-disc space-y-1 pl-4 text-slate-500">
            <li>Customers are profiled based on categories they purchase most.</li>
            <li>Products with higher affinity and better ratings score higher.</li>
            <li>Cold-start customers fall back to globally trending products.</li>
          </ul>
        </div>
      </section>
    </div>
  )
}

