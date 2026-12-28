import type { Metadata } from 'next'
import { Archivo, Inter, Inter_Tight, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import RouteProgress from '@/components/ui/RouteProgress'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter-tight',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-archivo',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://taiqontech.com'),
  title: {
    default: 'TAIQON — Software, AI & Product Engineering in Dubai',
    template: '%s | TAIQON',
  },
  description:
    'TAIQON is a Dubai-based engineering company. We design, build and operate software, AI systems, cloud platforms and technology training for ambitious organisations.',
  keywords: [
    'software engineering Dubai',
    'AI development UAE',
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
    title: 'TAIQON — Software, AI & Product Engineering in Dubai',
    description:
      'We design, build and operate software, AI systems and cloud platforms for organisations that need them to work in production.',
    images: [
      {
        url: '/og-image.png',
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
    images: ['/og-image.png'],
    creator: '@taiqon',
  },
  alternates: {
    canonical: 'https://taiqontech.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} ${archivo.variable}`}
    >
      <body className="font-body bg-paper text-ink antialiased">
        <RouteProgress />
        {children}
      </body>
    </html>
  )
}
