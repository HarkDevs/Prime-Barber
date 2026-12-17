import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ShoppingBag, Users, DollarSign, TrendingUp, Clock, CheckCircle,
  XCircle, AlertCircle, ArrowUpRight, ArrowDownRight, Scissors,
  Calendar, Star, Activity, Eye,
} from 'lucide-react'
import { ordersDB, customersDB } from '../utils/storage'

const formatPrice = (n) =>
  (Number(n) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

const statusColors = {
  yangi: { bg: 'rgba(59,130,246,0.15)', color: '#3b82f6', label: 'Yangi' },
  tasdiqlangan: { bg: 'rgba(34,197,94,0.15)', color: '#22c55e', label: 'Tasdiqlangan' },
  bajarilgan: { bg: 'rgba(212,175,55,0.15)', color: '#d4af37', label: 'Bajarilgan' },
  bekor: { bg: 'rgba(239,68,68,0.15)', color: '#ef4444', label: 'Bekor qilingan' },
}

export default function AdminDashboard() {
  const [orders, setOrders] = useState([])
  const [customers, setCustomers] = useState([])

  useEffect(() => {
    setOrders(ordersDB.getAll())
    setCustomers(customersDB.getAll())
  }, [])

  const stats = useMemo(() => {
    const total = orders.length
    const newCount = orders.filter((o) => o.status === 'yangi').length
    const done = orders.filter((o) => o.status === 'bajarilgan').length
    const cancelled = orders.filter((o) => o.status === 'bekor').length
    const revenue = orders
      .filter((o) => o.status !== 'bekor')
      .reduce((s, o) => s + (Number(o.price) || 0), 0)

    // Today's orders
    const today = new Date().toISOString().split('T')[0]
    const todayOrders = orders.filter(
      (o) => (o.createdAt || '').split('T')[0] === today,
    )
    const todayRevenue = todayOrders.reduce(
      (s, o) => s + (Number(o.price) || 0),
      0,
    )

    return {
      total,
      newCount,
      done,
      cancelled,
      revenue,
      todayOrders: todayOrders.length,
      todayRevenue,
      customers: customers.length,
    }
  }, [orders, customers])

  const cardData = [
    {
      title: 'Jami buyurtmalar',
      value: stats.total,
      icon: ShoppingBag,
      color: '#3b82f6',
      sub: `Bugun: ${stats.todayOrders}`,
      trend: '+12%',
      up: true,
    },
    {
      title: 'Umumiy daromad',
      value: `${formatPrice(stats.revenue)} so'm`,
      icon: DollarSign,
      color: '#22c55e',
      sub: `Bugun: ${formatPrice(stats.todayRevenue)} so'm`,
      trend: '+8.5%',
      up: true,
    },
    {
      title: 'Mijozlar',
      value: stats.customers,
      icon: Users,
      color: '#d4af37',
      sub: 'Noyob mijozlar',
      trend: '+3',
      up: true,
    },
    {
      title: 'Yangi buyurtmalar',
      value: stats.newCount,
      icon: AlertCircle,
      color: '#f59e0b',
      sub: 'Kutilmoqda',
      trend: stats.newCount > 0 ? 'Diqqat!' : 'Yaxshi',
      up: stats.newCount === 0,
    },
  ]

  const recentOrders = orders.slice(0, 6)
  const topCustomers = customers.slice(0, 5)

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 30,
            fontWeight: 700,
            marginBottom: 6,
          }}
        >
          Xush kelibsiz, <span className="gold-text">Admin</span>
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
          Bugungi holat va umumiy statistika
        </p>
      </div>

      {/* Stat cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 18,
          marginBottom: 28,
        }}
      >
        {cardData.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 18,
              padding: 22,
              position: 'relative',
              overflow: 'hidden',
              transition: 'border-color 0.3s, transform 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = c.color + '80'
              e.currentTarget.style.transform = 'translateY(-3px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -30,
                right: -30,
                width: 100,
                height: 100,
                background: `radial-gradient(circle, ${c.color}22, transparent 70%)`,
                borderRadius: '50%',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: `${c.color}1a`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <c.icon size={22} color={c.color} />
              </div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  padding: '4px 8px',
                  borderRadius: 6,
                  background: c.up
                    ? 'rgba(34,197,94,0.15)'
                    : 'rgba(239,68,68,0.15)',
                  color: c.up ? '#22c55e' : '#ef4444',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 3,
                }}
              >
                {c.up ? (
                  <ArrowUpRight size={12} />
                ) : (
                  <ArrowDownRight size={12} />
                )}
                {c.trend}
              </div>
            </div>
            <div
              style={{
                fontSize: 11,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: 1,
                fontWeight: 600,
                marginBottom: 4,
              }}
            >
              {c.title}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 26,
                fontWeight: 800,
                marginBottom: 6,
                lineHeight: 1.1,
              }}
            >
              {c.value}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              {c.sub}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Status breakdown + Activity */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)',
          gap: 20,
          marginBottom: 28,
        }}
        className="dash-grid"
      >
        {/* Status breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 18,
            padding: 24,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 20,
            }}
          >
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>
              Buyurtmalar holati
            </h3>
            <Link
              to="/admin/orders"
              style={{
                fontSize: 12,
                color: 'var(--gold)',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                fontWeight: 600,
              }}
            >
              Barchasi <ArrowUpRight size={13} />
            </Link>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 14,
            }}
          >
            {Object.entries(statusColors).map(([key, cfg]) => {
              const count = orders.filter((o) => o.status === key).length
              const pct = stats.total
                ? Math.round((count / stats.total) * 100)
                : 0
              return (
                <div
                  key={key}
                  style={{
                    padding: 16,
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 10,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: cfg.color,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: cfg.color,
                        }}
                      />
                      {cfg.label}
                    </span>
                    <span
                      style={{
                        fontSize: 20,
                        fontWeight: 800,
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      {count}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 6,
                      background: 'var(--border)',
                      borderRadius: 3,
                      overflow: 'hidden',
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                      style={{
                        height: '100%',
                        background: cfg.color,
                        borderRadius: 3,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: 'var(--text-muted)',
                      marginTop: 6,
                    }}
                  >
                    {pct}% umumiy
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Top customers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 18,
            padding: 24,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 20,
            }}
          >
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>
              Eng faol mijozlar
            </h3>
            <Link
              to="/admin/customers"
              style={{
                fontSize: 12,
                color: 'var(--gold)',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                fontWeight: 600,
              }}
            >
              Barchasi <ArrowUpRight size={13} />
            </Link>
          </div>
          {topCustomers.length === 0 ? (
            <div
              style={{
                padding: '30px 10px',
                textAlign: 'center',
                color: 'var(--text-muted)',
                fontSize: 13,
              }}
            >
              Hozircha mijozlar yo'q
            </div>
          ) : (
            <div
              style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              {topCustomers.map((c, i) => (
                <div
                  key={c.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: 10,
                    borderRadius: 10,
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background =
                      'var(--bg-elevated)')
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = 'transparent')
                  }
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #d4af37, #a8861f)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 14,
                      fontWeight: 800,
                      color: '#000',
                      flexShrink: 0,
                    }}
                  >
                    {(c.name || '?').charAt(0).toUpperCase()}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {c.name}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: 'var(--text-muted)',
                      }}
                    >
                      {c.totalOrders} buyurtma
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: 'var(--gold)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {formatPrice(c.totalSpent)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Recent orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.5 }}
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 18,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700 }}>
            Oxirgi buyurtmalar
          </h3>
          <Link
            to="/admin/orders"
            className="btn btn-ghost btn-sm"
          >
            Barchasini ko'rish
          </Link>
        </div>
        {recentOrders.length === 0 ? (
          <div
            style={{
              padding: 60,
              textAlign: 'center',
              color: 'var(--text-muted)',
            }}
          >
            <ShoppingBag
              size={42}
              style={{ margin: '0 auto 12px', opacity: 0.4 }}
            />
            <div style={{ fontSize: 14 }}>Hozircha buyurtmalar yo'q</div>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr
                  style={{
                    background: 'var(--bg-elevated)',
                    textAlign: 'left',
                  }}
                >
                  {['ID', 'Mijoz', 'Xizmat', 'Sana', 'Narx', 'Holat'].map(
                    (h) => (
                      <th
                        key={h}
                        style={{
                          padding: '12px 16px',
                          fontSize: 11,
                          fontWeight: 700,
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          letterSpacing: 0.5,
                        }}
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => {
                  const cfg =
                    statusColors[o.status] || statusColors.yangi
                  return (
                    <tr
                      key={o.id}
                      style={{
                        borderTop: '1px solid var(--border)',
                      }}
                    >
                      <td
                        style={{
                          padding: '14px 16px',
                          fontSize: 12,
                          fontFamily: 'monospace',
                          color: 'var(--gold)',
                          fontWeight: 600,
                        }}
                      >
                        {o.id}
                      </td>
                      <td style={{ padding: '14px 16px', fontSize: 13 }}>
                        <div style={{ fontWeight: 600 }}>{o.name}</div>
                        <div
                          style={{
                            fontSize: 11,
                            color: 'var(--text-muted)',
                          }}
                        >
                          {o.phone}
                        </div>
                      </td>
                      <td
                        style={{
                          padding: '14px 16px',
                          fontSize: 12,
                          color: 'var(--text-secondary)',
                          maxWidth: 180,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {Array.isArray(o.services)
                          ? o.services.join(', ')
                          : o.service}
                      </td>
                      <td style={{ padding: '14px 16px', fontSize: 12 }}>
                        <div>{o.date}</div>
                        <div
                          style={{
                            fontSize: 11,
                            color: 'var(--text-muted)',
                          }}
                        >
                          {o.time}
                        </div>
                      </td>
                      <td
                        style={{
                          padding: '14px 16px',
                          fontSize: 13,
                          fontWeight: 700,
                          color: 'var(--gold)',
                        }}
                      >
                        {formatPrice(o.price)} so'm
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            padding: '4px 10px',
                            borderRadius: 50,
                            background: cfg.bg,
                            color: cfg.color,
                          }}
                        >
                          {cfg.label}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      <style>{`
        @media (max-width: 900px) {
          .dash-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}