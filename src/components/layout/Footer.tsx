import Link from 'next/link'
import Container from '@/components/Container'
import { site, capabilities, programmes } from '@/content/site'

const companyLinks = [
  { label: 'About', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Insights', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="grain relative overflow-hidden bg-navy text-white">
      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-4">
            <p className="mono-label text-signal">TAIQON</p>
            <p className="mt-5 max-w-sm font-display text-2xl leading-[1.3] tracking-[-0.02em] text-white">
              From blueprint to production. Software, AI and cloud systems built to work.
            </p>
            <div className="mt-8 space-y-1.5 text-[14px] text-white/65">
              <p>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
                  {site.email}
                </a>
              </p>
              <p>
                <a href={site.phoneHref} className="transition-colors hover:text-white">
                  {site.phone}
                </a>
              </p>
              <p>{site.location}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h4 className="mono-label text-white/40">Services</h4>
              <ul className="mt-5 space-y-3">
                {capabilities.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={c.href}
                      className="text-[14px] text-white/70 transition-colors hover:text-white"
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mono-label text-white/40">Company</h4>
              <ul className="mt-5 space-y-3">
                {companyLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[14px] text-white/70 transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="mono-label text-white/40">Programmes</h4>
              <ul className="mt-5 space-y-3">
                {programmes.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/training#${p.slug}`}
                      className="text-[14px] text-white/70 transition-colors hover:text-white"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>

              <h4 className="mono-label mt-8 text-white/40">Follow</h4>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-white/60 transition-colors hover:text-white"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-6 text-[12px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} TAIQON. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-white/80">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white/80">
              Terms of Service
            </Link>
            <span className="mono-label text-white/35">Dubai · Kerala</span>
          </div>
        </div>
      </Container>

      <div aria-hidden="true" className="relative z-10 select-none overflow-hidden">
        <p className="translate-y-[0.14em] whitespace-nowrap text-center font-display text-[23vw] font-semibold leading-[0.72] tracking-[-0.055em] text-white/[0.055]">
          TAIQON
        </p>
      </div>
    </footer>
  )
}
