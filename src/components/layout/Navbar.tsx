'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import Container from '@/components/Container'
import { capabilities } from '@/content/site'

const links = [
  { label: 'Services', href: '/services', hasMenu: true },
  { label: 'Training', href: '/training' },
  { label: 'Company', href: '/about' },
  { label: 'Insights', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

// Top-level Training has its own nav item, so keep it out of the Services menu
const servicesMenu = capabilities.filter((c) => c.slug !== 'training')

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const servicesRef = useRef<HTMLDivElement>(null)
  const servicesCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setServicesOpen(false)
  }, [pathname])

  // Hover intent: small delay before closing so diagonal pointer travel doesn't dismiss the menu
  const openServices = () => {
    if (servicesCloseTimer.current) {
      clearTimeout(servicesCloseTimer.current)
      servicesCloseTimer.current = null
    }
    setServicesOpen(true)
  }

  const scheduleCloseServices = () => {
    if (servicesCloseTimer.current) clearTimeout(servicesCloseTimer.current)
    servicesCloseTimer.current = setTimeout(() => setServicesOpen(false), 150)
  }

  useEffect(() => {
    if (!servicesOpen) return

    const onKeyDown = (e: KeyboardEvent) => {
      // Focus stays on the trigger link, so closing doesn't re-fire its onFocus handler
      if (e.key === 'Escape') setServicesOpen(false)
    }
    const onPointerDown = (e: PointerEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [servicesOpen])

  useEffect(
    () => () => {
      if (servicesCloseTimer.current) clearTimeout(servicesCloseTimer.current)
    },
    []
  )

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    window.dispatchEvent(new Event(open ? 'lenis:stop' : 'lenis:start'))
    return () => {
      document.body.style.overflow = ''
      window.dispatchEvent(new Event('lenis:start'))
    }
  }, [open])

  // Transparent + light treatment while sitting on a dark hero
  const lightTop =
    pathname === '/privacy' ||
    pathname === '/terms' ||
    pathname.startsWith('/blog/')
  const dark = !scrolled && !open && !lightTop
  const solid = scrolled || open

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-[background-color,border-color] duration-300 ${solid
            ? 'border-b border-line bg-[#fcf6ec]/95 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
          }`}
      >
        <Container className="flex h-full items-center justify-between">
          <Link href="/" aria-label="TAIQON home" className="flex shrink-0 items-center">
            <Image
              src={dark ? '/logo-white.png' : '/logo-transparent.png'}
              alt="TAIQON"
              width={120}
              height={40}
              priority
              className="h-7 w-auto object-contain md:h-8"
            />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {links.map((link) =>
              link.hasMenu ? (
                <div
                  key={link.href}
                  ref={servicesRef}
                  className="relative"
                  onMouseEnter={openServices}
                  onMouseLeave={scheduleCloseServices}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                      setServicesOpen(false)
                    }
                  }}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1 py-2 text-[13.5px] font-medium transition-colors ${
                      isActive(link.href)
                        ? dark
                          ? 'text-white'
                          : 'text-teal-dark'
                        : dark
                          ? 'text-white/65 hover:text-white'
                          : 'text-ink-soft hover:text-ink'
                    }`}
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    aria-controls="services-menu"
                    onFocus={openServices}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault()
                        openServices()
                      }
                    }}
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      strokeWidth={1.75}
                      className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                    />
                  </Link>

                  <div
                    id="services-menu"
                    aria-hidden={!servicesOpen}
                    className={`absolute left-0 top-full w-[340px] pt-2 transition-all duration-200 ease-out ${
                      servicesOpen
                        ? 'visible translate-y-0 opacity-100'
                        : 'invisible -translate-y-1 opacity-0'
                    } ${servicesOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
                  >
                    <div
                      className={`rounded-[20px] border p-2 backdrop-blur-xl ${
                        dark
                          ? 'border-white/10 bg-[#081713]/90 shadow-[0_28px_70px_rgba(2,10,8,0.6)]'
                          : 'border-line bg-cream shadow-[0_24px_60px_rgba(10,37,64,0.12)]'
                      }`}
                    >
                      {servicesMenu.map((c, i) => (
                        <Link
                          key={c.slug}
                          href={c.href}
                          tabIndex={servicesOpen ? 0 : -1}
                          onClick={() => setServicesOpen(false)}
                          className={`group flex items-center gap-3 rounded-[12px] px-3.5 py-2.5 transition-colors ${
                            dark ? 'hover:bg-white/[0.06]' : 'hover:bg-mist'
                          }`}
                        >
                          <span
                            className={`mono-label text-[10px] ${
                              dark ? 'text-[#3ee6c4]/80' : 'text-teal-dark'
                            }`}
                          >
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={`text-[14px] font-medium ${
                              dark ? 'text-[#f4efe4]' : 'text-ink'
                            }`}
                          >
                            {c.title}
                          </span>
                          <ArrowUpRight
                            size={15}
                            strokeWidth={1.6}
                            className={`ml-auto -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 ${
                              dark ? 'text-[#3ee6c4]' : 'text-teal-dark'
                            }`}
                          />
                        </Link>
                      ))}

                      <div className={`mx-2 my-1.5 h-px ${dark ? 'bg-white/10' : 'bg-line'}`} />

                      <Link
                        href="/services"
                        tabIndex={servicesOpen ? 0 : -1}
                        onClick={() => setServicesOpen(false)}
                        className={`group flex items-center justify-between rounded-[12px] px-3.5 py-2.5 transition-colors ${
                          dark
                            ? 'text-[#f4efe4]/70 hover:bg-white/[0.06] hover:text-[#f4efe4]'
                            : 'text-ink-soft hover:bg-mist hover:text-ink'
                        }`}
                      >
                        <span className="mono-label text-[10px]">All services &amp; capabilities</span>
                        <ArrowUpRight
                          size={14}
                          strokeWidth={1.6}
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-[13.5px] font-medium transition-colors ${
                    isActive(link.href)
                      ? dark
                        ? 'text-white'
                        : 'text-teal-dark'
                      : dark
                        ? 'text-white/65 hover:text-white'
                        : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-signal" />
                  )}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className={`${dark ? 'btn btn-light' : 'btn btn-primary'} hidden h-10 px-4 text-[13px] sm:inline-flex`}
            >
              Start a project
              <ArrowUpRight size={15} strokeWidth={1.75} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-[4px] border transition-colors lg:hidden ${
                dark ? 'border-white/20 text-white' : 'border-line text-ink'
              }`}
            >
              {open ? <X size={19} strokeWidth={1.75} /> : <Menu size={19} strokeWidth={1.75} />}
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile navigation */}
      <div
        className={`fixed inset-0 z-40 bg-paper transition-opacity duration-300 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        style={{ paddingTop: 'var(--header-h)' }}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col overflow-y-auto">
          <Container className="flex-1 py-8">
            <nav aria-label="Mobile">
              {links.map((link, i) => (
                <div key={link.href} className="border-b border-line">
                  <Link
                    href={link.href}
                    className="flex items-baseline gap-4 py-4"
                    onClick={() => setOpen(false)}
                  >
                    <span className="mono-label text-ink-mute">0{i + 1}</span>
                    <span className="display-md text-ink">{link.label}</span>
                  </Link>
                  {link.hasMenu && (
                    <div className="pb-4 pl-9">
                      {capabilities.map((c) => (
                        <Link
                          key={c.slug}
                          href={c.href}
                          onClick={() => setOpen(false)}
                          className="flex items-baseline gap-3 py-2 text-[14px] text-ink-soft"
                        >
                          <span className="mono-label text-teal-dark">{c.number}</span>
                          {c.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="mt-8 flex flex-col gap-3">
              <Link href="/contact" className="btn btn-primary w-full" onClick={() => setOpen(false)}>
                Start a project
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </Link>
              <p className="mono-label text-ink-mute">Dubai, UAE · Thiruvananthapuram, Kerala, India</p>
            </div>
          </Container>
        </div>
      </div>
    </>
  )
}
