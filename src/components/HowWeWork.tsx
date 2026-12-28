'use client'

import { motion } from 'framer-motion'
import { Search, Lightbulb, Code2, Rocket, HeadphonesIcon } from 'lucide-react'
import Container from '@/components/Container'

const steps = [
  { number: '01', icon: Search,         title: 'Discovery',    desc: 'We deep-dive into your business, goals, and challenges to understand exactly what needs to be built and why.',  color: '#4fcae4' },
  { number: '02', icon: Lightbulb,      title: 'Architecture', desc: 'Our team designs the technical blueprint — system design, tech stack, AI models, and project roadmap.',         color: '#4fcae4' },
  { number: '03', icon: Code2,          title: 'Development',  desc: 'Agile sprints, regular demos, and transparent communication. You see progress every step of the way.',          color: '#4fcae4' },
  { number: '04', icon: Rocket,         title: 'Deployment',   desc: 'We launch with precision — full testing, CI/CD pipelines, and seamless go-live with zero disruption.',          color: '#4fcae4' },
  { number: '05', icon: HeadphonesIcon, title: 'Support',      desc: 'Post-launch, we stay with you. Monitoring, updates, scaling, and continuous improvement as your partner.',      color: '#4fcae4' },
]

export default function HowWeWork() {
  return (
    <section style={{
      background: 'linear-gradient(135deg, #2c8cac 0%, #1a6f8a 100%)',
      padding: '96px 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Dot grid overlay */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.07,
        backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
        backgroundSize: '28px 28px', pointerEvents: 'none',
      }} />
      {/* Top glow */}
      <div style={{
        position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)',
        width: '600px', height: '300px',
        background: 'radial-gradient(ellipse, rgba(255,255,255,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      {/* Top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), #4fcae4, rgba(255,255,255,0.3), transparent)',
      }} />

      <Container className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '72px' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.5)', borderRadius: '2px' }} />
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: 'rgba(255,255,255,0.85)', textTransform: 'uppercase' as const }}>Our Process</span>
            <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.5)', borderRadius: '2px' }} />
          </div>
          <h2 style={{
            fontFamily: 'var(--font-exo2)', fontWeight: 900,
            fontSize: 'clamp(28px,3.5vw,50px)', color: '#ffffff', lineHeight: 1.1, marginBottom: '16px',
          }}>
            How We{' '}
            <span style={{ color: '#4fcae4' }}>Work</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '16px', lineHeight: 1.7, maxWidth: '480px', margin: '0 auto' }}>
            A proven 5-step process that takes your idea from concept to a live, scalable product.
          </p>
        </motion.div>

        {/* Steps */}
        <div style={{ position: 'relative' }}>
          {/* Connecting line */}
          <div style={{
            position: 'absolute', top: '36px', left: '10%', right: '10%', height: '2px',
            background: 'linear-gradient(90deg, rgba(79,202,228,0.15), rgba(79,202,228,0.5), rgba(79,202,228,0.15))',
          }} className="hidden lg:block" />

          <div
            style={{ display: 'grid', gap: '24px' }}
            className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
          >
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <motion.div key={step.number}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                  style={{ textAlign: 'center', cursor: 'default' }}
                >
                  {/* Icon circle */}
                  <div style={{ position: 'relative', display: 'inline-block', marginBottom: '20px' }}>
                    <motion.div
                      whileHover={{ boxShadow: '0 0 0 8px rgba(79,202,228,0.15)' }}
                      style={{
                        width: '72px', height: '72px', borderRadius: '50%',
                        background: 'rgba(255,255,255,0.1)',
                        border: '2px solid rgba(79,202,228,0.5)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto',
                        transition: 'box-shadow 0.3s ease',
                      }}>
                      <Icon size={28} color="#4fcae4" />
                    </motion.div>
                    {/* Step number badge */}
                    <div style={{
                      position: 'absolute', top: '-6px', right: '-6px',
                      width: '22px', height: '22px', borderRadius: '50%',
                      background: 'rgba(255,255,255,0.2)',
                      border: '1px solid rgba(255,255,255,0.35)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '9px', fontWeight: 800, color: '#ffffff',
                    }}>{step.number}</div>
                  </div>

                  <h3 style={{
                    fontFamily: 'var(--font-exo2)', fontWeight: 800,
                    fontSize: '16px', color: '#ffffff', marginBottom: '10px',
                  }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>
                    {step.desc}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
