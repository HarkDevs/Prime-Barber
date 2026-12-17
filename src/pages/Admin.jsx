import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AdminLogin from '../admin/AdminLogin'
import AdminLayout from '../admin/AdminLayout'
import AdminDashboard from '../admin/AdminDashboard'
import AdminOrders from '../admin/AdminOrders'
import AdminCustomers from '../admin/AdminCustomers'
import AdminStats from '../admin/AdminStats'
import AdminManagement from '../admin/AdminManagement'
import AdminSettings from '../admin/AdminSettings'

export default function Admin() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-primary)',
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            border: '3px solid var(--border)',
            borderTopColor: 'var(--gold)',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }}
        />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <AdminLogin />
  }

  return (
    <AdminLayout>
      <Routes>
        <Route index element={<AdminDashboard />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="stats" element={<AdminStats />} />
        <Route path="management" element={<AdminManagement />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AdminLayout>
  )
}