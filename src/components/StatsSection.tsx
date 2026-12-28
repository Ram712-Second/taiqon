'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Rocket, Star, Layers, Clock } from 'lucide-react'
import Container from '@/components/Container'

const C = {
  primary: '#2c8cac',
  mid:     '#1a6f8a',
  navy:    '#0A2540',
  accent:  '#4fcae4',
  pastel:  '#b3dded',
  light:   '#e8f6fb',
}

const stats = [
  {
    value: 50,  suffix: '+', label: 'Projects Delivered', desc: 'Across UAE & globally',
    icon: Rocket, color: '#2c8cac', glow: 'rgba(44,140,172,0.18)', bar: 80,
  },
  {
    value: 98,  suffix: '%', label: 'Client Satisfaction', desc: 'Based on feedback',
    icon: Star,  color: '#1a6f8a', glow: 'rgba(26,111,138,0.18)', bar: 98,
  },
  {
    value: 4,   suffix: '+', label: 'Core Services',       desc: 'End-to-end solutions',
    icon: Layers, color: '#4fcae4', glow: 'rgba(79,202,228,0.18)', bar: 70,
  },
  {
    value: 3,   suffix: '+', label: 'Years Experience',    desc: 'In AI & software',
    icon: Clock, color: '#0A2540', glow: 'rgba(10,37,64,0.14)', bar: 60,
  },
]

// ── Animated counter with easing ─────────────────────────────────
function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!start) return
    setDone(false)
    let startTime: number
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) {
        requestAnimationFrame(step)
      } else {
        setCount(target)
        setDone(true)
      }
    }
    requestAnimationFrame(step)
  }, [start, target, duration])

  return { count, done }
}

// ── Animated progress bar ────────────────────────────────────────
function ProgressBar({ percent, color, start }: { percent: number; color: string; start: boolean }) {
  return (
    <div style={{
      width: '100%', height: '4px', borderRadius: '99px',
      background: 'rgba(0,0,0,0.06)', overflow: 'hidden', marginTop: '20px',
    }}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: start ? `${percent}%` : 0 }}
        transition={{ duration: 1.4, delay: 0.3, ease: 'easeOut' }}
        style={{
          height: '100%', borderRadius: '99px',
          background: `linear-gradient(90deg, ${color}88, ${color})`,
          boxShadow: `0 0 8px ${color}66`,
        }}
      />
    </div>
  )
}

// ── Stat Card ────────────────────────────────────────────────────
function StatCard({ stat, index, inView }: { stat: typeof stats[0]; index: number; inView: boolean }) {
  const { count, done } = useCountUp(stat.value, 1800, inView)
  const Icon = stat.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: 'easeOut' }}
      whileHover={{
        y: -8,
        boxShadow: `0 24px 56px ${stat.glow}, 0 0 0 1px ${stat.color}22`,
      }}
      style={{
        textAlign: 'center', padding: '36px 24px 28px',
        background: '#ffffff',
        borderRadius: '20px',
        border: '1px solid #DDE6ED',
        boxShadow: '0 4px 20px rgba(0,100,120,0.07)',
        transition: 'box-shadow 0.3s ease, transform 0.3s ease',
        position: 'relative', overflow: 'hidden',
        cursor: 'default',
      }}
    >
      {/* Top accent bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '4px',
        background: `linear-gradient(90deg, ${stat.color}88, ${stat.color}, ${stat.color}88)`,
        borderRadius: '20px 20px 0 0',
      }} />

      {/* Background glow blob */}
      <div style={{
        position: 'absolute', top: '-30px', right: '-30px',
        width: '100px', height: '100px',
        background: `radial-gradient(circle, ${stat.glow} 0%, transparent 70%)`,
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      {/* Icon */}
      <motion.div
        whileHover={{ rotate: 10, scale: 1.15 }}
        transition={{ type: 'spring', stiffness: 300 }}
        style={{
          width: 52, height: 52, borderRadius: '14px',
          background: `${stat.color}14`,
          border: `1px solid ${stat.color}30`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 20px',
        }}
      >
        <Icon size={24} color={stat.color} />
      </motion.div>

      {/* Number */}
      <div style={{ position: 'relative', display: 'inline-block', marginBottom: '8px' }}>
        <motion.div
          animate={done ? { textShadow: [`0 0 0px ${stat.color}00`, `0 0 20px ${stat.color}66`, `0 0 0px ${stat.color}00`] } : {}}
          transition={{ duration: 0.8 }}
          style={{
            fontSize: 'clamp(38px, 4.5vw, 56px)', fontWeight: 900,
            fontFamily: 'var(--font-exo2)',
            background: `linear-gradient(135deg, ${stat.color}, ${C.accent})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            color: 'transparent',
            display: 'inline-block',
            lineHeight: 1,
          }}
        >
          {count}
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.3, delay: 1.6 + index * 0.12 }}
          >
            {stat.suffix}
          </motion.span>
        </motion.div>
      </div>

      {/* Label */}
      <div style={{ fontSize: '15px', fontWeight: 700, color: C.navy, marginBottom: '5px' }}>
        {stat.label}
      </div>

      {/* Desc */}
      <div style={{ fontSize: '12px', color: '#7A92A3', lineHeight: 1.5 }}>
        {stat.desc}
      </div>

      {/* Progress bar */}
      <ProgressBar percent={stat.bar} color={stat.color} start={inView} />
    </motion.div>
  )
}

// ── Main Section ─────────────────────────────────────────────────
export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} style={{
      background: `linear-gradient(160deg, ${C.light} 0%, #f0fafd 50%, ${C.light} 100%)`,
      padding: '96px 0',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Dot pattern */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.045,
        backgroundImage: `radial-gradient(${C.mid} 1px, transparent 1px)`,
        backgroundSize: '32px 32px', pointerEvents: 'none',
      }} />

      {/* Left blob */}
      <div style={{
        position: 'absolute', top: '-60px', left: '-80px',
        width: '320px', height: '320px',
        background: `radial-gradient(circle, ${C.pastel}55 0%, transparent 70%)`,
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      {/* Right blob */}
      <div style={{
        position: 'absolute', bottom: '-60px', right: '-80px',
        width: '280px', height: '280px',
        background: `radial-gradient(circle, ${C.accent}22 0%, transparent 70%)`,
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      <Container className="relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <div style={{ width: '28px', height: '2px', background: `linear-gradient(90deg, ${C.mid}, ${C.primary})`, borderRadius: '2px' }} />
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: C.mid, textTransform: 'uppercase' }}>
              By The Numbers
            </span>
            <div style={{ width: '28px', height: '2px', background: `linear-gradient(90deg, ${C.primary}, ${C.mid})`, borderRadius: '2px' }} />
          </div>
          <h2 style={{
            fontFamily: 'var(--font-exo2)', fontWeight: 900,
            fontSize: 'clamp(28px, 3.5vw, 48px)', color: C.navy, lineHeight: 1.1,
          }}>
            Results That{' '}
            <span style={{
              background: `linear-gradient(90deg, ${C.mid}, ${C.primary})`,
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text', color: 'transparent', display: 'inline-block',
            }}>
              Speak
            </span>
          </h2>
          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: '15px', color: '#5a7a8a', marginTop: '12px', maxWidth: '400px', margin: '12px auto 0' }}
          >
            Proven impact across AI, software, training, and digital growth.
          </motion.p>
        </motion.div>

        {/* Cards grid */}
        <div style={{
          display: 'grid',

          gap: '20px',
        }}
          className="grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} inView={inView} />
          ))}
        </div>

      </Container>
    </section>
  )
}


