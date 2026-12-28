'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import {
  Clock, BarChart2, ArrowRight, ChevronDown, CheckCircle2,
  Brain, Code2, Cloud, LineChart, Award, BookOpen, Users, Zap,
  TrendingUp, Star, GraduationCap, Globe2, Briefcase, Target
} from 'lucide-react'

// ─── DATA ────────────────────────────────────────────────────────────────────

const programs = [
  {
    id: 1,
    badge: 'Artificial Intelligence',
    badgeColor: '#2c8cac',
    badgeBg: 'rgba(44,140,172,0.10)',
    barColor: '#2c8cac',
    accentColor: '#4fcae4',
    icon: Brain,
    title: 'AI & Machine Learning',
    duration: '12 Weeks',
    level: 'All Levels',
    students: '200+',
    description: 'Master the full AI pipeline — from data preprocessing and model training to deploying production-grade AI systems used by real businesses.',
    curriculum: [
      'Python for Data Science & AI',
      'Mathematics for ML (Linear Algebra, Statistics)',
      'Supervised & Unsupervised Learning',
      'Neural Networks & Deep Learning',
      'Natural Language Processing (NLP)',
      'Computer Vision',
      'Model Deployment & MLOps',
      'Capstone Project: Real-world AI System',
    ],
    outcomes: ['Build & deploy AI models', 'Work with TensorFlow & PyTorch', 'NLP & Computer Vision projects', 'Production ML pipelines'],
    stat: { value: '94%', label: 'Job Placement Rate' },
    miniCase: 'Graduates placed in AI roles at UAE tech firms within 3 months of completion.',
    progress: [
      { label: 'Curriculum Depth', pct: 96 },
      { label: 'Hands-on Projects', pct: 90 },
      { label: 'Industry Relevance', pct: 98 },
    ],
  },
  {
    id: 2,
    badge: 'Development',
    badgeColor: '#1a6f8a',
    badgeBg: 'rgba(26,111,138,0.10)',
    barColor: '#1a6f8a',
    accentColor: '#2c8cac',
    icon: Code2,
    title: 'Full-Stack Development',
    duration: '16 Weeks',
    level: 'Intermediate',
    students: '350+',
    description: 'From zero to full-stack engineer — build modern web and mobile applications using the latest React, Node.js, and cloud deployment technologies.',
    curriculum: [
      'HTML, CSS & Modern JavaScript (ES6+)',
      'React.js & Next.js',
      'Node.js & Express Backend',
      'Databases: PostgreSQL & MongoDB',
      'REST APIs & GraphQL',
      'Cloud Deployment (AWS/Vercel)',
      'CI/CD Pipelines & DevOps Basics',
      'Capstone Project: Full SaaS App',
    ],
    outcomes: ['Build full-stack web apps', 'React & Next.js mastery', 'Backend API development', 'Cloud deployment skills'],
    stat: { value: '350+', label: 'Students Enrolled' },
    miniCase: 'Most enrolled program — graduates shipped real SaaS products within the course.',
    progress: [
      { label: 'Project Coverage', pct: 94 },
      { label: 'Mentorship Quality', pct: 92 },
      { label: 'Employer Demand', pct: 97 },
    ],
  },
  {
    id: 3,
    badge: 'Cloud & DevOps',
    badgeColor: '#0d5470',
    badgeBg: 'rgba(13,84,112,0.10)',
    barColor: '#0d5470',
    accentColor: '#2c8cac',
    icon: Cloud,
    title: 'Cloud Computing & DevOps',
    duration: '10 Weeks',
    level: 'All Levels',
    students: '180+',
    description: 'Build, deploy, and manage cloud-native infrastructure. Master AWS, Azure, GCP, Kubernetes, and the DevOps practices used by top tech companies.',
    curriculum: [
      'Cloud Fundamentals (AWS, Azure, GCP)',
      'Linux & Bash Scripting',
      'Docker & Containerization',
      'Kubernetes Orchestration',
      'Infrastructure as Code (Terraform)',
      'CI/CD with GitHub Actions',
      'Cloud Security & Cost Optimization',
      'Capstone: Cloud-Native Architecture',
    ],
    outcomes: ['AWS/Azure/GCP certifications', 'Kubernetes & Docker mastery', 'CI/CD pipeline setup', 'Cloud architecture design'],
    stat: { value: '3×', label: 'Avg Salary Increase' },
    miniCase: 'Graduates report 3× salary growth after earning cloud certifications.',
    progress: [
      { label: 'Certification Prep', pct: 98 },
      { label: 'Lab Environments', pct: 95 },
      { label: 'Career Outcomes', pct: 91 },
    ],
  },
  {
    id: 4,
    badge: 'Data Science',
    badgeColor: '#2c8cac',
    badgeBg: 'rgba(44,140,172,0.10)',
    barColor: '#2c8cac',
    accentColor: '#4fcae4',
    icon: LineChart,
    title: 'Data Science & Analytics',
    duration: '14 Weeks',
    level: 'Beginner+',
    students: '250+',
    description: 'Turn raw data into powerful business insights. Learn Python, SQL, statistics, visualization, and predictive modeling used by data-driven companies worldwide.',
    curriculum: [
      'Python & Pandas for Data Analysis',
      'SQL & Database Querying',
      'Statistics & Probability',
      'Data Visualization (Matplotlib, Seaborn, Tableau)',
      'Machine Learning for Data Science',
      'Business Intelligence & Dashboards',
      'Big Data Fundamentals',
      'Capstone: End-to-End Data Project',
    ],
    outcomes: ['Python & SQL mastery', 'Data visualization skills', 'Predictive modeling', 'Business intelligence tools'],
    stat: { value: '250+', label: 'Alumni Worldwide' },
    miniCase: 'Alumni now work as data analysts at enterprises across UAE, India & Europe.',
    progress: [
      { label: 'Tool Coverage', pct: 93 },
      { label: 'Real Dataset Practice', pct: 96 },
      { label: 'Business Applicability', pct: 95 },
    ],
  },
]

