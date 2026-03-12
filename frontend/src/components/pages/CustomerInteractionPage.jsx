import { useEffect, useState } from 'react'
import { api } from '../services/api.js'

export function CustomerInteractionPage() {
  const [customers, setCustomers] = useState([])
  const [selectedId, setSelectedId] = useState('')
  const [message, setMessage] = useState(
    'Hi {{first_name}}, we have a personalized offer waiting for you in your favorite category.',
  )
  const [channel, setChannel] = useState('email')
  const [preview, setPreview] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      const data = await api.customers()
      if (!cancelled) {
        setCustomers(data)
        if (data[0]) setSelectedId(data[0]._id || data[0].id)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const customer = customers.find((c) => (c._id || c.id) === selectedId)
    if (!customer) return
    const firstName = customer.full_name?.split(' ')[0] ?? 'there'
    setPreview(message.replace('{{first_name}}', firstName))
  }, [customers, selectedId, message])

  const selectedCustomer = customers.find((c) => (c._id || c.id) === selectedId)

  const handleSend = () => {
    // Demo only: no backend send. Just show toast-like alert.
    alert(`Pretending to send a ${channel.toUpperCase()} to ${selectedCustomer?.email || 'selected customer'}.`)
  }

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-slate-900">Customer Interaction</h1>
        <p className="text-xs text-slate-500">
          Design and preview personalized outreach before dispatching via your preferred channel.
        </p>
      </header>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
          <p className="mb-3 text-xs font-medium text-slate-600">Select customer</p>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">Customer</span>
              <select
                className="flex-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-800 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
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
            {selectedCustomer && (
              <div className="rounded-lg bg-slate-50 px-3 py-2">
                <p className="text-[11px] font-semibold text-slate-800">{selectedCustomer.full_name}</p>
                <p className="text-[11px] text-slate-500">{selectedCustomer.email}</p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Segment: <span className="font-medium">{selectedCustomer.segment || 'Unassigned'}</span>
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
          <p className="mb-3 text-xs font-medium text-slate-600">Message editor</p>
          <div className="space-y-3 text-xs">
            <div className="flex gap-2">
              {['email', 'sms', 'app'].map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setChannel(ch)}
                  className={[
                    'flex-1 rounded-full border px-3 py-1.5 text-xs font-medium capitalize',
                    channel === ch
                      ? 'border-brand-500 bg-brand-50 text-brand-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                  ].join(' ')}
                >
                  {ch}
                </button>
              ))}
            </div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={7}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
            <p className="text-[11px] text-slate-400">
              Tip: Use placeholders like <code className="rounded bg-slate-100 px-1">{"{{first_name}}"}</code> for
              personalization tokens.
            </p>
          </div>
        </div>

        <div className="flex flex-col rounded-xl border border-slate-100 bg-slate-950 text-xs text-slate-50 shadow-soft">
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
            <p className="text-[11px] font-medium text-slate-200">Preview</p>
            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
              AI-powered
            </span>
          </div>
          <div className="flex-1 space-y-3 px-4 py-4">
            <p className="text-[11px] text-slate-300">
              Channel: <span className="font-semibold capitalize">{channel}</span>
            </p>
            <div className="rounded-lg bg-slate-900 px-3 py-3 text-[11px] leading-relaxed">
              {preview || 'Your personalized message preview will appear here.'}
            </div>
            <button
              type="button"
              onClick={handleSend}
              className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-600"
            >
              Send {channel.toUpperCase()}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

