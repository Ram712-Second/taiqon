import type { Metadata } from 'next'
import { ogImage } from '@/app/layout'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import PageHero from '@/components/ui/PageHero'
import RegisterForm from './RegisterForm'
import { programmes, site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Register',
  description:
    'Register for the next TAIQON training cohort in AI, Full-Stack Development, Cloud & DevOps or Data Science.',
  alternates: { canonical: 'https://taiqontech.com/register' },
  openGraph: {
    title: 'Register for Training | TAIQON',
    description: 'Reserve a place in the next live cohort.',
    url: 'https://taiqontech.com/register',
    images: [ogImage],
  },
}

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ programme?: string }>
}) {
  const { programme } = await searchParams

  return (
    <main>
      <Navbar />
      <PageHero
        index="06"
        label="Register"
        title={
          <>
            Reserve a place in
            <br />
            the next <span className="text-teal-dark">cohort.</span>
          </>
        }
        intro={
          <p>
            Tell us which programme you are interested in and how you prefer to learn. Our
            admissions team will confirm the next intake and answer any questions.
          </p>
        }
        meta={[
          { label: 'Cohort size', value: 'Small, live groups' },
          { label: 'Formats', value: 'Online · Dubai · Trivandrum, Kerala' },
          { label: 'Intakes', value: 'Rolling' },
          { label: 'Programmes', value: `${programmes.length} tracks` },
        ]}
      />

      <section className="section-pad border-b border-line bg-cream">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="mono-label text-teal-dark">Admissions</p>
              <h2 className="display-md mt-4 text-ink">How registration works</h2>

              <ol className="mt-7 border-t border-ink/20">
                {[
                  ['01', 'Submit your request', 'Choose a programme and preferred mode.'],
                  ['02', 'Admissions call', 'A short conversation to confirm fit and level.'],
                  ['03', 'Seat confirmation', 'We confirm the cohort dates and onboarding steps.'],
                ].map(([n, t, d]) => (
                  <li key={n} className="grid grid-cols-[36px_1fr] gap-3 border-b border-line py-4">
                    <span className="mono-label pt-1 text-teal-dark">{n}</span>
                    <div>
                      <p className="text-[15px] font-medium text-ink">{t}</p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-ink-soft">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 space-y-3 text-[14px] text-ink-soft">
                <p>
                  Questions before registering? Email{' '}
                  <a
                    href={`mailto:${site.email}`}
                    className="text-teal-dark underline underline-offset-4"
                  >
                    {site.email}
                  </a>{' '}
                  or call{' '}
                  <a href={site.phoneHref} className="text-teal-dark underline underline-offset-4">
                    {site.phone}
                  </a>
                  .
                </p>
                <Link href="/training" className="link-arrow mt-4">
                  Compare programmes
                  <ArrowUpRight size={15} strokeWidth={1.75} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[6px] border border-line bg-mist p-6 md:p-8">
                <p className="mono-label text-ink-mute">Registration form</p>
                <h2 className="display-md mt-3 text-ink">Your details</h2>
                <div className="mt-7">
                  <RegisterForm initialProgramme={programme} />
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
