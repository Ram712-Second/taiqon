'use client'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import { useState, useRef } from 'react'
import { Mail, Phone, MapPin, Send, Clock, CheckCircle2, MessageCircle, Linkedin, Twitter, Instagram, Facebook, Zap, Users, Star, ArrowRight } from 'lucide-react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

// ─── DATA ────────────────────────────────────────────────────────────────────

const serviceOptions = [
  { id: 'ai',        label: 'Software & AI Development', emoji: '🧠' },
  { id: 'product',   label: 'Product Development',        emoji: '🚀' },
  { id: 'training',  label: 'Training & Education',       emoji: '🎓' },
  { id: 'marketing', label: 'Digital Marketing',          emoji: '📈' },
  { id: 'other',     label: 'Something Else',             emoji: '💬' },
]

const trustItems = [
  { icon: Zap,          value: '< 24hrs',  label: 'Response Time' },
  { icon: Star,         value: '98%',      label: 'Client Satisfaction' },
  { icon: Users,        value: '30+',      label: 'Enterprise Clients' },
  { icon: CheckCircle2, value: '50+',      label: 'Projects Delivered' },
]

const socialLinks = [
  { icon: MessageCircle, label: 'WhatsApp',    href: 'https://wa.me/971567617499',           color: '#25D366', bg: 'rgba(37,211,102,0.1)',  border: 'rgba(37,211,102,0.3)' },
  { icon: Linkedin,      label: 'LinkedIn',    href: 'https://www.linkedin.com/company/taiqon-technologies-pvt-ltd/', color: '#0A66C2', bg: 'rgba(10,102,194,0.1)',  border: 'rgba(10,102,194,0.3)' },
  { icon: Twitter,       label: 'X / Twitter', href: 'https://twitter.com/taiqon',          color: '#1DA1F2', bg: 'rgba(29,161,242,0.1)',  border: 'rgba(29,161,242,0.3)' },
  { icon: Instagram,     label: 'Instagram',   href: 'https://www.instagram.com/taiqontech/',                        color: '#E1306C', bg: 'rgba(225,48,108,0.1)',  border: 'rgba(225,48,108,0.3)' },
  { icon: Facebook,      label: 'Facebook',   href: 'https://www.facebook.com/profile.php?id=61589397355865',       color: '#1877F2', bg: 'rgba(24,119,242,0.1)',  border: 'rgba(24,119,242,0.3)' },
]

// ─── ANIMATED SECTION WRAPPER ─────────────────────────────────────

function FadeUp({ children, delay = 0, style = {} }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: 'easeInOut' }}
      style={style}
    >
      {children}
    </motion.div>
  )
}

// ─── CLIENT COMPONENT ─────────────────────────────────────────────

