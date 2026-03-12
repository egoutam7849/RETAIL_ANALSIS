import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api.js'
import { useAuth } from '../auth/AuthProvider.jsx'

export function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '', remember: true })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.login({
        email: form.email,
        password: form.password,
        remember_me: form.remember,
      })
      login(res)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err.message || 'Failed to sign in')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-brand-600 via-brand-700 to-slate-900">
      <div className="relative hidden flex-1 items-center justify-center overflow-hidden px-10 text-white lg:flex">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_#ffffff22,_transparent_55%),radial-gradient(circle_at_bottom,_#0f172a,_transparent_55%)]" />
        <div className="relative max-w-md space-y-6">
          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
            AI-Powered Retail Insights
          </span>
          <h1 className="text-3xl font-semibold leading-tight">
            Unlock retail excellence with{' '}
            <span className="text-brand-100">predictive analytics</span>
          </h1>
          <p className="text-sm text-slate-100/80">
            Transform raw transaction data into actionable growth strategies. Monitor performance, predict churn,
            and personalize every customer touchpoint in real time.
          </p>
          <dl className="grid grid-cols-3 gap-4 text-xs">
            <div>
              <dt className="text-slate-200/80">Model Accuracy</dt>
              <dd className="text-lg font-semibold text-white">94.2%</dd>
            </div>
            <div>
              <dt className="text-slate-200/80">Engagement Lift</dt>
              <dd className="text-lg font-semibold text-white">+28%</dd>
            </div>
            <div>
              <dt className="text-slate-200/80">Channels</dt>
              <dd className="text-lg font-semibold text-white">Email · SMS · App</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="flex w-full items-center justify-center bg-white px-6 py-10 shadow-xl sm:px-10 md:max-w-lg lg:rounded-l-3xl">
        <div className="w-full max-w-sm space-y-6">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-sm font-semibold text-white">
                PR
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Predictive Retail</p>
                <p className="text-xs text-slate-500">Marketing Analytics Console</p>
              </div>
            </div>
            <h2 className="text-xl font-semibold text-slate-900">Welcome back</h2>
            <p className="mt-1 text-xs text-slate-500">
              Sign in to manage campaigns, customers, and AI insights.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-700" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                placeholder="you@company.com"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label className="font-medium text-slate-700" htmlFor="password">
                  Password
                </label>
                <button type="button" className="text-brand-600 hover:text-brand-500">
                  Forgot password?
                </button>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                value={form.password}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                placeholder="Enter your password"
              />
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-600">
                <input
                  type="checkbox"
                  name="remember"
                  checked={form.remember}
                  onChange={handleChange}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
                <span>Keep me signed in</span>
              </label>
              <span className="text-slate-400">Demo login accepts any password</span>
            </div>

            {error && (
              <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-brand-400"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

