import type { Metadata } from 'next'
import { Suspense } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollProgress from '@/components/ui/ScrollProgress'
import Hero from '@/components/home/Hero'
import ProofBand from '@/components/home/ProofBand'
import PositioningSection from '@/components/home/PositioningSection'
import ProcessSticky from '@/components/home/ProcessSticky'
import Principles from '@/components/home/Principles'
import StackGrid from '@/components/home/StackGrid'
import InsightsSection, { type InsightPost } from '@/components/home/InsightsSection'
import CtaBand from '@/components/CtaBand'
import { prisma } from '@/lib/prisma'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'TAIQON — Software, AI & Product Engineering in Dubai',
  description:
    'TAIQON is a Dubai-based engineering company. We design, build and operate software, AI systems, cloud platforms and technology training for ambitious organisations.',
  alternates: { canonical: 'https://taiqontech.com' },
  openGraph: {
    title: 'TAIQON — Software, AI & Product Engineering in Dubai',
    description:
      '50+ projects delivered. 30+ enterprise clients. Software, AI, cloud and training from Dubai.',
    url: 'https://taiqontech.com',
    siteName: 'TAIQON',
    locale: 'en_AE',
    type: 'website',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://taiqontech.com/#organization',
      name: 'TAIQON',
      url: 'https://taiqontech.com',
      logo: { '@type': 'ImageObject', url: 'https://taiqontech.com/logo.png' },
      foundingDate: '2023',
      description:
        'Engineering company delivering software, AI systems, cloud platforms, technology training and digital growth.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Dubai',
        addressCountry: 'AE',
      },
      areaServed: ['AE', 'IN', 'SA', 'GB'],
      sameAs: [
        'https://www.linkedin.com/company/taiqon-technologies-pvt-ltd/',
        'https://twitter.com/taiqon',
        'https://www.instagram.com/taiqontech/',
        'https://www.facebook.com/profile.php?id=61589397355865',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'TAIQON Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI Engineering' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Product & Software Engineering' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Cloud & Data Platforms' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Technology Training' } },
        ],
      },
    },
    {
      '@type': 'LocalBusiness',
      '@id': 'https://taiqontech.com/#localbusiness',
      name: 'TAIQON',
      url: 'https://taiqontech.com',
      image: 'https://taiqontech.com/logo.png',
      description:
        'Dubai-based engineering company specialising in software development, AI systems, cloud platforms and technology training.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Dubai',
        addressRegion: 'Dubai',
        addressCountry: 'AE',
      },
      geo: { '@type': 'GeoCoordinates', latitude: 25.2048, longitude: 55.2708 },
      priceRange: '$$',
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://taiqontech.com/#website',
      url: 'https://taiqontech.com',
      name: 'TAIQON',
      publisher: { '@id': 'https://taiqontech.com/#organization' },
    },
  ],
}

async function getLatestPosts(): Promise<InsightPost[]> {
  try {
    const posts = await prisma.post.findMany({
      orderBy: [{ createdAt: 'desc' }],
      take: 3,
      select: {
        slug: true,
        title: true,
        excerpt: true,
        category: true,
        readTime: true,
        createdAt: true,
      },
    })
    return posts.map((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      category: p.category,
      readTime: p.readTime,
      date: p.createdAt.toISOString(),
    }))
  } catch {
    return []
  }
}

async function LatestInsights() {
  const posts = await getLatestPosts()
  return <InsightsSection posts={posts} />
}

function InsightsFallback() {
  return (
    <section className="section-pad border-b border-line bg-white" aria-hidden="true">
      <div className="mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-12">
        <div className="h-3 w-28 bg-line" />
        <div className="mt-8 h-10 w-2/3 max-w-xl bg-line/70" />
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="h-44 border-t border-line" />
          <div className="h-44 border-t border-line" />
          <div className="h-44 border-t border-line" />
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <ProofBand />
      <PositioningSection />
      <ProcessSticky />
      <Principles />
      <StackGrid />
      <Suspense fallback={<InsightsFallback />}>
        <LatestInsights />
      </Suspense>
      <CtaBand />
      <Footer />
    </main>
  )
}
