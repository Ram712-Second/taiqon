import type { Metadata } from 'next'
import { IBM_Plex_Mono, Instrument_Sans, Instrument_Serif } from 'next/font/google'
import RouteProgress from '@/components/ui/RouteProgress'
import SmoothScroll from '@/components/ui/SmoothScroll'
import './globals.css'

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://taiqontech.com'),
  title: {
    default: 'TAIQON — Software, Security & Digital Growth in Dubai',
    template: '%s | TAIQON',
  },
  description:
    'TAIQON is an engineering company in Dubai and Thiruvananthapuram, Kerala. We build AI-powered digital marketing, web and mobile apps, cybersecurity including VAPT, AI systems and cloud platforms, and train teams through Taiqon Academy.',
  keywords: [
    'software engineering Dubai',
    'AI development UAE',
    'cybersecurity company Dubai',
    'penetration testing UAE',
    'web application security',
    'mobile app development Dubai',
    'digital marketing Dubai',
    'product engineering Dubai',
    'cloud data platforms UAE',
    'technology training Dubai',
    'TAIQON',
  ],
  authors: [{ name: 'TAIQON', url: 'https://taiqontech.com' }],
  creator: 'TAIQON',
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: 'https://taiqontech.com',
    siteName: 'TAIQON',
    title: 'TAIQON — Software, Security & Digital Growth in Dubai',
    description:
      'AI-powered digital marketing, web and mobile apps, cybersecurity including VAPT, AI systems and cloud platforms — built to work in production.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'TAIQON — Software, AI & Product Engineering',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TAIQON — Software, AI & Product Engineering in Dubai',
    description: 'Software, AI systems, cloud platforms and technology training from Dubai.',
    images: ['/og-image.jpg'],
    creator: '@taiqon',
  },
  alternates: {
    canonical: 'https://taiqontech.com',
    types: {
      'application/rss+xml': 'https://taiqontech.com/rss.xml',
    },
  },
}

/* Shared OG/Twitter preview image — imported by every static page so
   page-level openGraph overrides don't drop the site image. */
export const ogImage = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'TAIQON — Software, AI & Product Engineering',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-body bg-paper text-ink antialiased">
        <SmoothScroll />
        <RouteProgress />
        {children}
      </body>
    </html>
  )
}
