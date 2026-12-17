import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  BarChart3,
  Settings,
  Shield,
  Scissors,
  Calendar,
  MessageSquare,
  DollarSign,
  Star,
  Bell,
  HelpCircle,
} from 'lucide-react'

const mainLinks = [
  { to: '/admin', label: 'Asosiy', icon: LayoutDashboard, end: true },
  { to: '/admin/orders', label: 'Buyurtmalar', icon: ShoppingBag },
  { to: '/admin/customers', label: 'Mijozlar', icon: Users },
  { to: '/admin/stats', label: 'Statistika', icon: BarChart3 },
  { to: '/admin/management', label: 'Boshqaruv', icon: Shield },
  { to: '/admin/settings', label: 'Sozlamalar', icon: Settings },
]

const extraLinks = [
  { to: '/admin/calendar', label: 'Kalendar', icon: Calendar, disabled: true },
  { to: '/admin/messages', label: 'Xabarlar', icon: MessageSquare, disabled: true },
  { to: '/admin/finance', label: 'Moliya', icon: DollarSign, disabled: true },
  { to: '/admin/reviews', label: 'Sharhlar', icon: Star, disabled: true },
  { to: '/admin/notifications', label: 'Bildirishnomalar', icon: Bell, disabled: true },
  { to: '/admin/help', label: 'Yordam', icon: HelpCircle, disabled: true },
]

export default function AdminSidebar({ onNavigate }) {
  return (
    <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <div
        style={{
          fontSize: 11,
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
          letterSpacing: 1,
          fontWeight: 700,
          padding: '12px 12px 8px',
        }}
      >
        Asosiy menyu
      </div>

      {mainLinks.map((l) => {
        const Icon = l.icon
        return (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            onClick={onNavigate}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 14px',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 500,
              color: isActive ? 'var(--gold)' : 'var(--text-secondary)',
              background: isActive ? 'rgba(212,175,55,0.12)' : 'transparent',
              borderLeft: isActive
                ? '3px solid var(--gold)'
                : '3px solid transparent',
              transition: 'all 0.2s',
              textDecoration: 'none',
            })}
          >
            <Icon size={18} />
            {l.label}
          </NavLink>
        )
      })}

      <div
        style={{
          fontSize: 11,
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
          letterSpacing: 1,
          fontWeight: 700,
          padding: '24px 12px 8px',
          marginTop: 12,
          borderTop: '1px solid var(--border)',
        }}
      >
        Qo'shimcha
      </div>

      {extraLinks.map((l) => {
        const Icon = l.icon
        return (
          <div
            key={l.to}
            title="Tez orada"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              padding: '12px 14px',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 500,
              color: 'var(--text-muted)',
              opacity: 0.55,
              cursor: 'not-allowed',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Icon size={18} />
              {l.label}
            </div>
            <span
              style={{
                fontSize: 9,
                padding: '2px 6px',
                background: 'var(--bg-elevated)',
                borderRadius: 4,
                letterSpacing: 0.5,
              }}
            >
              SOON
            </span>
          </div>
        )
      })}
    </nav>
  )
}