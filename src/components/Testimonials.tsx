'use client'

import { motion, useInView } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import Container from '@/components/Container'

const testimonials = [
  {
    name: 'Ahmed Al Mansoori',
    role: 'CEO, TechVentures Dubai',
    initials: 'AM',
    quote: 'TAIQON transformed our operations with a custom AI system that reduced processing time by 70%. Their team understood our vision from day one and delivered beyond expectations.',
    rating: 5,
    accent: '#2c8cac',
    glowColor: 'rgba(44,140,172,0.22)',
  },
  {
    name: 'Sarah Johnson',
    role: 'CTO, Fintech Innovations UAE',
    initials: 'SJ',
    quote: 'The team at TAIQON built our entire SaaS platform from scratch in just 3 months. The quality, speed, and communication were exceptional. Highly recommend for any serious tech project.',
    rating: 5,
    accent: '#4fcae4',
    glowColor: 'rgba(79,202,228,0.28)',
    featured: true,
  },
  {
    name: 'Mohammed Al Rashid',
    role: 'Director, Enterprise Solutions',
    initials: 'MR',
    quote: "We enrolled 40 of our staff in TAIQON's AI training program. The results were remarkable — our team is now confidently using AI tools to improve productivity across all departments.",
    rating: 5,
    accent: '#2c8cac',
    glowColor: 'rgba(44,140,172,0.22)',
  },
]

export default function Testimonials() {
  return (
    <section style={{
      background: 'linear-gradient(180deg, #e8f6fb 0%, #ffffff 100%)',
      padding: '96px 0', position: 'relative', overflow: 'hidden',
    }}>

      {/* Background decoration */}
      <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(44,140,172,0.07) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-80px', left: '-80px', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(26,111,138,0.06) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, opacity: 0.02, backgroundImage: 'radial-gradient(#2c8cac 1px, transparent 1px)', backgroundSize: '32px 32px', pointerEvents: 'none' }} />

      <Container className="relative z-10">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '56px' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', borderRadius: '2px' }} />
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: '#1a6f8a', textTransform: 'uppercase' }}>Client Stories</span>
            <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#2c8cac,#1a6f8a)', borderRadius: '2px' }} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,3.5vw,50px)', color: '#0A2540', lineHeight: 1.1, marginBottom: '16px' }}>
            What Our{' '}
            <span style={{ background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', color: 'transparent', display: 'inline-block' }}>
              Clients Say
            </span>
          </h2>
          <p style={{ fontSize: '16px', color: '#5A7A8A', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>
            Trusted by businesses across UAE and globally to deliver intelligent, scalable solutions.
          </p>
        </motion.div>

        {/* ── Cards Grid ── */}
        <div style={{ display: 'grid', gap: '24px', alignItems: 'stretch' }} className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.15, ease: 'easeOut' }}
              whileHover={{
                y: -8,
                boxShadow: `0 32px 72px ${t.glowColor}, 0 0 0 1px ${t.accent}44`,
                borderColor: `${t.accent}66`,
              }}
              style={{
                background: 'linear-gradient(135deg, #0D3B44 0%, #1a6f8a 100%)',
                borderRadius: '24px',
                padding: t.featured ? '44px 40px' : '36px 36px',
                position: 'relative', overflow: 'hidden',
                border: t.featured ? '1px solid rgba(79,202,228,0.3)' : '1px solid rgba(255,255,255,0.1)',
                boxShadow: t.featured
                  ? '0 32px 80px rgba(44,140,172,0.25), 0 0 0 1px rgba(79,202,228,0.15)'
                  : '0 16px 48px rgba(13,59,68,0.2)',
                transform: t.featured ? 'scale(1.03)' : 'scale(1)',
                display: 'flex', flexDirection: 'column',
                cursor: 'default',
                transition: 'border-color 0.3s ease',
              }}
            >
              {/* Featured badge */}
              {t.featured && (
                <motion.div
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{
                    position: 'absolute', top: '20px', right: '20px',
                    background: 'linear-gradient(135deg, #1a6f8a, #2c8cac)',
                    borderRadius: '20px', padding: '4px 12px',
                    fontSize: '11px', fontWeight: 700, color: 'white',
                    letterSpacing: '1px', textTransform: 'uppercase',
                  }}
                >
                  ✦ Featured
                </motion.div>
              )}

              {/* Dot grid */}
              <div style={{ position: 'absolute', inset: 0, opacity: 0.06, backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px', pointerEvents: 'none', borderRadius: '24px' }} />
              {/* Glow blob */}
              <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '200px', height: '200px', background: `radial-gradient(circle, ${t.accent}18 0%, transparent 70%)`, borderRadius: '50%', pointerEvents: 'none' }} />

              {/* ── Floating quote icon ── */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                style={{ marginBottom: '20px', position: 'relative', zIndex: 1, display: 'inline-block' }}
              >
                <Quote size={32} color={t.accent} opacity={0.7} />
              </motion.div>

              {/* ── Staggered stars ── */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 + i * 0.15 } } }}
                style={{ display: 'flex', gap: '3px', marginBottom: '16px', position: 'relative', zIndex: 1 }}
              >
                {Array.from({ length: t.rating }).map((_, j) => (
                  <motion.div
                    key={j}
                    variants={{ hidden: { opacity: 0, scale: 0.3 }, visible: { opacity: 1, scale: 1 } }}
                    transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                  >
                    <Star size={15} fill={t.accent} color={t.accent} />
                  </motion.div>
                ))}
              </motion.div>

              {/* Quote text */}
              <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.88)', lineHeight: 1.85, marginBottom: '32px', fontStyle: 'italic', position: 'relative', zIndex: 1, flexGrow: 1 }}>
                "{t.quote}"
              </p>

              {/* Divider */}
              <div style={{ width: '40px', height: '2px', background: `linear-gradient(90deg, ${t.accent}, transparent)`, marginBottom: '20px', borderRadius: '2px' }} />

              {/* ── Author with avatar pulse ── */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', position: 'relative', zIndex: 1 }}>
                <motion.div
                  whileHover={{
                    boxShadow: `0 0 0 4px ${t.accent}55, 0 4px 20px ${t.accent}44`,
                    scale: 1.08,
                  }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  style={{
                    width: '48px', height: '48px', borderRadius: '50%',
                    background: `linear-gradient(135deg, ${t.accent}40, ${t.accent}20)`,
                    border: `2px solid ${t.accent}60`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '15px', fontWeight: 800, color: '#ffffff', flexShrink: 0,
                    boxShadow: `0 4px 16px ${t.accent}30`,
                    cursor: 'default',
                  }}
                >
                  {t.initials}
                </motion.div>
                <div>
                  <div style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '15px', color: '#ffffff' }}>
                    {t.name}
                  </div>
                  <div style={{ fontSize: '12px', color: t.accent, marginTop: '2px', fontWeight: 500 }}>
                    {t.role}
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </Container>
    </section>
  )
}