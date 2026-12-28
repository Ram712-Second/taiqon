'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import {
  ArrowRight, Zap, Globe2, Target, Eye, Lightbulb,
  ShieldCheck, TrendingUp, Users, Award, MapPin, CheckCircle2
} from 'lucide-react'

// ─── DATA ────────────────────────────────────────────────────────────────────

const milestones = [
  {
    year: '2023', quarter: 'Q1',
    title: 'TAIQON Founded',
    desc: 'Established in Dubai with a clear mission — to deliver AI-first digital solutions that help businesses lead in the modern era.',
    accent: '#2c8cac',
  },
  {
    year: '2023', quarter: 'Q2',
    title: 'First Enterprise Client',
    desc: 'Onboarded our first enterprise client, delivering a custom AI integration that reduced operational overhead by over 40%.',
    accent: '#1a6f8a',
  },
  {
    year: '2023', quarter: 'Q3',
    title: 'Training Division Launched',
    desc: 'Launched professional training programs in AI & Machine Learning, Full-Stack Development, and Cloud Computing.',
    accent: '#2c8cac',
  },
  {
    year: '2023', quarter: 'Q4',
    title: '30+ Enterprise Clients',
    desc: 'Crossed 30 enterprise clients within the first year — spanning fintech, healthcare, e-commerce, and logistics sectors.',
    accent: '#1a6f8a',
  },
  {
    year: '2024', quarter: 'Q1',
    title: 'Product Development Practice',
    desc: 'Formalized our Product Development division, launching rapid MVP programs for startups across the UAE and India.',
    accent: '#2c8cac',
  },
  {
    year: '2024', quarter: 'Q2',
    title: '1000+ Students Trained',
    desc: 'Our training programs surpassed 1000 enrolled students, with a 95% completion rate and 94% job placement record.',
    accent: '#1a6f8a',
  },
  {
    year: '2024', quarter: 'Q3',
    title: 'Digital Marketing Division',
    desc: 'Expanded into AI-powered digital marketing, helping clients achieve an average 3x ROI on paid campaigns.',
    accent: '#2c8cac',
  },
  {
    year: '2025', quarter: 'Q1',
    title: '50+ Projects Delivered',
    desc: 'Surpassed 50 successfully delivered projects across all four service verticals, with a 98% client satisfaction rate.',
    accent: '#1a6f8a',
  },
]

const values = [
  {
    icon: Lightbulb,
    title: 'AI-First Thinking',
    desc: 'We architect every solution with intelligence at its core — not as a feature, but as the foundation.',
  },
  {
    icon: ShieldCheck,
    title: 'Uncompromising Quality',
    desc: 'From code to strategy, we hold ourselves to the highest professional standards on every engagement.',
  },
  {
    icon: TrendingUp,
    title: 'Results Over Rhetoric',
    desc: 'We measure our success by the outcomes we deliver for clients — not the presentations we give.',
  },
  {
    icon: Users,
    title: 'Partnership Mindset',
    desc: 'We embed ourselves as strategic partners, not vendors — invested in your growth for the long term.',
  },
]

const stats = [
  { value: '2023', label: 'Founded',            icon: Award        },
  { value: '50+',  label: 'Projects Delivered', icon: CheckCircle2 },
  { value: '30+',  label: 'Enterprise Clients', icon: Users        },
  { value: '98%',  label: 'Client Satisfaction',icon: TrendingUp   },
]

// ─── TIMELINE ITEM ────────────────────────────────────────────────

