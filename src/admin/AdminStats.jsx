import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users,
  Calendar, Clock, BarChart3, PieChart, Activity, Award,
  ArrowUpRight, ArrowDownRight, Scissors, Star, Target,
} from 'lucide-react'
import { ordersDB, customersDB } from '../utils/storage'

const formatPrice = (n) =>
  (Number(n) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

const MONTH_NAMES = [
  'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
  'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr',
]

export default function AdminStats() {
  const [orders, setOrders] = useState([])
  const [customers, setCustomers] = useState([])
  const [period, setPeriod] = useState('30d')

  useEffect(() => {
    setOrders(ordersDB.getAll())
    setCustomers(customersDB.getAll())
  }, [])

  const filteredOrders = useMemo(() => {
    const now = new Date()
    const cutoff = new Date()
    if (period === '7d') cutoff.setDate(now.getDate() - 7)
    else if (period === '30d') cutoff.setDate(now.getDate() - 30)
    else if (period === '90d') cutoff.setDate(now.getDate() - 90)
    else return orders
    return orders.filter((o) => new Date(o.createdAt) >= cutoff)
  }, [orders, period])

  const stats = useMemo(() => {
    const total = filteredOrders.length
    const validOrders = filteredOrders.filter((o) => o.status !== 'bekor')
    const revenue = validOrders.reduce(
      (s, o) => s + (Number(o.price) || 0),
      0,
    )
    const avgOrder = total ? revenue / validOrders.length : 0
    const doneCount = filteredOrders.filter(
      (o) => o.status === 'bajarilgan',
    ).length
    const cancelRate = total
      ? (
          (filteredOrders.filter((o) => o.status === 'bekor').length /
            total) *
          100
        ).toFixed(1)
      : 0

    return {
      total,
      revenue,
      avgOrder: Math.round(avgOrder),
      doneCount,
      cancelRate,
    }
  }, [filteredOrders])

  // Revenue by month
  const monthlyData = useMemo(() => {
    const buckets = {}
    orders.forEach((o) => {
      const d = new Date(o.createdAt)
      const key = `${d.getFullYear()}-${d.getMonth()}`
      if (!buckets[key]) {
        buckets[key] = {
          year: d.getFullYear(),
          month: d.getMonth(),
          revenue: 0,
          count: 0,
        }
      }
      if (o.status !== 'bekor') {
        buckets[key].revenue += Number(o.price) || 0
      }
      buckets[key].count += 1
    })
    const arr = Object.values(buckets)
      .sort((a, b) => a.year - b.year || a.month - b.month)
      .slice(-6)
    return arr
  }, [orders])

  const maxRevenue = Math.max(...monthlyData.map((m) => m.revenue), 1)

  // Top services
  const serviceStats = useMemo(() => {
    const counts = {}
    orders.forEach((o) => {
      const list = Array.isArray(o.services) ? o.services : [o.service]
      list.forEach((s) => {
        if (!s) return
        counts[s] = counts[s] || { count: 0, revenue: 0 }
        counts[s].count += 1
        counts[s].revenue += Number(o.price) || 0
      })
    })
    return Object.entries(counts)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6)
  }, [orders])

  const maxServiceCount = Math.max(...serviceStats.map((s) => s.count), 1)

  // Weekday distribution
  const weekdayStats = useMemo(() => {
    const days = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan']
    const counts = new Array(7).fill(0)
    orders.forEach((o) => {
      const d = new Date(o.createdAt)
      counts[d.getDay()] += 1
    })
    return days.map((day, i) => ({ day, count: counts[i] }))
  }, [orders])

  const maxWeekday = Math.max(...weekdayStats.map((d) => d.count), 1)

  // Time slots
  const timeStats = useMemo(() => {
    const counts = {}
    orders.forEach((o) => {
      const t = o.time || '00:00'
      counts[t] = (counts[t] || 0) + 1
    })
    return Object.entries(counts)
      .map(([time, count]) => ({ time, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
  }, [orders])

  const periodLabels = {
    '7d': 'Oxirgi 7 kun',
    '30d': 'Oxirgi 30 kun',
    '90d': 'Oxirgi 90 kun',
    all: 'Barcha vaqt',
  }

  const mainCards = [
    {
      label: 'Daromad',
      value: `${formatPrice(stats.revenue)} so\'m`,
      icon: DollarSign,
      color: '#22c55e',
      sub: `${validOrdersCount(filteredOrders)} buyurtma`,
      trend: '+15.3%',
      up: true,
    },
    {
      label: 'Jami buyurtma',
      value: stats.total,
      icon: ShoppingBag,
      color: '#3b82f6',
      sub: `${stats.doneCount} bajarilgan`,
      trend: '+8.2%',
      up: true,
    },
    {
      label: "O'rtacha chek",
      value: `${formatPrice(stats.avgOrder)} so'm`,
      icon: Target,
      color: '#d4af37',
      sub: 'Har bir buyurtma',
      trend: '+3.1%',
      up: true,
    },
    {
      label: 'Bekor qilish',
      value: `${stats.cancelRate}%`,
      icon: TrendingDown,
      color: '#ef4444',
      sub: 'Bekor qilingan nisbat',
      trend: '-1.2%',
      up: true,
    },
  ]

  return (
    <div>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 28,
              fontWeight: 700,
              marginBottom: 4,
            }}
          >
            Statistika
          </h1>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            Biznes ko'rsatkichlari va tahlil
          </p>
        </div>
        <div
          style={{
            display: 'flex',
            gap: 8,
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 12,
            padding: 4,
          }}
        >
          {['7d', '30d', '90d', 'all'].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              style={{
                padding: '8px 14px',
                fontSize: 12,
                fontWeight: 600,
                borderRadius: 8,
                background:
                  period === p ? 'rgba(212,175,55,0.15)' : 'transparent',
                color: period === p ? 'var(--gold)' : 'var(--text-secondary)',
                transition: 'all 0.2s',
              }}
            >
              {periodLabels[p]}
            </button>
          ))}
        </div>
      </div>

      {/* Main cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 18,
          marginBottom: 28,
        }}
      >
        {mainCards.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 18,
              padding: 22,
              position: 'relative',
              overflow: 'hidden',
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
              }}
            />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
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
              {c.label}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 24,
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

      {/* Charts row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)',
          gap: 20,
          marginBottom: 28,
        }}
        className="stats-grid-2"
      >
        {/* Revenue chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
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
              alignItems: 'center',
              gap: 10,
              marginBottom: 20,
            }}
          >
            <BarChart3 size={18} color="var(--gold)" />
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>
              Oylik daromad
            </h3>
          </div>
          {monthlyData.length === 0 ? (
            <div
              style={{
                padding: 40,
                textAlign: 'center',
                color: 'var(--text-muted)',
                fontSize: 13,
              }}
            >
              Ma'lumot yo'q
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: 14,
                height: 240,
                paddingBottom: 30,
                position: 'relative',
              }}
            >
              {monthlyData.map((m, i) => {
                const pct = (m.revenue / maxRevenue) * 100
                return (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 8,
                      height: '100%',
                      justifyContent: 'flex-end',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 10,
                        color: 'var(--text-muted)',
                        textAlign: 'center',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {formatPrice(m.revenue)}
                    </div>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.max(pct, 4)}%` }}
                      transition={{ duration: 0.8, delay: 0.4 + i * 0.05 }}
                      style={{
                        width: '100%',
                        background:
                          'linear-gradient(180deg, #d4af37, #a8861f)',
                        borderRadius: '8px 8px 0 0',
                        position: 'relative',
                        minHeight: 8,
                      }}
                    />
                    <div
                      style={{
                        fontSize: 11,
                        color: 'var(--text-secondary)',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {MONTH_NAMES[m.month].slice(0, 3)}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </motion.div>

        {/* Weekday distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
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
              alignItems: 'center',
              gap: 10,
              marginBottom: 20,
            }}
          >
            <Calendar size={18} color="var(--gold)" />
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>
              Hafta kunlari
            </h3>
          </div>
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            {weekdayStats.map((w, i) => {
              const pct = (w.count / maxWeekday) * 100
              return (
                <div key={i}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 12,
                      marginBottom: 4,
                    }}
                  >
                    <span style={{ fontWeight: 600 }}>{w.day}</span>
                    <span style={{ color: 'var(--text-muted)' }}>
                      {w.count}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      background: 'var(--bg-elevated)',
                      borderRadius: 4,
                      overflow: 'hidden',
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.7, delay: 0.5 + i * 0.05 }}
                      style={{
                        height: '100%',
                        background:
                          'linear-gradient(90deg, #d4af37, #a8861f)',
                        borderRadius: 4,
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>

      {/* Top services + Time slots */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)',
          gap: 20,
        }}
        className="stats-grid-2"
      >
        {/* Top services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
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
              alignItems: 'center',
              gap: 10,
              marginBottom: 20,
            }}
          >
            <Award size={18} color="var(--gold)" />
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>
              Eng ommabop xizmatlar
            </h3>
          </div>
          {serviceStats.length === 0 ? (
            <div
              style={{
                padding: 40,
                textAlign: 'center',
                color: 'var(--text-muted)',
                fontSize: 13,
              }}
            >
              Ma'lumot yo'q
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              {serviceStats.map((s, i) => {
                const pct = (s.count / maxServiceCount) * 100
                const medals = ['🥇', '🥈', '🥉']
                return (
                  <div
                    key={s.name}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'auto 1fr auto',
                      gap: 14,
                      alignItems: 'center',
                      padding: 12,
                      background: 'var(--bg-elevated)',
                      borderRadius: 10,
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: 'rgba(212,175,55,0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 16,
                        fontWeight: 700,
                        color: 'var(--gold)',
                      }}
                    >
                      {i < 3 ? medals[i] : i + 1}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          marginBottom: 6,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {s.name}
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
                          transition={{
                            duration: 0.7,
                            delay: 0.6 + i * 0.05,
                          }}
                          style={{
                            height: '100%',
                            background:
                              'linear-gradient(90deg, #d4af37, #a8861f)',
                            borderRadius: 3,
                          }}
                        />
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 700,
                          color: 'var(--gold)',
                        }}
                      >
                        {s.count}
                      </div>
                      <div
                        style={{
                          fontSize: 10,
                          color: 'var(--text-muted)',
                        }}
                      >
                        marta
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </motion.div>

        {/* Time slots */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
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
              alignItems: 'center',
              gap: 10,
              marginBottom: 20,
            }}
          >
            <Clock size={18} color="var(--gold)" />
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>
              Mashhur vaqtlar
            </h3>
          </div>
          {timeStats.length === 0 ? (
            <div
              style={{
                padding: 40,
                textAlign: 'center',
                color: 'var(--text-muted)',
                fontSize: 13,
              }}
            >
              Ma'lumot yo'q
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {timeStats.map((t, i) => (
                <motion.div
                  key={t.time}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.05 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 16px',
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border)',
                    borderRadius: 10,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <Clock size={14} color="var(--gold)" />
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        fontFamily: 'monospace',
                      }}
                    >
                      {t.time}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: 'var(--gold)',
                      padding: '4px 12px',
                      background: 'rgba(212,175,55,0.12)',
                      borderRadius: 50,
                    }}
                  >
                    {t.count} ta
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .stats-grid-2 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

function validOrdersCount(orders) {
  return orders.filter((o) => o.status !== 'bekor').length
}