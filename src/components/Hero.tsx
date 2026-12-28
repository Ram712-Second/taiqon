'use client'

import { motion, useInView } from 'framer-motion'
import type { Variants } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Brain, Code2, GraduationCap, TrendingUp, ChevronDown } from 'lucide-react'
import Container from '@/components/Container'
import { useEffect, useRef, useState } from 'react'

// ── Color tokens ──────────────────────────────────────────────────
const C = {
  primary:      '#2c8cac',
  navy:         '#0A2540',
  mid:          '#1a6f8a',
  pastel:       '#b3dded',
  white:        '#ffffff',
  primaryDark:  '#1a6f8a',
  accent:       '#4fcae4',
}

const CYCLE_WORDS = ['Intelligent Systems', 'Scalable Products', 'AI Solutions', 'Smart Platforms']

const stats = [
  { value: '4+',   label: 'Core Services',      numeric: 4,   suffix: '+' },
  { value: 'AI',   label: 'First Approach',      numeric: null, suffix: '' },
  { value: '360°', label: 'Digital Solutions',   numeric: null, suffix: '' },
]

const services = [
  { icon: Brain,         label: 'AI Development'     },
  { icon: Code2,         label: 'Software & Products' },
  { icon: GraduationCap, label: 'Tech Training'       },
  { icon: TrendingUp,    label: 'Digital Marketing'   },
]

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0  },
}

// ── Animated Counter ──────────────────────────────────────────────
function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const duration = 1500
    const steps = 40
    const increment = target / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [inView, target])

  return <div ref={ref}>{count}{suffix}</div>
}