const certifications = [
  {
    icon: Award,
    title: 'TAIQON Certified Professional',
    desc: 'Industry-recognized certificate issued upon successful completion of the program and capstone project.',
    stat: '1000+',
    statLabel: 'Certificates Issued',
    color: '#2c8cac',
  },
  {
    icon: Briefcase,
    title: 'Hands-on Portfolio',
    desc: 'Graduate with a real project portfolio that demonstrates your skills to employers and clients.',
    stat: '8',
    statLabel: 'Projects per Program',
    color: '#1a6f8a',
  },
  {
    icon: Target,
    title: 'Career Support',
    desc: 'CV review, LinkedIn optimization, mock interviews, and job placement assistance for all graduates.',
    stat: '94%',
    statLabel: 'Placement Rate',
    color: '#2c8cac',
  },
  {
    icon: Globe2,
    title: 'Lifetime Alumni Access',
    desc: 'Access to updated course materials, alumni network, and exclusive workshops — forever.',
    stat: '1000+',
    statLabel: 'Alumni Network',
    color: '#1a6f8a',
  },
]

const faqs = [
  { q: 'Do I need prior experience to join?',          a: 'Most programs are designed for all levels. The AI & ML and Data Science programs have beginner-friendly tracks. Full-Stack is recommended for those with basic programming knowledge.' },
  { q: 'Are classes online or offline?',               a: 'We offer both! Online live sessions via Zoom and offline classes at our Dubai facility. You can choose your preferred mode at enrollment.' },
  { q: 'What is the class schedule?',                  a: 'Classes run on weekdays (evenings) and weekends to accommodate working professionals. Typically 3 sessions per week, 2 hours each.' },
  { q: 'Will I get a certificate?',                    a: 'Yes! Upon completing the program and your capstone project, you receive a TAIQON Certified Professional certificate, which is recognized by our industry partners.' },
  { q: 'Is there any installment option?',             a: 'Yes, we offer flexible payment plans — monthly installments with no hidden fees. Contact us for details tailored to your program.' },
  { q: 'What happens after I complete the course?',    a: 'You get lifetime alumni access, career support including job placement assistance, and access to our exclusive alumni network of 1000+ professionals.' },
]

// ─── ANIMATED PROGRESS BAR ───────────────────────────────────────

