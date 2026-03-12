import { useAuth } from '../auth/AuthProvider.jsx'

export function SettingsPage() {
  const { session, logout } = useAuth()

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-slate-900">Settings</h1>
        <p className="text-xs text-slate-500">
          Manage your profile, security, notification preferences, and workspace configuration.
        </p>
      </header>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4 rounded-xl border border-slate-100 bg-white p-4 shadow-soft">
          <div className="space-y-3 border-b border-slate-100 pb-3">
            <p className="text-xs font-medium text-slate-600">Profile</p>
            <div className="grid gap-3 text-xs md:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-[11px] font-medium text-slate-700">Full name</label>
                <input
                  type="text"
                  defaultValue={session?.email?.split('@')[0] ?? ''}
                  className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-[11px] font-medium text-slate-700">Email</label>
                <input
                  type="email"
                  defaultValue={session?.email ?? ''}
                  className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  readOnly
                />
              </div>
            </div>
          </div>

          <div className="space-y-3 border-b border-slate-100 pb-3">
            <p className="text-xs font-medium text-slate-600">Security</p>
            <div className="grid gap-3 text-xs md:grid-cols-3">
              <input
                placeholder="Current password"
                type="password"
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
              <input
                placeholder="New password"
                type="password"
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
              <input
                placeholder="Confirm new password"
                type="password"
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium text-slate-600">Notifications</p>
            <div className="space-y-2 text-xs">
              {[
                'Weekly performance summaries',
                'High-risk churn alerts',
                'Campaign send confirmations',
                'Product opportunity suggestions',
              ].map((label) => (
                <label key={label} className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                  <span className="text-slate-700">{label}</span>
                  <input type="checkbox" defaultChecked className="h-3.5 w-7 cursor-pointer accent-brand-500" />
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-100 bg-white p-4 shadow-soft text-xs">
          <p className="font-medium text-slate-600">Danger zone</p>
          <p className="text-slate-500">
            Logging out will clear your local demo session token. You can sign back in with any email and password.
          </p>
          <button
            type="button"
            onClick={logout}
            className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-red-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-600"
          >
            Logout of this session
          </button>
        </div>
      </section>
    </div>
  )
}

