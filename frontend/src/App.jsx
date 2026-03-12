import { Navigate, Route, Routes } from 'react-router-dom'

import { AuthProvider, useAuth } from './components/auth/AuthProvider.jsx'
import { AppShell } from './components/layouts/AppShell.jsx'

import { LoginPage } from './components/pages/LoginPage.jsx'
import { DashboardPage } from './components/pages/DashboardPage.jsx'
import { CustomerAnalyticsPage } from './components/pages/CustomerAnalyticsPage.jsx'
import { ProductRecommendationsPage } from './components/pages/ProductRecommendationsPage.jsx'
import { CampaignManagementPage } from './components/pages/CampaignManagementPage.jsx'
import { ChurnPredictionPage } from './components/pages/ChurnPredictionPage.jsx'
import { PerformanceMetricsPage } from './components/pages/PerformanceMetricsPage.jsx'
import { CustomerInteractionPage } from './components/pages/CustomerInteractionPage.jsx'
import { DataManagementPage } from './components/pages/DataManagementPage.jsx'
import { SettingsPage } from './components/pages/SettingsPage.jsx'

function ProtectedApp() {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/customer-analytics" element={<CustomerAnalyticsPage />} />
        <Route path="/recommendations" element={<ProductRecommendationsPage />} />
        <Route path="/campaigns" element={<CampaignManagementPage />} />
        <Route path="/churn" element={<ChurnPredictionPage />} />
        <Route path="/performance" element={<PerformanceMetricsPage />} />
        <Route path="/interaction" element={<CustomerInteractionPage />} />
        <Route path="/data" element={<DataManagementPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AppShell>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/*" element={<ProtectedApp />} />
      </Routes>
    </AuthProvider>
  )
}
