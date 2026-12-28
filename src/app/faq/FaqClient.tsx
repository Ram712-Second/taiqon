'use client'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import { useState } from 'react'
import { ChevronDown, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const faqData = {
  'Services': [
    { question: 'What services does TAIQON offer?', answer: 'TAIQON offers AI-powered software development, cutting-edge product development, and world-class technology training services designed for businesses looking to innovate and grow.' },
    { question: 'How do I get started with your services?', answer: "Simply contact us through our contact form or email. We'll schedule a consultation to understand your needs and propose the best solution for your business." },
    { question: 'Do you work with startups or only established companies?', answer: 'We work with businesses of all sizes, from startups to enterprise organizations. Our solutions are tailored to meet your specific needs and budget.' },
  ],
  'Training': [
    { question: 'What types of training programs do you offer?', answer: "We offer comprehensive technology training programs covering AI, software development, cloud computing, and emerging technologies. Programs can be customized for your team's skill level and goals." },
    { question: 'Are training programs available online or in-person?', answer: 'We offer both online and in-person training options to accommodate different learning preferences and geographical locations.' },
    { question: 'How long do training programs typically last?', answer: 'Program duration varies based on the topic and depth. We offer everything from intensive bootcamps (1–2 weeks) to comprehensive courses (several months).' },
  ],
  'Pricing': [
    { question: 'How is pricing determined?', answer: 'Pricing is customized based on project scope, complexity, timeline, and specific requirements. Contact us for a detailed quote tailored to your needs.' },
    { question: 'Do you offer payment plans?', answer: 'Yes, we offer flexible payment options for larger projects and training programs. Discuss your needs with our team to find the best arrangement.' },
  ],
  'Technical': [
    { question: 'What technologies do you specialize in?', answer: 'We specialize in AI/ML technologies, modern web and mobile development frameworks, cloud platforms (AWS, Azure, GCP), and emerging technologies like blockchain and IoT.' },
    { question: 'Can you integrate with our existing systems?', answer: 'Absolutely. We have extensive experience integrating new solutions with legacy systems and ensuring smooth transitions with minimal disruption.' },
  ],
  'General': [
    { question: 'Where is TAIQON located?', answer: 'TAIQON is headquartered in Dubai, UAE. We work with clients globally and can arrange in-person meetings or remote consultations as needed.' },
    { question: 'How can I stay updated with TAIQON news?', answer: 'Follow our blog for the latest insights, subscribe to our newsletter, and connect with us on social media platforms.' },
  ],
}

const categoryColors: Record<string, string> = {
  Services:  '#1a6f8a',
  Training:  '#2c8cac',
  Pricing:   '#1a6f8a',
  Technical: '#2c8cac',
  General:   '#4fcae4',
}

// ── Single FAQ Item ───────────────────────────────────────────────
function FAQItem({ item, accentColor, index }: {
  item: { question: string; answer: string }
  accentColor: string
  index: number
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      style={{
        background: '#ffffff',
        borderRadius: '16px',
        overflow: 'hidden',
        border: `1px solid ${isOpen ? accentColor + '40' : '#e8f0f5'}`,
        boxShadow: isOpen
          ? `0 8px 32px ${accentColor}18`
          : '0 2px 8px rgba(10,37,64,0.05)',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
    >
      {/* Question row */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ backgroundColor: '#f0fafd' }}
        style={{
          width: '100%', padding: '20px 24px',
          textAlign: 'left', display: 'flex',
          alignItems: 'center', justifyContent: 'space-between', gap: '16px',
          background: 'transparent', border: 'none', cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1 }}>
          <motion.div
            animate={{ height: isOpen ? '28px' : '0px', opacity: isOpen ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            style={{ width: '3px', borderRadius: '2px', background: accentColor, flexShrink: 0 }}
          />
          <span style={{ fontWeight: 700, fontSize: '15px', color: '#0A2540', lineHeight: 1.4 }}>
            {item.question}
          </span>
        </div>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0, background: isOpen ? accentColor : '#e8f6fb' }}
          transition={{ duration: 0.3 }}
          style={{
            flexShrink: 0, width: '32px', height: '32px', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <ChevronDown size={16} color={isOpen ? '#fff' : accentColor} />
        </motion.div>
      </motion.button>

      {/* Answer */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '0 24px 20px 24px', borderTop: `1px solid ${accentColor}20` }}>
              <div style={{ paddingTop: '16px', fontSize: '14px', lineHeight: 1.8, color: '#3D5A6B' }}>
                {item.answer}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ── Client Component ──────────────────────────────────────────────
export default function FAQClient() {
  return (
    <>
      <Navbar />

      <div style={{ paddingTop: '80px' }}>

        {/* ── Hero ── */}
        <section style={{
          background: 'linear-gradient(135deg, #0a5f5f 0%, #1a6f8a 40%, #2c8cac 100%)',
          padding: '80px 0',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', inset: 0, opacity: 0.06, backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', top: '-80px', left: '30%', width: '500px', height: '300px', background: 'radial-gradient(ellipse, rgba(255,255,255,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), #4fcae4, rgba(255,255,255,0.3), transparent)' }} />

          <Container>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              style={{ maxWidth: '640px' }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}
              >
                <div style={{ width: '32px', height: '2px', background: '#4fcae4', borderRadius: '2px' }} />
                <span style={{ color: '#4fcae4', fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase' as const }}>FAQ</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(32px,5vw,60px)', color: '#ffffff', lineHeight: 1.1, marginBottom: '20px' }}
              >
                Frequently Asked{' '}
                <span style={{ color: '#4fcae4' }}>Questions</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                style={{ color: 'rgba(255,255,255,0.72)', fontSize: '17px', lineHeight: 1.7 }}
              >
                Find answers to common questions about our services, training programs,
                and how we can help your business grow.
              </motion.p>
            </motion.div>
          </Container>
        </section>

        {/* ── FAQ Content ── */}
        <main style={{ background: '#e8f6fb' }}>
          <section style={{ padding: '80px 0' }}>
            <Container>
              <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                {Object.entries(faqData).map(([category, questions], catIndex) => {
                  const accentColor = categoryColors[category] ?? '#2c8cac'

                  return (
                    <motion.div
                      key={category}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.5, delay: catIndex * 0.05 }}
                      style={{ marginBottom: '56px' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <div style={{ width: '4px', height: '28px', borderRadius: '4px', background: accentColor, flexShrink: 0 }} />
                        <h2 style={{ fontFamily: 'var(--font-exo2)', fontWeight: 800, fontSize: '22px', color: accentColor }}>
                          {category}
                        </h2>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '10px' }}>
                        {questions.map((item, index) => (
                          <FAQItem
                            key={`${category}-${index}`}
                            item={item}
                            accentColor={accentColor}
                            index={index}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </Container>
          </section>

          {/* ── Still Have Questions CTA ── */}
          <section style={{ paddingBottom: '80px' }}>
            <Container>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                style={{
                  maxWidth: '800px', margin: '0 auto',
                  background: 'linear-gradient(135deg, #1a6f8a, #2c8cac)',
                  borderRadius: '24px', padding: '56px 40px',
                  textAlign: 'center', position: 'relative', overflow: 'hidden',
                }}
              >
                <div style={{ position: 'absolute', inset: 0, opacity: 0.06, backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', top: '-60px', left: '50%', transform: 'translateX(-50%)', width: '400px', height: '200px', background: 'radial-gradient(ellipse, rgba(255,255,255,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />

                <motion.h3
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  style={{ fontFamily: 'var(--font-exo2)', fontWeight: 900, fontSize: 'clamp(22px,3vw,32px)', color: '#ffffff', marginBottom: '12px', position: 'relative', zIndex: 1 }}
                >
                  Still have questions?
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.18 }}
                  style={{ color: 'rgba(255,255,255,0.72)', fontSize: '15px', marginBottom: '32px', position: 'relative', zIndex: 1 }}
                >
                  Our team is happy to help. Reach out and we'll get back to you promptly.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.26 }}
                  style={{ position: 'relative', zIndex: 1, display: 'inline-block' }}
                >
                  <motion.a
                    href="/contact"
                    whileHover={{ scale: 1.05, boxShadow: '0 12px 32px rgba(0,0,0,0.2)' }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '8px',
                      padding: '14px 32px', borderRadius: '12px',
                      fontWeight: 700, fontSize: '15px',
                      background: '#4fcae4', color: '#0A2540',
                      textDecoration: 'none',
                      boxShadow: '0 8px 24px rgba(79,202,228,0.35)',
                      position: 'relative', overflow: 'hidden',
                    }}
                  >
                    <span style={{
                      position: 'absolute', top: 0, left: '-75%', width: '50%', height: '100%',
                      background: 'linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.4) 50%, transparent 70%)',
                      transform: 'skewX(-20deg)',
                      animation: 'faqShimmer 3s ease-in-out infinite',
                      pointerEvents: 'none',
                    }} />
                    Contact Us <ArrowRight size={16} />
                  </motion.a>
                </motion.div>
              </motion.div>
            </Container>
          </section>

          <Footer />
        </main>
      </div>

      <style>{`
        @keyframes faqShimmer {
          0%   { left: -75%; }
          60%  { left: 130%; }
          100% { left: 130%; }
        }
      `}</style>
    </>
  )
}