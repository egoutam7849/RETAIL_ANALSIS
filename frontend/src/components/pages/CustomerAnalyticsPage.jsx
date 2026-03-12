import { useEffect, useState } from 'react'
import { api } from '../services/api.js'
import { Bar, BarChart, CartesianGrid, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export function CustomerAnalyticsPage() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const data = await api.customers()
        if (!cancelled) setCustomers(data)
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load customers')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const bySegment = Object.values(
    customers.reduce((acc, c) => {
      const key = c.segment || 'Unassigned'
      acc[key] = acc[key] || { name: key, value: 0 }
      acc[key].value += 1
      return acc
    }, {}),
  )

  const byLocation = Object.values(
    customers.reduce((acc, c) => {
      const key = c.location || 'Unknown'
      acc[key] = acc[key] || { name: key, customers: 0 }
      acc[key].customers += 1
      return acc
    }, {}),
  )

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-slate-900">Customer Analytics</h1>
        <p className="text-xs text-slate-500">
          Explore segmentation, geographic distribution, and behavioral patterns across your customer base.
        </p>
      </header>

      {error && (
        <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>
      )}

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
          <p className="mb-3 text-xs font-medium text-slate-600">Customer Segmentation</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip />
                <Legend verticalAlign="bottom" height={24} wrapperStyle={{ fontSize: 11 }} />
                <Pie
                  data={bySegment}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={4}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
          <p className="mb-3 text-xs font-medium text-slate-600">Customers by Location</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byLocation}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10 }}
                  tickMargin={6}
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="customers" name="Customers" fill="#1e6bff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
        <p className="mb-3 text-xs font-medium text-slate-600">Top Customers</p>
        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-1 text-xs">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-3 py-1.5">Customer</th>
                <th className="px-3 py-1.5">Segment</th>
                <th className="px-3 py-1.5">Location</th>
                <th className="px-3 py-1.5">Status</th>
              </tr>
            </thead>
            <tbody>
              {customers.slice(0, 10).map((c) => (
                <tr key={c._id || c.id} className="rounded-lg bg-slate-50/60 align-middle">
                  <td className="px-3 py-2 text-slate-800">{c.full_name}</td>
                  <td className="px-3 py-2">
                    <span className="inline-flex rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-700">
                      {c.segment || 'Unassigned'}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-slate-600">{c.location || '—'}</td>
                  <td className="px-3 py-2 text-slate-600 capitalize">{c.status || 'active'}</td>
                </tr>
              ))}
              {!loading && customers.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-3 py-4 text-center text-slate-400">
                    No customers yet. Seed demo data to see analytics.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

