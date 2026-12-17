import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, Send, Scissors, AlertCircle, Calendar, Clock, User, Phone, Mail, FileText } from 'lucide-react'
import { sendOrderToTelegram } from '../services/telegram'
import { ordersDB } from '../utils/storage'

const ALL_SERVICES = [
  { name: 'Klassik soch olish', price: 40000 },
  { name: 'Soqol shakllantirish', price: 35000 },
  { name: 'Soch + soqol', price: 70000 },
  { name: 'Bolalar soch olish', price: 30000 },
  { name: 'Yuz parvarishi', price: 45000 },
  { name: 'VIP kompleks', price: 200000 },
]

const BARBERS = [
  { id: 'any', name: 'Farqi yo\'q (birinchi bo\'sh usta)' },
  { id: 'muhammadali', name: 'Muhammadali Alisherov' },
  { id: 'jasur', name: 'Jasur Karimov' },
  { id: 'bobur', name: 'Bobur Toshmatov' },
]

const TIME_SLOTS = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00',
  '15:00', '16:00', '17:00', '18:00', '19:00', '20:00',
]

const formatPrice = (n) =>
  (Number(n) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

export default function OrderModal({ open, onClose, preset }) {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [orderId, setOrderId] = useState('')

  const today = new Date().toISOString().split('T')[0]

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    services: [],
    barber: 'any',
    date: today,
    time: '10:00',
    notes: '',
  })

  useEffect(() => {
    if (open) {
      setStep(1)
      setSuccess(false)
      setError('')
      setOrderId('')

      if (preset && preset.custom) {
        // Preset from single service
        const matched = ALL_SERVICES.filter((s) =>
          (preset.services || []).includes(s.name),
        )
        setForm({
          name: '',
          phone: '',
          email: '',
          services: matched.map((s) => s.name),
          barber: 'any',
          date: today,
          time: '10:00',
          notes: '',
        })
      } else if (preset && preset.id) {
        // Preset from package
        const planServiceNames = ALL_SERVICES.map((s) => s.name).slice(0, 3)
        setForm({
          name: '',
          phone: '',
          email: '',
          services:
            preset.id === 'basic'
              ? ['Klassik soch olish']
              : preset.id === 'standard'
              ? ['Klassik soch olish', 'Soqol shakllantirish']
              : ['Klassik soch olish', 'Soqol shakllantirish', 'Yuz parvarishi'],
          barber: 'any',
          date: today,
          time: '10:00',
          notes: '',
        })
      } else {
        setForm({
          name: '',
          phone: '',
          email: '',
          services: [],
          barber: 'any',
          date: today,
          time: '10:00',
          notes: '',
        })
      }
    }
  }, [open, preset, today])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const toggleService = (name) => {
    setForm((f) => ({
      ...f,
      services: f.services.includes(name)
        ? f.services.filter((s) => s !== name)
        : [...f.services, name],
    }))
  }

  const totalPrice =
    form.services.reduce((sum, name) => {
      const item = ALL_SERVICES.find((s) => s.name === name)
      return sum + (item?.price || 0)
    }, 0) ||
    (preset?.price ? Number(preset.price) : 0)

  const getPackagePrice = () => {
    if (preset && preset.id && !preset.custom) {
      // Standard package pricing override
      if (preset.id === 'basic') return 50000
      if (preset.id === 'standard') return 90000
      if (preset.id === 'premium') return 150000
    }
    return null
  }

  const packagePrice = getPackagePrice()
  const finalPrice = packagePrice || totalPrice

  const canProceedStep1 = form.services.length > 0
  const canProceedStep2 =
    form.name.trim().length >= 2 &&
    form.phone.trim().length >= 7 &&
    form.date &&
    form.time

  const handleNext = () => {
    if (step === 1 && canProceedStep1) setStep(2)
  }

  const handleSubmit = async () => {
    if (!canProceedStep2) return
    setLoading(true)
    setError('')

    const barberObj = BARBERS.find((b) => b.id === form.barber)
    const orderData = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      services: form.services,
      service:
        preset && !preset.custom
          ? `${preset.name} paketi`
          : form.services.join(', '),
      price: finalPrice,
      barber:
        barberObj && barberObj.id !== 'any' ? barberObj.name : '',
      date: form.date,
      time: form.time,
      notes: form.notes.trim(),
    }

    // Save to localStorage
    const saved = ordersDB.save(orderData)

    // Send to Telegram
    const result = await sendOrderToTelegram({
      ...orderData,
      id: saved.id,
      createdAt: saved.createdAt,
    })

    setLoading(false)

    if (result.success) {
      setOrderId(saved.id)
      setSuccess(true)
      setTimeout(() => {
        onClose()
      }, 4500)
    } else {
      // Still saved locally, warn user but mark as success w/ note
      setOrderId(saved.id)
      setSuccess(true)
      setError(
        "Buyurtma saqlandi, lekin Telegramga yuborishda xatolik: " +
          (result.error || 'Noma\'lum xatolik'),
      )
      setTimeout(() => onClose(), 4500)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="modal-overlay"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 640,
              maxHeight: '92vh',
              overflowY: 'auto',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 24,
              position: 'relative',
              boxShadow: '0 40px 100px rgba(0,0,0,0.7)',
            }}
          >
            {/* Close */}
            <button
              onClick={onClose}
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                width: 38,
                height: 38,
                borderRadius: 10,
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 2,
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--danger)'
                e.currentTarget.style.borderColor = 'var(--danger)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--bg-elevated)'
                e.currentTarget.style.borderColor = 'var(--border)'
              }}
            >
              <X size={18} />
            </button>

            {success ? (
              // SUCCESS SCREEN
              <div style={{ padding: 48, textAlign: 'center' }}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: '50%',
                    background: 'rgba(34, 197, 94, 0.15)',
                    border: '2px solid #22c55e',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 24px',
                  }}
                >
                  <CheckCircle size={48} color="#22c55e" />
                </motion.div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 28,
                    fontWeight: 700,
                    marginBottom: 12,
                  }}
                >
                  Buyurtma qabul qilindi!
                </h3>
                <p
                  style={{
                    fontSize: 15,
                    color: 'var(--text-secondary)',
                    marginBottom: 20,
                  }}
                >
                  Buyurtma raqamingiz:
                </p>
                <div
                  style={{
                    display: 'inline-block',
                    padding: '12px 24px',
                    background: 'rgba(212,175,55,0.15)',
                    border: '1px solid var(--gold)',
                    borderRadius: 12,
                    fontFamily: 'monospace',
                    fontSize: 18,
                    fontWeight: 700,
                    color: 'var(--gold)',
                    marginBottom: 20,
                    letterSpacing: 1,
                  }}
                >
                  {orderId}
                </div>
                {error ? (
                  <div
                    style={{
                      padding: 14,
                      background: 'rgba(245, 158, 11, 0.1)',
                      border: '1px solid rgba(245, 158, 11, 0.4)',
                      borderRadius: 12,
                      fontSize: 13,
                      color: '#f59e0b',
                      marginBottom: 16,
                      textAlign: 'left',
                      display: 'flex',
                      gap: 10,
                      alignItems: 'flex-start',
                    }}
                  >
                    <AlertCircle
                      size={18}
                      style={{ flexShrink: 0, marginTop: 1 }}
                    />
                    <span>{error}</span>
                  </div>
                ) : (
                  <p
                    style={{
                      fontSize: 14,
                      color: 'var(--text-secondary)',
                      marginBottom: 16,
                    }}
                  >
                    Tez orada siz bilan bog'lanamiz!
                  </p>
                )}
              </div>
            ) : (
              // FORM SCREEN
              <div style={{ padding: '32px 32px 24px' }}>
                {/* Header */}
                <div style={{ marginBottom: 24 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      marginBottom: 8,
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
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 24,
                        fontWeight: 700,
                      }}
                    >
                      Buyurtma berish
                    </h3>
                  </div>
                  <p
                    style={{
                      fontSize: 13,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {preset?.custom
                      ? 'Alohida xizmat uchun buyurtma'
                      : preset?.id
                      ? `${preset.name} paketi`
                      : "Kerakli ma'lumotlarni to'ldiring"}
                  </p>
                </div>

                {/* Steps indicator */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 28,
                  }}
                >
                  {[1, 2].map((n) => (
                    <div
                      key={n}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        flex: n === 1 ? 1 : 'auto',
                      }}
                    >
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: '50%',
                          background:
                            step >= n
                              ? 'linear-gradient(135deg, #d4af37, #a8861f)'
                              : 'var(--bg-elevated)',
                          border:
                            step >= n
                              ? 'none'
                              : '1px solid var(--border)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 13,
                          fontWeight: 700,
                          color: step >= n ? '#000' : 'var(--text-muted)',
                          flexShrink: 0,
                        }}
                      >
                        {n}
                      </div>
                      {n === 1 && (
                        <div
                          style={{
                            flex: 1,
                            height: 2,
                            background:
                              step >= 2
                                ? 'var(--gold)'
                                : 'var(--border)',
                            marginLeft: 8,
                            transition: 'background 0.3s',
                          }}
                        />
                      )}
                    </div>
                  ))}
                </div>

                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <div style={{ marginBottom: 24 }}>
                      <label className="form-label">
                        Xizmatlarni tanlang{' '}
                        <span style={{ color: 'var(--gold)' }}>*</span>
                      </label>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns:
                            'repeat(auto-fill, minmax(170px, 1fr))',
                          gap: 10,
                        }}
                      >
                        {ALL_SERVICES.map((s) => {
                          const active = form.services.includes(s.name)
                          return (
                            <button
                              key={s.name}
                              type="button"
                              onClick={() => toggleService(s.name)}
                              style={{
                                padding: '12px 14px',
                                background: active
                                  ? 'rgba(212,175,55,0.15)'
                                  : 'var(--bg-elevated)',
                                border: active
                                  ? '1.5px solid var(--gold)'
                                  : '1.5px solid var(--border)',
                                borderRadius: 12,
                                textAlign: 'left',
                                transition: 'all 0.2s',
                                color: 'inherit',
                              }}
                            >
                              <div
                                style={{
                                  fontSize: 13,
                                  fontWeight: 600,
                                  marginBottom: 4,
                                  color: active
                                    ? 'var(--gold)'
                                    : 'var(--text-primary)',
                                }}
                              >
                                {s.name}
                              </div>
                              <div
                                style={{
                                  fontSize: 12,
                                  color: 'var(--text-muted)',
                                }}
                              >
                                {formatPrice(s.price)} so'm
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: 14,
                        marginBottom: 20,
                      }}
                    >
                      <div>
                        <label className="form-label">
                          <Calendar
                            size={13}
                            style={{
                              verticalAlign: 'middle',
                              marginRight: 6,
                            }}
                          />
                          Sana
                        </label>
                        <input
                          type="date"
                          className="form-input"
                          min={today}
                          value={form.date}
                          onChange={(e) =>
                            setForm({ ...form, date: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <label className="form-label">
                          <Clock
                            size={13}
                            style={{
                              verticalAlign: 'middle',
                              marginRight: 6,
                            }}
                          />
                          Vaqt
                        </label>
                        <select
                          className="form-select"
                          value={form.time}
                          onChange={(e) =>
                            setForm({ ...form, time: e.target.value })
                          }
                        >
                          {TIME_SLOTS.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div style={{ marginBottom: 24 }}>
                      <label className="form-label">Sartarosh tanlang</label>
                      <select
                        className="form-select"
                        value={form.barber}
                        onChange={(e) =>
                          setForm({ ...form, barber: e.target.value })
                        }
                      >
                        {BARBERS.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Total */}
                    {finalPrice > 0 && (
                      <div
                        style={{
                          padding: 16,
                          background: 'rgba(212,175,55,0.08)',
                          border: '1px solid rgba(212,175,55,0.3)',
                          borderRadius: 14,
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: 20,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 14,
                            color: 'var(--text-secondary)',
                          }}
                        >
                          Jami narx
                        </span>
                        <span
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 24,
                            fontWeight: 700,
                            color: 'var(--gold)',
                          }}
                        >
                          {formatPrice(finalPrice)} so'm
                        </span>
                      </div>
                    )}

                    <button
                      onClick={handleNext}
                      disabled={!canProceedStep1}
                      className="btn btn-gold"
                      style={{ width: '100%' }}
                    >
                      Davom etish
                      <Send size={16} />
                    </button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <div style={{ marginBottom: 16 }}>
                      <label className="form-label">
                        <User
                          size={13}
                          style={{ verticalAlign: 'middle', marginRight: 6 }}
                        />
                        To'liq ism{' '}
                        <span style={{ color: 'var(--gold)' }}>*</span>
                      </label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Ism va familiya"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                      />
                    </div>

                    <div style={{ marginBottom: 16 }}>
                      <label className="form-label">
                        <Phone
                          size={13}
                          style={{ verticalAlign: 'middle', marginRight: 6 }}
                        />
                        Telefon raqam{' '}
                        <span style={{ color: 'var(--gold)' }}>*</span>
                      </label>
                      <input
                        type="tel"
                        className="form-input"
                        placeholder="+998 90 123 45 67"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                      />
                    </div>

                    <div style={{ marginBottom: 16 }}>
                      <label className="form-label">
                        <Mail
                          size={13}
                          style={{ verticalAlign: 'middle', marginRight: 6 }}
                        />
                        Email (ixtiyoriy)
                      </label>
                      <input
                        type="email"
                        className="form-input"
                        placeholder="email@example.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                      />
                    </div>

                    <div style={{ marginBottom: 20 }}>
                      <label className="form-label">
                        <FileText
                          size={13}
                          style={{ verticalAlign: 'middle', marginRight: 6 }}
                        />
                        Izoh (ixtiyoriy)
                      </label>
                      <textarea
                        className="form-textarea"
                        placeholder="Qo'shimcha izoh yoki talablar..."
                        value={form.notes}
                        onChange={(e) =>
                          setForm({ ...form, notes: e.target.value })
                        }
                        style={{ minHeight: 80 }}
                      />
                    </div>

                    {/* Summary */}
                    <div
                      style={{
                        padding: 16,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border)',
                        borderRadius: 14,
                        marginBottom: 20,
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
                        Buyurtma xulosasi
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 8,
                          fontSize: 14,
                        }}
                      >
                        <Row
                          label="Xizmatlar"
                          value={form.services.join(', ')}
                        />
                        <Row
                          label="Sana"
                          value={`${form.date} ${form.time}`}
                        />
                        {form.barber !== 'any' && (
                          <Row
                            label="Sartarosh"
                            value={
                              BARBERS.find((b) => b.id === form.barber)?.name
                            }
                          />
                        )}
                        <div
                          style={{
                            marginTop: 8,
                            paddingTop: 12,
                            borderTop: '1px solid var(--border)',
                            display: 'flex',
                            justifyContent: 'space-between',
                          }}
                        >
                          <span style={{ fontWeight: 600 }}>Jami</span>
                          <span
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontSize: 20,
                              fontWeight: 700,
                              color: 'var(--gold)',
                            }}
                          >
                            {formatPrice(finalPrice)} so'm
                          </span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 12 }}>
                      <button
                        onClick={() => setStep(1)}
                        className="btn btn-ghost"
                        disabled={loading}
                      >
                        Orqaga
                      </button>
                      <button
                        onClick={handleSubmit}
                        disabled={!canProceedStep2 || loading}
                        className="btn btn-gold"
                        style={{ flex: 1 }}
                      >
                        {loading ? (
                          <>
                            <span className="spinner" />
                            Yuborilmoqda...
                          </>
                        ) : (
                          <>
                            <Send size={16} />
                            Buyurtma berish
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Row({ label, value }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        gap: 16,
      }}
    >
      <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
      <span
        style={{
          fontWeight: 600,
          textAlign: 'right',
          wordBreak: 'break-word',
        }}
      >
        {value}
      </span>
    </div>
  )
}