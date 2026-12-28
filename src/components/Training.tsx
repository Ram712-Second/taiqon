'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Clock, BarChart2, ArrowRight, Users } from 'lucide-react'
import Container from '@/components/Container'

const C = {
  primary: '#2c8cac',
  mid:     '#1a6f8a',
  navy:    '#0A2540',
  accent:  '#4fcae4',
}

const programs = [
  {
    id: 1,
    badge: 'Artificial Intelligence',
    badgeColor: '#2c8cac',
    badgeBg: 'rgba(44,140,172,0.12)',
    title: 'AI & Machine Learning',
    description: 'Neural networks, NLP, computer vision, and deploying AI models at production scale.',
    duration: '12 Weeks',
    level: 'All Levels',
    enrolled: '200+',
    barColor: '#2c8cac',
    glowColor: 'rgba(44,140,172,0.22)',
    icon: '🤖',
  },
  {
    id: 2,
    badge: 'Development',
    badgeColor: '#1a6f8a',
    badgeBg: 'rgba(26,111,138,0.12)',
    title: 'Full-Stack Development',
    description: 'React, Node.js, cloud deployment — from design systems to CI/CD pipelines.',
    duration: '16 Weeks',
    level: 'Intermediate',
    enrolled: '350+',
    barColor: '#1a6f8a',
    glowColor: 'rgba(26,111,138,0.22)',
    icon: '💻',
  },
  {
    id: 3,
    badge: 'Cloud & DevOps',
    badgeColor: '#2c8cac',
    badgeBg: 'rgba(44,140,172,0.12)',
    title: 'Cloud Computing',
    description: 'AWS, Azure, GCP, Kubernetes — build cloud-native infrastructure from day one.',
    duration: '10 Weeks',
    level: 'All Levels',
    enrolled: '180+',
    barColor: '#2c8cac',
    glowColor: 'rgba(44,140,172,0.22)',
    icon: '☁️',
  },
  {
    id: 4,
    badge: 'Data Science',
    badgeColor: '#1a6f8a',
    badgeBg: 'rgba(26,111,138,0.12)',
    title: 'Data Science & Analytics',
    description: 'Python, statistics, visualization, and predictive modeling for real-world challenges.',
    duration: '14 Weeks',
    level: 'Beginner+',
    enrolled: '220+',
    barColor: '#1a6f8a',
    glowColor: 'rgba(26,111,138,0.22)',
    icon: '📊',
  },
]

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0  },
}