function TimelineItem({ milestone, index }: { milestone: typeof milestones[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const isLeft = index % 2 === 0

  return (
    <div ref={ref} style={{ display: 'flex', justifyContent: isLeft ? 'flex-start' : 'flex-end', position: 'relative', marginBottom: '48px' }}>
      {/* Center dot */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: index * 0.08 }}
        style={{
          position: 'absolute', left: '50%', top: '24px',
          transform: 'translate(-50%, -50%)',
          width: '16px', height: '16px', borderRadius: '50%',
          background: milestone.accent,
          border: '3px solid white',
          boxShadow: `0 0 0 3px ${milestone.accent}40`,
          zIndex: 2,
        }}
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeInOut' }}
        whileHover={{ y: -4, boxShadow: '0 20px 48px rgba(44,140,172,0.16)' }}
        style={{
          width: '44%',
          background: 'white',
          borderRadius: '20px',
          border: '1px solid #DDE6ED',
          overflow: 'hidden',
          boxShadow: '0 4px 16px rgba(44,140,172,0.08)',
          transition: 'box-shadow 0.3s ease',
        }}
      >
        <div style={{ height: '3px', background: `linear-gradient(90deg, ${milestone.accent}, #4fcae4)` }} />
        <div style={{ padding: '24px 28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <span style={{
              padding: '3px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: 700,
              background: `${milestone.accent}15`, color: milestone.accent,
              border: `1px solid ${milestone.accent}30`,
            }}>{milestone.year} · {milestone.quarter}</span>
          </div>
          <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '17px', color: '#0A2540', marginBottom: '8px' }}>
            {milestone.title}
          </h3>
          <p style={{ fontSize: '14px', color: '#3D5A6B', lineHeight: 1.7 }}>{milestone.desc}</p>
        </div>
      </motion.div>
    </div>
  )
}

// ─── MAIN CLIENT COMPONENT ────────────────────────────────────────────────────

