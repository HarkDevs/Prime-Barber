import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Filter, Eye, X, Trash2, CheckCircle, XCircle, Clock,
  Calendar, Phone, Mail, User, Scissors, FileText, AlertTriangle,
  Download, RefreshCw,
} from 'lucide-react'
import { ordersDB } from '../utils/storage'

const formatPrice = (n) =>
  (Number(n) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

const statusColors = {
  yangi: { bg: 'rgba(59,130,246,0.15)', color: '#3b82f6', label: 'Yangi' },
  tasdiqlangan: { bg: 'rgba(34,197,94,0.15)', color: '#22c55e', label: 'Tasdiqlangan' },
  bajarilgan: { bg: 'rgba(212,175,55,0.15)', color: '#d4af37', label: 'Bajarilgan' },
  bekor: { bg: 'rgba(239,68,68,0.15)', color: '#ef4444', label: 'Bekor qilingan' },
}

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [refreshing, setRefreshing] = useState(false)

  const load = () => setOrders(ordersDB.getAll())

  useEffect(() => {
    load()
  }, [])

  const handleRefresh = () => {
    setRefreshing(true)
    load()
    setTimeout(() => setRefreshing(false), 500)
  }

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (filter !== 'all' && o.status !== filter) return false
      if (search) {
        const q = search.toLowerCase()
        return (
          (o.name || '').toLowerCase().includes(q) ||
          (o.phone || '').toLowerCase().includes(q) ||
          (o.id || '').toLowerCase().includes(q) ||
          (Array.isArray(o.services) ? o.services.join(', ') : o.service || '')
            .toLowerCase()
            .includes(q)
        )
      }
      return true
    })
  }, [orders, search, filter])

  const updateStatus = (id, status) => {
    ordersDB.updateStatus(id, status)
    load()
    if (selected?.id === id) {
      setSelected({ ...selected, status })
    }
  }

  const deleteOrder = (id) => {
    if (!window.confirm("Buyurtmani o'chirishni tasdiqlaysizmi?")) return
    ordersDB.remove(id)
    load()
    if (selected?.id === id) setSelected(null)
  }

  const exportCSV = () => {
    const rows = [
      ['ID', 'Ism', 'Telefon', 'Email', 'Xizmatlar', 'Sana', 'Vaqt', 'Narx', 'Holat', 'Yaratilgan'],
      ...filtered.map((o) => [
        o.id,
        o.name,
        o.phone,
        o.email || '',
        Array.isArray(o.services) ? o.services.join('; ') : o.service,
        o.date,
        o.time,
        o.price,
        o.status,
        o.createdAt,
      ]),
    ]
    const csv = rows
      .map((r) =>
        r
          .map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`)
          .join(','),
      )
      .join('\n')
    const blob = new Blob(['\uFEFF' + csv], {
      type: 'text/csv;charset=utf-8;',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `primebarber-orders-${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const counts = useMemo(() => {
    const c = { all: orders.length }
    Object.keys(statusColors).forEach((k) => {
      c[k] = orders.filter((o) => o.status === k).length
    })
    return c
  }, [orders])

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
            Buyurtmalar
          </h1>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            Jami {orders.length} ta buyurtma
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={handleRefresh}
            className="btn btn-ghost btn-sm"
            disabled={refreshing}
          >
            <RefreshCw
              size={14}
              style={{
                animation: refreshing ? 'spin 0.5s linear infinite' : 'none',
              }}
            />
            Yangilash
          </button>
          <button onClick={exportCSV} className="btn btn-gold btn-sm">
            <Download size={14} />
            CSV yuklab olish
          </button>
        </div>
      </div>

      {/* Filters */}
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: 18,
          marginBottom: 20,
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: 14,
            marginBottom: 16,
          }}
          className="order-filters-row"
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
              placeholder="ID, ism, telefon yoki xizmat bo'yicha qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: 42 }}
            />
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          {[
            { key: 'all', label: 'Barchasi', count: counts.all },
            ...Object.entries(statusColors).map(([k, v]) => ({
              key: k,
              label: v.label,
              count: counts[k] || 0,
              color: v.color,
            })),
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              style={{
                padding: '8px 14px',
                fontSize: 12,
                fontWeight: 600,
                borderRadius: 8,
                background:
                  filter === f.key ? 'rgba(212,175,55,0.15)' : 'var(--bg-elevated)',
                border:
                  filter === f.key
                    ? '1px solid var(--gold)'
                    : '1px solid var(--border)',
                color: filter === f.key ? 'var(--gold)' : 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                transition: 'all 0.2s',
              }}
            >
              {f.label}
              <span
                style={{
                  fontSize: 10,
                  padding: '2px 6px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: 4,
                }}
              >
                {f.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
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
          <Search size={42} style={{ margin: '0 auto 12px', opacity: 0.4 }} />
          <div style={{ fontSize: 14 }}>
            {orders.length === 0
              ? "Hozircha buyurtmalar yo'q"
              : "Filtrga mos buyurtma topilmadi"}
          </div>
        </div>
      ) : (
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            overflow: 'hidden',
          }}
        >
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr
                  style={{
                    background: 'var(--bg-elevated)',
                    textAlign: 'left',
                  }}
                >
                  {[
                    'ID',
                    'Mijoz',
                    'Xizmatlar',
                    'Sana',
                    'Narx',
                    'Holat',
                    'Amallar',
                  ].map((h) => (
                    <th
                      key={h}
                      style={{
                        padding: '12px 16px',
                        fontSize: 11,
                        fontWeight: 700,
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase',
                        letterSpacing: 0.5,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((o) => {
                  const cfg = statusColors[o.status] || statusColors.yangi
                  return (
                    <tr
                      key={o.id}
                      style={{
                        borderTop: '1px solid var(--border)',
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
                      <td
                        style={{
                          padding: '14px 16px',
                          fontSize: 12,
                          fontFamily: 'monospace',
                          color: 'var(--gold)',
                          fontWeight: 600,
                          whiteSpace: 'nowrap',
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
                          maxWidth: 220,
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
                          whiteSpace: 'nowrap',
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
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {cfg.label}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button
                            onClick={() => setSelected(o)}
                            title="Ko'rish"
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: 8,
                              background: 'var(--bg-elevated)',
                              border: '1px solid var(--border)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'var(--text-secondary)',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background =
                                'rgba(212,175,55,0.15)'
                              e.currentTarget.style.color = 'var(--gold)'
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background =
                                'var(--bg-elevated)'
                              e.currentTarget.style.color =
                                'var(--text-secondary)'
                            }}
                          >
                            <Eye size={15} />
                          </button>
                          <button
                            onClick={() => deleteOrder(o.id)}
                            title="O'chirish"
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: 8,
                              background: 'var(--bg-elevated)',
                              border: '1px solid var(--border)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'var(--text-secondary)',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background =
                                'rgba(239,68,68,0.15)'
                              e.currentTarget.style.color = '#ef4444'
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background =
                                'var(--bg-elevated)'
                              e.currentTarget.style.color =
                                'var(--text-secondary)'
                            }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: 560,
                maxHeight: '90vh',
                overflowY: 'auto',
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 20,
                padding: 32,
                position: 'relative',
              }}
            >
              <button
                onClick={() => setSelected(null)}
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={16} />
              </button>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 24,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: 'linear-gradient(135deg, #d4af37, #a8861f)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Scissors size={22} color="#000" strokeWidth={2.5} />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 12,
                      color: 'var(--text-muted)',
                    }}
                  >
                    Buyurtma
                  </div>
                  <div
                    style={{
                      fontFamily: 'monospace',
                      fontSize: 18,
                      fontWeight: 700,
                      color: 'var(--gold)',
                    }}
                  >
                    {selected.id}
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                  marginBottom: 24,
                }}
              >
                <DetailRow
                  icon={User}
                  label="Mijoz"
                  value={selected.name}
                />
                <DetailRow
                  icon={Phone}
                  label="Telefon"
                  value={selected.phone}
                />
                {selected.email && (
                  <DetailRow
                    icon={Mail}
                    label="Email"
                    value={selected.email}
                  />
                )}
                <DetailRow
                  icon={Scissors}
                  label="Xizmatlar"
                  value={
                    Array.isArray(selected.services)
                      ? selected.services.join(', ')
                      : selected.service
                  }
                />
                <DetailRow
                  icon={Calendar}
                  label="Sana va vaqt"
                  value={`${selected.date} — ${selected.time}`}
                />
                {selected.barber && (
                  <DetailRow
                    icon={User}
                    label="Sartarosh"
                    value={selected.barber}
                  />
                )}
                <DetailRow
                  icon={Clock}
                  label="Yaratilgan"
                  value={new Date(selected.createdAt).toLocaleString('uz-UZ')}
                />
                <DetailRow
                  icon={FileText}
                  label="Narx"
                  value={`${formatPrice(selected.price)} so'm`}
                  highlight
                />
                {selected.notes && (
                  <DetailRow
                    icon={FileText}
                    label="Izoh"
                    value={selected.notes}
                  />
                )}
              </div>

              {/* Status update */}
              <div
                style={{
                  paddingTop: 20,
                  borderTop: '1px solid var(--border)',
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                    fontWeight: 600,
                    marginBottom: 12,
                  }}
                >
                  Holatni o'zgartirish
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: 10,
                  }}
                >
                  {Object.entries(statusColors).map(([key, cfg]) => (
                    <button
                      key={key}
                      onClick={() => updateStatus(selected.id, key)}
                      disabled={selected.status === key}
                      style={{
                        padding: '12px 14px',
                        background:
                          selected.status === key
                            ? cfg.bg
                            : 'var(--bg-elevated)',
                        border:
                          selected.status === key
                            ? `1.5px solid ${cfg.color}`
                            : '1.5px solid var(--border)',
                        borderRadius: 10,
                        fontSize: 13,
                        fontWeight: 600,
                        color:
                          selected.status === key
                            ? cfg.color
                            : 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        justifyContent: 'center',
                        opacity: selected.status === key ? 1 : 0.85,
                      }}
                    >
                      {key === 'yangi' && <AlertTriangle size={14} />}
                      {key === 'tasdiqlangan' && <CheckCircle size={14} />}
                      {key === 'bajarilgan' && <CheckCircle size={14} />}
                      {key === 'bekor' && <XCircle size={14} />}
                      {cfg.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 640px) {
          .order-filters-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

function DetailRow({ icon: Icon, label, value, highlight }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        padding: '10px 12px',
        background: highlight
          ? 'rgba(212,175,55,0.08)'
          : 'var(--bg-elevated)',
        borderRadius: 10,
        border: highlight
          ? '1px solid rgba(212,175,55,0.3)'
          : '1px solid var(--border)',
      }}
    >
      <Icon
        size={16}
        color={highlight ? 'var(--gold)' : 'var(--text-muted)'}
        style={{ marginTop: 2, flexShrink: 0 }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 11,
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: 0.5,
            fontWeight: 600,
            marginBottom: 2,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontSize: 14,
            fontWeight: highlight ? 700 : 600,
            color: highlight ? 'var(--gold)' : 'var(--text-primary)',
            wordBreak: 'break-word',
          }}
        >
          {value || '—'}
        </div>
      </div>
    </div>
  )
}