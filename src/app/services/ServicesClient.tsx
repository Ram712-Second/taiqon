'use client'

import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { useState, useRef } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import {
  Brain, Rocket, GraduationCap, TrendingUp, ArrowRight,
  Search, Pencil, Code2, FlaskConical, HeadphonesIcon,
  BarChart3, ShieldCheck, Zap, Globe2, Layers, Cloud,
  CheckCircle2, Award, Users, ExternalLink
} from 'lucide-react'

// ─── DATA ────────────────────────────────────────────────────────────────────

const services = [
  {
    id: 1, icon: Brain, number: '01',
    title: 'Software & AI Development',
    description: 'Custom software, artificial intelligence solutions, web & mobile apps, SaaS platforms, and enterprise systems — designed for global scale and long-term growth.',
    tags: ['AI Solutions', 'Web Apps', 'SaaS', 'Mobile'],
    barColor: '#2c8cac',
    accentColor: '#4fcae4',
    features: [
      'Custom AI/ML Models',
      'API Development',
      'Cloud-Native Architecture',
      'Enterprise Integrations',
      'Real-time Data Pipelines',
      'LLM-powered Automation',
    ],
    stat: { value: '94%', label: 'Model Accuracy Delivered' },
    progress: [
      { label: 'AI/ML Expertise', pct: 95 },
      { label: 'Scalability', pct: 90 },
      { label: 'Delivery Speed', pct: 88 },
    ],
    caseSnippet: 'ML engine processing 2M+ SKUs daily with 94% accuracy for an e-commerce giant.',
    learnMoreHref: '#services',
  },
  {
    id: 2, icon: Rocket, number: '02',
    title: 'Product Development',
    description: 'We conceptualize, build, and launch AI-powered digital products — from automation platforms to data-driven SaaS tools that create real competitive advantage.',
    tags: ['Product Strategy', 'Automation', 'MVP Launch'],
    barColor: '#1a6f8a',
    accentColor: '#2c8cac',
    features: [
      'Market Research & Validation',
      'Rapid MVP Prototyping',
      'Product Roadmapping',
      'Post-launch Iteration',
      'UX/UI Design Systems',
      'Go-to-Market Strategy',
    ],
    stat: { value: '10×', label: 'Faster Onboarding' },
    progress: [
      { label: 'Prototyping Speed', pct: 92 },
      { label: 'User Research', pct: 85 },
      { label: 'Launch Success Rate', pct: 97 },
    ],
    caseSnippet: 'Cloud-native HR SaaS platform onboarding 50+ enterprises across UAE & India in 6 months.',
    learnMoreHref: '#services',
  },
  {
    id: 3, icon: GraduationCap, number: '03',
    title: 'Training & Education',
    description: 'Professional programs in AI, data science, cloud computing, and software development. Online & offline learning for students, professionals, and enterprises.',
    tags: ['AI Training', 'Workshops', 'Certification', 'Internships'],
    barColor: '#1a6f8a',
    accentColor: '#2c8cac',
    features: [
      'Live Instructor-Led Sessions',
      'Hands-on Capstone Projects',
      'Industry Certifications',
      'Placement Support',
      'Corporate Upskilling Programs',
      'Online + On-site Delivery',
    ],
    stat: { value: '8 wks', label: 'Team AI Upskill' },
    progress: [
      { label: 'Completion Rate', pct: 96 },
      { label: 'Job Placement', pct: 82 },
      { label: 'Satisfaction Score', pct: 98 },
    ],
    caseSnippet: 'Entire engineering team upskilled in AI in just 8 weeks — rated outstanding by Product Head.',
    learnMoreHref: '#services',
  },
  {
    id: 4, icon: TrendingUp, number: '04',
    title: 'Digital Marketing',
    description: 'Technology-driven SEO, social media, performance marketing, and branding strategies that generate measurable growth for businesses in UAE and abroad.',
    tags: ['SEO', 'Social Media', 'Performance', 'Branding'],
    barColor: '#2c8cac',
    accentColor: '#4fcae4',
    features: [
      'AI-Powered SEO',
      'Paid Ads Management',
      'Brand Identity Design',
      'Conversion Optimization',
      'Content Strategy & AI Writing',
      'Performance Analytics',
    ],
    stat: { value: '320%', label: 'Organic Traffic Growth' },
    progress: [
      { label: 'SEO Performance', pct: 93 },
      { label: 'Paid ROI', pct: 89 },
      { label: 'Brand Reach', pct: 91 },
    ],
    caseSnippet: 'First-page rankings for 80+ competitive financial keywords in just 4 months.',
    learnMoreHref: '#services',
  },
]

