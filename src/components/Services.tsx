'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Brain, Rocket, GraduationCap, TrendingUp, ArrowRight } from 'lucide-react'
import Container from '@/components/Container'

const services = [
  {
    id: 1, icon: Brain, number: '01',
    title: 'Software & AI Development',
    description: 'Custom software, artificial intelligence solutions, web & mobile apps, SaaS platforms, and enterprise systems — designed for global scale and long-term growth.',
    tags: ['AI Solutions', 'Web Apps', 'SaaS', 'Mobile'],
    accent: '#2c8cac',
  },
  {
    id: 2, icon: Rocket, number: '02',
    title: 'Product Development',
    description: 'We conceptualize, build, and launch AI-powered digital products — from automation platforms to data-driven SaaS tools that create real competitive advantage.',
    tags: ['Product Strategy', 'Automation', 'MVP Launch'],
    accent: '#1a6f8a',
  },
  {
    id: 3, icon: GraduationCap, number: '03',
    title: 'Training & Education',
    description: 'Professional programs in AI, data science, cloud computing, and software development. Online & offline learning for students, professionals, and enterprises.',
    tags: ['AI Training', 'Workshops', 'Certification', 'Internships'],
    accent: '#0d5470',
  },
  {
    id: 4, icon: TrendingUp, number: '04',
    title: 'Digital Marketing',
    description: 'Technology-driven SEO, social media, performance marketing, and branding strategies that generate measurable growth for businesses in India and abroad.',
    tags: ['SEO', 'Social Media', 'Performance', 'Branding'],
    accent: '#2c8cac',
  },
]

export default function Services() {
  return (
    <section id="services" style={{ background: '#F5F8FA', padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
      {/* Background accent */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #1a6f8a, #2c8cac, #4fcae4, #2c8cac, #1a6f8a)' }} />
      <div style={{ position: 'absolute', top: '-200px', right: '-200px', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(44,140,172,0.06) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

      <Container>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ marginBottom: '56px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', borderRadius: '2px' }} />
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: '#1a6f8a', textTransform: 'uppercase' }}>What We Do</span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(28px,3.5vw,50px)', color: '#0A2540', lineHeight: 1.1, marginBottom: '16px' }}>
            Our Core <span className="teal-gradient-text">Capabilities</span>
          </h2>
          <p style={{ color: '#3D5A6B', fontSize: '16px', lineHeight: 1.7, maxWidth: '520px' }}>
            From AI systems to digital growth — we bring the intelligence, strategy, and execution your business needs.
          </p>
        </motion.div>

        {/* Grid */}
        <div style={{ display: 'grid', gap: '24px' }}
          className="grid-cols-1 md:grid-cols-2">
          {services.map((svc, i) => {
            const Icon = svc.icon
            return (
              <motion.div key={svc.id}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '36px',
                  border: '1px solid #DDE6ED',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'default',
                  transition: 'all 0.3s ease',
                }}
                className="group hover:border-teal hover:shadow-xl"
              >
                {/* Number watermark */}
                <div style={{
                  position: 'absolute', top: '20px', right: '24px',
                  fontSize: '64px', fontWeight: 900, color: 'rgba(44,140,172,0.06)',
                  fontFamily: 'var(--font-exo2)', lineHeight: 1, userSelect: 'none',
                }}>{svc.number}</div>

                {/* Top bar accent on hover */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
                  background: `linear-gradient(90deg, ${svc.accent}, #4fcae4)`,
                  transform: 'scaleX(0)', transformOrigin: 'left',
                  transition: 'transform 0.3s ease',
                }} className="group-hover:scale-x-100" />

                {/* Icon */}
                <div style={{
                  width: '52px', height: '52px', borderRadius: '14px',
                  background: 'linear-gradient(135deg, #e8f6fb, #b3dded)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '20px', transition: 'all 0.3s ease',
                }} className="group-hover:teal-gradient-bg">
                  <Icon size={24} color={svc.accent} />
                </div>

                <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '20px', color: '#0A2540', marginBottom: '12px' }}>
                  {svc.title}
                </h3>
                <p style={{ color: '#7A92A3', fontSize: '14px', lineHeight: 1.7, marginBottom: '20px' }}>
                  {svc.description}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {svc.tags.map((tag) => (
                    <span key={tag} style={{
                      padding: '4px 12px', borderRadius: '100px', fontSize: '12px', fontWeight: 600,
                      background: '#e8f6fb', color: '#1a6f8a', border: '1px solid #b3dded',
                    }}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}
          style={{ textAlign: 'center', marginTop: '56px' }}>
          <Link href="/services"
            className="inline-flex items-center gap-2 teal-gradient-bg text-white font-bold rounded-xl hover:-translate-y-1 transition-all duration-300"
            style={{ padding: '14px 32px', fontSize: '15px', boxShadow: '0 8px 24px rgba(44,140,172,0.3)' }}>
            View All Services <ArrowRight size={18} />
          </Link>
        </motion.div>
      </Container>
    </section>
  )
}