export default function ContactClient() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSelectedService(null)
    }, 3500)
  }

  const inputStyle = (field: string): React.CSSProperties => ({
    width: '100%',
    padding: '13px 16px',
    borderRadius: '12px',
    border: `1px solid ${focused === field ? '#2c8cac' : '#DDE6ED'}`,
    background: focused === field ? 'rgba(44,140,172,0.04)' : '#ffffff',
    color: '#0A2540',
    fontSize: '14px',
    outline: 'none',
    transition: 'all 0.25s ease',
    boxShadow: focused === field ? '0 0 0 3px rgba(44,140,172,0.1)' : 'none',
    boxSizing: 'border-box' as const,
  })

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '1.5px',
    textTransform: 'uppercase' as const,
    color: '#7A92A3',
    marginBottom: '8px',
  }

  return (
    <main style={{ background: '#ffffff' }}>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{
        background: 'linear-gradient(135deg, #2c8cac 0%, #1a6f8a 40%, #0d5470 100%)',
        padding: '120px 0 80px', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.08, backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.06, 0.13, 0.06] }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{ position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)', width: '700px', height: '350px', background: 'radial-gradient(ellipse, rgba(255,255,255,0.1) 0%, transparent 70%)', pointerEvents: 'none' }}
        />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), #4fcae4, rgba(255,255,255,0.3), transparent)' }} />

        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.45)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: '#4fcae4', textTransform: 'uppercase' as const }}>Get In Touch</span>
              <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.45)', borderRadius: '2px' }} />
            </div>
            <h1 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(32px,5vw,62px)', lineHeight: 1.05, color: '#ffffff', marginBottom: '20px' }}>
              Let's Build Something{' '}
              <span style={{ color: '#4fcae4' }}>Together</span>
            </h1>
            <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.78)', lineHeight: 1.75, maxWidth: '500px', margin: '0 auto 36px' }}>
              Have a question or ready to start your next project? We respond within 24 hours — every time.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}
            >
              {socialLinks.map((s, i) => {
                const Icon = s.icon
                return (
                  <motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 + i * 0.08 }}
                    whileHover={{ scale: 1.08, y: -2 }} whileTap={{ scale: 0.95 }}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '7px',
                      padding: '8px 16px', borderRadius: '100px',
                      background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
                      color: '#ffffff', textDecoration: 'none', fontSize: '13px', fontWeight: 600,
                    }}
                  >
                    <Icon size={14} /> {s.label}
                  </motion.a>
                )
              })}
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* ── TRUST STRIP ── */}
      <section style={{ background: '#e8f6fb', borderBottom: '1px solid #b3dded', padding: '28px 0' }}>
        <Container>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0', flexWrap: 'wrap' }}>
            {trustItems.map((item, i) => {
              const Icon = item.icon
              return (
                <FadeUp key={item.label} delay={i * 0.08}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '12px', padding: '0 36px',
                    borderRight: i < trustItems.length - 1 ? '1px solid #b3dded' : 'none',
                  }}>
                    <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'white', border: '1px solid #b3dded', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={17} color="#2c8cac" />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: '20px', color: '#2c8cac', lineHeight: 1 }}>{item.value}</div>
                      <div style={{ fontSize: '11px', color: '#3D5A6B', fontWeight: 600, letterSpacing: '0.5px', marginTop: '2px' }}>{item.label}</div>
                    </div>
                  </div>
                </FadeUp>
              )
            })}
          </div>
        </Container>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section style={{ background: '#ffffff', padding: '80px 0' }}>
        <Container>
          <div style={{ display: 'grid', gap: '64px', alignItems: 'start' }}
            className="grid-cols-1 lg:grid-cols-2">

            {/* ── LEFT: Form ── */}
            <FadeUp delay={0.1}>
              <div style={{ background: 'white', borderRadius: '24px', padding: '40px', border: '1px solid #DDE6ED', position: 'relative', overflow: 'hidden', boxShadow: '0 8px 32px rgba(44,140,172,0.10)' }}>
                <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '280px', height: '280px', background: 'radial-gradient(circle, rgba(44,140,172,0.07) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', inset: 0, opacity: 0.02, backgroundImage: 'radial-gradient(#2c8cac 1px, transparent 1px)', backgroundSize: '24px 24px', pointerEvents: 'none' }} />

                <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: '24px', color: '#0A2540', marginBottom: '6px', position: 'relative' }}>
                  Send Us a Message
                </h2>
                <p style={{ fontSize: '13px', color: '#7A92A3', marginBottom: '28px', position: 'relative' }}>
                  We'll respond within 24 hours on business days.
                </p>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      style={{ background: 'rgba(44,140,172,0.08)', border: '1px solid rgba(44,140,172,0.25)', borderRadius: '20px', padding: '48px 32px', textAlign: 'center' }}
                    >
                      <motion.div
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                        style={{ fontSize: '52px', marginBottom: '16px' }}
                      >✅</motion.div>
                      <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '22px', color: '#2c8cac', marginBottom: '10px' }}>Message Sent!</h3>
                      <p style={{ color: '#3D5A6B', fontSize: '14px', lineHeight: 1.7 }}>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      style={{ display: 'flex', flexDirection: 'column' as const, gap: '20px', position: 'relative' }}
                    >
                      {/* Service Interest Selector */}
                      <div>
                        <label style={labelStyle}>I'm interested in *</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {serviceOptions.map((opt, i) => (
                            <motion.button
                              key={opt.id} type="button"
                              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.05 }}
                              onClick={() => setSelectedService(opt.id)}
                              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                              style={{
                                padding: '10px 14px', borderRadius: '11px',
                                border: `1px solid ${selectedService === opt.id ? '#2c8cac' : '#DDE6ED'}`,
                                background: selectedService === opt.id ? 'rgba(44,140,172,0.08)' : 'white',
                                color: selectedService === opt.id ? '#2c8cac' : '#3D5A6B',
                                fontSize: '12.5px', fontWeight: selectedService === opt.id ? 700 : 500,
                                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '7px',
                                textAlign: 'left' as const, transition: 'all 0.2s ease',
                                boxShadow: selectedService === opt.id ? '0 0 0 3px rgba(44,140,172,0.1)' : 'none',
                                gridColumn: opt.id === 'other' ? 'span 2' : 'span 1',
                              }}
                            >
                              <span>{opt.emoji}</span> {opt.label}
                              {selectedService === opt.id && <CheckCircle2 size={13} color="#2c8cac" style={{ marginLeft: 'auto' }} />}
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      {/* Name + Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label style={labelStyle}>Name *</label>
                          <input type="text" required placeholder="Your name"
                            style={inputStyle('name')} value={formData.name}
                            onFocus={() => setFocused('name')} onBlur={() => setFocused(null)}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>
                        <div>
                          <label style={labelStyle}>Email *</label>
                          <input type="email" required placeholder="your@email.com"
                            style={inputStyle('email')} value={formData.email}
                            onFocus={() => setFocused('email')} onBlur={() => setFocused(null)}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                          />
                        </div>
                      </div>

                      {/* Subject */}
                      <div>
                        <label style={labelStyle}>Subject *</label>
                        <input type="text" required placeholder="How can we help?"
                          style={inputStyle('subject')} value={formData.subject}
                          onFocus={() => setFocused('subject')} onBlur={() => setFocused(null)}
                          onChange={e => setFormData({ ...formData, subject: e.target.value })}
                        />
                      </div>

                      {/* Message */}
                      <div>
                        <label style={labelStyle}>Message *</label>
                        <textarea required rows={5} placeholder="Tell us about your project or question..."
                          style={{ ...inputStyle('message'), resize: 'none' as const }}
                          value={formData.message}
                          onFocus={() => setFocused('message')} onBlur={() => setFocused(null)}
                          onChange={e => setFormData({ ...formData, message: e.target.value })}
                        />
                      </div>

                      {/* Submit */}
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02, boxShadow: '0 14px 44px rgba(44,140,172,0.45)' }}
                        whileTap={{ scale: 0.98 }}
                        style={{
                          width: '100%', padding: '15px 32px',
                          background: 'linear-gradient(135deg, #1a6f8a, #2c8cac)',
                          color: 'white', fontWeight: 700, fontSize: '15px',
                          borderRadius: '12px', border: 'none', cursor: 'pointer',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                          boxShadow: '0 8px 32px rgba(44,140,172,0.30)',
                          fontFamily: 'var(--font-exo2)',
                        }}
                      >
                        <Send size={17} /> Send Message
                      </motion.button>

                      <p style={{ fontSize: '11.5px', color: '#7A92A3', textAlign: 'center' as const, lineHeight: 1.6 }}>
                        🔒 Your information is kept private and never shared with third parties.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </FadeUp>

            {/* ── RIGHT: Contact Info ── */}
            <div>
              <FadeUp>
                <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: '28px', color: '#0A2540', marginBottom: '8px' }}>
                  Contact Information
                </h2>
                <p style={{ color: '#3D5A6B', fontSize: '14px', lineHeight: 1.7, marginBottom: '32px' }}>
                  Reach us directly or fill in the form — we'll get back to you within 24 hours.
                </p>
              </FadeUp>

              {/* Contact details */}
              <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '16px', marginBottom: '32px' }}>
                {[
                  { icon: Mail,   label: 'Email',   value: 'info@taiqontech.com', href: 'mailto:info@taiqontech.com', delay: 0.05 },
                  { icon: Phone,  label: 'Phone',   value: '+971 56 761 7499',  href: 'tel:+971567617499',       delay: 0.12 },
                  { icon: MapPin, label: 'Address', value: 'Dubai, UAE',       href: undefined,                delay: 0.19 },
                ].map(({ icon: Icon, label, value, href, delay }) => (
                  <FadeUp key={label} delay={delay}>
                    <motion.div whileHover={{ x: 4 }}
                      style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 20px', borderRadius: '16px', border: '1px solid #DDE6ED', background: 'white', boxShadow: '0 2px 8px rgba(44,140,172,0.05)' }}
                    >
                      <div style={{ width: '46px', height: '46px', borderRadius: '13px', flexShrink: 0, background: 'linear-gradient(135deg, rgba(44,140,172,0.1), rgba(44,140,172,0.2))', border: '1px solid rgba(44,140,172,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon size={20} color="#1a6f8a" />
                      </div>
                      <div>
                        <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase' as const, color: '#7A92A3', marginBottom: '2px' }}>{label}</div>
                        {href ? (
                          <a href={href} style={{ fontSize: '15px', fontWeight: 600, color: '#0A2540', textDecoration: 'none' }}
                            onMouseEnter={e => (e.currentTarget.style.color = '#2c8cac')}
                            onMouseLeave={e => (e.currentTarget.style.color = '#0A2540')}
                          >{value}</a>
                        ) : (
                          <span style={{ fontSize: '15px', fontWeight: 600, color: '#0A2540' }}>{value}</span>
                        )}
                      </div>
                    </motion.div>
                  </FadeUp>
                ))}
              </div>

              {/* Business Hours */}
              <FadeUp delay={0.25}>
                <div style={{ background: 'linear-gradient(135deg, #e8f6fb, #d0ecf5)', borderRadius: '20px', padding: '28px', border: '1px solid #b3dded', position: 'relative', overflow: 'hidden', marginBottom: '28px' }}>
                  <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '160px', height: '160px', background: 'radial-gradient(circle, rgba(44,140,172,0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(44,140,172,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Clock size={16} color="#1a6f8a" />
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '16px', color: '#0A2540' }}>Business Hours</h3>
                  </div>
                  {[
                    { day: 'Monday – Friday', time: '9:00 AM – 6:00 PM',  open: true  },
                    { day: 'Saturday',        time: '10:00 AM – 4:00 PM', open: true  },
                    { day: 'Sunday',          time: 'Closed',             open: false },
                  ].map(({ day, time, open }) => (
                    <div key={day} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: day !== 'Sunday' ? '1px solid rgba(44,140,172,0.1)' : 'none' }}>
                      <span style={{ fontSize: '13px', color: '#3D5A6B' }}>{day}</span>
                      <span style={{ fontSize: '13px', fontWeight: 700, color: open ? '#1a6f8a' : '#7A92A3' }}>{time}</span>
                    </div>
                  ))}
                </div>
              </FadeUp>

              {/* Social Links */}
              <FadeUp delay={0.3}>
                <div>
                  <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase' as const, color: '#7A92A3', marginBottom: '14px' }}>Connect With Us</p>
                  <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '10px' }}>
                    {socialLinks.map((s) => {
                      const Icon = s.icon
                      return (
                        <motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                          whileHover={{ x: 4, boxShadow: `0 4px 16px ${s.color}22` }}
                          whileTap={{ scale: 0.97 }}
                          style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '12px 18px', borderRadius: '14px', background: s.bg, border: `1px solid ${s.border}`, textDecoration: 'none', transition: 'all 0.25s ease' }}
                        >
                          <div style={{ width: '34px', height: '34px', borderRadius: '9px', background: 'white', border: `1px solid ${s.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <Icon size={16} color={s.color} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '13px', fontWeight: 700, color: '#0A2540' }}>{s.label}</div>
                            <div style={{ fontSize: '11px', color: '#7A92A3' }}>@taiqon</div>
                          </div>
                          <ArrowRight size={14} color="#7A92A3" />
                        </motion.a>
                      )
                    })}
                  </div>
                </div>
              </FadeUp>
            </div>

          </div>
        </Container>
      </section>

      <div style={{ height: '40px', background: 'linear-gradient(90deg, #1a6f8a, #2c8cac, #4fcae4, #2c8cac, #1a6f8a)' }} />
      <Footer />
    </main>
  )
}