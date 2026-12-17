import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Shield, Users, Scissors, Save, Plus, Trash2, Edit2, Check,
  X, Star, Clock, DollarSign, AlertTriangle, RotateCcw,
} from 'lucide-react'
import { storage } from '../utils/storage'

const defaultBarbers = [
  { id: 'muhammadali', name: 'Muhammadali Alisherov', role: 'Bosh sartarosh', exp: '12 yil', active: true },
  { id: 'jasur', name: 'Jasur Karimov', role: 'Katta usta', exp: '8 yil', active: true },
  { id: 'bobur', name: 'Bobur Toshmatov', role: 'Soqol ustasi', exp: '6 yil', active: true },
]

const defaultServices = [
  { id: 's1', name: 'Klassik soch olish', price: 40000, duration: 30, active: true },
  { id: 's2', name: 'Soqol shakllantirish', price: 35000, duration: 25, active: true },
  { id: 's3', name: 'Soch + soqol', price: 70000, duration: 50, active: true },
  { id: 's4', name: 'Bolalar soch olish', price: 30000, duration: 25, active: true },
  { id: 's5', name: 'Yuz parvarishi', price: 45000, duration: 40, active: true },
  { id: 's6', name: 'VIP kompleks', price: 200000, duration: 90, active: true },
]

