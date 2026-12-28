'use client'

import { useEffect, useState } from 'react'

// ── Scroll Progress Bar ───────────────────────────────────────────
export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      const current = window.scrollY
      setProgress(total > 0 ? (current / total) * 100 : 0)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, zIndex: 9999,
      height: '3px', width: `${progress}%`,
      background: 'linear-gradient(90deg, #1a6f8a, #2c8cac, #4fcae4)',
      transition: 'width 0.1s ease',
      boxShadow: '0 0 8px rgba(44,140,172,0.6)',
      pointerEvents: 'none',
    }} />
  )
}