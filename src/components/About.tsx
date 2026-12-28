'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Layers, Clock, Globe, Star, ArrowRight } from 'lucide-react'
import Container from '@/components/Container'

const pillars = ['Intelligent', 'Futuristic', 'Powerful', 'Structured', 'Innovative']

const stats = [
  { icon: Layers, title: 'AI-First',     desc: 'Approach to every project we take on',        dark: true  },
  { icon: Clock,  title: 'End-to-End',   desc: 'From concept to deployment and beyond',        dark: false },
  { icon: Globe,  title: 'Global Reach', desc: 'Serving clients in UAE and abroad',            dark: true  },
  { icon: Star,   title: '4 Divisions',  desc: 'Software · Products · Training · Marketing',  dark: false },
]

export default function About() {
  return (
    <section id="about" style={{ background: '#ffffff', padding: '96px 0', position: 'relative', overflow: 'hidden' }}>

      {/* Blobs */}
      <div style={{ position: 'absolute', top: '-120px', right: '-120px', width: '480px', height: '480px', background: 'radial-gradient(circle, rgba(44,140,172,0.07) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-100px', left: '-80px', width: '360px', height: '360px', background: 'radial-gradient(circle, rgba(44,140,172,0.05) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, opacity: 0.025, pointerEvents: 'none', backgroundImage: 'radial-gradient(#2c8cac 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <Container className="relative z-10">
        <div style={{ display: 'grid', gap: '80px', alignItems: 'center' }} className="grid-cols-1 lg:grid-cols-2">

          {/* ── Left ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: '#1a6f8a', textTransform: 'uppercase' }}>Who We Are</span>
            </div>

            <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,3.5vw,50px)', color: '#0A2540', lineHeight: 1.1, marginBottom: '24px' }}>
              The Innovator Meets{' '}
              <span style={{ background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                the Architect
              </span>
            </h2>

            <p style={{ color: '#3D5A6B', fontSize: '16px', lineHeight: 1.75, marginBottom: '20px' }}>
              TAIQON was built on a powerful idea — that the future belongs to those who build it with intelligence, structure, and fearless ambition.
            </p>
            <p style={{ color: '#3D5A6B', fontSize: '16px', lineHeight: 1.75, marginBottom: '32px' }}>
              We work at the intersection of artificial intelligence and human ingenuity. From startups scaling fast to enterprises modernizing their systems, TAIQON brings the architecture, the intelligence, and the execution to make it happen.
            </p>

            {/* Pillars with hover */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '40px' }}>
              {pillars.map((p, i) => (
                <motion.span key={p}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.07 }}
                  whileHover={{ scale: 1.08, background: '#2c8cac', color: '#ffffff', borderColor: '#2c8cac' }}
                  style={{
                    padding: '6px 18px', borderRadius: '100px', fontSize: '13px', fontWeight: 600,
                    background: '#e8f6fb', color: '#1a6f8a', border: '1px solid #b3dded',
                    cursor: 'default', transition: 'background 0.2s, color 0.2s, border-color 0.2s',
                  }}>{p}</motion.span>
              ))}
            </div>

            {/* CTA button with shimmer */}
            <motion.div
              whileHover={{ scale: 1.04, boxShadow: '0 16px 40px rgba(44,140,172,0.35)' }}
              whileTap={{ scale: 0.97 }}
              style={{ display: 'inline-block', borderRadius: '12px', overflow: 'hidden' }}
            >
              <Link href="/contact" style={{
                padding: '14px 32px', fontSize: '15px', fontWeight: 700,
                background: 'linear-gradient(135deg, #1a6f8a, #2c8cac)',
                color: 'white', borderRadius: '12px', textDecoration: 'none',
                boxShadow: '0 8px 24px rgba(44,140,172,0.3)',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                position: 'relative', overflow: 'hidden',
              }}>
                <span style={{
                  position: 'absolute', top: 0, left: '-75%', width: '50%', height: '100%',
                  background: 'linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)',
                  transform: 'skewX(-20deg)',
                  animation: 'aboutShimmer 3s ease-in-out infinite',
                  pointerEvents: 'none',
                }} />
                Work With Us <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>

          {/* ── Right — 2×2 cards ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon
              return (
                <motion.div key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{
                    y: -6,
                    boxShadow: stat.dark
                      ? '0 20px 48px rgba(44,140,172,0.35)'
                      : '0 20px 48px rgba(44,140,172,0.15)',
                  }}
                  style={{
                    background: stat.dark
                      ? 'linear-gradient(135deg, #2c8cac 0%, #1a6f8a 100%)'
                      : '#ffffff',
                    border: stat.dark ? '1px solid rgba(255,255,255,0.15)' : '1px solid #DDE6ED',
                    borderRadius: '18px', padding: '28px 24px',
                    cursor: 'default', transition: 'box-shadow 0.3s ease, transform 0.3s ease',
                    boxShadow: stat.dark ? '0 8px 32px rgba(44,140,172,0.25)' : '0 2px 12px rgba(44,140,172,0.06)',
                    position: 'relative', overflow: 'hidden',
                  }}>
                  {stat.dark && (
                    <div style={{ position: 'absolute', inset: 0, opacity: 0.07, backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px', pointerEvents: 'none' }} />
                  )}

                  {/* Icon with spring on hover */}
                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.12 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    style={{
                      width: '44px', height: '44px', borderRadius: '12px',
                      background: stat.dark ? 'rgba(255,255,255,0.15)' : 'linear-gradient(135deg,#e8f6fb,#b3dded)',
                      border: stat.dark ? '1px solid rgba(255,255,255,0.25)' : '1px solid #b3dded',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      marginBottom: '16px', position: 'relative', zIndex: 1,
                    }}>
                    <Icon size={20} color={stat.dark ? '#4fcae4' : '#1a6f8a'} />
                  </motion.div>

                  <div style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '17px', color: stat.dark ? '#ffffff' : '#0A2540', marginBottom: '6px', position: 'relative', zIndex: 1 }}>
                    {stat.title}
                  </div>
                  <div style={{ fontSize: '13px', color: stat.dark ? 'rgba(255,255,255,0.7)' : '#7A92A3', lineHeight: 1.5, position: 'relative', zIndex: 1 }}>
                    {stat.desc}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

        </div>
      </Container>

      <style>{`
        @keyframes aboutShimmer {
          0%   { left: -75%; }
          60%  { left: 130%; }
          100% { left: 130%; }
        }
      `}</style>
    </section>
  )
}