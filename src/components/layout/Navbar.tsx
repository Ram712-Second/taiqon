'use client'

import { useEffect, useState } from 'react'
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

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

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

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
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
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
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
                    onFocus={() => setServicesOpen(true)}
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      strokeWidth={1.75}
                      className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                    />
                  </Link>

                  {servicesOpen && (
                    <div className="absolute left-1/2 top-full w-[520px] -translate-x-1/2 pt-2">
                      <div className="overflow-hidden rounded-[6px] border border-line bg-cream shadow-[0_18px_50px_rgba(10,37,64,0.10)]">
                        {capabilities.map((c) => (
                          <Link
                            key={c.slug}
                            href={c.href}
                            className="group grid grid-cols-[36px_1fr_auto] items-start gap-3 border-b border-line/70 px-5 py-4 last:border-b-0 transition-colors hover:bg-mist"
                          >
                            <span className="mono-label pt-1 text-teal-dark">{c.number}</span>
                            <span>
                              <span className="block text-[15px] font-medium text-ink">{c.title}</span>
                              <span className="mt-0.5 block text-[13px] leading-relaxed text-ink-mute">
                                {c.short}
                              </span>
                            </span>
                            <ArrowUpRight
                              size={16}
                              strokeWidth={1.5}
                              className="mt-1 text-ink-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-dark"
                            />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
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
              <p className="mono-label text-ink-mute">Dubai, UAE · Kerala, India</p>
            </div>
          </Container>
        </div>
      </div>
    </>
  )
}
