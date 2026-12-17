import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Search, Users, Phone, Mail, ShoppingBag, DollarSign, Calendar,
  Award, TrendingUp, Filter,
} from 'lucide-react'
import { customersDB } from '../utils/storage'

const formatPrice = (n) =>
  (Number(n) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([])
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('recent')

  useEffect(() => {
    setCustomers(customersDB.getAll())
  }, [])

  const sorted = useMemo(() => {
    let list = [...customers]
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(
        (c) =>
          (c.name || '').toLowerCase().includes(q) ||
          (c.phone || '').toLowerCase().includes(q) ||
          (c.email || '').toLowerCase().includes(q),
      )
    }
    if (sortBy === 'recent') {
      list.sort((a, b) => new Date(b.lastOrder) - new Date(a.lastOrder))
    } else if (sortBy === 'spent') {
      list.sort((a, b) => b.totalSpent - a.totalSpent)
    } else if (sortBy === 'orders') {
      list.sort((a, b) => b.totalOrders - a.totalOrders)
    } else if (sortBy === 'name') {
      list.sort((a, b) => (a.name || '').localeCompare(b.name || ''))
    }
    return list
  }, [customers, search, sortBy])

  const stats = useMemo(() => {
    const total = customers.length
    const totalSpent = customers.reduce((s, c) => s + c.totalSpent, 0)
    const avgSpent = total ? totalSpent / total : 0
    const topCustomer = customers.reduce(
      (best, c) => (c.totalSpent > (best?.totalSpent || 0) ? c : best),
      null,
    )
    return { total, totalSpent, avgSpent, topCustomer }
  }, [customers])

  const statCards = [
    {
      label: 'Jami mijozlar',
      value: stats.total,
      icon: Users,
      color: '#3b82f6',
    },
    {
      label: "Umumiy xarajat",
      value: `${formatPrice(stats.totalSpent)} so'm`,
      icon: DollarSign,
      color: '#22c55e',
    },
    {
      label: "O'rtacha xarajat",
      value: `${formatPrice(Math.round(stats.avgSpent))} so'm`,
      icon: TrendingUp,
      color: '#d4af37',
    },
    {
      label: 'Eng faol mijoz',
      value: stats.topCustomer?.name || '—',
      icon: Award,
      color: '#f59e0b',
    },
  ]

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 28,
            fontWeight: 700,
            marginBottom: 4,
          }}
        >
          Mijozlar
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
          Buyurtma asosida shakllantirilgan mijozlar bazasi
        </p>
      </div>

      {/* Stats */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
          marginBottom: 24,
        }}
      >
        {statCards.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 16,
              padding: 20,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: `${s.color}1a`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <s.icon size={22} color={s.color} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: 11,
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                  fontWeight: 600,
                  marginBottom: 4,
                }}
              >
                {s.label}
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  fontFamily: 'var(--font-display)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {s.value}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: 18,
          marginBottom: 20,
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gap: 14,
          alignItems: 'center',
        }}
        className="customer-filters"
      >
        <div style={{ position: 'relative' }}>
          <Search
            size={16}
            style={{
              position: 'absolute',
              top: '50%',
              left: 14,
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
            }}
          />
          <input
            type="text"
            className="form-input"
            placeholder="Ism, telefon yoki email bo'yicha qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: 42 }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <Filter size={14} color="var(--text-muted)" />
          <select
            className="form-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ minWidth: 180 }}
          >
            <option value="recent">So'nggi buyurtma</option>
            <option value="spent">Xarajat bo'yicha</option>
            <option value="orders">Buyurtma soni</option>
            <option value="name">Ism alifbo</option>
          </select>
        </div>
      </div>

      {/* List */}
      {sorted.length === 0 ? (
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: 60,
            textAlign: 'center',
            color: 'var(--text-muted)',
          }}
        >
          <Users size={42} style={{ margin: '0 auto 12px', opacity: 0.4 }} />
          <div style={{ fontSize: 14 }}>
            {customers.length === 0
              ? "Hozircha mijozlar yo'q. Buyurtmalar kelgach, bu yerda paydo bo'ladi"
              : 'Filtrga mos mijoz topilmadi'}
          </div>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 16,
          }}
        >
          {sorted.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.04, 0.4) }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 16,
                padding: 22,
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(212,175,55,0.4)'
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.boxShadow =
                  '0 12px 32px rgba(212,175,55,0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  marginBottom: 18,
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #d4af37, #a8861f)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 20,
                    fontWeight: 800,
                    color: '#000',
                    flexShrink: 0,
                  }}
                >
                  {(c.name || '?').charAt(0).toUpperCase()}
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      marginBottom: 4,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {c.name}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <Phone size={12} />
                    {c.phone}
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 10,
                  marginBottom: 16,
                }}
              >
                <StatBox
                  icon={ShoppingBag}
                  label="Buyurtma"
                  value={c.totalOrders}
                  color="#3b82f6"
                />
                <StatBox
                  icon={DollarSign}
                  label="Xarajat"
                  value={formatPrice(c.totalSpent)}
                  color="#22c55e"
                />
                <StatBox
                  icon={Calendar}
                  label="So'nggi"
                  value={new Date(c.lastOrder).toLocaleDateString('uz-UZ', {
                    month: 'short',
                    day: 'numeric',
                  })}
                  color="#d4af37"
                />
              </div>

              {c.email && (
                <div
                  style={{
                    paddingTop: 12,
                    borderTop: '1px solid var(--border)',
                    fontSize: 12,
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    overflow: 'hidden',
                  }}
                >
                  <Mail size={13} color="var(--text-muted)" />
                  <span
                    style={{
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {c.email}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .customer-filters { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

function StatBox({ icon: Icon, label, value, color }) {
  return (
    <div
      style={{
        padding: '10px 12px',
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        textAlign: 'center',
      }}
    >
      <Icon size={14} color={color} style={{ margin: '0 auto 4px' }} />
      <div
        style={{
          fontSize: 10,
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
          letterSpacing: 0.5,
          marginBottom: 2,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 13,
          fontWeight: 700,
          color: 'var(--text-primary)',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {value}
      </div>
    </div>
  )
}