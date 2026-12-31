import type { Metadata } from 'next'
import { ogImage } from '@/app/layout'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Read the Terms of Service for TAIQON. Understand your rights and responsibilities when using our software development, AI, and training services.',
  alternates: { canonical: 'https://taiqontech.com/terms' },
  openGraph: {
    title: 'Terms of Service | TAIQON',
    description: 'Terms and conditions governing the use of TAIQON services including AI development, product development, and technology training.',
    url: 'https://taiqontech.com/terms',
    images: [ogImage],
  },
}

export default function TermsPage() {
  return (
    <main>
      <Navbar />

      <section className="paper-grid border-b border-line pt-[calc(var(--header-h)+4rem)] pb-16">
        <Container>
          <div className="max-w-4xl">
            <p className="mono-label text-teal-dark">Legal</p>
            <h1 className="display-lg mt-5 text-ink">
              Terms of Service
            </h1>
            <p className="mono-label mt-6 text-ink-mute">
              Last updated: March 4, 2026
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-14 md:py-20">
        <Container>
          <div className="max-w-4xl">
            <div className="prose-editorial">
              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">1. Agreement to Terms</h2>
                <p className="text-text-muted">
                  By accessing or using TAIQON&apos;s website and services, you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access our services.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">2. Services Description</h2>
                <p className="text-text-muted">
                  TAIQON provides websites, web and mobile applications, SaaS platforms, AI engineering, cloud and data platforms, cybersecurity including vulnerability assessment, penetration testing and web application security, AI-powered digital marketing, and technology training delivered through Taiqon Academy. We reserve the right to modify, suspend, or discontinue any aspect of our services at any time.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">3. User Responsibilities</h2>
                <p className="text-text-muted mb-4">
                  When using our services, you agree to:
                </p>
                <ul className="list-disc pl-6 text-text-muted space-y-2">
                  <li>Provide accurate and complete information</li>
                  <li>Use our services only for lawful purposes</li>
                  <li>Not interfere with or disrupt our services</li>
                  <li>Not attempt to gain unauthorised access to our systems</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">4. Intellectual Property</h2>
                <p className="text-text-muted">
                  All content, features, and functionality of our services are owned by TAIQON and are protected by international copyright, trademark, and other intellectual property laws.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">5. Payment Terms</h2>
                <p className="text-text-muted">
                  For paid services, you agree to pay all fees as described at the time of purchase. All fees are non-refundable unless otherwise stated. We reserve the right to change our pricing with notice.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">6. Limitation of Liability</h2>
                <p className="text-text-muted">
                  TAIQON shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use our services.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">7. Termination</h2>
                <p className="text-text-muted">
                  We may terminate or suspend your access to our services immediately, without prior notice, for any reason, including breach of these Terms.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">8. Contact Information</h2>
                <p className="text-text-muted">
                  For questions about these Terms, contact us at: info@taiqontech.com
                </p>
              </section>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  )
}