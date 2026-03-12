import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider.jsx'

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/customer-analytics', label: 'Customer Analytics' },
  { to: '/recommendations', label: 'Product Recommendations' },
  { to: '/campaigns', label: 'Campaigns' },
  { to: '/churn', label: 'Churn Prediction' },
  { to: '/performance', label: 'Performance Metrics' },
  { to: '/interaction', label: 'Customer Interaction' },
  { to: '/data', label: 'Data Management' },
  { to: '/settings', label: 'Settings' },
]

export function AppShell({ children }) {
  const { session, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <aside className="hidden w-64 flex-shrink-0 flex-col border-r bg-white shadow-soft md:flex">
        <div className="flex h-16 items-center gap-2 border-b px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white font-semibold">
            PR
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">Predictive Retail</p>
            <p className="text-xs text-slate-500">Marketing Analytics</p>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4 text-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  'flex items-center rounded-lg px-3 py-2 font-medium transition-colors',
                  isActive
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t px-4 py-3 text-xs text-slate-500">
          <div className="mb-2 text-slate-700">
            <span className="font-semibold">{session?.email || 'User'}</span>
            {session?.role ? <span className="ml-1 text-slate-400">· {session.role}</span> : null}
          </div>
          <button
            onClick={handleLogout}
            className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Logout
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b bg-white/80 px-4 shadow-soft/40 backdrop-blur">
          <div className="flex items-center gap-2 md:hidden">
            <span className="rounded-lg bg-brand-500 px-2 py-1 text-xs font-semibold text-white">PR</span>
            <span className="text-sm font-semibold text-slate-900">Predictive Retail</span>
          </div>
          <div className="flex-1 px-2">
            <input
              type="search"
              placeholder="Search customers, campaigns, or products..."
              className="w-full max-w-lg rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-700 placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-400"
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-slate-500 md:inline">
              {session?.role === 'admin' ? 'Admin' : 'Marketing Manager'}
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">
              {session?.email?.[0]?.toUpperCase() || 'U'}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-4 py-4 md:px-8 md:py-6">
          {children}
        </main>
      </div>
    </div>
  )
}

