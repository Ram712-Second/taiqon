import type { Metadata } from 'next'
import { ogImage } from '@/app/layout'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import PageHero from '@/components/ui/PageHero'
import FaqAccordion from './FaqAccordion'
import { faqs, site } from '@/content/site'

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Answers to common questions about TAIQON engagements, AI and security practices, pricing and training programmes.',
  alternates: { canonical: 'https://taiqontech.com/faq' },
  openGraph: {
    title: 'FAQ | TAIQON',
    description: 'Answers on engagements, AI and security, and training programmes.',
    url: 'https://taiqontech.com/faq',
    images: [ogImage],
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.flatMap((group) =>
    group.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    }))
  ),
}

export default function FAQPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />
      <PageHero
        index="08"
        label="FAQ"
        title={
          <>
            Questions,
            <br />
            answered <span className="text-teal-dark">plainly.</span>
          </>
        }
        intro={
          <p>
            How we scope work, handle data and run cohorts. If your question is not here,
            ask us directly.
          </p>
        }
      />

      <section className="section-pad border-b border-line bg-cream">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="mono-label text-ink-mute">Still unsure?</p>
                <h2 className="display-md mt-4 text-ink">
                  Ask a senior engineer,
                  <br />
                  not a sales team.
                </h2>
                <p className="mt-4 max-w-sm text-[15px] leading-[1.7] text-ink-soft">
                  Send your question and we will give you a direct answer within 8
                  working hours.
                </p>
                <div className="mt-7 flex flex-col items-start gap-4">
                  <Link href="/contact" className="btn btn-primary">
                    Contact us
                    <ArrowUpRight size={16} strokeWidth={1.75} />
                  </Link>
                  <a href={`mailto:${site.email}`} className="link-arrow text-[13.5px]">
                    {site.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  )
}
