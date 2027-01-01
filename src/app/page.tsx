import type { Metadata } from 'next'
import { ogImage } from '@/app/layout'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollProgress from '@/components/ui/ScrollProgress'
import Hero from '@/components/home/Hero'
import ServicesTabs from '@/components/home/ServicesTabs'
import StoryProcess from '@/components/home/StoryProcess'
import Principles from '@/components/home/Principles'
import InsightsSection from '@/components/home/InsightsSection'
import AcademySection from '@/components/home/AcademySection'
import CtaBand from '@/components/CtaBand'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'TAIQON — Software, Security & Digital Growth in Dubai',
  description:
    'TAIQON builds websites, apps and AI systems, tests security, runs digital marketing and trains teams. Offices in Dubai, UAE and Thiruvananthapuram, Kerala.',
  alternates: { canonical: 'https://taiqontech.com' },
  openGraph: {
    title: 'TAIQON — Software, Security & Digital Growth in Dubai',
    description:
      'AI-powered digital marketing, web and mobile apps, cybersecurity including VAPT, AI systems and cloud platforms from Dubai and Thiruvananthapuram, Kerala.',
    url: 'https://taiqontech.com',
    images: [ogImage],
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
        'Engineering company delivering AI-powered digital marketing, web and mobile apps, cybersecurity including VAPT, AI systems, cloud platforms and technology training through Taiqon Academy.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Dubai',
        addressCountry: 'AE',
      },
      telephone: '+971567617499',
      location: [
        {
          '@type': 'Place',
          name: 'Headquarters — Dubai, UAE',
          telephone: '+971567617499',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Dubai',
            addressCountry: 'AE',
          },
        },
        {
          '@type': 'Place',
          name: 'Branch — Taiqon Technologies Pvt Ltd, India',
          telephone: '+919746912881',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '2nd Floor, Ambalamukku',
            addressLocality: 'Thiruvananthapuram',
            addressRegion: 'Kerala',
            postalCode: '695003',
            addressCountry: 'IN',
          },
        },
      ],
      areaServed: ['AE'],
      sameAs: [
        'https://www.linkedin.com/company/taiqon-technologies-pvt-ltd/',
        'https://x.com/Taiqon2970401',
        'https://www.instagram.com/taiqontech/',
        'https://www.facebook.com/profile.php?id=61589397355865',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'TAIQON Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Software Development' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Cybersecurity (VAPT)' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI-Powered Digital Marketing' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI Engineering' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Cloud & Data Platforms' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Taiqon Academy — Training' } },
        ],
      },
    },
    {
      '@type': 'LocalBusiness',
      '@id': 'https://taiqontech.com/#localbusiness',
      name: 'TAIQON',
      url: 'https://taiqontech.com',
      image: 'https://taiqontech.com/logo.png',
      telephone: '+971567617499',
      description:
        'Dubai and Thiruvananthapuram (Kerala) based engineering company specialising in AI-powered digital marketing, web and mobile development, cybersecurity including VAPT, AI systems, cloud platforms and technology training.',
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
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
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
      <ServicesTabs />
      <StoryProcess />
      <Principles />
      <InsightsSection />
      <AcademySection />
      <CtaBand />
      <Footer />
    </main>
  )
}
