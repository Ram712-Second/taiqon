'use client'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import { useState } from 'react'
import { MapPin, Briefcase, ChevronDown, CheckCircle } from 'lucide-react'

const jobListings = [
  {
    id: 1,
    title: 'Senior AI Engineer',
    location: 'Remote',
    type: 'Full-time',
    description: 'Join our AI team to build cutting-edge intelligent systems for enterprise clients.',
    requirements: [
      '5+ years of experience in machine learning and AI',
      'Strong Python programming skills',
      'Experience with TensorFlow, PyTorch, or similar frameworks',
      'Excellent problem-solving abilities',
    ],
    responsibilities: [
      'Design and implement AI solutions for client projects',
      'Collaborate with cross-functional teams',
      'Mentor junior engineers',
      'Stay updated with latest AI research and technologies',
    ],
  },
  {
    id: 2,
    title: 'Full Stack Developer',
    location: 'Hybrid',
    type: 'Full-time',
    description: 'Build modern web applications using the latest technologies and best practices.',
    requirements: [
      '3+ years of full stack development experience',
      'Proficiency in React, Node.js, and TypeScript',
      'Experience with cloud platforms (AWS, Azure, or GCP)',
      'Strong understanding of web security and performance',
    ],
    responsibilities: [
      'Develop and maintain web applications',
      'Write clean, maintainable code',
      'Participate in code reviews',
      'Collaborate with designers and product managers',
    ],
  },
  {
    id: 3,
    title: 'Technology Training Specialist',
    location: 'Remote',
    type: 'Full-time',
    description: 'Deliver world-class technology training programs to help teams level up their skills.',
    requirements: [
      'Strong technical background in software development',
      'Excellent communication and presentation skills',
      'Experience in teaching or training',
      'Passion for helping others learn',
    ],
    responsibilities: [
      'Develop and deliver training programs',
      'Create training materials and documentation',
      'Assess learner progress and provide feedback',
      'Stay current with technology trends',
    ],
  },
]