export default function AboutClient() {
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
          style={{ position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)', width: '800px', height: '400px', background: 'radial-gradient(ellipse, rgba(255,255,255,0.1) 0%, transparent 70%)', pointerEvents: 'none' }}
        />
        <motion.div
          animate={{ x: [0, 24, 0], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 10, repeat: Infinity }}
          style={{ position: 'absolute', bottom: '40px', left: '-60px', width: '380px', height: '380px', background: 'radial-gradient(circle, rgba(79,202,228,0.18) 0%, transparent 70%)', pointerEvents: 'none', borderRadius: '50%' }}
        />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), #4fcae4, rgba(255,255,255,0.3), transparent)' }} />

        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.45)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: 'rgba(255,255,255,0.9)', textTransform: 'uppercase' as const }}>Who We Are</span>
              <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.45)', borderRadius: '2px' }} />
            </div>

            <h1 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(32px,5vw,62px)', color: '#ffffff', lineHeight: 1.05, marginBottom: '20px' }}>
              Built to Lead the{' '}
              <span style={{ color: '#4fcae4' }}>AI-First Era</span>
            </h1>
            <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.78)', lineHeight: 1.75, maxWidth: '560px', margin: '0 auto 36px' }}>
              TAIQON is a Dubai-based technology company delivering AI-first digital solutions — from intelligent software and product development to training and growth marketing.
            </p>

            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <motion.a href="#story" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                style={{
                  padding: '14px 32px', background: '#ffffff', color: '#2c8cac',
                  fontWeight: 700, fontSize: '15px', borderRadius: '12px',
                  textDecoration: 'none', boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                }}>
                Our Story <ArrowRight size={16} />
              </motion.a>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/contact" style={{
                  padding: '14px 32px', border: '2px solid rgba(255,255,255,0.45)',
                  color: '#ffffff', fontWeight: 700, fontSize: '15px',
                  borderRadius: '12px', textDecoration: 'none',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                }}>
                  Work With Us
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Stats row */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0', marginTop: '60px', paddingTop: '40px', borderTop: '1px solid rgba(255,255,255,0.15)', flexWrap: 'wrap' }}>
            {stats.map((s, i) => {
              const SIcon = s.icon
              return (
                <motion.div key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.12 }}
                  style={{ textAlign: 'center', padding: '0 44px', borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.15)' : 'none' }}
                >
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
                    <SIcon size={16} color="rgba(255,255,255,0.85)" />
                  </div>
                  <div style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: '28px', color: '#4fcae4' }}>{s.value}</div>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' as const, letterSpacing: '2px', marginTop: '4px' }}>{s.label}</div>
                </motion.div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* ── OUR STORY ── */}
      <section id="story" style={{ background: '#ffffff', padding: '96px 0', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.025, backgroundImage: 'radial-gradient(#2c8cac 1px, transparent 1px)', backgroundSize: '32px 32px', pointerEvents: 'none' }} />
        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

            {/* Left — text */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', borderRadius: '2px' }} />
                <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: '#1a6f8a', textTransform: 'uppercase' as const }}>Our Story</span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,3.5vw,46px)', color: '#0A2540', lineHeight: 1.1, marginBottom: '24px' }}>
                From a Bold Idea{' '}
                <span style={{ background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>to a Growing Force</span>
              </h2>
              <p style={{ color: '#3D5A6B', fontSize: '16px', lineHeight: 1.85, marginBottom: '20px' }}>
                TAIQON was founded in Dubai in 2023 with a conviction that most businesses were being underserved by technology — either receiving solutions that were too generic, too slow, or built without intelligence at the core.
              </p>
              <p style={{ color: '#3D5A6B', fontSize: '16px', lineHeight: 1.85, marginBottom: '20px' }}>
                We set out to change that. Starting with a small, highly specialized team, we built AI-first systems for enterprise clients across fintech, healthcare, and e-commerce — delivering measurable outcomes from day one.
              </p>
              <p style={{ color: '#3D5A6B', fontSize: '16px', lineHeight: 1.85, marginBottom: '32px' }}>
                Today, TAIQON operates across four verticals — Software & AI Development, Product Development, Training & Education, and Digital Marketing — serving 30+ enterprise clients and having trained 1000+ professionals across the UAE and beyond.
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'linear-gradient(135deg,#1a6f8a,#2c8cac)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MapPin size={20} color="#fff" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: '#0A2540' }}>Headquartered in Dubai, UAE</div>
                  <div style={{ fontSize: '13px', color: '#3D5A6B' }}>Delivering globally since 2023</div>
                </div>
              </div>
            </motion.div>

            {/* Right — visual card stack */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.15 }}
              style={{ position: 'relative', height: '420px' }}>

              {/* Background card */}
              <div style={{
                position: 'absolute', top: '30px', left: '30px', right: 0, bottom: 0,
                background: '#e8f6fb', borderRadius: '24px', border: '1px solid #b3dded',
              }} />

              {/* Main card */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: '30px', bottom: '30px',
                background: 'white', borderRadius: '24px', border: '1px solid #DDE6ED',
                boxShadow: '0 20px 56px rgba(44,140,172,0.14)',
                overflow: 'hidden', display: 'flex', flexDirection: 'column' as const,
              }}>
                <div style={{ height: '4px', background: 'linear-gradient(90deg,#2c8cac,#4fcae4)' }} />
                <div style={{ padding: '32px', flex: 1 }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '2.5px', color: '#1a6f8a', textTransform: 'uppercase' as const, marginBottom: '12px' }}>TAIQON at a Glance</div>
                  {[
                    { label: 'Founded',               value: '2023, Dubai UAE'     },
                    { label: 'Service Verticals',      value: '4 Core Areas'        },
                    { label: 'Enterprise Clients',     value: '30+ and growing'     },
                    { label: 'Projects Delivered',     value: '50+ successfully'    },
                    { label: 'Professionals Trained',  value: '1000+ graduates'     },
                    { label: 'Client Satisfaction',    value: '98% approval rate'   },
                  ].map((row, i) => (
                    <motion.div key={row.label}
                      initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                      style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i < 5 ? '1px solid #f0f4f6' : 'none' }}
                    >
                      <span style={{ fontSize: '13px', color: '#3D5A6B', fontWeight: 500 }}>{row.label}</span>
                      <span style={{ fontSize: '13px', color: '#0A2540', fontWeight: 700 }}>{row.value}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute', bottom: '10px', right: '10px',
                  background: 'linear-gradient(135deg,#2c8cac,#1a6f8a)',
                  borderRadius: '16px', padding: '14px 20px',
                  boxShadow: '0 12px 32px rgba(44,140,172,0.35)',
                  display: 'flex', alignItems: 'center', gap: '10px',
                }}
              >
                <Zap size={18} color="#4fcae4" />
                <div>
                  <div style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: '16px', color: '#ffffff' }}>AI-First</div>
                  <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.7)', letterSpacing: '1px' }}>Since Day One</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ── MISSION & VISION ── */}
      <section style={{ background: '#e8f6fb', padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(44,140,172,0.08) 0%, transparent 70%)', pointerEvents: 'none', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: '350px', height: '350px', background: 'radial-gradient(circle, rgba(79,202,228,0.08) 0%, transparent 70%)', pointerEvents: 'none', borderRadius: '50%' }} />

        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: '64px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: '#1a6f8a', textTransform: 'uppercase' as const }}>What Drives Us</span>
              <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#2c8cac,#1a6f8a)', borderRadius: '2px' }} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,3.5vw,48px)', color: '#0A2540', lineHeight: 1.1 }}>
              Mission &{' '}
              <span style={{ background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Vision</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 mb-16">
            {/* Mission */}
            <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}
              whileHover={{ y: -4, boxShadow: '0 20px 48px rgba(44,140,172,0.14)' }}
              style={{ background: 'white', borderRadius: '24px', border: '1px solid #DDE6ED', overflow: 'hidden', boxShadow: '0 4px 16px rgba(44,140,172,0.08)', transition: 'all 0.3s ease' }}
            >
              <div style={{ height: '4px', background: 'linear-gradient(90deg,#2c8cac,#4fcae4)' }} />
              <div style={{ padding: '40px' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg,rgba(44,140,172,0.15),rgba(44,140,172,0.25))', border: '1px solid rgba(44,140,172,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                  <Target size={26} color="#2c8cac" />
                </div>
                <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '2.5px', color: '#2c8cac', textTransform: 'uppercase' as const, marginBottom: '12px' }}>Our Mission</div>
                <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '22px', color: '#0A2540', lineHeight: 1.2, marginBottom: '16px' }}>
                  Deliver AI-first solutions that create real, measurable advantage
                </h3>
                <p style={{ color: '#3D5A6B', fontSize: '15px', lineHeight: 1.85 }}>
                  We exist to help businesses harness the full power of artificial intelligence and modern technology — not as an experiment, but as a core operational advantage. Every solution we build is engineered to deliver outcomes that matter: efficiency, growth, and competitive edge.
                </p>
              </div>
            </motion.div>

            {/* Vision */}
            <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.13 }}
              whileHover={{ y: -4, boxShadow: '0 20px 48px rgba(44,140,172,0.14)' }}
              style={{ background: 'white', borderRadius: '24px', border: '1px solid #DDE6ED', overflow: 'hidden', boxShadow: '0 4px 16px rgba(44,140,172,0.08)', transition: 'all 0.3s ease' }}
            >
              <div style={{ height: '4px', background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)' }} />
              <div style={{ padding: '40px' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg,rgba(26,111,138,0.15),rgba(26,111,138,0.25))', border: '1px solid rgba(26,111,138,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                  <Eye size={26} color="#1a6f8a" />
                </div>
                <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '2.5px', color: '#1a6f8a', textTransform: 'uppercase' as const, marginBottom: '12px' }}>Our Vision</div>
                <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '22px', color: '#0A2540', lineHeight: 1.2, marginBottom: '16px' }}>
                  To be the most trusted AI technology partner in the Middle East
                </h3>
                <p style={{ color: '#3D5A6B', fontSize: '15px', lineHeight: 1.85 }}>
                  We are building towards a future where every business — regardless of size or sector — has access to enterprise-grade AI capabilities. TAIQON aims to be the definitive technology partner for ambitious organizations across the UAE and the broader MENA region.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Values row */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: '24px' }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {values.map((v, i) => {
                const Icon = v.icon
                return (
                  <motion.div key={v.title}
                    initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.1 }}
                    whileHover={{ y: -4, boxShadow: '0 16px 36px rgba(44,140,172,0.12)' }}
                    style={{ background: 'white', borderRadius: '18px', padding: '28px 22px', border: '1px solid #DDE6ED', boxShadow: '0 2px 10px rgba(44,140,172,0.06)', transition: 'all 0.3s ease' }}
                  >
                    <div style={{ width: '48px', height: '48px', borderRadius: '13px', background: 'linear-gradient(135deg,rgba(44,140,172,0.1),rgba(44,140,172,0.2))', border: '1px solid rgba(44,140,172,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                      <Icon size={22} color="#2c8cac" />
                    </div>
                    <h4 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '15px', color: '#0A2540', marginBottom: '8px' }}>{v.title}</h4>
                    <p style={{ fontSize: '13px', color: '#3D5A6B', lineHeight: 1.7 }}>{v.desc}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* ── TIMELINE ── */}
      <section style={{ background: '#ffffff', padding: '96px 0', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.025, backgroundImage: 'radial-gradient(#2c8cac 1px, transparent 1px)', backgroundSize: '32px 32px', pointerEvents: 'none' }} />
        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: '72px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: '#1a6f8a', textTransform: 'uppercase' as const }}>Our Journey</span>
              <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#2c8cac,#1a6f8a)', borderRadius: '2px' }} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,3.5vw,48px)', color: '#0A2540', lineHeight: 1.1, marginBottom: '16px' }}>
              Company{' '}
              <span style={{ background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Milestones</span>
            </h2>
            <p style={{ color: '#3D5A6B', fontSize: '16px', lineHeight: 1.7, maxWidth: '480px', margin: '0 auto' }}>
              From a founding idea in 2023 to a full-service AI technology company — here is how we got here.
            </p>
          </motion.div>

          {/* Timeline */}
          <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto' }}>
            {/* Center vertical line */}
            <motion.div
              initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }}
              viewport={{ once: true }} transition={{ duration: 1.2, ease: 'easeOut' }}
              style={{
                position: 'absolute', left: '50%', top: 0, bottom: 0,
                width: '2px', background: 'linear-gradient(180deg, #2c8cac, #4fcae4, #1a6f8a)',
                transform: 'translateX(-50%)', transformOrigin: 'top',
                opacity: 0.25,
              }}
            />
            {milestones.map((milestone, i) => (
              <TimelineItem key={i} milestone={milestone} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: 'linear-gradient(135deg, #2c8cac 0%, #1a6f8a 50%, #2c8cac 100%)', padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.07, backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
        <motion.div animate={{ scale: [1, 1.12, 1], opacity: [0.1, 0.2, 0.1] }} transition={{ duration: 6, repeat: Infinity }}
          style={{ position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '350px', background: 'radial-gradient(ellipse, rgba(255,255,255,0.12) 0%, transparent 70%)', pointerEvents: 'none' }}
        />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), #4fcae4, rgba(255,255,255,0.3), transparent)' }} />

        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ textAlign: 'center' }}>
            <motion.div
              animate={{ boxShadow: ['0 0 0px rgba(255,255,255,0)', '0 0 24px rgba(255,255,255,0.3)', '0 0 0px rgba(255,255,255,0)'] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', marginBottom: '28px' }}>
              <Globe2 size={24} color="#ffffff" />
            </motion.div>
            <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,4vw,52px)', color: 'white', lineHeight: 1.1, marginBottom: '20px' }}>
              Ready to Build{' '}
              <span style={{ color: '#4fcae4' }}>With Us?</span>
            </h2>
            <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, maxWidth: '480px', margin: '0 auto 44px' }}>
              Whether you need an AI solution, a product launch, or expert training — TAIQON is your strategic technology partner.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/contact" style={{
                  padding: '16px 36px', background: '#ffffff', color: '#2c8cac',
                  fontWeight: 700, fontSize: '15px', borderRadius: '12px',
                  textDecoration: 'none', boxShadow: '0 8px 28px rgba(0,0,0,0.15)',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                }}>
                  Get in Touch <ArrowRight size={18} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/services" style={{
                  padding: '16px 36px', border: '2px solid rgba(255,255,255,0.45)',
                  color: '#ffffff', fontWeight: 700, fontSize: '15px',
                  borderRadius: '12px', textDecoration: 'none',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                }}>
                  Explore Services
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </section>

      <div style={{ height: '40px', background: 'linear-gradient(90deg, #1a6f8a, #2c8cac, #4fcae4, #2c8cac, #1a6f8a)' }} />
      <Footer />
    </main>
  )
}