const process = [
  { step: '01', icon: Search,         title: 'Discovery & Strategy',        desc: 'We dive deep into your business goals, audience, and competitive landscape to craft a clear strategic roadmap.' },
  { step: '02', icon: Pencil,         title: 'Architecture & Design',        desc: 'Our designers and architects plan the system structure, UX flows, and technical blueprint before a single line of code.' },
  { step: '03', icon: Code2,          title: 'Development & AI Integration', desc: 'Agile sprints, clean code, and AI integration — we build robust, scalable solutions with continuous feedback loops.' },
  { step: '04', icon: FlaskConical,   title: 'Testing & Optimization',       desc: 'Rigorous QA, performance testing, and AI model validation ensure your product is production-ready and reliable.' },
  { step: '05', icon: Rocket,         title: 'Deployment & Launch',          desc: 'Seamless CI/CD pipelines and cloud deployment get your product live — fast, stable, and ready to scale.' },
  { step: '06', icon: HeadphonesIcon, title: 'Support & Growth',             desc: 'Ongoing monitoring, updates, and growth consulting keep your digital product ahead of the curve.' },
]

const technologies = [
  { category: 'AI & ML',          icon: Brain,       items: ['TensorFlow', 'PyTorch', 'OpenAI GPT', 'LangChain', 'Hugging Face', 'Scikit-learn'] },
  { category: 'Frontend',         icon: Layers,      items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js', 'Framer Motion'] },
  { category: 'Backend',          icon: Code2,       items: ['Node.js', 'Python', 'FastAPI', 'Django', 'GraphQL', 'REST APIs'] },
  { category: 'Cloud & DevOps',   icon: Cloud,       items: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'CI/CD'] },
  { category: 'Data & Analytics', icon: BarChart3,   items: ['PostgreSQL', 'MongoDB', 'Redis', 'Apache Kafka', 'Power BI', 'Tableau'] },
  { category: 'Security',         icon: ShieldCheck, items: ['OAuth 2.0', 'JWT', 'SSL/TLS', 'OWASP', 'Penetration Testing', 'Compliance'] },
]

const whyTaiqon = [
  { icon: Award,  title: 'AI-First DNA',    desc: 'Every solution we build has AI baked in from day one — not bolted on as an afterthought.' },
  { icon: Globe2, title: 'Global Delivery',  desc: 'Headquartered in Dubai with delivery teams across UAE and India — built for global clients.' },
  { icon: Users,  title: 'Dedicated Teams',  desc: 'You get a focused team assigned to your project, not a rotating pool of freelancers.' },
  { icon: Zap,    title: 'Rapid Execution',  desc: 'We move fast. MVPs in 6–12 weeks, full platforms in months — without sacrificing quality.' },
]

// ─── ANIMATED PROGRESS BAR ───────────────────────────────────────────────────