// ── Particle Canvas ───────────────────────────────────────────────
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animFrameId: number
    let width = canvas.offsetWidth
    let height = canvas.offsetHeight
    canvas.width = width
    canvas.height = height

    const COUNT = 55
    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.2,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(179,221,237,${p.alpha})`
        ctx.fill()
      })
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(179,221,237,${0.08 * (1 - dist / 120)})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }
      animFrameId = requestAnimationFrame(draw)
    }
    draw()

    const handleResize = () => {
      width = canvas.offsetWidth; height = canvas.offsetHeight
      canvas.width = width; canvas.height = height
    }
    window.addEventListener('resize', handleResize)
    return () => { cancelAnimationFrame(animFrameId); window.removeEventListener('resize', handleResize) }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.5 }}
    />
  )
}

// ── Typewriter Hook ───────────────────────────────────────────────
function useTypewriter(words: string[], typingSpeed = 70, deletingSpeed = 40, pauseMs = 1800) {
  const [displayed, setDisplayed] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting'>('typing')

  useEffect(() => {
    const current = words[wordIndex]
    let timeout: ReturnType<typeof setTimeout>
    if (phase === 'typing') {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), typingSpeed)
      } else {
        timeout = setTimeout(() => setPhase('pausing'), pauseMs)
      }
    } else if (phase === 'pausing') {
      setPhase('deleting')
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), deletingSpeed)
      } else {
        setWordIndex((wordIndex + 1) % words.length)
        setPhase('typing')
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, phase, wordIndex, words, typingSpeed, deletingSpeed, pauseMs])

  return displayed
}

// ── Main Component ────────────────────────────────────────────────
export default function Hero() {
  const typedText = useTypewriter(CYCLE_WORDS)

  return (
    <section style={{
      background: `linear-gradient(135deg, ${C.primary} 0%, ${C.mid} 40%, ${C.primary} 100%)`,
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '80px',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Dot grid overlay */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.08,
        backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
        backgroundSize: '28px 28px', pointerEvents: 'none',
      }} />

      {/* Top radial glow */}
      <div style={{
        position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)',
        width: '700px', height: '350px',
        background: 'radial-gradient(ellipse, rgba(255,255,255,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Bottom accent line */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px',
        background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.3), ${C.accent}, rgba(255,255,255,0.3), transparent)`,
      }} />

      {/* Circuit Board SVG Background */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.1 }}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <style>{`
            .cl { stroke:${C.pastel}; stroke-width:1.2; fill:none; stroke-dasharray:300; stroke-dashoffset:300; animation: draw 2.5s ease forwards; }
            .cd { fill:${C.pastel}; }
            @keyframes draw { to { stroke-dashoffset:0; } }
          `}</style>
        </defs>
        <line className="cl" x1="0"    y1="180" x2="220"  y2="180" style={{animationDelay:'0.1s'}} />
        <line className="cl" x1="220"  y1="180" x2="220"  y2="320" style={{animationDelay:'0.3s'}} />
        <line className="cl" x1="220"  y1="320" x2="80"   y2="320" style={{animationDelay:'0.5s'}} />
        <line className="cl" x1="80"   y1="320" x2="80"   y2="450" style={{animationDelay:'0.7s'}} />
        <line className="cl" x1="80"   y1="450" x2="280"  y2="450" style={{animationDelay:'0.9s'}} />
        <line className="cl" x1="0"    y1="80"  x2="140"  y2="80"  style={{animationDelay:'0.2s'}} />
        <line className="cl" x1="140"  y1="80"  x2="140"  y2="180" style={{animationDelay:'0.4s'}} />
        <line className="cl" x1="0"    y1="560" x2="160"  y2="560" style={{animationDelay:'1.1s'}} />
        <line className="cl" x1="160"  y1="560" x2="160"  y2="450" style={{animationDelay:'1.3s'}} />
        <line className="cl" x1="1400" y1="140" x2="1180" y2="140" style={{animationDelay:'0.2s'}} />
        <line className="cl" x1="1180" y1="140" x2="1180" y2="300" style={{animationDelay:'0.4s'}} />
        <line className="cl" x1="1180" y1="300" x2="1320" y2="300" style={{animationDelay:'0.6s'}} />
        <line className="cl" x1="1320" y1="300" x2="1320" y2="460" style={{animationDelay:'0.8s'}} />
        <line className="cl" x1="1320" y1="460" x2="1400" y2="460" style={{animationDelay:'1.0s'}} />
        <line className="cl" x1="1400" y1="560" x2="1240" y2="560" style={{animationDelay:'1.2s'}} />
        <line className="cl" x1="1240" y1="560" x2="1240" y2="460" style={{animationDelay:'1.4s'}} />
        <circle className="cd" cx="220"  cy="180" r="4" />
        <circle className="cd" cx="140"  cy="180" r="4" />
        <circle className="cd" cx="80"   cy="320" r="4" />
        <circle className="cd" cx="220"  cy="320" r="4" />
        <circle className="cd" cx="80"   cy="450" r="4" />
        <circle className="cd" cx="160"  cy="450" r="4" />
        <circle className="cd" cx="160"  cy="560" r="4" />
        <circle className="cd" cx="1180" cy="140" r="4" />
        <circle className="cd" cx="1180" cy="300" r="4" />
        <circle className="cd" cx="1320" cy="300" r="4" />
        <circle className="cd" cx="1320" cy="460" r="4" />
        <circle className="cd" cx="1240" cy="460" r="4" />
        <circle className="cd" cx="1240" cy="560" r="4" />
        <rect className="cl" x="55"   y="158" width="44" height="20" rx="3" opacity="0.7" />
        <rect className="cl" x="188"  y="298" width="44" height="20" rx="3" opacity="0.7" />
        <rect className="cl" x="1270" y="138" width="44" height="20" rx="3" opacity="0.7" />
        <rect className="cl" x="1270" y="438" width="44" height="20" rx="3" opacity="0.7" />
      </svg>

      <ParticleCanvas />

      <Container className="relative z-10 w-full py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── Left Content ── */}
          <div>
           
            {/* Headline */}
            <motion.h1 initial="hidden" animate="visible" variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              style={{
                fontFamily: 'var(--font-exo2), sans-serif', fontWeight: 900,
                lineHeight: 1.05, color: C.white, marginBottom: '1.5rem',
                fontSize: 'clamp(38px,7vw,66px)',
              }}>
              We Architect{' '}
              <span style={{ color: C.accent, display: 'inline-block', minWidth: '2ch' }}>
                {typedText}
                <span style={{
                  display: 'inline-block', width: '3px', height: '0.85em',
                  background: C.accent, marginLeft: '3px', verticalAlign: 'middle',
                  borderRadius: '2px',
                }} className="hero-cursor-blink" />
              </span>
              <br />That Power<br />the Future
            </motion.h1>

            {/* Subtext */}
            <motion.p initial="hidden" animate="visible" variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              style={{
              fontSize: 'clamp(0.95rem, 2.5vw, 1.125rem)', color: 'rgba(255,255,255,0.78)',
              lineHeight: 1.75, marginBottom: '2.5rem', maxWidth: 'min(480px, 100%)',
              }}>
              TAIQON delivers AI-powered software, cutting-edge product development,
              and world-class technology training — built for businesses that refuse to stand still.
            </motion.p>

            {/* ── Buttons with hover effects ── */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '3rem' ,width:'100%'}}>

              {/* Primary button */}
              <motion.div
                whileHover={{ scale: 1.04, boxShadow: `0 12px 32px rgba(0,0,0,0.25), 0 0 0 2px ${C.accent}55` }}
                whileTap={{ scale: 0.97 }}
                style={{ borderRadius: '12px', overflow: 'hidden' }}
              >
                <Link href="/services" className="hero-btn-primary" style={{
                  padding: '14px 32px',
                  background: C.white,
                  color: C.primary,
                  fontWeight: 700, fontSize: '15px', borderRadius: '12px',
                  textDecoration: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  position: 'relative', overflow: 'hidden',
                }}>
                  {/* Shimmer sweep */}
                  <span className="hero-btn-shimmer" />
                  Explore Services <ArrowRight size={18} />
                </Link>
              </motion.div>

              {/* Secondary button */}
              <motion.div
                whileHover={{ scale: 1.04, backgroundColor: 'rgba(255,255,255,0.12)' }}
                whileTap={{ scale: 0.97 }}
                style={{ borderRadius: '12px' }}
              >
                <Link href="/contact" style={{
                  padding: '14px 32px',
                  border: '2px solid rgba(255,255,255,0.45)',
                  color: C.white, fontWeight: 700, fontSize: '15px',
                  borderRadius: '12px', textDecoration: 'none',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  transition: 'border-color 0.2s, background 0.2s',
                }}>
                  Get In Touch
                </Link>
              </motion.div>
            </motion.div>

            {/* ── Stats with stagger + counter ── */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.12, delayChildren: 0.5 } }
              }}
              style={{
                display: 'flex', gap: '2.5rem', flexWrap: 'wrap',
                paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.15)',
              }}>
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  whileHover={{ scale: 1.06 }}
                  style={{ cursor: 'default' }}
                >
                  <div style={{
                    fontFamily: 'var(--font-exo2)', fontWeight: 900,
                    fontSize: '2.25rem', lineHeight: 1,
                    color: C.accent,
                  }}>
                    {stat.numeric !== null
                      ? <AnimatedCounter target={stat.numeric} suffix={stat.suffix} />
                      : stat.value
                    }
                  </div>
                  <div style={{
                    fontSize: '10px', color: 'rgba(255,255,255,0.6)',
                    textTransform: 'uppercase', letterSpacing: '2px', marginTop: '6px',
                  }}>{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ── Right Visual — Floating Card ── */}
          <div className="hidden lg:block relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1, y: [0, -14, 0] }}
              transition={{
                opacity: { duration: 0.8, delay: 0.3 },
                scale:   { duration: 0.8, delay: 0.3 },
                y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.2 },
              }}
              style={{ position: 'relative' }}
            >
              {/* Main card */}
              <div style={{
                background: `linear-gradient(135deg, ${C.navy}ee 0%, ${C.navy}f5 50%, ${C.navy}ee 100%)`,
                borderRadius: '24px', padding: '40px',
                position: 'relative', overflow: 'hidden',
                boxShadow: `0 32px 80px rgba(0,0,0,0.4), 0 0 0 1px ${C.pastel}33`,
                backdropFilter: 'blur(12px)',
              }}>
                <div style={{
                  position: 'absolute', top: '-60px', right: '-60px',
                  width: '250px', height: '250px',
                  background: `radial-gradient(circle, ${C.mid}30 0%, transparent 70%)`,
                  borderRadius: '50%',
                }} />
                <div style={{
                  position: 'absolute', inset: 0, opacity: 0.05,
                  backgroundImage: `radial-gradient(${C.pastel} 1px, transparent 1px)`,
                  backgroundSize: '24px 24px',
                }} />

                {/* Card header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px', position: 'relative', zIndex: 1 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: C.accent, boxShadow: `0 0 12px ${C.accent}` }} />
                  <span style={{ color: C.pastel, fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase' }}>
                    TAIQON · System Active
                  </span>
                  <div style={{ marginLeft: 'auto', display: 'flex', gap: '6px' }}>
                    {['#ff5f57', '#febc2e', '#28c840'].map(c => (
                      <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
                    ))}
                  </div>
                </div>

                {/* Service pills — enhanced hover glow */}
                <div style={{ display: 'grid', gap: '12px', marginBottom: '28px', position: 'relative', zIndex: 1 }} className="grid-cols-1 sm:grid-cols-2">
                  {services.map((svc, i) => {
                    const Icon = svc.icon
                    return (
                      <motion.div key={svc.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                        whileHover={{
                          scale: 1.05,
                          borderColor: C.accent,
                          boxShadow: `0 0 16px ${C.accent}33`,
                          background: 'rgba(255,255,255,0.1)',
                        }}
                        style={{
                          background: 'rgba(255,255,255,0.06)',
                          border: `1px solid ${C.mid}55`,
                          borderRadius: '14px', padding: '16px',
                          display: 'flex', alignItems: 'center', gap: '10px', cursor: 'default',
                          transition: 'background 0.2s',
                        }}>
                        <motion.div
                          whileHover={{ rotate: 8, scale: 1.15 }}
                          transition={{ type: 'spring', stiffness: 300 }}
                          style={{
                            width: 36, height: 36, borderRadius: '10px',
                            background: `${C.primary}25`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                          }}>
                          <Icon size={18} color={C.accent} />
                        </motion.div>
                        <span style={{ color: '#e2f0f5', fontSize: '13px', fontWeight: 600 }}>{svc.label}</span>
                      </motion.div>
                    )
                  })}
                </div>

                {/* Bottom metric bar */}
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1.1 }}
                  style={{
                    background: `${C.primary}15`,
                    border: `1px solid ${C.primary}40`,
                    borderRadius: '14px', padding: '16px 20px',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    position: 'relative', zIndex: 1,
                  }}>
                  <div>
                    <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '4px' }}>Headquartered In</div>
                    <div style={{ color: C.white, fontSize: '15px', fontWeight: 700 }}>Dubai, UAE 🇦🇪</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '4px' }}>Status</div>
                    <div style={{ color: C.accent, fontSize: '15px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: C.accent, display: 'inline-block', boxShadow: `0 0 8px ${C.accent}` }} className="animate-pulse" />
                      Accepting Clients
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Floating badge — top right */}
              <motion.div
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                whileHover={{ scale: 1.06, boxShadow: `0 12px 40px rgba(0,0,0,0.35), 0 0 0 1px ${C.accent}44` }}
                style={{
                  position: 'absolute', top: '-20px', right: '-20px',
                  background: `${C.navy}cc`,
                  backdropFilter: 'blur(12px)',
                  borderRadius: '16px', padding: '12px 18px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
                  border: `1px solid ${C.mid}55`,
                  display: 'flex', alignItems: 'center', gap: '10px', cursor: 'default',
                }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '10px',
                  background: `${C.primary}35`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Brain size={18} color={C.accent} />
                </div>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: C.white }}>AI-First</div>
                  <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.65)' }}>Every project</div>
                </div>
              </motion.div>

              {/* Floating badge — bottom left */}
              <motion.div
                initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.3 }}
                whileHover={{ scale: 1.06, boxShadow: `0 12px 40px rgba(0,0,0,0.35), 0 0 0 1px ${C.accent}44` }}
                style={{
                  position: 'absolute', bottom: '-20px', left: '-20px',
                  background: `${C.navy}cc`,
                  backdropFilter: 'blur(12px)',
                  borderRadius: '16px', padding: '12px 18px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
                  border: `1px solid ${C.mid}55`,
                  display: 'flex', alignItems: 'center', gap: '10px', cursor: 'default',
                }}>
                <div style={{ fontSize: '22px', fontWeight: 900, color: C.accent, fontFamily: 'var(--font-exo2)' }}>360°</div>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: C.white }}>Digital Solutions</div>
                  <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.65)' }}>End-to-end</div>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </Container>

      {/* ── Scroll Indicator ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 1, delay: 2 },
          y: { duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 2 },
        }}
        style={{
          position: 'absolute', bottom: '28px', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
          cursor: 'pointer', zIndex: 10,
        }}
        onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '2.5px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>
          Scroll
        </span>
        <ChevronDown size={20} color="rgba(255,255,255,0.45)" />
      </motion.div>

      <style>{`
        /* Scoped cursor blink — avoids global conflicts */
        .hero-cursor-blink {
          animation: heroBlink 1s step-end infinite;
        }
        @keyframes heroBlink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }

        /* Shimmer sweep on primary button */
        .hero-btn-primary {
          position: relative;
          overflow: hidden;
        }
        .hero-btn-shimmer {
          position: absolute;
          top: 0; left: -75%;
          width: 50%; height: 100%;
          background: linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.45) 50%, transparent 70%);
          transform: skewX(-20deg);
          animation: heroShimmer 3s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes heroShimmer {
          0%   { left: -75%; }
          60%  { left: 130%; }
          100% { left: 130%; }
        }
      `}</style>
    </section>
  )
}