function AnimatedProgressBar({ label, pct, color, delay }: { label: string; pct: number; color: string; delay: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <div ref={ref} style={{ marginBottom: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
        <span style={{ fontSize: '11px', color: '#3D5A6B', fontWeight: 600 }}>{label}</span>
        <span style={{ fontSize: '11px', color: color, fontWeight: 700 }}>{pct}%</span>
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

// ─── PROGRAM CARD ─────────────────────────────────────────────────

function ProgramCard({ program, index }: { program: typeof programs[0]; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const [hovered, setHovered] = useState(false)
  const Icon = program.icon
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
        background: 'white', borderRadius: '24px',
        border: `1px solid ${hovered ? program.barColor : '#DDE6ED'}`,
        overflow: 'hidden',
        boxShadow: hovered
          ? `0 24px 56px rgba(44,140,172,0.18), 0 0 0 1px ${program.barColor}22`
          : '0 4px 16px rgba(44,140,172,0.08)',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        display: 'flex', flexDirection: 'column' as const,
      }}
    >
      {/* Top accent bar */}
      <div style={{ height: '4px', background: `linear-gradient(90deg, ${program.barColor}, #4fcae4)` }} />

      <div style={{ padding: '32px', flex: 1, display: 'flex', flexDirection: 'column' as const, position: 'relative' }}>

        {/* Background glow on hover */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          style={{
            position: 'absolute', top: 0, right: 0,
            width: '220px', height: '220px',
            background: `radial-gradient(circle at top right, ${program.barColor}15, transparent 70%)`,
            pointerEvents: 'none',
          }}
        />

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
          <motion.div
            animate={{ rotate: hovered ? 8 : 0 }}
            transition={{ duration: 0.3 }}
            style={{
              width: '52px', height: '52px', borderRadius: '14px',
              background: `linear-gradient(135deg, ${program.barColor}18, ${program.barColor}30)`,
              border: `1px solid ${program.barColor}40`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}
          >
            <Icon size={24} color={program.barColor} />
          </motion.div>
          <div>
            <span style={{
              display: 'inline-block', padding: '3px 10px', borderRadius: '100px',
              fontSize: '10px', fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '1px',
              background: program.badgeBg, color: program.badgeColor, marginBottom: '6px',
            }}>{program.badge}</span>
            <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '20px', color: '#0A2540', lineHeight: 1.2 }}>
              {program.title}
            </h3>
          </div>
        </div>

        <p style={{ fontSize: '14px', color: '#3D5A6B', lineHeight: 1.7, marginBottom: '18px' }}>
          {program.description}
        </p>

        {/* Meta row */}
        <div style={{ display: 'flex', gap: '20px', marginBottom: '18px', flexWrap: 'wrap' }}>
          {[
            { icon: Clock,     text: program.duration },
            { icon: BarChart2, text: program.level },
            { icon: Users,     text: `${program.students} enrolled` },
          ].map(({ icon: MIcon, text }) => (
            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#3D5A6B', fontWeight: 500 }}>
              <MIcon size={14} color={program.barColor} /> {text}
            </div>
          ))}
        </div>

        {/* Animated progress bars */}
        <div style={{ marginBottom: '18px' }}>
          {program.progress.map((p, pi) => (
            <AnimatedProgressBar key={p.label} label={p.label} pct={p.pct} color={program.barColor} delay={index * 0.13 + pi * 0.15} />
          ))}
        </div>

        {/* Mini case study stat */}
        <motion.div
          animate={{ borderColor: hovered ? program.barColor : '#DDE6ED', background: hovered ? `${program.barColor}0a` : '#f9fafb' }}
          style={{
            border: '1px solid #DDE6ED', borderRadius: '12px',
            padding: '12px 16px', marginBottom: '18px',
            display: 'flex', alignItems: 'center', gap: '12px',
            transition: 'all 0.3s ease',
          }}
        >
          <div style={{
            fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: '22px',
            color: program.barColor, flexShrink: 0, minWidth: '56px',
          }}>{program.stat.value}</div>
          <div>
            <div style={{ fontSize: '10px', fontWeight: 700, color: program.barColor, letterSpacing: '1.5px', textTransform: 'uppercase' as const, marginBottom: '2px' }}>{program.stat.label}</div>
            <div style={{ fontSize: '11.5px', color: '#3D5A6B', lineHeight: 1.5 }}>{program.miniCase}</div>
          </div>
        </motion.div>

        {/* Outcome tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
          {program.outcomes.map(o => (
            <span key={o} style={{
              padding: '4px 12px', borderRadius: '100px', fontSize: '12px', fontWeight: 600,
              background: '#e8f6fb', color: '#1a6f8a', border: '1px solid #b3dded',
            }}>{o}</span>
          ))}
        </div>

        {/* Expand curriculum */}
        <button
          onClick={() => setExpanded(!expanded)}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: '13px', fontWeight: 700, color: program.barColor,
            padding: '8px 0', marginBottom: expanded ? '16px' : '0',
          }}
        >
          <BookOpen size={15} />
          {expanded ? 'Hide Curriculum' : 'View Full Curriculum'}
          <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3 }} style={{ display: 'flex' }}>
            <ChevronDown size={15} />
          </motion.span>
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{
                background: '#e8f6fb', borderRadius: '16px', padding: '20px 24px',
                border: '1px solid #b3dded', marginBottom: '20px',
              }}>
                <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '2px', color: '#1a6f8a', textTransform: 'uppercase' as const, marginBottom: '14px' }}>
                  Curriculum Overview
                </p>
                <div style={{ display: 'grid', gap: '10px' }} className="grid-cols-1 sm:grid-cols-2">
                  {program.curriculum.map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <CheckCircle2 size={14} color={program.barColor} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span style={{ fontSize: '13px', color: '#3D5A6B', lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Enroll CTA */}
        <div style={{ marginTop: 'auto' }}>
          <Link href="/contact"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '12px 28px', borderRadius: '12px',
              background: `linear-gradient(135deg, ${program.barColor}, #2c8cac)`,
              color: 'white', fontWeight: 700, fontSize: '14px', textDecoration: 'none',
              boxShadow: `0 6px 20px ${program.barColor}40`,
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 10px 28px ${program.barColor}55` }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = `0 6px 20px ${program.barColor}40` }}
          >
            Enroll Now <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

// ─── FAQ ITEM ─────────────────────────────────────────────────────

function FaqItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      style={{
        border: `1px solid ${open ? '#2c8cac' : '#DDE6ED'}`,
        borderRadius: '14px', overflow: 'hidden',
        background: open ? '#e8f6fb' : 'white',
        boxShadow: open ? '0 4px 20px rgba(44,140,172,0.12)' : '0 2px 8px rgba(0,0,0,0.04)',
        transition: 'all 0.3s ease',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{ width: '100%', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' as const }}
      >
        <span style={{ fontFamily: 'var(--font-exo2)', fontWeight: 700, fontSize: '15px', color: '#0A2540' }}>{faq.q}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown size={20} color="#1a6f8a" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ padding: '0 24px 20px', fontSize: '14px', color: '#3D5A6B', lineHeight: 1.7 }}>{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─── CERT CARD ────────────────────────────────────────────────────

function CertCard({ cert, index }: { cert: typeof certifications[0]; index: number }) {
  const Icon = cert.icon
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6 }}
      style={{
        background: 'rgba(255,255,255,0.12)', borderRadius: '22px', padding: '32px 24px',
        border: `1px solid ${hovered ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.2)'}`,
        textAlign: 'center', transition: 'all 0.3s ease', position: 'relative', overflow: 'hidden',
      }}
    >
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        style={{
          position: 'absolute', top: '-20px', left: '50%', transform: 'translateX(-50%)',
          width: '120px', height: '120px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.15), transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <motion.div
        animate={{ rotate: hovered ? 8 : 0, scale: hovered ? 1.08 : 1 }}
        transition={{ duration: 0.3 }}
        style={{
          width: '60px', height: '60px', borderRadius: '18px',
          background: 'rgba(255,255,255,0.18)',
          border: '1px solid rgba(255,255,255,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px',
        }}
      >
        <Icon size={26} color="#ffffff" />
      </motion.div>
      <div style={{
        fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: '32px',
        color: '#4fcae4', lineHeight: 1, marginBottom: '4px',
      }}>{cert.stat}</div>
      <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '2px', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' as const, marginBottom: '16px' }}>
        {cert.statLabel}
      </div>
      <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '16px', color: '#ffffff', marginBottom: '10px' }}>
        {cert.title}
      </h3>
      <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.72)', lineHeight: 1.7 }}>
        {cert.desc}
      </p>
    </motion.div>
  )
}

