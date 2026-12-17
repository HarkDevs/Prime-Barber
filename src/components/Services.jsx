import { motion } from 'framer-motion'
import { Scissors, Sparkles, Slice, Brush, Droplet, Crown } from 'lucide-react'

const services = [
  {
    icon: Scissors,
    title: 'Klassik soch olish',
    desc: "An'anaviy uslubda professional soch olish, yuz va bo'yin shakllantirish bilan birga.",
    features: ['Soch olish', 'Yuz shakli', 'Bo\'yin tozalash'],
    time: '40 daqiqa',
  },
  {
    icon: Slice,
    title: 'Soqol shakllantirish',
    desc: 'Soqolni mukammal shaklga keltirish, issiq sochiq va massaj bilan.',
    features: ['Soqol kesish', 'Issiq sochiq', 'Massaj'],
    time: '30 daqiqa',
  },
  {
    icon: Sparkles,
    title: 'Premium kompleks',
    desc: "Soch + soqol + yuz parvarishi. To'liq transformatsiya paketi.",
    features: ['Soch olish', 'Soqol', 'Yuz niqobi', 'Massaj'],
    time: '80 daqiqa',
  },
  {
    icon: Brush,
    title: 'Bolalar soch olish',
    desc: "Bolalar uchun maxsus, qulay va xavfsiz soch olish xizmati.",
    features: ['Xavfsiz', 'Tez', "Bolalarga mos"],
    time: '25 daqiqa',
  },
  {
    icon: Droplet,
    title: 'Yuz parvarishi',
    desc: "Chuqur tozalash, niqob va namlantiruvchi yuz parvarishi.",
    features: ['Chuqur tozalash', 'Niqob', 'Namlovchi'],
    time: '45 daqiqa',
  },
  {
    icon: Crown,
    title: 'VIP xizmat',
    desc: "Shaxsiy sartarosh, premium mahsulotlar va alohida xona.",
    features: ['Shaxsiy sartarosh', 'Premium mahsulot', 'Alohida xona'],
    time: '90 daqiqa',
  },
]

export default function Services() {
  return (
    <section id="services" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <span className="section-tag">Xizmatlarimiz</span>
          <h2 className="section-title">
            Biz <span className="gold-text">nima</span> taklif qilamiz
          </h2>
          <p className="section-subtitle">
            Har bir xizmat yuqori sifatli mahsulotlar va tajribali ustalar
            tomonidan amalga oshiriladi
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 24,
          }}
        >
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 20,
                padding: 32,
                position: 'relative',
                overflow: 'hidden',
                transition: 'border-color 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(212,175,55,0.5)'
                e.currentTarget.style.boxShadow =
                  '0 20px 50px rgba(212,175,55,0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Corner glow */}
              <div
                style={{
                  position: 'absolute',
                  top: -60,
                  right: -60,
                  width: 140,
                  height: 140,
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, rgba(212,175,55,0.15), transparent 70%)',
                  pointerEvents: 'none',
                }}
              />

              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 16,
                  background: 'rgba(212,175,55,0.12)',
                  border: '1px solid rgba(212,175,55,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                }}
              >
                <s.icon size={28} color="var(--gold)" strokeWidth={2} />
              </div>

              <h3
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  marginBottom: 12,
                  fontFamily: 'var(--font-display)',
                }}
              >
                {s.title}
              </h3>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: 15,
                  marginBottom: 20,
                  lineHeight: 1.6,
                }}
              >
                {s.desc}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 8,
                  marginBottom: 20,
                }}
              >
                {s.features.map((f, fi) => (
                  <span
                    key={fi}
                    style={{
                      fontSize: 12,
                      padding: '5px 12px',
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border)',
                      borderRadius: 50,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {f}
                  </span>
                ))}
              </div>

              <div
                style={{
                  paddingTop: 20,
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    fontSize: 13,
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  ⏱ {s.time}
                </span>
                <a
                  href="#pricing"
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: 'var(--gold)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    transition: 'gap 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.gap = '8px')}
                  onMouseLeave={(e) => (e.currentTarget.style.gap = '4px')}
                >
                  Narxni ko'rish →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}