function AnimatedProgressBar({
  label, pct, color, delay,
}: {
  label: string; pct: number; color: string; delay: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <div ref={ref} style={{ marginBottom: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
        <span style={{ fontSize: '11px', color: '#3D5A6B', fontWeight: 600 }}>{label}</span>
        <span style={{ fontSize: '11px', color, fontWeight: 700 }}>{pct}%</span>
      </div>
      <div style={{ height: '5px', background: 'rgba(44,140,172,0.1)', borderRadius: '999px', overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : { width: 0 }}
          transition={{ duration: 1.1, delay, ease: 'easeOut' }}
          style={{ height: '100%', background: `linear-gradient(90deg, ${color}, #4fcae4)`, borderRadius: '999px' }}
        />
      </div>
    </div>
  )
}

// ─── SERVICE CARD ─────────────────────────────────────────────────────────────

function ServiceCard({ svc, index }: { svc: typeof services[0]; index: number }) {
  const Icon = svc.icon
  const [hovered, setHovered] = useState(false)
  const cardRef = useRef(null)
  const inView = useInView(cardRef, { once: true })

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.55, delay: index * 0.13, ease: 'easeInOut' }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6 }}
      style={{
        background: 'white',
        borderRadius: '22px',
        border: `1px solid ${hovered ? svc.barColor : '#DDE6ED'}`,
        overflow: 'hidden',
        boxShadow: hovered
          ? `0 24px 56px rgba(44,140,172,0.18), 0 0 0 1px ${svc.barColor}22`
          : '0 4px 16px rgba(44,140,172,0.08)',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        display: 'flex',
        flexDirection: 'column' as const,
      }}
    >
      {/* Top accent bar */}
      <div style={{ height: '4px', background: `linear-gradient(90deg, ${svc.barColor}, #4fcae4)` }} />

      <div style={{ padding: '28px', flex: 1, display: 'flex', flexDirection: 'column' as const, position: 'relative' }}>
        {/* Background glow */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          style={{
            position: 'absolute', top: 0, right: 0,
            width: '200px', height: '200px',
            background: `radial-gradient(circle at top right, ${svc.barColor}18, transparent 70%)`,
            pointerEvents: 'none',
          }}
        />

        {/* Ghost number */}
        <div style={{
          position: 'absolute', top: '16px', right: '20px',
          fontSize: '64px', fontWeight: 900, color: 'rgba(44,140,172,0.05)',
          fontFamily: 'var(--font-exo2)', lineHeight: 1, userSelect: 'none' as const,
        }}>{svc.number}</div>

        {/* Icon */}
        <motion.div
          animate={{ rotate: hovered ? 8 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            width: '48px', height: '48px', borderRadius: '14px',
            background: `linear-gradient(135deg, ${svc.barColor}18, ${svc.barColor}30)`,
            border: `1px solid ${svc.barColor}40`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px',
          }}
        >
          <Icon size={22} color={svc.barColor} />
        </motion.div>

        <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '19px', color: '#0A2540', marginBottom: '8px' }}>{svc.title}</h3>
        <p style={{ color: '#3D5A6B', fontSize: '13.5px', lineHeight: 1.65, marginBottom: '16px' }}>{svc.description}</p>

        {/* Features */}
        <ul style={{ display: 'grid', gap: '6px', marginBottom: '18px' }} className="grid-cols-1 sm:grid-cols-2">
          {svc.features.map(f => (
            <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', color: '#3D5A6B', fontSize: '12px' }}>
              <CheckCircle2 size={12} color={svc.barColor} style={{ flexShrink: 0, marginTop: '2px' }} /> {f}
            </li>
          ))}
        </ul>

        {/* Animated Progress Bars */}
        <div style={{ marginBottom: '16px' }}>
          {svc.progress.map((p, pi) => (
            <AnimatedProgressBar
              key={p.label}
              label={p.label}
              pct={p.pct}
              color={svc.barColor}
              delay={index * 0.13 + pi * 0.15}
            />
          ))}
        </div>

        {/* Mini case study stat */}
        <motion.div
          animate={{
            borderColor: hovered ? svc.barColor : '#DDE6ED',
            background: hovered ? `${svc.barColor}0a` : '#f9fafb',
          }}
          style={{
            border: '1px solid #DDE6ED', borderRadius: '12px',
            padding: '10px 14px', marginBottom: '16px',
            display: 'flex', alignItems: 'center', gap: '12px',
            transition: 'all 0.3s ease',
          }}
        >
          <div style={{
            fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: '20px',
            color: svc.barColor, flexShrink: 0, minWidth: '52px',
          }}>{svc.stat.value}</div>
          <div>
            <div style={{ fontSize: '10px', fontWeight: 700, color: svc.barColor, letterSpacing: '1.5px', textTransform: 'uppercase' as const, marginBottom: '2px' }}>{svc.stat.label}</div>
            <div style={{ fontSize: '11px', color: '#3D5A6B', lineHeight: 1.5 }}>{svc.caseSnippet}</div>
          </div>
        </motion.div>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
          {svc.tags.map(tag => (
            <span key={tag} style={{
              padding: '3px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: 600,
              background: '#e8f6fb', color: '#1a6f8a', border: '1px solid #b3dded',
            }}>{tag}</span>
          ))}
        </div>

        {/* Learn More CTA */}
        <div style={{ marginTop: 'auto' }}>
          <motion.a
            href={svc.learnMoreHref}
            whileHover={{ x: 4 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              fontSize: '13px', fontWeight: 700, color: svc.barColor,
              textDecoration: 'none', letterSpacing: '0.3px',
            }}
          >
            Learn More <ExternalLink size={13} />
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}

// ─── MAIN CLIENT COMPONENT ────────────────────────────────────────────────────