const formatPrice = (n) =>
  (Number(n) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

export default function AdminManagement() {
  const [tab, setTab] = useState('barbers')
  const [barbers, setBarbers] = useState([])
  const [services, setServices] = useState([])
  const [editingBarber, setEditingBarber] = useState(null)
  const [editingService, setEditingService] = useState(null)
  const [savedMsg, setSavedMsg] = useState('')

  useEffect(() => {
    setBarbers(storage.get('barbers', defaultBarbers))
    setServices(storage.get('services', defaultServices))
  }, [])

  const showSaved = (msg = 'Saqlandi!') => {
    setSavedMsg(msg)
    setTimeout(() => setSavedMsg(''), 2500)
  }

  /* ----- BARBERS ----- */
  const saveBarbers = (list) => {
    setBarbers(list)
    storage.set('barbers', list)
    showSaved('Sartaroshlar saqlandi')
  }

  const toggleBarber = (id) => {
    saveBarbers(
      barbers.map((b) =>
        b.id === id ? { ...b, active: !b.active } : b,
      ),
    )
  }

  const addBarber = () => {
    const newBarber = {
      id: 'b' + Date.now(),
      name: 'Yangi sartarosh',
      role: 'Usta',
      exp: '1 yil',
      active: true,
    }
    saveBarbers([...barbers, newBarber])
    setEditingBarber(newBarber.id)
  }

  const updateBarber = (id, field, value) => {
    saveBarbers(
      barbers.map((b) => (b.id === id ? { ...b, [field]: value } : b)),
    )
  }

  const removeBarber = (id) => {
    if (!window.confirm("Sartaroshni o'chirishni tasdiqlaysizmi?")) return
    saveBarbers(barbers.filter((b) => b.id !== id))
  }

  const resetBarbers = () => {
    if (!window.confirm("Standart holatga qaytarasizmi?")) return
    saveBarbers(defaultBarbers)
  }

  /* ----- SERVICES ----- */
  const saveServices = (list) => {
    setServices(list)
    storage.set('services', list)
    showSaved('Xizmatlar saqlandi')
  }

  const toggleService = (id) => {
    saveServices(
      services.map((s) =>
        s.id === id ? { ...s, active: !s.active } : s,
      ),
    )
  }

  const addService = () => {
    const newService = {
      id: 's' + Date.now(),
      name: 'Yangi xizmat',
      price: 50000,
      duration: 30,
      active: true,
    }
    saveServices([...services, newService])
    setEditingService(newService.id)
  }

  const updateService = (id, field, value) => {
    saveServices(
      services.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    )
  }

  const removeService = (id) => {
    if (!window.confirm("Xizmatni o'chirishni tasdiqlaysizmi?")) return
    saveServices(services.filter((s) => s.id !== id))
  }

  const resetServices = () => {
    if (!window.confirm("Standart holatga qaytarasizmi?")) return
    saveServices(defaultServices)
  }

  const tabs = [
    { key: 'barbers', label: 'Sartaroshlar', icon: Users, count: barbers.length },
    { key: 'services', label: 'Xizmatlar', icon: Scissors, count: services.length },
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
          Boshqaruv
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
          Sartaroshlar va xizmatlarni tahrirlash
        </p>
      </div>

      {/* Saved toast */}
      {savedMsg && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          style={{
            padding: '12px 18px',
            background: 'rgba(34, 197, 94, 0.15)',
            border: '1px solid rgba(34, 197, 94, 0.4)',
            borderRadius: 12,
            color: '#22c55e',
            fontSize: 13,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 16,
          }}
        >
          <Check size={16} />
          {savedMsg}
        </motion.div>
      )}

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          gap: 8,
          marginBottom: 24,
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 14,
          padding: 6,
          width: 'fit-content',
        }}
      >
        {tabs.map((t) => {
          const Icon = t.icon
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={{
                padding: '10px 18px',
                fontSize: 13,
                fontWeight: 600,
                borderRadius: 10,
                background:
                  tab === t.key ? 'rgba(212,175,55,0.15)' : 'transparent',
                color: tab === t.key ? 'var(--gold)' : 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                transition: 'all 0.2s',
              }}
            >
              <Icon size={15} />
              {t.label}
              <span
                style={{
                  fontSize: 10,
                  padding: '2px 6px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: 4,
                }}
              >
                {t.count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Barbers tab */}
      {tab === 'barbers' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 18,
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <h2 style={{ fontSize: 18, fontWeight: 700 }}>
              Sartaroshlar ro'yxati
            </h2>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={resetBarbers} className="btn btn-ghost btn-sm">
                <RotateCcw size={14} />
                Reset
              </button>
              <button onClick={addBarber} className="btn btn-gold btn-sm">
                <Plus size={14} />
                Yangi sartarosh
              </button>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: 16,
            }}
          >
            {barbers.map((b) => {
              const editing = editingBarber === b.id
              return (
                <motion.div
                  key={b.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    background: 'var(--bg-card)',
                    border: editing
                      ? '1.5px solid var(--gold)'
                      : '1px solid var(--border)',
                    borderRadius: 16,
                    padding: 20,
                    opacity: b.active ? 1 : 0.6,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      marginBottom: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        background:
                          'linear-gradient(135deg, #d4af37, #a8861f)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 18,
                        fontWeight: 800,
                        color: '#000',
                        flexShrink: 0,
                      }}
                    >
                      {b.name.charAt(0).toUpperCase()}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      {editing ? (
                        <input
                          type="text"
                          className="form-input"
                          value={b.name}
                          onChange={(e) =>
                            updateBarber(b.id, 'name', e.target.value)
                          }
                          style={{ fontSize: 14, padding: '8px 10px' }}
                        />
                      ) : (
                        <div style={{ fontSize: 15, fontWeight: 700 }}>
                          {b.name}
                        </div>
                      )}
                    </div>
                    <div
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        background: b.active ? '#22c55e' : '#6b6b6b',
                        flexShrink: 0,
                      }}
                    />
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 10,
                      marginBottom: 16,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: 10,
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          letterSpacing: 0.5,
                          fontWeight: 600,
                          marginBottom: 4,
                        }}
                      >
                        Lavozim
                      </div>
                      {editing ? (
                        <input
                          type="text"
                          className="form-input"
                          value={b.role}
                          onChange={(e) =>
                            updateBarber(b.id, 'role', e.target.value)
                          }
                          style={{ fontSize: 12, padding: '8px 10px' }}
                        />
                      ) : (
                        <div style={{ fontSize: 13, fontWeight: 600 }}>
                          {b.role}
                        </div>
                      )}
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 10,
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          letterSpacing: 0.5,
                          fontWeight: 600,
                          marginBottom: 4,
                        }}
                      >
                        Tajriba
                      </div>
                      {editing ? (
                        <input
                          type="text"
                          className="form-input"
                          value={b.exp}
                          onChange={(e) =>
                            updateBarber(b.id, 'exp', e.target.value)
                          }
                          style={{ fontSize: 12, padding: '8px 10px' }}
                        />
                      ) : (
                        <div style={{ fontSize: 13, fontWeight: 600 }}>
                          {b.exp}
                        </div>
                      )}
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      gap: 8,
                      paddingTop: 16,
                      borderTop: '1px solid var(--border)',
                    }}
                  >
                    <button
                      onClick={() => toggleBarber(b.id)}
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        background: b.active
                          ? 'rgba(34,197,94,0.15)'
                          : 'var(--bg-elevated)',
                        border: '1px solid var(--border)',
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 600,
                        color: b.active ? '#22c55e' : 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                      }}
                    >
                      {b.active ? <Check size={13} /> : <X size={13} />}
                      {b.active ? 'Faol' : 'Nofaol'}
                    </button>
                    <button
                      onClick={() =>
                        setEditingBarber(editing ? null : b.id)
                      }
                      style={{
                        padding: '8px 12px',
                        background: editing
                          ? 'rgba(212,175,55,0.2)'
                          : 'var(--bg-elevated)',
                        border: '1px solid var(--border)',
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 600,
                        color: editing
                          ? 'var(--gold)'
                          : 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      {editing ? (
                        <>
                          <Check size={13} /> Saqlash
                        </>
                      ) : (
                        <>
                          <Edit2 size={13} /> Tahrirlash
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => removeBarber(b.id)}
                      title="O'chirish"
                      style={{
                        padding: '8px 12px',
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border)',
                        borderRadius: 8,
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
                        e.currentTarget.style.color = 'var(--text-secondary)'
                      }}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      )}

      {/* Services tab */}
      {tab === 'services' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 18,
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <h2 style={{ fontSize: 18, fontWeight: 700 }}>
              Xizmatlar ro'yxati
            </h2>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={resetServices} className="btn btn-ghost btn-sm">
                <RotateCcw size={14} />
                Reset
              </button>
              <button onClick={addService} className="btn btn-gold btn-sm">
                <Plus size={14} />
                Yangi xizmat
              </button>
            </div>
          </div>

          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 16,
              overflow: 'hidden',
            }}
          >
            {services.map((s, i) => {
              const editing = editingService === s.id
              return (
                <motion.div
                  key={s.id}
                  layout
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'auto 1fr auto auto auto',
                    alignItems: 'center',
                    gap: 14,
                    padding: '16px 20px',
                    borderBottom:
                      i < services.length - 1
                        ? '1px solid var(--border)'
                        : 'none',
                    opacity: s.active ? 1 : 0.55,
                  }}
                  className="service-mgmt-row"
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      background: 'rgba(212,175,55,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Scissors size={18} color="var(--gold)" />
                  </div>

                  <div>
                    {editing ? (
                      <input
                        type="text"
                        className="form-input"
                        value={s.name}
                        onChange={(e) =>
                          updateService(s.id, 'name', e.target.value)
                        }
                        style={{ fontSize: 13, padding: '8px 10px' }}
                      />
                    ) : (
                      <div style={{ fontSize: 14, fontWeight: 600 }}>
                        {s.name}
                      </div>
                    )}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    {editing ? (
                      <>
                        <input
                          type="number"
                          className="form-input"
                          value={s.price}
                          onChange={(e) =>
                            updateService(
                              s.id,
                              'price',
                              parseInt(e.target.value) || 0,
                            )
                          }
                          style={{
                            fontSize: 12,
                            padding: '8px 10px',
                            width: 100,
                          }}
                        />
                        <span
                          style={{
                            fontSize: 11,
                            color: 'var(--text-muted)',
                          }}
                        >
                          so'm
                        </span>
                      </>
                    ) : (
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 16,
                          fontWeight: 700,
                          color: 'var(--gold)',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {formatPrice(s.price)} so'm
                      </span>
                    )}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: 12,
                      color: 'var(--text-muted)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <Clock size={13} />
                    {editing ? (
                      <input
                        type="number"
                        className="form-input"
                        value={s.duration}
                        onChange={(e) =>
                          updateService(
                            s.id,
                            'duration',
                            parseInt(e.target.value) || 0,
                          )
                        }
                        style={{
                          fontSize: 12,
                          padding: '6px 8px',
                          width: 60,
                        }}
                      />
                    ) : (
                      <span>{s.duration} min</span>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      onClick={() => toggleService(s.id)}
                      title={s.active ? 'Nofaol qilish' : 'Faol qilish'}
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 8,
                        background: s.active
                          ? 'rgba(34,197,94,0.15)'
                          : 'var(--bg-elevated)',
                        border: '1px solid var(--border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: s.active ? '#22c55e' : 'var(--text-secondary)',
                      }}
                    >
                      {s.active ? <Check size={14} /> : <X size={14} />}
                    </button>
                    <button
                      onClick={() =>
                        setEditingService(editing ? null : s.id)
                      }
                      title={editing ? 'Saqlash' : 'Tahrirlash'}
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 8,
                        background: editing
                          ? 'rgba(212,175,55,0.2)'
                          : 'var(--bg-elevated)',
                        border: '1px solid var(--border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: editing
                          ? 'var(--gold)'
                          : 'var(--text-secondary)',
                      }}
                    >
                      {editing ? <Check size={14} /> : <Edit2 size={14} />}
                    </button>
                    <button
                      onClick={() => removeService(s.id)}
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
                        e.currentTarget.style.color = 'var(--text-secondary)'
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .service-mgmt-row { grid-template-columns: auto 1fr !important; gap: 10px !important; }
          .service-mgmt-row > div:nth-child(3),
          .service-mgmt-row > div:nth-child(4),
          .service-mgmt-row > div:nth-child(5) { grid-column: 1 / -1; }
        }
      `}</style>
    </div>
  )
}