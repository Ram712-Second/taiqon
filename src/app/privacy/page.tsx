import type { Metadata } from 'next'
import { ogImage } from '@/app/layout'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read the TAIQON Privacy Policy. Learn how we collect, use, and protect your personal information when you use our services.',
  alternates: { canonical: 'https://taiqontech.com/privacy' },
  openGraph: {
    title: 'Privacy Policy | TAIQON',
    description: 'How TAIQON collects, uses, and safeguards your personal data. Your privacy matters to us.',
    url: 'https://taiqontech.com/privacy',
    images: [ogImage],
  },
}

export default function PrivacyPage() {
  return (
    <main>
      <Navbar />

      <section className="paper-grid border-b border-line pt-[calc(var(--header-h)+4rem)] pb-16">
        <Container>
          <div className="max-w-4xl">
            <p className="mono-label text-teal-dark">Legal</p>
            <h1 className="display-lg mt-5 text-ink">
              Privacy Policy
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
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">1. Introduction</h2>
                <p className="text-text-muted">
                  TAIQON (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">2. Information We Collect</h2>
                <h3 className="font-heading text-xl font-semibold text-text-dark mb-3">2.1 Personal Information</h3>
                <p className="text-text-muted mb-4">
                  We may collect personal information that you voluntarily provide to us when you:
                </p>
                <ul className="list-disc pl-6 text-text-muted space-y-2">
                  <li>Fill out contact forms</li>
                  <li>Apply for job positions</li>
                  <li>Request information about our services</li>
                  <li>Participate in training programmes</li>
                </ul>
                <p className="text-text-muted mt-4">
                  The contact and registration forms open your email application with your
                  details pre-filled, so your information is sent directly to our email
                  address and is not stored on this website.
                </p>

                <h3 className="font-heading text-xl font-semibold text-text-dark mb-3 mt-6">2.2 Automatically Collected Information</h3>
                <p className="text-text-muted">
                  This website does not run analytics tools or advertising trackers. The only
                  cookie on the site is a session cookie that lets our team sign in to the
                  admin area. Visitors do not receive tracking cookies.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">3. How We Use Your Information</h2>
                <p className="text-text-muted mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc pl-6 text-text-muted space-y-2">
                  <li>Provide, operate, and maintain our services</li>
                  <li>Improve our services</li>
                  <li>Communicate with you for customer service and updates</li>
                  <li>Process job applications</li>
                  <li>Prevent fraud and enhance security</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">4. Sharing Your Information</h2>
                <p className="text-text-muted mb-4">
                  We may share your information in the following situations:
                </p>
                <ul className="list-disc pl-6 text-text-muted space-y-2">
                  <li><strong>Service Providers:</strong> We may share your information with third-party service providers who perform services on our behalf</li>
                  <li><strong>Business Transfers:</strong> We may share or transfer your information in connection with a merger, sale, or acquisition</li>
                  <li><strong>Legal Requirements:</strong> We may disclose your information if required by law or in response to valid requests by public authorities</li>
                  <li><strong>With Your Consent:</strong> We may share your information for any other purpose with your consent</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">5. Data Security</h2>
                <p className="text-text-muted">
                  We implement appropriate technical and organisational security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">6. Your Privacy Rights</h2>
                <p className="text-text-muted mb-4">
                  Depending on your location, you may have the following rights:
                </p>
                <ul className="list-disc pl-6 text-text-muted space-y-2">
                  <li>Access to your personal information</li>
                  <li>Correction of inaccurate information</li>
                  <li>Deletion of your personal information</li>
                  <li>Objection to processing of your information</li>
                  <li>Data portability</li>
                  <li>Withdrawal of consent</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">7. Cookies</h2>
                <p className="text-text-muted">
                  This website does not use advertising or analytics cookies. The only cookie
                  is a session cookie that lets our team sign in to the admin area to manage
                  blog posts. You can block or delete cookies in your browser settings at any
                  time.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">8. Third-Party Links</h2>
                <p className="text-text-muted">
                  Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites and encourage you to review their privacy policies.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">9. Children&apos;s Privacy</h2>
                <p className="text-text-muted">
                  Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children under 18.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">10. Changes to This Privacy Policy</h2>
                <p className="text-text-muted">
                  We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-text-dark mb-4">11. Contact Us</h2>
                <p className="text-text-muted">
                  If you have any questions about this Privacy Policy, please contact us at:
                </p>
                <p className="text-text-muted mt-4">
                  Email: info@taiqontech.com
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