export default function CareersClient() {
  const [expandedJob, setExpandedJob] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', linkedin: '', coverLetter: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', phone: '', linkedin: '', coverLetter: '' })
    }, 3000)
  }

  return (
    <>
      <Navbar />

      <div style={{ paddingTop: '100px' }}>

        {/* ── HERO ── */}
        <section
          className="pt-16 pb-20"
          style={{ background: 'linear-gradient(135deg, #0a5f5f 0%, #1a6f8a 40%, #2c8cac 100%)' }}
        >
          <Container>
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-cyan text-xs font-bold tracking-widest uppercase mb-4">
                <span className="w-8 h-px bg-cyan" /> Join Our Team
              </span>
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-white leading-tight mb-5">
                Build the <span className="text-cyan">Future</span> With Us
              </h1>
              <p className="text-white/70 text-lg leading-relaxed">
                Work with a team that values innovation, collaboration, and continuous learning.
                We're building intelligent systems that power tomorrow.
              </p>
            </div>
          </Container>
        </section>

        <main className="bg-cyan">

          {/* ── JOB LISTINGS ── */}
          <section className="py-16">
            <Container>
              <div className="mb-10">
                <p className="text-xs font-bold tracking-widest uppercase text-[#2c8cac] mb-2">
                  Open Positions
                </p>
                <h2 className="font-heading text-3xl font-bold text-[#1a6f8a]">
                  Current Opportunities
                </h2>
              </div>

              <div className="space-y-5">
                {jobListings.map((job) => (
                  <div
                    key={job.id}
                    className="bg-white rounded-2xl shadow-md overflow-hidden border border-[#2c8cac]/10"
                  >
                    {/* ── JOB HEADER (clickable) ── */}
                    <button
                      onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
                      className="w-full p-6 md:p-8 text-left transition-colors hover:bg-[#e8f6fb]"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="font-heading text-2xl font-bold text-[#1a6f8a] mb-3">
                            {job.title}
                          </h3>
                          <div className="flex flex-wrap gap-3 mb-3">
                            <span className="inline-flex items-center gap-1.5 bg-[#1a6f8a]/8 text-[#1a6f8a] text-xs font-semibold px-3 py-1 rounded-full">
                              <MapPin className="w-3 h-3" /> {job.location}
                            </span>
                            <span className="inline-flex items-center gap-1.5 bg-[#4fcae4]/15 text-[#2c8cac] text-xs font-semibold px-3 py-1 rounded-full">
                              <Briefcase className="w-3 h-3" /> {job.type}
                            </span>
                          </div>
                          <p className="text-[#2c8cac]/80 text-sm leading-relaxed">{job.description}</p>
                        </div>
                        <div
                          className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                          style={{ background: expandedJob === job.id ? '#1a6f8a' : '#e8f6fb' }}
                        >
                          <ChevronDown
                            className="w-5 h-5 transition-transform duration-300"
                            style={{
                              color: expandedJob === job.id ? '#4fcae4' : '#2c8cac',
                              transform: expandedJob === job.id ? 'rotate(180deg)' : 'rotate(0deg)',
                            }}
                          />
                        </div>
                      </div>
                    </button>

                    {/* ── EXPANDED DETAILS ── */}
                    {expandedJob === job.id && (
                      <div className="border-t border-[#2c8cac]/15 px-6 md:px-8 pb-8">

                        <div className="grid md:grid-cols-2 gap-8 pt-8 mb-8">
                          <div>
                            <h4 className="font-heading text-base font-bold text-[#1a6f8a] mb-4 flex items-center gap-2">
                              <span className="w-1 h-5 rounded-full bg-[#2c8cac] inline-block" />
                              Requirements
                            </h4>
                            <ul className="space-y-2.5">
                              {job.requirements.map((req, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#2c8cac]">
                                  <span className="mt-0.5 text-[#2c8cac] font-bold">→</span>
                                  {req}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-heading text-base font-bold text-[#1a6f8a] mb-4 flex items-center gap-2">
                              <span className="w-1 h-5 rounded-full bg-[#4fcae4] inline-block" />
                              Responsibilities
                            </h4>
                            <ul className="space-y-2.5">
                              {job.responsibilities.map((resp, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#2c8cac]">
                                  <span className="mt-0.5 text-[#4fcae4] font-bold">→</span>
                                  {resp}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* ── APPLICATION FORM ── */}
                        <div className="bg-[#e8f6fb] rounded-xl p-6 md:p-8">
                          <h4 className="font-heading text-lg font-bold text-[#1a6f8a] mb-6">
                            Apply for this Position
                          </h4>

                          {submitted ? (
                            <div className="flex items-center gap-3 bg-white border border-[#2c8cac]/30 text-[#1a6f8a] p-5 rounded-xl">
                              <CheckCircle className="w-6 h-6 text-[#2c8cac] flex-shrink-0" />
                              <div>
                                <p className="font-bold">Application Submitted!</p>
                                <p className="text-sm text-[#2c8cac]">Thank you! We'll be in touch soon.</p>
                              </div>
                            </div>
                          ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                              <div className="grid md:grid-cols-2 gap-4">
                                <input
                                  type="text"
                                  placeholder="Full Name *"
                                  required
                                  className="px-4 py-3 bg-white border border-[#2c8cac]/25 rounded-xl text-[#1a6f8a] placeholder-[#2c8cac]/50 focus:outline-none focus:ring-2 focus:ring-[#2c8cac] focus:border-transparent text-sm"
                                  value={formData.name}
                                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                                <input
                                  type="email"
                                  placeholder="Email Address *"
                                  required
                                  className="px-4 py-3 bg-white border border-[#2c8cac]/25 rounded-xl text-[#1a6f8a] placeholder-[#2c8cac]/50 focus:outline-none focus:ring-2 focus:ring-[#2c8cac] focus:border-transparent text-sm"
                                  value={formData.email}
                                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                              </div>

                              <div className="grid md:grid-cols-2 gap-4">
                                <input
                                  type="tel"
                                  placeholder="Phone Number"
                                  className="px-4 py-3 bg-white border border-[#2c8cac]/25 rounded-xl text-[#1a6f8a] placeholder-[#2c8cac]/50 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent text-sm"
                                  value={formData.phone}
                                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                                <input
                                  type="url"
                                  placeholder="LinkedIn Profile URL"
                                  className="px-4 py-3 bg-white border border-[#2c8cac]/25 rounded-xl text-[#1a6f8a] placeholder-[#2c8cac]/50 focus:outline-none focus:ring-2 focus:ring-[#2c8cac] focus:border-transparent text-sm"
                                  value={formData.linkedin}
                                  onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                                />
                              </div>

                              <textarea
                                placeholder="Cover Letter — tell us why you're a great fit *"
                                required
                                rows={5}
                                className="w-full px-4 py-3 bg-white border border-[#2c8cac]/25 rounded-xl text-[#1a6f8a] placeholder-[#2c8cac]/50 focus:outline-none focus:ring-2 focus:ring-[#2c8cac] focus:border-transparent text-sm resize-none"
                                value={formData.coverLetter}
                                onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                              />

                              <button
                                type="submit"
                                className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90 hover:-translate-y-0.5"
                                style={{ background: 'linear-gradient(90deg, #1a6f8a, #2c8cac)', color: '#fff' }}
                              >
                                Submit Application →
                              </button>
                            </form>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Container>
          </section>

          <Footer />
        </main>
      </div>
    </>
  )
}