'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import { GraduationCap, User, Mail, Phone, BookOpen, MessageSquare, ArrowRight, CheckCircle2, Calendar, Clock, MapPin } from 'lucide-react'

const courses = [
  'AI & Machine Learning',
  'Full-Stack Development',
  'Cloud Computing & DevOps',
  'Data Science & Analytics',
  'Digital Marketing',
  'Cybersecurity & Compliance',
]

const upcomingBatches = [
  { course: 'AI & Machine Learning',    date: 'April 5, 2026',  mode: 'Online + Offline', seats: 8  },
  { course: 'Full-Stack Development',   date: 'April 12, 2026', mode: 'Online',           seats: 12 },
  { course: 'Data Science & Analytics', date: 'April 20, 2026', mode: 'Offline - Dubai',  seats: 5  },
  { course: 'Cloud Computing & DevOps', date: 'May 3, 2026',    mode: 'Online',           seats: 15 },
]

export default function RegisterClient() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', course: '', mode: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.phone || !form.course) return
    setSubmitted(true)
  }

  const inputStyle = (field: string) => ({
    width: '100%',
    padding: '13px 16px 13px 44px',
    borderRadius: '10px',
    border: `1.5px solid ${focused === field ? '#2c8cac' : '#DDE6ED'}`,
    fontSize: '14px',
    color: '#0A2540',
    background: focused === field ? '#f0fafd' : '#fafcfd',
    outline: 'none',
    transition: 'all 0.2s ease',
    boxSizing: 'border-box' as const,
    boxShadow: focused === field ? '0 0 0 3px rgba(44,140,172,0.1)' : 'none',
  })

  return (
    <main style={{ background: '#ffffff' }}>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{
        background: 'linear-gradient(135deg, #2c8cac 0%, #1a6f8a 40%, #2c8cac 100%)',
        padding: '120px 0 64px', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.08, backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), #4fcae4, rgba(255,255,255,0.3), transparent)' }} />

        <Container className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.5)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: 'rgba(255,255,255,0.85)', textTransform: 'uppercase' as const }}>Enroll Now</span>
              <div style={{ width: '28px', height: '2px', background: 'rgba(255,255,255,0.5)', borderRadius: '2px' }} />
            </div>

            <h1 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(30px,5vw,58px)', color: '#ffffff', lineHeight: 1.05, marginBottom: '18px' }}>
              Register for the{' '}
              <span style={{ color: '#4fcae4' }}>Next Batch</span>
            </h1>
            <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.75, maxWidth: '520px', margin: '0 auto' }}>
              Take the next step in your tech career. Join our upcoming training programs and learn from industry experts — online or in-person across UAE & Kerala.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* ── UPCOMING BATCHES ── */}
      <section style={{ background: '#e8f6fb', padding: '56px 0' }}>
        <Container>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ marginBottom: '32px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', borderRadius: '2px' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: '#1a6f8a', textTransform: 'uppercase' as const }}>Upcoming Batches</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(22px,3vw,36px)', color: '#0A2540' }}>
              Starting <span style={{ background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Soon</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {upcomingBatches.map((batch, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4, boxShadow: '0 16px 36px rgba(44,140,172,0.14)' }}
                style={{ background: 'white', borderRadius: '16px', padding: '22px', border: '1px solid #b3dded', boxShadow: '0 2px 10px rgba(44,140,172,0.07)', transition: 'all 0.3s ease' }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg,#1a6f8a,#2c8cac)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                  <GraduationCap size={20} color="#fff" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '14px', color: '#0A2540', marginBottom: '12px', lineHeight: 1.3 }}>{batch.course}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '12.5px', color: '#3D5A6B' }}>
                    <Calendar size={13} color="#2c8cac" /> {batch.date}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '12.5px', color: '#3D5A6B' }}>
                    <MapPin size={13} color="#2c8cac" /> {batch.mode}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '12.5px', color: batch.seats <= 5 ? '#e05c2a' : '#2c8cac', fontWeight: 600 }}>
                    <Clock size={13} color={batch.seats <= 5 ? '#e05c2a' : '#2c8cac'} />
                    {batch.seats} seats left
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── REGISTRATION FORM ── */}
      <section style={{ background: '#ffffff', padding: '64px 0' }}>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

            {/* Left — Info */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <div style={{ width: '28px', height: '2px', background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', borderRadius: '2px' }} />
                <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', color: '#1a6f8a', textTransform: 'uppercase' as const }}>Registration</span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(24px,3vw,40px)', color: '#0A2540', lineHeight: 1.1, marginBottom: '16px' }}>
                Secure Your{' '}
                <span style={{ background: 'linear-gradient(90deg,#1a6f8a,#2c8cac)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Seat Today</span>
              </h2>
              <p style={{ color: '#3D5A6B', fontSize: '15px', lineHeight: 1.75, marginBottom: '36px' }}>
                Fill in the form and our team will get back to you within 24 hours with batch details, fees, and everything you need to get started.
              </p>

              {/* What you get */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  'Live instructor-led sessions with industry experts',
                  'Hands-on projects and real-world case studies',
                  'Industry-recognized certification upon completion',
                  'Career support and placement assistance',
                  'Flexible online & offline learning options',
                ].map((item, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <CheckCircle2 size={18} color="#2c8cac" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ fontSize: '14px', color: '#3D5A6B', lineHeight: 1.6 }}>{item}</span>
                  </motion.div>
                ))}
              </div>

              {/* Training page link */}
              <motion.div whileHover={{ x: 4 }} style={{ marginTop: '36px', display: 'inline-flex' }}>
                <Link href="/training" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  fontSize: '14px', fontWeight: 700, color: '#2c8cac', textDecoration: 'none',
                }}>
                  View all training programs <ArrowRight size={15} />
                </Link>
              </motion.div>
            </motion.div>

            {/* Right — Form */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                  style={{ background: 'linear-gradient(135deg, #e8f6fb, #f0fafd)', borderRadius: '20px', padding: '56px 40px', textAlign: 'center', border: '1px solid #b3dded' }}
                >
                  <motion.div
                    initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'linear-gradient(135deg,#1a6f8a,#2c8cac)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                    <CheckCircle2 size={36} color="#fff" />
                  </motion.div>
                  <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: '24px', color: '#0A2540', marginBottom: '12px' }}>Registration Received!</h3>
                  <p style={{ color: '#3D5A6B', fontSize: '15px', lineHeight: 1.7, marginBottom: '28px' }}>
                    Thank you <strong>{form.name}</strong>! Our team will contact you at <strong>{form.email}</strong> within 24 hours with all the details.
                  </p>
                  <Link href="/training" style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    padding: '12px 28px', background: 'linear-gradient(135deg,#1a6f8a,#2c8cac)',
                    color: '#fff', fontWeight: 700, fontSize: '14px', borderRadius: '10px', textDecoration: 'none',
                  }}>
                    Explore More Programs <ArrowRight size={15} />
                  </Link>
                </motion.div>
              ) : (
                <div style={{ background: 'white', borderRadius: '20px', padding: '40px', border: '1px solid #DDE6ED', boxShadow: '0 8px 32px rgba(44,140,172,0.1)' }}>
                  <h3 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '20px', color: '#0A2540', marginBottom: '28px' }}>
                    Register for Next Batch
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

                    {/* Full Name */}
                    <div style={{ position: 'relative' }}>
                      <User size={16} color="#2c8cac" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                      <input
                        name="name" type="text" placeholder="Full Name *"
                        value={form.name} onChange={handleChange}
                        onFocus={() => setFocused('name')} onBlur={() => setFocused(null)}
                        style={inputStyle('name')}
                      />
                    </div>

                    {/* Email */}
                    <div style={{ position: 'relative' }}>
                      <Mail size={16} color="#2c8cac" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                      <input
                        name="email" type="email" placeholder="Email Address *"
                        value={form.email} onChange={handleChange}
                        onFocus={() => setFocused('email')} onBlur={() => setFocused(null)}
                        style={inputStyle('email')}
                      />
                    </div>

                    {/* Phone */}
                    <div style={{ position: 'relative' }}>
                      <Phone size={16} color="#2c8cac" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                      <input
                        name="phone" type="tel" placeholder="Phone Number *"
                        value={form.phone} onChange={handleChange}
                        onFocus={() => setFocused('phone')} onBlur={() => setFocused(null)}
                        style={inputStyle('phone')}
                      />
                    </div>

                    {/* Course Selection */}
                    <div style={{ position: 'relative' }}>
                      <BookOpen size={16} color="#2c8cac" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', zIndex: 1 }} />
                      <select
                        name="course"
                        value={form.course} onChange={handleChange}
                        onFocus={() => setFocused('course')} onBlur={() => setFocused(null)}
                        style={{ ...inputStyle('course'), appearance: 'none', cursor: 'pointer', color: form.course ? '#0A2540' : '#9bb0bc' }}
                      >
                        <option value="" disabled>Select Course / Batch *</option>
                        {courses.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>

                    {/* Mode */}
                    <div style={{ position: 'relative' }}>
                      <MapPin size={16} color="#2c8cac" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', zIndex: 1 }} />
                      <select
                        name="mode"
                        value={form.mode} onChange={handleChange}
                        onFocus={() => setFocused('mode')} onBlur={() => setFocused(null)}
                        style={{ ...inputStyle('mode'), appearance: 'none', cursor: 'pointer', color: form.mode ? '#0A2540' : '#9bb0bc' }}
                      >
                        <option value="" disabled>Preferred Mode</option>
                        <option value="Online">Online</option>
                        <option value="Offline - Dubai">Offline - Dubai</option>
                        <option value="Offline - Kerala">Offline - Kerala</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div style={{ position: 'relative' }}>
                      <MessageSquare size={16} color="#2c8cac" style={{ position: 'absolute', left: '14px', top: '14px', pointerEvents: 'none' }} />
                      <textarea
                        name="message" placeholder="Additional Info / Message"
                        value={form.message} onChange={handleChange}
                        onFocus={() => setFocused('message')} onBlur={() => setFocused(null)}
                        rows={4}
                        style={{
                          ...inputStyle('message'),
                          padding: '13px 16px 13px 44px',
                          resize: 'vertical' as const,
                          minHeight: '100px',
                        }}
                      />
                    </div>

                    {/* Submit */}
                    <motion.button
                      onClick={handleSubmit}
                      whileHover={{ scale: 1.02, boxShadow: '0 8px 28px rgba(44,140,172,0.35)' }}
                      whileTap={{ scale: 0.98 }}
                      style={{
                        width: '100%', padding: '15px',
                        background: 'linear-gradient(135deg, #1a6f8a, #2c8cac)',
                        color: '#ffffff', fontWeight: 700, fontSize: '15px',
                        borderRadius: '10px', border: 'none', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                        boxShadow: '0 4px 16px rgba(44,140,172,0.25)',
                      }}
                    >
                      Register for Next Batch <ArrowRight size={17} />
                    </motion.button>

                    <p style={{ textAlign: 'center', fontSize: '12px', color: '#9bb0bc', marginTop: '4px' }}>
                      Our team will contact you within 24 hours.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Separator */}
      <div style={{ height: '40px', background: 'linear-gradient(90deg, #1a6f8a, #2c8cac, #4fcae4, #2c8cac, #1a6f8a)' }} />

      <Footer />
    </main>
  )
}