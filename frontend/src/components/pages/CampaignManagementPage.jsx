import { useEffect, useState } from 'react'
import { api } from '../services/api.js'

export function CampaignManagementPage() {
  const [campaigns, setCampaigns] = useState([])
  const [form, setForm] = useState({
    name: '',
    target_audience: '',
    offer: '',
    channel: 'email',
    start_date: '',
    end_date: '',
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function load() {
    setError('')
    setLoading(true)
    try {
      const data = await api.campaigns()
      setCampaigns(data)
    } catch (err) {
      setError(err.message || 'Failed to load campaigns')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const payload = {
        name: form.name,
        target_audience: form.target_audience || 'All Customers',
        offer: form.offer,
        channel: form.channel,
        start_date: new Date(form.start_date || new Date()).toISOString(),
        end_date: form.end_date ? new Date(form.end_date).toISOString() : null,
        status: 'scheduled',
      }
      await api.createCampaign(payload)
      setForm({
        name: '',
        target_audience: '',
        offer: '',
        channel: 'email',
        start_date: '',
        end_date: '',
      })
      await load()
    } catch (err) {
      setError(err.message || 'Failed to create campaign')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-slate-900">Campaign Management</h1>
        <p className="text-xs text-slate-500">
          Plan, schedule, and monitor multi-channel campaigns powered by predictive insights.
        </p>
      </header>

      {error && (
        <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>
      )}

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-medium text-slate-600">Existing Campaigns</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-1 text-xs">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wide text-slate-500">
                  <th className="px-3 py-1.5">Name</th>
                  <th className="px-3 py-1.5">Audience</th>
                  <th className="px-3 py-1.5">Channel</th>
                  <th className="px-3 py-1.5">Status</th>
                  <th className="px-3 py-1.5">Period</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((c) => (
                  <tr key={c._id || c.id} className="rounded-lg bg-slate-50/60 align-middle">
                    <td className="px-3 py-2 font-medium text-slate-900">{c.name}</td>
                    <td className="px-3 py-2 text-slate-600">{c.target_audience}</td>
                    <td className="px-3 py-2 capitalize text-slate-600">{c.channel}</td>
                    <td className="px-3 py-2">
                      <span className="inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                        {c.status}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-slate-500">
                      {c.start_date?.slice(0, 10)} {c.end_date && `→ ${c.end_date.slice(0, 10)}`}
                    </td>
                  </tr>
                ))}
                {!loading && campaigns.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-3 py-4 text-center text-slate-400">
                      No campaigns yet. Use the form on the right to create your first campaign.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
          <p className="mb-3 text-xs font-medium text-slate-600">Create New Campaign</p>
          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div className="space-y-1.5">
              <label className="block text-[11px] font-medium text-slate-700" htmlFor="name">
                Campaign name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                placeholder="Summer VIP Flash Sale"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-[11px] font-medium text-slate-700" htmlFor="target_audience">
                Target audience
              </label>
              <input
                id="target_audience"
                name="target_audience"
                value={form.target_audience}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                placeholder="High-risk churn customers"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-[11px] font-medium text-slate-700" htmlFor="offer">
                Offer / discount
              </label>
              <input
                id="offer"
                name="offer"
                value={form.offer}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                placeholder="25% off next purchase"
              />
            </div>
            <div className="flex gap-2">
              <div className="flex-1 space-y-1.5">
                <label className="block text-[11px] font-medium text-slate-700" htmlFor="channel">
                  Channel
                </label>
                <select
                  id="channel"
                  name="channel"
                  value={form.channel}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                >
                  <option value="email">Email</option>
                  <option value="sms">SMS</option>
                  <option value="app">App push</option>
                </select>
              </div>
              <div className="flex-1 space-y-1.5">
                <label className="block text-[11px] font-medium text-slate-700" htmlFor="start_date">
                  Start date
                </label>
                <input
                  id="start_date"
                  type="date"
                  name="start_date"
                  value={form.start_date}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="block text-[11px] font-medium text-slate-700" htmlFor="end_date">
                End date (optional)
              </label>
              <input
                id="end_date"
                type="date"
                name="end_date"
                value={form.end_date}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="mt-2 flex w-full items-center justify-center rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white shadow-soft hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-brand-400"
            >
              {saving ? 'Creating…' : 'Create campaign'}
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}

