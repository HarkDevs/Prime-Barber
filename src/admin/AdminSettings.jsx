import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Settings, Save, RotateCcw, Trash2, AlertTriangle, Bell,
  Globe, Lock, DollarSign, MessageCircle, Shield, Eye,
  CheckCircle, Info, Download, Upload,
} from 'lucide-react'
import { storage, ordersDB } from '../utils/storage'
import { useAuth } from '../context/AuthContext'

const defaultSettings = {
  businessName: 'PrimeBarber',
  phone: '+998 99 999 99 99',
  email: 'alisherovmuhammadali669@gmail.com',
  address: 'Sebzor dahasi, 4',
  currency: "so'm",
  workStart: '09:00',
  workEnd: '21:00',
  notifications: true,
  autoConfirm: false,
  maintenanceMode: false,
}

export default function AdminSettings() {
  const { logout } = useAuth()
  const [settings, setSettings] = useState(defaultSettings)
  const [saved, setSaved] = useState(false)
  const [activeTab, setActiveTab] = useState('general')

  useEffect(() => {
    setSettings(storage.get('settings', defaultSettings))
  }, [])

  const handleSave = () => {
    storage.set('settings', settings)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const handleReset = () => {
    if (!window.confirm("Sozlamalarni standart holatga qaytarasizmi?")) return
    setSettings(defaultSettings)
    storage.set('settings', defaultSettings)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const clearOrders = () => {
    if (
      !window.confirm(
        "BARCHA buyurtmalarni o'chirmoqchimisiz? Bu amalni qaytarib bo'lmaydi!",
      )
    )
      return
    ordersDB.clear()
    alert("Barcha buyurtmalar o'chirildi.")
  }

  const exportData = () => {
    const data = {
      orders: ordersDB.getAll(),
      settings: storage.get('settings', defaultSettings),
      barbers: storage.get('barbers', []),
      services: storage.get('services', []),
      exportedAt: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `primebarber-backup-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const importData = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result)
        if (data.orders) storage.set('orders', data.orders)
        if (data.settings) {
          storage.set('settings', data.settings)
          setSettings(data.settings)
        }
        if (data.barbers) storage.set('barbers', data.barbers)
        if (data.services) storage.set('services', data.services)
        alert('Ma\'lumotlar muvaffaqiyatli import qilindi! Sahifani yangilang.')
      } catch {
        alert('Faylni o\'qishda xatolik yuz berdi')
      }
    }
    reader.readAsText(file)
  }

  const tabs = [
    { key: 'general', label: 'Umumiy', icon: Settings },
    { key: 'business', label: 'Biznes', icon: Globe },
    { key: 'notifications', label: 'Bildirishnomalar', icon: Bell },
    { key: 'data', label: "Ma'lumotlar", icon: Shield },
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
            Sozlamalar
          </h1>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            Tizim va biznes sozlamalari
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={handleReset} className="btn btn-ghost btn-sm">
            <RotateCcw size={14} />
            Reset
          </button>
          <button onClick={handleSave} className="btn btn-gold btn-sm">
            <Save size={14} />
            Saqlash
          </button>
        </div>
      </div>

      {saved && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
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
          <CheckCircle size={16} />
          Sozlamalar muvaffaqiyatli saqlandi!
        </motion.div>
      )}

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          gap: 6,
          marginBottom: 24,
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 14,
          padding: 6,
          width: 'fit-content',
          flexWrap: 'wrap',
        }}
      >
        {tabs.map((t) => {
          const Icon = t.icon
          return (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              style={{
                padding: '10px 16px',
                fontSize: 13,
                fontWeight: 600,
                borderRadius: 10,
                background:
                  activeTab === t.key ? 'rgba(212,175,55,0.15)' : 'transparent',
                color:
                  activeTab === t.key
                    ? 'var(--gold)'
                    : 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                transition: 'all 0.2s',
              }}
            >
              <Icon size={15} />
              {t.label}
            </button>
          )
        })}
      </div>

      {/* General tab */}
      {activeTab === 'general' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 18,
            padding: 28,
          }}
        >
          <h3
            style={{
              fontSize: 16,
              fontWeight: 700,
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Settings size={18} color="var(--gold)" />
            Umumiy sozlamalar
          </h3>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 18,
            }}
            className="settings-grid-2"
          >
            <div className="form-group">
              <label className="form-label">Biznes nomi</label>
              <input
                type="text"
                className="form-input"
                value={settings.businessName}
                onChange={(e) =>
                  setSettings({ ...settings, businessName: e.target.value })
                }
              />
            </div>
            <div className="form-group">
              <label className="form-label">Valyuta</label>
              <input
                type="text"
                className="form-input"
                value={settings.currency}
                onChange={(e) =>
                  setSettings({ ...settings, currency: e.target.value })
                }
              />
            </div>
            <div className="form-group">
              <label className="form-label">Ish boshlanish vaqti</label>
              <input
                type="time"
                className="form-input"
                value={settings.workStart}
                onChange={(e) =>
                  setSettings({ ...settings, workStart: e.target.value })
                }
              />
            </div>
            <div className="form-group">
              <label className="form-label">Ish tugash vaqti</label>
              <input
                type="time"
                className="form-input"
                value={settings.workEnd}
                onChange={(e) =>
                  setSettings({ ...settings, workEnd: e.target.value })
                }
              />
            </div>
          </div>
        </motion.div>
      )}

      {/* Business tab */}
      {activeTab === 'business' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 18,
            padding: 28,
          }}
        >
          <h3
            style={{
              fontSize: 16,
              fontWeight: 700,
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Globe size={18} color="var(--gold)" />
            Biznes ma'lumotlari
          </h3>

          <div className="form-group">
            <label className="form-label">Telefon</label>
            <input
              type="tel"
              className="form-input"
              value={settings.phone}
              onChange={(e) =>
                setSettings({ ...settings, phone: e.target.value })
              }
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              value={settings.email}
              onChange={(e) =>
                setSettings({ ...settings, email: e.target.value })
              }
            />
          </div>
          <div className="form-group">
            <label className="form-label">Manzil</label>
            <input
              type="text"
              className="form-input"
              value={settings.address}
              onChange={(e) =>
                setSettings({ ...settings, address: e.target.value })
              }
            />
          </div>
        </motion.div>
      )}

      {/* Notifications tab */}
      {activeTab === 'notifications' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 18,
            padding: 28,
          }}
        >
          <h3
            style={{
              fontSize: 16,
              fontWeight: 700,
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Bell size={18} color="var(--gold)" />
            Bildirishnoma sozlamalari
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              {
                key: 'notifications',
                title: 'Telegram bildirishnomalar',
                desc: "Yangi buyurtmalar Telegram botga yuboriladi",
                icon: MessageCircle,
              },
              {
                key: 'autoConfirm',
                title: 'Avtomatik tasdiqlash',
                desc: "Yangi buyurtmalar avtomatik tasdiqlangan deb belgilanadi",
                icon: CheckCircle,
              },
              {
                key: 'maintenanceMode',
                title: "Texnik xizmat rejimi",
                desc: "Sayt vaqtincha mijozlar uchun yopiq bo'ladi",
                icon: AlertTriangle,
              },
            ].map((item) => {
              const Icon = item.icon
              const active = settings[item.key]
              return (
                <div
                  key={item.key}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: 18,
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 10,
                      background: active
                        ? 'rgba(212,175,55,0.15)'
                        : 'var(--bg-card)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon
                      size={20}
                      color={active ? 'var(--gold)' : 'var(--text-muted)'}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: 'var(--text-muted)',
                        marginTop: 2,
                      }}
                    >
                      {item.desc}
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      setSettings({
                        ...settings,
                        [item.key]: !settings[item.key],
                      })
                    }
                    style={{
                      width: 52,
                      height: 28,
                      borderRadius: 14,
                      background: active
                        ? 'linear-gradient(135deg, #d4af37, #a8861f)'
                        : 'var(--bg-card)',
                      border: active
                        ? 'none'
                        : '1px solid var(--border)',
                      position: 'relative',
                      transition: 'all 0.25s',
                      flexShrink: 0,
                    }}
                  >
                    <motion.div
                      animate={{ x: active ? 24 : 2 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                      style={{
                        position: 'absolute',
                        top: 2,
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        background: active ? '#000' : 'var(--text-muted)',
                      }}
                    />
                  </button>
                </div>
              )
            })}
          </div>
        </motion.div>
      )}

      {/* Data tab */}
      {activeTab === 'data' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 18,
              padding: 28,
              marginBottom: 20,
            }}
          >
            <h3
              style={{
                fontSize: 16,
                fontWeight: 700,
                marginBottom: 20,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Download size={18} color="var(--gold)" />
              Backup va tiklash
            </h3>
            <p
              style={{
                fontSize: 13,
                color: 'var(--text-secondary)',
                marginBottom: 20,
              }}
            >
              Barcha ma'lumotlarni JSON faylga saqlab oling yoki mavjud
              nusxadan tiklang.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button onClick={exportData} className="btn btn-gold">
                <Download size={15} />
                Backup yuklab olish
              </button>
              <label className="btn btn-ghost" style={{ cursor: 'pointer' }}>
                <Upload size={15} />
                Backup yuklash
                <input
                  type="file"
                  accept=".json"
                  onChange={importData}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
          </div>

          {/* Danger zone */}
          <div
            style={{
              background: 'rgba(239, 68, 68, 0.05)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: 18,
              padding: 28,
            }}
          >
            <h3
              style={{
                fontSize: 16,
                fontWeight: 700,
                marginBottom: 20,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                color: '#ef4444',
              }}
            >
              <AlertTriangle size={18} />
              Xavfli hudud
            </h3>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 16,
                  padding: 16,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>
                    Barcha buyurtmalarni o'chirish
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: 'var(--text-muted)',
                      marginTop: 2,
                    }}
                  >
                    Barcha buyurtma yozuvlari o'chiriladi (qaytarilmaydi)
                  </div>
                </div>
                <button onClick={clearOrders} className="btn btn-danger btn-sm">
                  <Trash2 size={14} />
                  O'chirish
                </button>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 16,
                  padding: 16,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>
                    Sessiyadan chiqish
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: 'var(--text-muted)',
                      marginTop: 2,
                    }}
                  >
                    Admin paneldan chiqib ketasiz
                  </div>
                </div>
                <button onClick={logout} className="btn btn-danger btn-sm">
                  <Lock size={14} />
                  Chiqish
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Info box */}
      <div
        style={{
          marginTop: 24,
          padding: 18,
          background: 'rgba(59, 130, 246, 0.08)',
          border: '1px solid rgba(59, 130, 246, 0.3)',
          borderRadius: 14,
          display: 'flex',
          alignItems: 'flex-start',
          gap: 12,
          fontSize: 13,
          color: '#3b82f6',
        }}
      >
        <Info size={18} style={{ flexShrink: 0, marginTop: 1 }} />
        <div>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>
            Eslatma
          </div>
          <div style={{ color: 'var(--text-secondary)' }}>
            Barcha ma'lumotlar brauzeringizda (localStorage) saqlanadi. Turli
            qurilmalarda sinxronlash uchun backend kerak bo'ladi.
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .settings-grid-2 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}