export default function ServicesClient() {
  return (
    <main style={{ background: '#ffffff' }}>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{
        background: 'linear-gradient(135deg, #2c8cac 0%, #1a6f8a 40%, #2c8cac 100%)',
        padding: '120px 0 64px', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.08, backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)', width: '700px', height: '350px', background: 'radial-gradient(ellipse, rgba(255,255,255,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), #4fcae4, rgba(255,255,255,0.3), transparent)' }} />

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center' }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.5)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: 'rgba(255,255,255,0.85)', textTransform: 'uppercase' as const }}>What We Do</span>
              <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.5)', borderRadius: '2px' }} />
            </div>

            <h1 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(32px,5vw,62px)', color: '#ffffff', lineHeight: 1.05, marginBottom: '20px' }}>
              End-to-End{' '}
              <span style={{ color: '#4fcae4' }}>Digital Solutions</span>
              {' '}for the Modern Era
            </h1>
            <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.75, maxWidth: '580px', margin: '0 auto 36px' }}>
              From intelligent software and AI-powered products to world-class training and data-driven marketing — TAIQON delivers the full stack of capabilities your business needs to lead.
            </p>

            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="#services" style={{
                padding: '14px 32px', background: '#ffffff', color: '#2c8cac',
                fontWeight: 700, fontSize: '15px', borderRadius: '10px',
                textDecoration: 'none', boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
              }}>
                Explore Services <ArrowRight size={16} />
              </a>
              <Link href="/contact" style={{
                padding: '14px 32px', border: '2px solid rgba(255,255,255,0.5)',
                color: '#ffffff', fontWeight: 700, fontSize: '15px',
                borderRadius: '10px', textDecoration: 'none',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
              }}>
                Talk to Us
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            style={{ display: 'flex', justifyContent: 'center', gap: '56px', marginTop: '48px', paddingTop: '32px', borderTop: '1px solid rgba(255,255,255,0.15)', flexWrap: 'wrap' }}
          >
            {[
              ['50+', 'Projects Delivered'],
              ['30+', 'Enterprise Clients'],
              ['4',   'Core Service Areas'],
              ['98%', 'Client Satisfaction'],
            ].map(([val, label]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: '30px', color: '#4fcae4' }}>{val}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' as const, letterSpacing: '2px', marginTop: '4px' }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* ── CORE CAPABILITIES ── */}
      <section id="services" style={{ background: '#ffffff', padding: '64px 0', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.025, backgroundImage: 'radial-gradient(#2c8cac 1px, transparent 1px)', backgroundSize: '32px 32px', pointerEvents: 'none' }} />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ marginBottom: '40px' }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: '#1a6f8a', textTransform: 'uppercase' as const }}>Our Services</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,3.5vw,48px)', color: '#0A2540', lineHeight: 1.1, marginBottom: '12px' }}>
              Our Core{' '}
              <span style={{ background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Capabilities</span>
            </h2>
            <p style={{ color: '#3D5A6B', fontSize: '15px', lineHeight: 1.7, maxWidth: '560px' }}>
              From AI systems to digital growth — we bring the intelligence, strategy, and execution your business needs.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gap: '24px' }} className="grid-cols-1 lg:grid-cols-2">
            {services.map((svc, i) => (
              <ServiceCard key={svc.id} svc={svc} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* ── WHY TAIQON ── */}
      <section style={{ background: 'linear-gradient(135deg, #2c8cac 0%, #1a6f8a 100%)', padding: '64px 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.07, backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: '36px' }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.5)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: 'rgba(255,255,255,0.85)', textTransform: 'uppercase' as const }}>The TAIQON Edge</span>
              <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.5)', borderRadius: '2px' }} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(26px,3.5vw,46px)', color: '#ffffff', lineHeight: 1.1 }}>
              Why Partner <span style={{ color: '#4fcae4' }}>With Us?</span>
            </h2>
          </motion.div>

          <div style={{ display: 'grid', gap: '20px' }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {whyTaiqon.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div key={item.title}
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '18px', padding: '24px 20px', border: '1px solid rgba(255,255,255,0.2)', textAlign: 'center', transition: 'all 0.3s ease' }}
                >
                  <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                    <Icon size={22} color="#ffffff" />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '15px', color: '#ffffff', marginBottom: '8px' }}>{item.title}</h3>
                  <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.72)', lineHeight: 1.6 }}>{item.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* ── PROCESS ── */}
      <section id="process" style={{ background: '#ffffff', padding: '64px 0', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.025, backgroundImage: 'radial-gradient(#2c8cac 1px, transparent 1px)', backgroundSize: '32px 32px', pointerEvents: 'none' }} />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ marginBottom: '40px' }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: '#1a6f8a', textTransform: 'uppercase' as const }}>How We Work</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,3.5vw,48px)', color: '#0A2540', lineHeight: 1.1, marginBottom: '12px' }}>
              Our <span style={{ background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Strategic Process</span>
            </h2>
            <p style={{ color: '#3D5A6B', fontSize: '15px', lineHeight: 1.7, maxWidth: '520px' }}>
              A proven 6-step framework that takes your idea from discovery to a live, scalable digital product.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gap: '20px' }} className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {process.map((step, i) => {
              const Icon = step.icon
              return (
                <motion.div key={step.step}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(44,140,172,0.12)' }}
                  style={{ padding: '24px', background: 'white', borderRadius: '18px', border: '1px solid #DDE6ED', boxShadow: '0 4px 16px rgba(44,140,172,0.07)', transition: 'all 0.3s ease' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg,#1a6f8a,#2c8cac)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={18} color="#fff" />
                    </div>
                    <span style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: '13px', color: '#2c8cac', letterSpacing: '2px' }}>{step.step}</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '16px', color: '#0A2540', marginBottom: '8px' }}>{step.title}</h3>
                  <p style={{ color: '#3D5A6B', fontSize: '13.5px', lineHeight: 1.65 }}>{step.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* ── TECHNOLOGIES ── */}
      <section style={{ background: '#e8f6fb', padding: '64px 0', position: 'relative' }}>
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ marginBottom: '40px' }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: '#1a6f8a', textTransform: 'uppercase' as const }}>Tech Stack</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,3.5vw,48px)', color: '#0A2540', lineHeight: 1.1, marginBottom: '12px' }}>
              Technologies <span style={{ background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>We Master</span>
            </h2>
            <p style={{ color: '#3D5A6B', fontSize: '15px', lineHeight: 1.7, maxWidth: '520px' }}>
              We work with the most powerful and modern technology stack to deliver scalable, future-proof solutions.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gap: '18px' }} className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {technologies.map((tech, i) => {
              const Icon = tech.icon
              return (
                <motion.div key={tech.category}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }}
                  whileHover={{ y: -4, boxShadow: '0 16px 36px rgba(44,140,172,0.12)' }}
                  style={{ padding: '22px', background: 'white', borderRadius: '16px', border: '1px solid #b3dded', boxShadow: '0 2px 10px rgba(44,140,172,0.06)', transition: 'all 0.3s ease' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(44,140,172,0.1)', border: '1px solid rgba(44,140,172,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={17} color="#1a6f8a" />
                    </div>
                    <span style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '14px', color: '#0A2540' }}>{tech.category}</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                    {tech.items.map(item => (
                      <span key={item} style={{ padding: '3px 9px', borderRadius: '8px', fontSize: '11.5px', fontWeight: 600, background: '#e8f6fb', color: '#1a6f8a', border: '1px solid #b3dded' }}>{item}</span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: 'linear-gradient(135deg, #2c8cac 0%, #1a6f8a 50%, #2c8cac 100%)', padding: '80px 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.07, backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 6, repeat: Infinity }}
          style={{ position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '350px', background: 'radial-gradient(ellipse, rgba(255,255,255,0.12) 0%, transparent 70%)', pointerEvents: 'none' }}
        />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ textAlign: 'center' }}
          >
            <motion.div
              animate={{ boxShadow: ['0 0 0px rgba(255,255,255,0)', '0 0 24px rgba(255,255,255,0.3)', '0 0 0px rgba(255,255,255,0)'] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '52px', height: '52px', borderRadius: '16px', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', marginBottom: '24px' }}
            >
              <Zap size={22} color="#ffffff" />
            </motion.div>

            <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,4vw,52px)', color: 'white', lineHeight: 1.1, marginBottom: '16px' }}>
              Let's Build Something{' '}
              <span style={{ color: '#4fcae4' }}>Extraordinary</span>
            </h2>
            <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, maxWidth: '520px', margin: '0 auto 36px' }}>
              Whether you're scaling a digital product, automating operations, or training your team — TAIQON is your strategic technology partner.
            </p>

            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/contact" style={{
                padding: '14px 32px', background: '#ffffff', color: '#2c8cac',
                fontWeight: 700, fontSize: '15px', borderRadius: '12px',
                textDecoration: 'none', boxShadow: '0 8px 28px rgba(0,0,0,0.15)',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
              }}>
                Book a Free Consultation <ArrowRight size={18} />
              </Link>
              <Link href="/training" style={{
                padding: '14px 32px', border: '2px solid rgba(255,255,255,0.45)',
                color: '#ffffff', fontWeight: 700, fontSize: '15px',
                borderRadius: '12px', textDecoration: 'none',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
              }}>
                Explore Training <Globe2 size={18} />
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Separator */}
      <div style={{ height: '40px', background: 'linear-gradient(90deg, #1a6f8a, #2c8cac, #4fcae4, #2c8cac, #1a6f8a)' }} />

      <Footer />
    </main>
  )
}