import { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, LogOut, Scissors, Bell } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AdminSidebar from './AdminSidebar'

export default function AdminLayout({ children }) {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    if (window.confirm('Admin paneldan chiqishni tasdiqlaysizmi?')) {
      logout()
      navigate('/')
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg-primary)',
        display: 'flex',
      }}
    >
      {/* Desktop sidebar */}
      <aside
        className="admin-sidebar-desktop"
        style={{
          width: 260,
          background: 'var(--bg-secondary)',
          borderRight: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflowY: 'auto',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            padding: '24px 20px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #d4af37, #a8861f)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Scissors size={20} color="#000" strokeWidth={2.5} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: '-0.3px',
              }}
            >
              Prime<span className="gold-text">Barber</span>
            </div>
            <div
              style={{
                fontSize: 10,
                color: 'var(--text-muted)',
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              Admin panel
            </div>
          </div>
        </div>

        <div style={{ flex: 1, padding: '16px 12px' }}>
          <AdminSidebar />
        </div>

        <div
          style={{
            padding: 16,
            borderTop: '1px solid var(--border)',
          }}
        >
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '12px 14px',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: 10,
              color: '#ef4444',
              fontSize: 14,
              fontWeight: 600,
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'
            }}
          >
            <LogOut size={16} />
            Chiqish
          </button>
        </div>
      </aside>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-overlay"
          onClick={() => setSidebarOpen(false)}
          style={{ zIndex: 999 }}
        >
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 260,
              height: '100vh',
              background: 'var(--bg-secondary)',
              borderRight: '1px solid var(--border)',
              position: 'fixed',
              top: 0,
              left: 0,
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
            }}
          >
            <div
              style={{
                padding: '20px',
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background:
                      'linear-gradient(135deg, #d4af37, #a8861f)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Scissors size={20} color="#000" strokeWidth={2.5} />
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                >
                  Prime<span className="gold-text">Barber</span>
                </div>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: 'var(--bg-elevated)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ flex: 1, padding: '16px 12px' }}>
              <AdminSidebar onNavigate={() => setSidebarOpen(false)} />
            </div>
            <div style={{ padding: 16, borderTop: '1px solid var(--border)' }}>
              <button
                onClick={handleLogout}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '12px 14px',
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  borderRadius: 10,
                  color: '#ef4444',
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                <LogOut size={16} />
                Chiqish
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}

      {/* Main */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Topbar */}
        <header
          style={{
            height: 64,
            background: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            position: 'sticky',
            top: 0,
            zIndex: 50,
          }}
        >
          <button
            className="admin-mobile-toggle"
            onClick={() => setSidebarOpen(true)}
            style={{
              display: 'none',
              width: 40,
              height: 40,
              borderRadius: 10,
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Menu size={20} />
          </button>

          <div
            style={{
              fontSize: 14,
              color: 'var(--text-secondary)',
            }}
            className="admin-topbar-title"
          >
            Boshqaruv paneli
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-secondary)',
                position: 'relative',
              }}
            >
              <Bell size={18} />
              <span
                style={{
                  position: 'absolute',
                  top: 8,
                  right: 10,
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'var(--gold)',
                }}
              />
            </button>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '6px 14px 6px 6px',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                borderRadius: 50,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #d4af37, #a8861f)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#000',
                }}
              >
                A
              </div>
              <span style={{ fontSize: 13, fontWeight: 600 }}>Admin</span>
            </div>
          </div>
        </header>

        <main style={{ padding: 24 }}>
          <motion.div
            key={window.location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            {children}
          </motion.div>
        </main>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .admin-sidebar-desktop { display: none !important; }
          .admin-mobile-toggle { display: flex !important; }
          .admin-topbar-title { display: none; }
        }
      `}</style>
    </div>
  )
}