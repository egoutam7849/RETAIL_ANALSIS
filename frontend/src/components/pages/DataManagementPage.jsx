import { useEffect, useState } from 'react'
import { api } from '../services/api.js'

export function DataManagementPage() {
  const [customers, setCustomers] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const [cs, ps] = await Promise.all([api.customers(), api.products({})])
        if (!cancelled) {
          setCustomers(cs)
          setProducts(ps)
        }
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load data')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-slate-900">Data Management</h1>
        <p className="text-xs text-slate-500">
          Inspect and manage customer and product records that power your predictive models.
        </p>
      </header>

      {error && (
        <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>
      )}

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs">
        <div>
          <p className="font-medium text-slate-700">Upload new dataset</p>
          <p className="text-slate-500">
            In a production setup, this would connect to your data pipeline or secure file uploads.
          </p>
        </div>
        <button
          type="button"
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50"
        >
          Choose CSV file
        </button>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
          <p className="mb-3 text-xs font-medium text-slate-600">Customers</p>
          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-1 text-xs">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wide text-slate-500">
                  <th className="px-3 py-1.5">Name</th>
                  <th className="px-3 py-1.5">Email</th>
                  <th className="px-3 py-1.5">Segment</th>
                  <th className="px-3 py-1.5">Location</th>
                </tr>
              </thead>
              <tbody>
                {customers.slice(0, 10).map((c) => (
                  <tr key={c._id || c.id} className="rounded-lg bg-slate-50/60 align-middle">
                    <td className="px-3 py-2 text-slate-800">{c.full_name}</td>
                    <td className="px-3 py-2 text-slate-600">{c.email}</td>
                    <td className="px-3 py-2 text-slate-600">{c.segment || 'Unassigned'}</td>
                    <td className="px-3 py-2 text-slate-600">{c.location || '—'}</td>
                  </tr>
                ))}
                {!loading && customers.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-3 py-4 text-center text-slate-400">
                      No customer data yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
          <p className="mb-3 text-xs font-medium text-slate-600">Products</p>
          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-1 text-xs">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wide text-slate-500">
                  <th className="px-3 py-1.5">Name</th>
                  <th className="px-3 py-1.5">Category</th>
                  <th className="px-3 py-1.5">Price</th>
                  <th className="px-3 py-1.5">Rating</th>
                </tr>
              </thead>
              <tbody>
                {products.slice(0, 10).map((p) => (
                  <tr key={p._id || p.id} className="rounded-lg bg-slate-50/60 align-middle">
                    <td className="px-3 py-2 text-slate-800">{p.name}</td>
                    <td className="px-3 py-2 text-slate-600">{p.category}</td>
                    <td className="px-3 py-2 text-slate-800">${p.price.toFixed(2)}</td>
                    <td className="px-3 py-2 text-slate-600">{p.rating.toFixed(1)}</td>
                  </tr>
                ))}
                {!loading && products.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-3 py-4 text-center text-slate-400">
                      No product data yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}

