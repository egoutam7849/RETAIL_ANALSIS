import { useEffect, useState } from 'react'
import { api } from '../services/api.js'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export function ChurnPredictionPage() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const data = await api.churnPredictions()
        if (!cancelled) setRows(data)
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load churn predictions')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const chartData = rows.slice(0, 15).map((r) => ({
    customer: r.customer_id.slice(-6),
    probability: Math.round(r.churn_probability * 100),
  }))

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-slate-900">Churn Prediction</h1>
        <p className="text-xs text-slate-500">
          Identify at-risk customers and trigger retention strategies before they churn.
        </p>
      </header>

      {error && (
        <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>
      )}

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
          <p className="mb-3 text-xs font-medium text-slate-600">Churn Risk Distribution</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="customer" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => `${v}%`} />
                <Tooltip formatter={(v) => [`${v}%`, 'Churn probability']} />
                <Bar dataKey="probability" name="Churn probability" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-100 bg-white p-4 shadow-soft text-xs">
          <p className="font-medium text-slate-600">AI retention playbook</p>
          <p className="text-slate-500">
            The churn model scores each customer between 0–100% based on recency, frequency, and value. Use these
            signals to trigger proactive, personalized outreach.
          </p>
          <ul className="list-disc space-y-1 pl-4 text-slate-500">
            <li>High risk: win-back email + high-intent offer within 24 hours.</li>
            <li>Medium risk: targeted promotion highlighting most-loved categories.</li>
            <li>Low risk: nurture journeys focused on loyalty and referrals.</li>
          </ul>
        </div>
      </section>

      <section className="rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
        <p className="mb-3 text-xs font-medium text-slate-600">High-risk customers</p>
        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-1 text-xs">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-3 py-1.5">Customer ID</th>
                <th className="px-3 py-1.5">Churn probability</th>
                <th className="px-3 py-1.5">Risk level</th>
                <th className="px-3 py-1.5">Last activity (days)</th>
                <th className="px-3 py-1.5">Frequency / month</th>
                <th className="px-3 py-1.5">Suggestion</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r._id || r.id} className="rounded-lg bg-slate-50/60 align-middle">
                  <td className="px-3 py-2 font-mono text-[11px] text-slate-700">{r.customer_id}</td>
                  <td className="px-3 py-2 text-slate-800">{Math.round(r.churn_probability * 100)}%</td>
                  <td className="px-3 py-2">
                    <span
                      className={[
                        'inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize',
                        r.risk_level === 'high'
                          ? 'bg-red-50 text-red-700'
                          : r.risk_level === 'medium'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-emerald-50 text-emerald-700',
                      ].join(' ')}
                    >
                      {r.risk_level}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-slate-600">{r.last_activity_days}</td>
                  <td className="px-3 py-2 text-slate-600">{r.purchase_frequency_per_month}</td>
                  <td className="px-3 py-2 text-slate-600">{r.retention_suggestion || '—'}</td>
                </tr>
              ))}
              {!loading && rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-3 py-4 text-center text-slate-400">
                    No churn predictions yet. Run the ML script to generate risk scores.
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