// ─── CLIENT COMPONENT ─────────────────────────────────────────────

export default function TrainingClient() {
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
          animate={{ scale: [1, 1.15, 1], opacity: [0.06, 0.14, 0.06] }}
          transition={{ duration: 7, repeat: Infinity }}
          style={{ position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)', width: '800px', height: '400px', background: 'radial-gradient(ellipse, rgba(255,255,255,0.12) 0%, transparent 70%)', pointerEvents: 'none' }}
        />
        <motion.div
          animate={{ x: [0, 30, 0], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 9, repeat: Infinity }}
          style={{ position: 'absolute', bottom: '60px', left: '-80px', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(79,202,228,0.2) 0%, transparent 70%)', pointerEvents: 'none', borderRadius: '50%' }}
        />
        <motion.div
          animate={{ x: [0, -20, 0], opacity: [0.04, 0.09, 0.04] }}
          transition={{ duration: 11, repeat: Infinity }}
          style={{ position: 'absolute', top: '30px', right: '-60px', width: '350px', height: '350px', background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)', pointerEvents: 'none', borderRadius: '50%' }}
        />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), #4fcae4, rgba(255,255,255,0.3), transparent)' }} />

        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            style={{ maxWidth: '740px', margin: '0 auto', textAlign: 'center' }}>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}
            >
              <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.4)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: 'rgba(255,255,255,0.9)', textTransform: 'uppercase' as const }}>Learn With Us</span>
              <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.4)', borderRadius: '2px' }} />
            </motion.div>

            <h1 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(32px,5vw,64px)', color: '#ffffff', lineHeight: 1.05, marginBottom: '20px' }}>
              Master the Technologies{' '}
              <span style={{ color: '#4fcae4' }}>Shaping Tomorrow</span>
            </h1>
            <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.78)', lineHeight: 1.75, marginBottom: '36px', maxWidth: '580px', margin: '0 auto 36px' }}>
              Online & offline programs in AI, development, cloud, and data science — built for students, professionals, and enterprises in Dubai and beyond.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '32px' }}
            >
              {['AI & Machine Learning', 'Full-Stack Dev', 'Cloud & DevOps', 'Data Science'].map((pill, i) => (
                <motion.span
                  key={pill}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.08 }}
                  whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.25)' }}
                  style={{
                    padding: '6px 16px', borderRadius: '100px', fontSize: '12px', fontWeight: 600,
                    background: 'rgba(255,255,255,0.15)', color: '#ffffff',
                    border: '1px solid rgba(255,255,255,0.3)', cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >{pill}</motion.span>
              ))}
            </motion.div>

            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <motion.a
                href="#programs"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: '14px 32px', background: '#ffffff', color: '#2c8cac',
                  fontWeight: 700, fontSize: '15px', borderRadius: '12px',
                  textDecoration: 'none', boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                }}
              >
                View Programs <ArrowRight size={16} />
              </motion.a>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/contact" style={{
                  padding: '14px 32px', border: '2px solid rgba(255,255,255,0.45)',
                  color: '#ffffff', fontWeight: 700, fontSize: '15px',
                  borderRadius: '12px', textDecoration: 'none',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                }}>
                  Talk to Advisor
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Stats */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0', marginTop: '60px', paddingTop: '40px', borderTop: '1px solid rgba(255,255,255,0.15)', flexWrap: 'wrap' }}>
            {[
              { value: '4',     label: 'Programs',        icon: GraduationCap },
              { value: '1000+', label: 'Students Trained', icon: Users },
              { value: '95%',   label: 'Completion Rate',  icon: TrendingUp },
              { value: 'Dubai', label: 'HQ Location',      icon: Globe2 },
            ].map((s, i) => {
              const SIcon = s.icon
              return (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.12 }}
                  style={{ textAlign: 'center', padding: '0 40px', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.15)' : 'none' }}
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

      {/* ── PROGRAMS ── */}
      <section id="programs" style={{ background: '#ffffff', padding: '96px 0', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.025, backgroundImage: 'radial-gradient(#2c8cac 1px, transparent 1px)', backgroundSize: '32px 32px', pointerEvents: 'none' }} />
        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ marginBottom: '56px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: '#1a6f8a', textTransform: 'uppercase' as const }}>Our Programs</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,3.5vw,50px)', color: '#0A2540', lineHeight: 1.1, marginBottom: '16px' }}>
              Training{' '}
              <span style={{ background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Programs</span>
            </h2>
            <p style={{ color: '#3D5A6B', fontSize: '16px', lineHeight: 1.7, maxWidth: '520px' }}>
              Click on any program to explore the full curriculum. Each program ends with a real-world capstone project and career support.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gap: '28px' }} className="grid-cols-1 lg:grid-cols-2">
            {programs.map((program, i) => (
              <ProgramCard key={program.id} program={program} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* ── CERTIFICATION ── */}
      <section style={{
        background: 'linear-gradient(135deg, #2c8cac 0%, #1a6f8a 100%)',
        padding: '96px 0', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.07, backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), #4fcae4, rgba(255,255,255,0.3), transparent)' }} />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.12, 0.05] }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{ position: 'absolute', top: '-60px', left: '50%', transform: 'translateX(-50%)', width: '700px', height: '350px', background: 'radial-gradient(ellipse, rgba(255,255,255,0.1) 0%, transparent 70%)', pointerEvents: 'none' }}
        />

        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '56px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.4)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: 'rgba(255,255,255,0.9)', textTransform: 'uppercase' as const }}>What You Get</span>
              <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.4)', borderRadius: '2px' }} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,3.5vw,50px)', color: '#ffffff', lineHeight: 1.1, marginBottom: '16px' }}>
              Certification & <span style={{ color: '#4fcae4' }}>Benefits</span>
            </h2>
            <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.72)', lineHeight: 1.7, maxWidth: '480px', margin: '0 auto' }}>
              Every program comes with tangible outcomes — not just knowledge, but proof of it.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {certifications.map((cert, i) => (
              <CertCard key={cert.title} cert={cert} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.5 }}
            style={{ marginTop: '48px', paddingTop: '40px', borderTop: '1px solid rgba(255,255,255,0.15)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '32px', flexWrap: 'wrap' }}
          >
            {[
              { icon: Star,         text: '4.9/5 avg. rating from 1000+ students' },
              { icon: CheckCircle2, text: 'Industry-recognized certificates' },
              { icon: Globe2,       text: 'Alumni in UAE, India & Europe' },
            ].map(({ icon: TIcon, text }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.8)', fontSize: '13px', fontWeight: 500 }}>
                <TIcon size={15} color="#4fcae4" /> {text}
              </div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* ── FAQ ── */}
      <section style={{ background: '#ffffff', padding: '96px 0', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.025, backgroundImage: 'radial-gradient(#2c8cac 1px, transparent 1px)', backgroundSize: '32px 32px', pointerEvents: 'none' }} />
        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '56px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: '#1a6f8a', textTransform: 'uppercase' as const }}>FAQ</span>
              <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#2c8cac,#1a6f8a)', borderRadius: '2px' }} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,3.5vw,50px)', color: '#0A2540', lineHeight: 1.1 }}>
              Frequently Asked{' '}
              <span style={{ background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Questions</span>
            </h2>
          </motion.div>
          <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column' as const, gap: '12px' }}>
            {faqs.map((faq, i) => <FaqItem key={i} faq={faq} index={i} />)}
          </div>
        </Container>
      </section>

      {/* ── ENROLLMENT CTA ── */}
      <section style={{
        background: 'linear-gradient(135deg, #2c8cac 0%, #1a6f8a 50%, #2c8cac 100%)',
        padding: '96px 0', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.07, backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), #4fcae4, rgba(255,255,255,0.3), transparent)' }} />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 6, repeat: Infinity }}
          style={{ position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)', width: '700px', height: '400px', background: 'radial-gradient(ellipse, rgba(255,255,255,0.12) 0%, transparent 70%)', pointerEvents: 'none' }}
        />

        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ textAlign: 'center' }}>
            <motion.div
              animate={{ boxShadow: ['0 0 0px rgba(255,255,255,0)', '0 0 24px rgba(255,255,255,0.25)', '0 0 0px rgba(255,255,255,0)'] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', marginBottom: '28px' }}>
              <Award size={24} color="#ffffff" />
            </motion.div>
            <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,4vw,54px)', color: 'white', lineHeight: 1.1, marginBottom: '20px' }}>
              Ready to Start Your{' '}
              <span style={{ color: '#4fcae4' }}>Learning Journey?</span>
            </h2>
            <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, maxWidth: '520px', margin: '0 auto 44px' }}>
              Enroll today and take the first step toward mastering the technologies that are shaping the future.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/contact" style={{
                  padding: '16px 36px', background: '#ffffff', color: '#2c8cac',
                  fontWeight: 700, fontSize: '15px', borderRadius: '12px',
                  textDecoration: 'none', boxShadow: '0 8px 28px rgba(0,0,0,0.15)',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                }}>
                  Enroll Now <ArrowRight size={18} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/contact" style={{
                  padding: '16px 36px', border: '2px solid rgba(255,255,255,0.45)',
                  color: '#ffffff', fontWeight: 700, fontSize: '15px',
                  borderRadius: '12px', textDecoration: 'none',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                }}>
                  Talk to an Advisor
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