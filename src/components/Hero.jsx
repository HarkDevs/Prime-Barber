import { motion } from 'framer-motion'
import { Scissors, Star, Clock, Award, ChevronRight, Sparkles } from 'lucide-react'

const stats = [
  { icon: Award, value: '12+', label: 'Yillik tajriba' },
  { icon: Star, value: '4.9', label: 'Mijozlar reytingi' },
  { icon: Clock, value: '24/7', label: 'Onlayn buyurtma' },
  { icon: Scissors, value: '10K+', label: 'Baxtli mijozlar' },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
}

export default function Hero({ onOrder }) {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 120,
        paddingBottom: 80,
      }}
    >
      {/* Background decor */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(212,175,55,0.12), transparent 70%), radial-gradient(ellipse 60% 50% at 100% 100%, rgba(212,175,55,0.08), transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '15%',
          right: '-10%',
          width: 500,
          height: 500,
          background:
            'radial-gradient(circle, rgba(212,175,55,0.15), transparent 65%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          animation: 'float 8s ease-in-out infinite',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '-10%',
          width: 400,
          height: 400,
          background:
            'radial-gradient(circle, rgba(212,175,55,0.1), transparent 65%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          animation: 'float 10s ease-in-out infinite reverse',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 1fr)',
            gap: 60,
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Left content */}
          <div>
            <motion.div variants={item}>
              <span className="section-tag">
                <Sparkles
                  size={13}
                  style={{ verticalAlign: 'middle', marginRight: 6 }}
                />
                Premium Sartaroshxona
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(40px, 6.5vw, 82px)',
                fontWeight: 800,
                lineHeight: 1.02,
                letterSpacing: '-2px',
                marginBottom: 24,
              }}
            >
              Sizning{' '}
              <span
                style={{
                  background:
                    'linear-gradient(135deg, #d4af37 0%, #e8c668 50%, #a8861f 100%)',
                  backgroundSize: '200% auto',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  animation: 'gradient-move 4s ease infinite',
                }}
              >
                uslubingiz
              </span>
              <br />
              bizning ishimiz
            </motion.h1>

            <motion.p
              variants={item}
              style={{
                fontSize: 19,
                color: 'var(--text-secondary)',
                maxWidth: 560,
                marginBottom: 40,
                lineHeight: 1.65,
              }}
            >
              PrimeBarber — shunchaki sartaroshxona emas, bu sizning
              qiyofangizni mukammal darajaga ko'taradigan professional jamoa.
              Zamonaviy uslublar, sifatli xizmat va individual yondashuv.
            </motion.p>

            <motion.div
              variants={item}
              style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}
            >
              <button
                onClick={onOrder}
                className="btn btn-gold btn-lg"
                style={{ animation: 'pulse-gold 2.5s infinite' }}
              >
                <Scissors size={18} />
                Buyurtma berish
                <ChevronRight size={18} />
              </button>
              <a href="#services" className="btn btn-outline btn-lg">
                Xizmatlarni ko'rish
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={item}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 24,
                marginTop: 64,
                paddingTop: 32,
                borderTop: '1px solid var(--border)',
              }}
              className="hero-stats"
            >
              {stats.map((s, i) => (
                <div key={i}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 6,
                    }}
                  >
                    <s.icon size={16} color="var(--gold)" />
                    <span
                      style={{
                        fontSize: 24,
                        fontWeight: 800,
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      {s.value}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: 'var(--text-muted)',
                      letterSpacing: 0.5,
                      textTransform: 'uppercase',
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right visual */}
          <motion.div
            variants={item}
            style={{ position: 'relative' }}
            className="hero-visual"
          >
            <div
              style={{
                position: 'relative',
                aspectRatio: '4/5',
                borderRadius: 32,
                overflow: 'hidden',
                border: '1px solid rgba(212,175,55,0.3)',
                boxShadow: '0 40px 100px rgba(0,0,0,0.6)',
                background:
                  'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=900&auto=format&fit=crop&q=80"
                alt="Barber at work"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: 0.85,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.85) 100%)',
                }}
              />
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                style={{
                  position: 'absolute',
                  bottom: 24,
                  left: 24,
                  right: 24,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '14px 18px',
                  background: 'rgba(10,10,10,0.7)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(212,175,55,0.3)',
                  borderRadius: 14,
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    background:
                      'linear-gradient(135deg, #d4af37, #a8861f)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Star size={20} color="#000" fill="#000" />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>
                    4.9 / 5.0 reyting
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    2000+ mijozlar sharhi
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .hero-visual { max-width: 480px; margin: 0 auto; }
          .hero-stats { grid-template-columns: repeat(2, 1fr) !important; gap: 20px !important; }
        }
      `}</style>
    </section>
  )
}