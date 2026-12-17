import { Scissors, Phone, Mail, MapPin, Instagram, Send, Facebook } from 'lucide-react'

const quickLinks = [
  { label: 'Asosiy', href: '#home' },
  { label: 'Xizmatlar', href: '#services' },
  { label: 'Narxlar', href: '#pricing' },
  { label: 'Biz haqimizda', href: '#about' },
  { label: "Bog'lanish", href: '#contact' },
]

const services = [
  'Soch olish',
  'Soqol shakllantirish',
  'Premium kompleks',
  'Bolalar soch olish',
  'Yuz parvarishi',
  'VIP xizmat',
]

export default function Footer() {
  const handleClick = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 70
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <footer
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border)',
        padding: '70px 0 30px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1.5fr',
            gap: 40,
            marginBottom: 50,
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #d4af37, #a8861f)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Scissors size={22} color="#000" strokeWidth={2.5} />
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: '-0.5px',
                }}
              >
                Prime<span className="gold-text">Barber</span>
              </div>
            </div>
            <p
              style={{
                fontSize: 14,
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                marginBottom: 24,
                maxWidth: 320,
              }}
            >
              Premium darajadagi sartaroshlik xizmatlari. Sizning uslubingiz —
              bizning ishimiz.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { Icon: Instagram, href: '#' },
                { Icon: Send, href: '#' },
                { Icon: Facebook, href: '#' },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-secondary)',
                    transition: 'all 0.25s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--gold)'
                    e.currentTarget.style.color = '#000'
                    e.currentTarget.style.borderColor = 'var(--gold)'
                    e.currentTarget.style.transform = 'translateY(-3px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--bg-card)'
                    e.currentTarget.style.color = 'var(--text-secondary)'
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4
              style={{
                fontSize: 15,
                fontWeight: 700,
                marginBottom: 18,
                letterSpacing: 0.5,
              }}
            >
              Tezkor havolalar
            </h4>
            <ul
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {quickLinks.map((l, i) => (
                <li key={i}>
                  <a
                    href={l.href}
                    onClick={(e) => handleClick(e, l.href)}
                    style={{
                      fontSize: 14,
                      color: 'var(--text-secondary)',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = 'var(--gold)')
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = 'var(--text-secondary)')
                    }
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              style={{
                fontSize: 15,
                fontWeight: 700,
                marginBottom: 18,
                letterSpacing: 0.5,
              }}
            >
              Xizmatlar
            </h4>
            <ul
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {services.map((s, i) => (
                <li
                  key={i}
                  style={{
                    fontSize: 14,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              style={{
                fontSize: 15,
                fontWeight: 700,
                marginBottom: 18,
                letterSpacing: 0.5,
              }}
            >
              Aloqa
            </h4>
            <ul
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <li
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                  fontSize: 14,
                  color: 'var(--text-secondary)',
                }}
              >
                <Phone
                  size={16}
                  color="var(--gold)"
                  style={{ marginTop: 3, flexShrink: 0 }}
                />
                <a
                  href="tel:+998999999999"
                  style={{ transition: 'color 0.2s' }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = 'var(--gold)')
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = 'var(--text-secondary)')
                  }
                >
                  +998 99 999 99 99
                </a>
              </li>
              <li
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                  fontSize: 14,
                  color: 'var(--text-secondary)',
                  wordBreak: 'break-all',
                }}
              >
                <Mail
                  size={16}
                  color="var(--gold)"
                  style={{ marginTop: 3, flexShrink: 0 }}
                />
                <a
                  href="mailto:alisherovmuhammadali669@gmail.com"
                  style={{ transition: 'color 0.2s' }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = 'var(--gold)')
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = 'var(--text-secondary)')
                  }
                >
                  alisherovmuhammadali669@gmail.com
                </a>
              </li>
              <li
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                  fontSize: 14,
                  color: 'var(--text-secondary)',
                }}
              >
                <MapPin
                  size={16}
                  color="var(--gold)"
                  style={{ marginTop: 3, flexShrink: 0 }}
                />
                Sebzor dahasi, 4
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingTop: 28,
            borderTop: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <div
            style={{
              fontSize: 13,
              color: 'var(--text-muted)',
            }}
          >
            © {new Date().getFullYear()} PrimeBarber. Barcha huquqlar
            himoyalangan.
          </div>
          <div
            style={{
              display: 'flex',
              gap: 20,
              fontSize: 13,
              color: 'var(--text-muted)',
            }}
          >
            <a
              href="/admin"
              style={{ transition: 'color 0.2s' }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = 'var(--gold)')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = 'var(--text-muted)')
              }
            >
              Admin panel
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
        }
        @media (max-width: 560px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}