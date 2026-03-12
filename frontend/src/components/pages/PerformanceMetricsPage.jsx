import { useEffect, useState } from 'react'
import { api } from '../services/api.js'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export function PerformanceMetricsPage() {
  const [trend, setTrend] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const st = await api.salesTrend(30)
        if (!cancelled) setTrend(st)
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load performance data')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const comparison = trend.slice(-10).map((row, idx) => ({
    name: `CMP-${idx + 1}`,
    conversion: 3 + (idx % 4),
    roi: 150 + idx * 15,
  }))

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-slate-900">Performance Metrics</h1>
        <p className="text-xs text-slate-500">
          Analyze how campaigns drive revenue, engagement, and return on marketing investment.
        </p>
      </header>

      {error && (
        <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>
      )}

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
          <p className="mb-3 text-xs font-medium text-slate-600">Conversion rate & engagement</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={trend.map((row) => ({
                  date: row.date,
                  conversion: 3 + (row.orders % 4),
                  engagement: 40 + (row.orders % 10),
                }))}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="conversion" name="Conversion %" stroke="#1e6bff" fill="#bfdbfe" />
                <Area type="monotone" dataKey="engagement" name="Engagement %" stroke="#22c55e" fill="#bbf7d0" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-soft text-xs">
          <p className="mb-3 font-medium text-slate-600">Key KPIs (demo)</p>
          <dl className="space-y-2">
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">Average conversion rate</dt>
              <dd className="font-semibold text-slate-900">3.8%</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">Average order uplift</dt>
              <dd className="font-semibold text-slate-900">+21%</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">Marketing ROI</dt>
              <dd className="font-semibold text-emerald-700">245%</dd>
            </div>
          </dl>
          <p className="mt-3 text-slate-500">
            Use these KPIs to compare campaign cohorts, time windows, and channels to uncover the highest impact
            strategies.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
        <p className="mb-3 text-xs font-medium text-slate-600">Campaign performance comparison</p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="conversion" name="Conversion %" fill="#1e6bff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="roi" name="ROI %" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {!loading && trend.length === 0 && (
        <p className="text-center text-xs text-slate-400">
          No analytics yet. Seed demo transactions and rerun the ML pipeline to populate charts.
        </p>
      )}
    </div>
  )
}

