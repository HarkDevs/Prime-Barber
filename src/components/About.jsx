import { motion } from 'framer-motion'
import { Award, Users, Clock, Heart, Target, Shield, Zap, Star } from 'lucide-react'

const values = [
  {
    icon: Award,
    title: 'Sifat kafolati',
    desc: "Har bir xizmat yuqori darajadagi sifat standartlariga muvofiq bajariladi. Natijadan 100% qoniqasiz.",
  },
  {
    icon: Users,
    title: 'Tajribali jamoa',
    desc: "Har bir usta kamida 5 yillik tajribaga ega. Doimiy malaka oshirish va yangi trendlarni o'rganish.",
  },
  {
    icon: Clock,
    title: 'Vaqtni qadrlash',
    desc: "Onlayn buyurtma tizimi orqali navbatsiz xizmat. Belgilangan vaqtda aniq qabul qilamiz.",
  },
  {
    icon: Heart,
    title: 'Individual yondashuv',
    desc: "Har bir mijozning yuz tuzilishi, soch turi va uslubiga mos individual yechim taklif qilamiz.",
  },
]

const team = [
  {
    name: 'Muhammadali Alisherov',
    role: 'Bosh sartarosh',
    exp: '12 yil tajriba',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Jasur Karimov',
    role: 'Katta usta',
    exp: '8 yil tajriba',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Bobur Toshmatov',
    role: 'Soqol ustasi',
    exp: '6 yil tajriba',
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=80',
  },
]

const timeline = [
  { year: '2012', title: 'Tashkil topish', desc: "PrimeBarber birinchi eshiklarini ochdi" },
  { year: '2016', title: 'Kengayish', desc: "Ikkinchi filial va 5 ta yangi usta" },
  { year: '2020', title: 'Onlayn tizim', desc: "To'liq raqamlashtirilgan buyurtma tizimi" },
  { year: '2024', title: 'Premium daraja', desc: "Yangi zamonaviy uskunalar va VIP xona" },
]

export default function About() {
  return (
    <section
      id="about"
      className="section"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="container">
        {/* Intro */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
            gap: 64,
            alignItems: 'center',
            marginBottom: 110,
          }}
          className="about-grid"
        >
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            style={{ position: 'relative' }}
          >
            <div
              style={{
                aspectRatio: '4/5',
                borderRadius: 28,
                overflow: 'hidden',
                border: '1px solid rgba(212,175,55,0.3)',
                boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=900&auto=format&fit=crop&q=80"
                alt="PrimeBarber interior"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>
            {/* Floating stat */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              style={{
                position: 'absolute',
                bottom: -24,
                right: -24,
                background:
                  'linear-gradient(135deg, #d4af37, #a8861f)',
                borderRadius: 20,
                padding: '24px 28px',
                color: '#000',
                boxShadow: '0 20px 50px rgba(212,175,55,0.4)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 40,
                  fontWeight: 900,
                  lineHeight: 1,
                }}
              >
                12+
              </div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                  marginTop: 4,
                }}
              >
                Yillik tajriba
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-tag">Biz haqimizda</span>
            <h2
              className="section-title"
              style={{ marginBottom: 24 }}
            >
              PrimeBarber —{' '}
              <span className="gold-text">san'at</span> va uslub
            </h2>
            <p
              style={{
                fontSize: 17,
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                marginBottom: 20,
              }}
            >
              Biz 2012-yildan buyon mijozlarimizga premium darajadagi
              sartaroshlik xizmatlarini taqdim etib kelmoqdamiz. Bizning
              maqsadimiz — har bir mijoz o'zini ishonchli va chiroyli
              his qilishi.
            </p>
            <p
              style={{
                fontSize: 17,
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                marginBottom: 32,
              }}
            >
              PrimeBarber shunchaki sartaroshxona emas — bu uslub, san'at va
              sifat uyg'unligi. Biz zamonaviy uskunalar, yuqori sifatli
              mahsulotlar va tajribali ustalar bilan ishlaymiz.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 20,
              }}
            >
              {[
                { icon: Target, label: 'Aniq natija' },
                { icon: Shield, label: 'Xavfsiz xizmat' },
                { icon: Zap, label: 'Tez va samarali' },
                { icon: Star, label: 'Premium sifat' },
              ].map((f, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '14px 18px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: 14,
                  }}
                >
                  <f.icon size={20} color="var(--gold)" />
                  <span style={{ fontSize: 14, fontWeight: 600 }}>
                    {f.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <span className="section-tag">Qadriyatlarimiz</span>
          <h2 className="section-title">
            Nega <span className="gold-text">bizni</span> tanlashadi
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 24,
            marginBottom: 110,
          }}
        >
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 20,
                padding: 28,
                transition: 'border-color 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(212,175,55,0.4)'
                e.currentTarget.style.boxShadow =
                  '0 16px 40px rgba(212,175,55,0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: 'rgba(212,175,55,0.12)',
                  border: '1px solid rgba(212,175,55,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 18,
                }}
              >
                <v.icon size={26} color="var(--gold)" />
              </div>
              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  marginBottom: 10,
                }}
              >
                {v.title}
              </h3>
              <p
                style={{
                  fontSize: 14,
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                }}
              >
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <span className="section-tag">Jamoamiz</span>
          <h2 className="section-title">
            Ustalarimiz bilan{' '}
            <span className="gold-text">tanishing</span>
          </h2>
          <p className="section-subtitle">
            Har bir usta o'z sohasining professional mutaxassisi
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 28,
            marginBottom: 110,
          }}
        >
          {team.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 20,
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
              <div
                style={{
                  aspectRatio: '1/1',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <img
                  src={m.img}
                  alt={m.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s',
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = 'scale(1.08)')
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = 'scale(1)')
                  }
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.85) 100%)',
                  }}
                />
              </div>
              <div style={{ padding: 22 }}>
                <h3
                  style={{
                    fontSize: 19,
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  {m.name}
                </h3>
                <div
                  style={{
                    fontSize: 14,
                    color: 'var(--gold)',
                    fontWeight: 600,
                    marginBottom: 4,
                  }}
                >
                  {m.role}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: 'var(--text-muted)',
                  }}
                >
                  ⏱ {m.exp}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <span className="section-tag">Tariximiz</span>
          <h2 className="section-title">
            Yillar davomida{' '}
            <span className="gold-text">rivojlanish</span>
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 24,
            position: 'relative',
          }}
        >
          {timeline.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 20,
                padding: 28,
                position: 'relative',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 40,
                  fontWeight: 900,
                  color: 'var(--gold)',
                  lineHeight: 1,
                  marginBottom: 12,
                }}
              >
                {t.year}
              </div>
              <h3
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  marginBottom: 8,
                }}
              >
                {t.title}
              </h3>
              <p
                style={{
                  fontSize: 13,
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5,
                }}
              >
                {t.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  )
}