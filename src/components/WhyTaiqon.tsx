'use client'

import { motion } from 'framer-motion'
import { Zap, Shield, Globe, Brain, Clock, Star } from 'lucide-react'
import Container from '@/components/Container'

const edges = [
  { icon: Brain,  title: 'AI-First DNA',           desc: 'Every solution we build starts with intelligence at its core — not as an afterthought, but as the foundation.'  },
  { icon: Globe,  title: 'Dubai HQ, Global Reach',  desc: "Based in the UAE's innovation capital, we serve clients across the Middle East, Asia, and beyond."             },
  { icon: Zap,    title: 'Speed to Market',          desc: 'We move fast without breaking things. Agile delivery, rapid prototyping, and MVP launches in weeks.'           },
  { icon: Shield, title: 'Enterprise Grade',         desc: 'Scalable, secure, and built to last. Our systems handle growth from startup to enterprise effortlessly.'       },
  { icon: Clock,  title: 'End-to-End Partner',       desc: 'From strategy and design to deployment and support — we own the full journey with you.'                       },
  { icon: Star,   title: '360° Digital Solutions',   desc: 'Software, products, training, marketing — all under one roof so your stack stays coherent.'                   },
]

export default function WhyTaiqon() {
  return (
    <section style={{
      background: 'linear-gradient(135deg, #2c8cac 0%, #1a6f8a 100%)',
      padding: '96px 0', position: 'relative', overflow: 'hidden',
    }}>
      {/* Top accent line */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), #4fcae4, rgba(255,255,255,0.3), transparent)' }} />
      {/* Bottom accent line */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), #4fcae4, rgba(255,255,255,0.3), transparent)' }} />
      {/* Glow center */}
      <div style={{ position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)', width: '800px', height: '400px', background: 'radial-gradient(ellipse, rgba(255,255,255,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
      {/* Dot grid */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.07, backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />

      <Container className="relative z-10">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.5)', borderRadius: '2px' }} />
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: 'rgba(255,255,255,0.85)', textTransform: 'uppercase' }}>The TAIQON Edge</span>
            <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.5)', borderRadius: '2px' }} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,3.5vw,50px)', color: '#ffffff', lineHeight: 1.1, marginBottom: '16px' }}>
            Why Companies Choose{' '}
            <span style={{ color: '#4fcae4' }}>TAIQON</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '16px', lineHeight: 1.7, maxWidth: '520px', margin: '0 auto' }}>
            We don't just deliver projects — we build partnerships that transform how businesses operate and compete.
          </p>
        </motion.div>

        {/* ── Grid ── */}
        <div style={{ display: 'grid', gap: '20px' }} className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {edges.map((edge, i) => {
            const Icon = edge.icon
            return (
              <motion.div key={edge.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{
                  y: -8,
                  background: 'rgba(255,255,255,0.16)',
                  borderColor: 'rgba(79,202,228,0.5)',
                  boxShadow: '0 24px 56px rgba(0,0,0,0.2), 0 0 0 1px rgba(79,202,228,0.2)',
                }}
                style={{
                  background: 'rgba(255,255,255,0.10)',
                  border: '1px solid rgba(255,255,255,0.18)',
                  borderRadius: '20px', padding: '32px',
                  position: 'relative', overflow: 'hidden',
                  transition: 'background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease',
                  cursor: 'default',
                }}
              >
                {/* Per-card top glow */}
                <div style={{
                  position: 'absolute', top: '-30px', right: '-30px',
                  width: '120px', height: '120px',
                  background: 'radial-gradient(circle, rgba(79,202,228,0.12) 0%, transparent 70%)',
                  borderRadius: '50%', pointerEvents: 'none',
                }} />

                {/* Icon with spring bounce */}
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.15 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 12 }}
                  style={{
                    width: '52px', height: '52px', borderRadius: '14px',
                    background: 'rgba(255,255,255,0.15)',
                    border: '1px solid rgba(255,255,255,0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: '20px',
                  }}>
                  <Icon size={24} color="#4fcae4" />
                </motion.div>

                <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '18px', color: '#ffffff', marginBottom: '10px' }}>
                  {edge.title}
                </h3>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
                  {edge.desc}
                </p>
              </motion.div>
            )
          })}
        </div>

      </Container>
    </section>
  )
}