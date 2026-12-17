import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

const contactItems = [
  {
    icon: Phone,
    label: 'Telefon',
    value: '+998 99 999 99 99',
    href: 'tel:+998999999999',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'alisherovmuhammadali669@gmail.com',
    href: 'mailto:alisherovmuhammadali669@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Manzil',
    value: 'Sebzor dahasi, 4',
    href: 'https://maps.google.com/?q=Sebzor+dahasi+4',
  },
  {
    icon: Clock,
    label: 'Ish vaqti',
    value: 'Dushanba – Yakshanba: 09:00 – 21:00',
    href: null,
  },
]

const workHours = [
  { day: 'Dushanba', time: '09:00 – 21:00' },
  { day: 'Seshanba', time: '09:00 – 21:00' },
  { day: 'Chorshanba', time: '09:00 – 21:00' },
  { day: 'Payshanba', time: '09:00 – 21:00' },
  { day: 'Juma', time: '09:00 – 21:00' },
  { day: 'Shanba', time: '10:00 – 22:00' },
  { day: 'Yakshanba', time: '10:00 – 20:00' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', phone: '', message: '' })
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <span className="section-tag">Bog'lanish</span>
          <h2 className="section-title">
            Biz bilan <span className="gold-text">bog'laning</span>
          </h2>
          <p className="section-subtitle">
            Savollaringiz bormi? Yoki buyurtma bermoqchimisiz? Biz doim
            aloqadamiz
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.1fr)',
            gap: 40,
          }}
          className="contact-grid"
        >
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 26,
                fontWeight: 700,
                marginBottom: 24,
              }}
            >
              Aloqa ma'lumotlari
            </h3>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                marginBottom: 40,
              }}
            >
              {contactItems.map((c, i) => {
                const Wrapper = c.href ? 'a' : 'div'
                const props = c.href
                  ? {
                      href: c.href,
                      target: c.href.startsWith('http')
                        ? '_blank'
                        : undefined,
                      rel: 'noopener noreferrer',
                    }
                  : {}
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  >
                    <Wrapper
                      {...props}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 16,
                        padding: '18px 20px',
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border)',
                        borderRadius: 16,
                        transition: 'all 0.3s',
                        textDecoration: 'none',
                        color: 'inherit',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor =
                          'rgba(212,175,55,0.4)'
                        e.currentTarget.style.transform = 'translateX(6px)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border)'
                        e.currentTarget.style.transform = 'translateX(0)'
                      }}
                    >
                      <div
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 12,
                          background: 'rgba(212,175,55,0.12)',
                          border: '1px solid rgba(212,175,55,0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <c.icon size={22} color="var(--gold)" />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: 12,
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
                            fontSize: 15,
                            fontWeight: 600,
                            wordBreak: 'break-word',
                          }}
                        >
                          {c.value}
                        </div>
                      </div>
                    </Wrapper>
                  </motion.div>
                )
              })}
            </div>

            {/* Work hours */}
            <div
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 20,
                padding: 24,
              }}
            >
              <h4
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  marginBottom: 16,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Clock size={18} color="var(--gold)" />
                Ish vaqti
              </h4>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                {workHours.map((w, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 14,
                      paddingBottom: 10,
                      borderBottom:
                        i < workHours.length - 1
                          ? '1px dashed var(--border)'
                          : 'none',
                    }}
                  >
                    <span style={{ color: 'var(--text-secondary)' }}>
                      {w.day}
                    </span>
                    <span style={{ fontWeight: 600, color: 'var(--gold)' }}>
                      {w.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — form + map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 24,
                padding: 32,
                marginBottom: 24,
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                  marginBottom: 8,
                }}
              >
                Xabar yuboring
              </h3>
              <p
                style={{
                  fontSize: 14,
                  color: 'var(--text-secondary)',
                  marginBottom: 24,
                }}
              >
                Savolingizni yozing, tez orada javob beramiz
              </p>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    textAlign: 'center',
                    padding: '40px 20px',
                    background: 'rgba(34, 197, 94, 0.1)',
                    border: '1px solid rgba(34, 197, 94, 0.4)',
                    borderRadius: 16,
                  }}
                >
                  <CheckCircle
                    size={48}
                    color="#22c55e"
                    style={{ margin: '0 auto 12px' }}
                  />
                  <div
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      marginBottom: 6,
                    }}
                  >
                    Xabaringiz yuborildi!
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    Tez orada siz bilan bog'lanamiz
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Ismingiz</label>
                    <input
                      type="text"
                      required
                      className="form-input"
                      placeholder="Ism va familiya"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Telefon</label>
                    <input
                      type="tel"
                      required
                      className="form-input"
                      placeholder="+998 90 123 45 67"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Xabar</label>
                    <textarea
                      required
                      className="form-textarea"
                      placeholder="Savolingiz yoki izohingiz..."
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-gold"
                    style={{ width: '100%' }}
                  >
                    <Send size={16} />
                    Xabar yuborish
                  </button>
                </form>
              )}
            </div>

            {/* Map */}
            <div
              style={{
                borderRadius: 24,
                overflow: 'hidden',
                border: '1px solid var(--border)',
                height: 280,
              }}
            >
              <iframe
                title="PrimeBarber location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47954.29478718864!2d69.2032728!3d41.2995005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0cc379e9c3%3A0xa5a9323b4aa5cb98!2sTashkent!5e0!3m2!1sen!2s!4v1699000000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.4) invert(0.9)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </section>
  )
}