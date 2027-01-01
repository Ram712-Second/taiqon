import type { Metadata } from 'next'
import { ogImage } from '@/app/layout'
import { Mail, Phone, MessageCircle } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import PageHero from '@/components/ui/PageHero'
import ContactForm from './ContactForm'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Talk to TAIQON about software, security, AI systems, cloud platforms or training. Based in Dubai, UAE with a branch in Thiruvananthapuram, Kerala.',
  alternates: { canonical: 'https://taiqontech.com/contact' },
  openGraph: {
    title: 'Contact TAIQON',
    description: 'Start a project or ask a question. We reply within 8 working hours.',
    url: 'https://taiqontech.com/contact',
    images: [ogImage],
  },
}

const channels = [
  {
    icon: Mail,
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
    note: 'Best for project briefs and documents',
  },
  {
    icon: Phone,
    label: site.offices[0].label,
    value: site.offices[0].phone,
    href: site.offices[0].phoneHref,
    note: 'Mon–Sat, 09:00–18:00 (Dubai time)',
  },
  {
    icon: Phone,
    label: site.offices[1].label,
    value: site.offices[1].phone,
    href: site.offices[1].phoneHref,
    note: 'Taiqon Academy enquiries',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Message the team',
    href: site.whatsapp,
    note: 'Quick questions and introductions',
  },
]

const contactJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': 'https://taiqontech.com/contact#page',
      url: 'https://taiqontech.com/contact',
      name: 'Contact TAIQON',
      description:
        'Talk to TAIQON about software development, cybersecurity, AI-powered digital marketing, cloud platforms or training.',
      mainEntity: { '@id': 'https://taiqontech.com/#organization' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://taiqontech.com/' },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://taiqontech.com/contact' },
      ],
    },
  ],
}

export default function ContactPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <Navbar />
      <PageHero
        index="05"
        label="Contact"
        title={
          <>
            Tell us what you
            <br />
            are <span className="text-teal-dark">building.</span>
          </>
        }
        intro={
          <p>
            Share the problem, the constraints and any deadlines. A senior engineer reads
            every enquiry and replies within 8 working hours.
          </p>
        }
      />

      <section className="section-pad border-b border-line bg-cream">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="mono-label text-teal-dark">Direct channels</p>
              <div className="mt-5 border-t border-ink/20">
                {channels.map(({ icon: Icon, label, value, href, note }) => (
                  <div
                    key={label}
                    className="grid grid-cols-[40px_1fr] gap-4 border-b border-line py-5"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-line bg-mist text-teal-dark">
                      <Icon size={16} strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="mono-label text-ink-mute">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="mt-1 block text-[15px] font-medium text-ink transition-colors hover:text-teal-dark"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="mt-1 text-[15px] font-medium text-ink">{value}</p>
                      )}
                      <p className="mt-1 text-[12.5px] text-ink-mute">{note}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[4px] border border-line bg-mist p-5">
                <p className="mono-label text-ink-mute">Offices</p>
                <div className="mt-4 space-y-5">
                  {site.offices.map((o) => (
                    <div key={o.phoneHref}>
                      <p className="text-[14px] font-medium text-ink">{o.label}</p>
                      {o.org && (
                        <div className="mt-1.5 space-y-0.5 text-[13px] leading-[1.6] text-ink-soft">
                          <p>{o.org}</p>
                          {o.addressLines.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[12.5px] text-ink-mute">Meetings by appointment</p>
              </div>

              <div className="mt-8 rounded-[4px] border border-line bg-mist p-5">
                <p className="mono-label text-ink-mute">What happens next</p>
                <ol className="mt-3 space-y-2 text-[13.5px] leading-[1.65] text-ink-soft">
                  <li>1. We reply within 8 working hours to clarify scope.</li>
                  <li>2. A short call to align on goals and constraints.</li>
                  <li>3. A written proposal with scope, timeline and cost.</li>
                </ol>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[6px] border border-line bg-mist p-6 md:p-8">
                <p className="mono-label text-ink-mute">Project enquiry</p>
                <h2 className="display-md mt-3 text-ink">Start the conversation</h2>
                <div className="mt-7">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  )
}
