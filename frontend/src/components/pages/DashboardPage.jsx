import { useEffect, useState } from 'react'
import { api } from '../services/api.js'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export function DashboardPage() {
  const [overview, setOverview] = useState(null)
  const [trend, setTrend] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const [ov, st] = await Promise.all([api.analyticsOverview(), api.salesTrend(14)])
        if (!cancelled) {
          setOverview(ov)
          setTrend(st)
        }
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load analytics')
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
        <h1 className="text-xl font-semibold text-slate-900">Campaign Performance Overview</h1>
        <p className="text-xs text-slate-500">
          Real-time summary of customers, sales, campaigns, and engagement powered by predictive analytics.
        </p>
      </header>

      {error && (
        <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>
      )}

      <section className="grid gap-4 md:grid-cols-4">
        {['Total Customers', 'Total Sales', 'Active Campaigns', 'Engagement Rate'].map((label, idx) => {
          const value =
            overview &&
            [
              overview.total_customers,
              `$${overview.total_sales?.toLocaleString?.() ?? 0}`,
              overview.active_campaigns,
              `${overview.customer_engagement_rate}%`,
            ][idx]
          return (
            <div key={label} className="rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
              <p className="text-xs font-medium text-slate-500">{label}</p>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                {loading ? <span className="text-slate-300">•••</span> : value}
              </p>
            </div>
          )
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-600">Sales & Orders</p>
              <p className="text-[11px] text-slate-400">Last 14 days · All channels</p>
            </div>
          </div>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1e6bff" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#1e6bff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 10 }} tickMargin={6} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 10 }}
                  tickFormatter={(v) => `$${v}`}
                  width={52}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{ fontSize: 11 }}
                  formatter={(value, name) => {
                    if (name === 'revenue') return [`$${value.toLocaleString?.() ?? value}`, 'Revenue']
                    return [value, 'Orders']
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#1e6bff"
                  fill="url(#colorRevenue)"
                  name="revenue"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
          <p className="text-xs font-medium text-slate-600">Engagement Highlights</p>
          <ul className="space-y-2 text-xs text-slate-600">
            <li className="flex items-start gap-2">
              <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>High-value customers respond best to app push in the afternoon.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-sky-500" />
              <span>Lapsed customers are 2.1× more likely to return with a 20% limited-time discount.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-amber-500" />
              <span>Sports accessories and electronics drive the highest upsell revenue this week.</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  )
}

