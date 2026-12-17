import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Crown, Scissors, Slice, Sparkles, Brush, Droplet, Star } from 'lucide-react'

const plans = [
  {
    id: 'basic',
    name: 'Asosiy',
    tagline: 'Tez va sifatli',
    price: 50000,
    icon: Scissors,
    popular: false,
    color: '#6b6b6b',
    services: [
      'Klassik soch olish',
      'Yuz va bo\'yin shakllantirish',
      'Sochni yuvish va fen',
      '30 daqiqa xizmat',
    ],
  },
  {
    id: 'standard',
    name: 'Standart',
    tagline: 'Eng ommabop tanlov',
    price: 90000,
    icon: Slice,
    popular: true,
    color: '#d4af37',
    services: [
      'Soch olish (premium)',
      'Soqol shakllantirish',
      'Issiq sochiq massaji',
      'Yuz niqobi',
      '50 daqiqa xizmat',
      'Choy/kofe bepul',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'To\'liq transformatsiya',
    price: 150000,
    icon: Crown,
    popular: false,
    color: '#e8c668',
    services: [
      'Soch olish (premium)',
      'Soqol shakllantirish',
      'Yuz parvarishi (chuqur)',
      'Issiq sochiq + massaj',
      'Ko\'rinish bo\'yicha maslahat',
      '80 daqiqa xizmat',
      'Premium ichimlik',
    ],
  },
]

const singleServices = [
  { icon: Scissors, name: 'Soch olish', price: 40000, time: '30 min' },
  { icon: Slice, name: 'Soqol shakllantirish', price: 35000, time: '25 min' },
  { icon: Sparkles, name: 'Soch + soqol', price: 70000, time: '50 min' },
  { icon: Brush, name: 'Bolalar soch olish', price: 30000, time: '25 min' },
  { icon: Droplet, name: 'Yuz parvarishi', price: 45000, time: '40 min' },
  { icon: Star, name: 'VIP kompleks', price: 200000, time: '90 min' },
]

const formatPrice = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

export default function Pricing({ onOrder }) {
  const [hoveredPlan, setHoveredPlan] = useState(null)

  return (
    <section id="pricing" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <span className="section-tag">Narxlar</span>
          <h2 className="section-title">
            Shaffof va <span className="gold-text">qulay</span> narxlar
          </h2>
          <p className="section-subtitle">
            Yashirin to'lovlarsiz. Siz tanlagan xizmat uchun aniq narx
          </p>
        </motion.div>

        {/* Package plans */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 28,
            marginBottom: 90,
          }}
          className="plans-grid"
        >
          {plans.map((plan, i) => {
            const Icon = plan.icon
            const isPopular = plan.popular
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                onMouseEnter={() => setHoveredPlan(plan.id)}
                onMouseLeave={() => setHoveredPlan(null)}
                style={{
                  background: isPopular
                    ? 'linear-gradient(180deg, rgba(212,175,55,0.08), var(--bg-card))'
                    : 'var(--bg-card)',
                  border: isPopular
                    ? '1.5px solid var(--gold)'
                    : '1px solid var(--border)',
                  borderRadius: 24,
                  padding: 36,
                  position: 'relative',
                  transform:
                    isPopular || hoveredPlan === plan.id
                      ? 'translateY(-8px)'
                      : 'translateY(0)',
                  transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: isPopular
                    ? '0 20px 60px rgba(212,175,55,0.25)'
                    : hoveredPlan === plan.id
                    ? '0 20px 50px rgba(0,0,0,0.4)'
                    : 'none',
                }}
              >
                {isPopular && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -14,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      padding: '6px 18px',
                      background:
                        'linear-gradient(135deg, #d4af37, #a8861f)',
                      color: '#000',
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: 1,
                      borderRadius: 50,
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap',
                      boxShadow: '0 4px 20px rgba(212,175,55,0.5)',
                    }}
                  >
                    ⭐ Eng ommabop
                  </div>
                )}

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    marginBottom: 20,
                  }}
                >
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      background: isPopular
                        ? 'linear-gradient(135deg, #d4af37, #a8861f)'
                        : 'rgba(212,175,55,0.1)',
                      border: isPopular
                        ? 'none'
                        : '1px solid rgba(212,175,55,0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon
                      size={24}
                      color={isPopular ? '#000' : '#d4af37'}
                      strokeWidth={2.2}
                    />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 26,
                        fontWeight: 700,
                      }}
                    >
                      {plan.name}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: 'var(--text-muted)',
                      }}
                    >
                      {plan.tagline}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    padding: '22px 0',
                    marginBottom: 24,
                    borderTop: '1px solid var(--border)',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: 6,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 48,
                        fontWeight: 800,
                        color: isPopular ? 'var(--gold)' : 'var(--text-primary)',
                        lineHeight: 1,
                      }}
                    >
                      {formatPrice(plan.price)}
                    </span>
                    <span
                      style={{
                        fontSize: 15,
                        color: 'var(--text-muted)',
                      }}
                    >
                      so'm
                    </span>
                  </div>
                </div>

                <ul
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 14,
                    marginBottom: 32,
                  }}
                >
                  {plan.services.map((s, si) => (
                    <li
                      key={si}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 10,
                        fontSize: 14,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <div
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: '50%',
                          background: isPopular
                            ? 'rgba(212,175,55,0.2)'
                            : 'rgba(212,175,55,0.1)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          marginTop: 1,
                        }}
                      >
                        <Check size={12} color="var(--gold)" strokeWidth={3} />
                      </div>
                      {s}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onOrder(plan)}
                  className={
                    isPopular ? 'btn btn-gold' : 'btn btn-outline'
                  }
                  style={{ width: '100%' }}
                >
                  <Scissors size={16} />
                  Buyurtma berish
                </button>
              </motion.div>
            )
          })}
        </div>

        {/* Single services table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(24px, 3vw, 36px)',
                fontWeight: 700,
                marginBottom: 12,
              }}
            >
              Alohida <span className="gold-text">xizmatlar</span>
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>
              Faqat kerakli xizmatni tanlang
            </p>
          </div>

          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 24,
              overflow: 'hidden',
            }}
          >
            {singleServices.map((s, i) => (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr auto auto auto',
                  alignItems: 'center',
                  gap: 20,
                  padding: '20px 28px',
                  borderBottom:
                    i < singleServices.length - 1
                      ? '1px solid var(--border)'
                      : 'none',
                  transition: 'background 0.25s',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background =
                    'rgba(212,175,55,0.05)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = 'transparent')
                }
                className="service-row"
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: 'rgba(212,175,55,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <s.icon size={20} color="var(--gold)" />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>
                    {s.name}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: 'var(--text-muted)',
                      marginTop: 2,
                    }}
                  >
                    ⏱ {s.time}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 20,
                    fontWeight: 700,
                    color: 'var(--gold)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {formatPrice(s.price)} so'm
                </div>
                <div className="row-spacer" />
                <button
                  onClick={() =>
                    onOrder({
                      name: 'Alohida xizmat',
                      price: s.price,
                      services: [s.name],
                      custom: true,
                    })
                  }
                  className="btn btn-ghost btn-sm"
                >
                  Buyurtma
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .service-row {
            grid-template-columns: auto 1fr !important;
            gap: 12px !important;
          }
          .service-row > div:nth-child(3) {
            grid-column: 1 / -1;
            text-align: right;
          }
          .service-row > button {
            grid-column: 1 / -1;
            width: 100%;
          }
          .row-spacer { display: none !important; }
        }
      `}</style>
    </section>
  )
}