export default function Training() {
  return (
    <section id="training" style={{
      background: '#ffffff',
      padding: '96px 0',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Background blobs */}
      <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '450px', height: '450px', background: 'radial-gradient(circle, rgba(44,140,172,0.06) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-150px', left: '-80px', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(44,140,172,0.05) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, opacity: 0.025, pointerEvents: 'none', backgroundImage: 'radial-gradient(#2c8cac 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <Container className="relative z-10">

        {/* ── Header with stagger ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          style={{ marginBottom: '56px' }}
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div style={{ width: '28px', height: '2px', background: `linear-gradient(90deg,${C.mid},${C.primary})`, borderRadius: '2px' }} />
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: C.mid, textTransform: 'uppercase' }}>Learn With Us</span>
          </motion.div>

          <motion.h2 variants={fadeUp} transition={{ duration: 0.5 }}
            style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,3.5vw,50px)', color: C.navy, lineHeight: 1.1, marginBottom: '16px' }}>
            Training{' '}
            <span style={{ background: `linear-gradient(90deg,${C.mid},${C.primary})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', color: 'transparent', display: 'inline-block' }}>
              Programs
            </span>
          </motion.h2>

          <motion.p variants={fadeUp} transition={{ duration: 0.5 }}
            style={{ color: '#3D5A6B', fontSize: '16px', lineHeight: 1.7, maxWidth: '520px' }}>
            Master the technologies shaping tomorrow. Online & offline programs for students, professionals, and enterprises.
          </motion.p>
        </motion.div>

        {/* ── Cards ── */}
        <div style={{ display: 'grid', gap: '20px' }} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program, i) => (
            <motion.div key={program.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              whileHover={{
                y: -8,
                boxShadow: `0 28px 56px ${program.glowColor}`,
                borderColor: program.barColor,
              }}
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                border: '1px solid #DDE6ED',
                overflow: 'hidden',
                display: 'flex', flexDirection: 'column',
                transition: 'border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease',
                boxShadow: '0 2px 16px rgba(10,37,64,0.06)',
                cursor: 'default',
              }}
            >
              {/* Top animated bar */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.1, ease: 'easeOut' }}
                style={{
                  height: '4px',
                  background: `linear-gradient(90deg, ${program.barColor}, ${program.barColor}66)`,
                  transformOrigin: 'left',
                }}
              />

              <div style={{ padding: '28px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>

                {/* Icon with bounce on hover */}
                <motion.div
                  whileHover={{ scale: 1.18, rotate: -6 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 12 }}
                  style={{
                    width: '52px', height: '52px', borderRadius: '14px',
                    background: program.badgeBg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '24px', marginBottom: '16px',
                    border: `1px solid ${program.barColor}30`,
                    cursor: 'default',
                  }}
                >
                  {program.icon}
                </motion.div>

                {/* Badge */}
                <span style={{
                  display: 'inline-block', padding: '4px 12px', borderRadius: '100px',
                  fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px',
                  background: program.badgeBg, color: program.badgeColor,
                  marginBottom: '14px', alignSelf: 'flex-start',
                  border: `1px solid ${program.barColor}25`,
                }}>{program.badge}</span>

                <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '17px', color: C.navy, marginBottom: '10px' }}>
                  {program.title}
                </h3>

                <p style={{ color: '#7A92A3', fontSize: '13px', lineHeight: 1.7, flex: 1, marginBottom: '20px' }}>
                  {program.description}
                </p>

                {/* Meta pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                  {[
                    { icon: Clock,    text: program.duration },
                    { icon: BarChart2, text: program.level   },
                    { icon: Users,    text: program.enrolled },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} style={{
                      display: 'inline-flex', alignItems: 'center', gap: '5px',
                      padding: '4px 10px', borderRadius: '100px',
                      background: `${program.barColor}0e`,
                      border: `1px solid ${program.barColor}22`,
                      fontSize: '11px', color: '#3D5A6B', fontWeight: 600,
                    }}>
                      <Icon size={11} color={program.barColor} />
                      {text}
                    </div>
                  ))}
                </div>

                {/* Per-card Enroll button */}
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Link href="/training"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '8px',
                      padding: '10px 20px', borderRadius: '10px',
                      background: `linear-gradient(135deg, ${program.barColor}18, ${program.barColor}10)`,
                      border: `1px solid ${program.barColor}40`,
                      color: program.barColor, fontWeight: 700, fontSize: '13px',
                      textDecoration: 'none',
                      transition: 'background 0.2s',
                    }}>
                    Enroll Now <ArrowRight size={14} />
                  </Link>
                </motion.div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Bottom CTA with shimmer ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ textAlign: 'center', marginTop: '56px' }}
        >
          <motion.div
            whileHover={{ scale: 1.04, boxShadow: `0 16px 40px rgba(44,140,172,0.35)` }}
            whileTap={{ scale: 0.97 }}
            style={{ display: 'inline-block', borderRadius: '12px', overflow: 'hidden' }}
          >
            <Link href="/training"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                padding: '14px 36px', fontSize: '15px', fontWeight: 700,
                background: `linear-gradient(135deg, ${C.mid}, ${C.primary})`,
                color: '#fff', textDecoration: 'none', borderRadius: '12px',
                boxShadow: `0 8px 24px rgba(44,140,172,0.28)`,
                position: 'relative', overflow: 'hidden',
              }}>
              {/* Shimmer */}
              <span style={{
                position: 'absolute', top: 0, left: '-75%',
                width: '50%', height: '100%',
                background: 'linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.35) 50%, transparent 70%)',
                transform: 'skewX(-20deg)',
                animation: 'trainingShimmer 3s ease-in-out infinite',
                pointerEvents: 'none',
              }} />
              View All Programs <ArrowRight size={18} />
            </Link>
          </motion.div>
        </motion.div>

      </Container>

      <style>{`
        @keyframes trainingShimmer {
          0%   { left: -75%; }
          60%  { left: 130%; }
          100% { left: 130%; }
        }
      `}</style>
    </section>
  )
}