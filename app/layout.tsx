import type { Metadata, Viewport } from 'next'
import { Syne, Cormorant } from 'next/font/google'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Effects from '@/components/Effects'
import { SITE_URL, profile } from '@/content/profile'
import { personJsonLd } from '@/lib/agents'

const syne = Syne({ subsets: ['latin'], weight: ['500', '700', '800'], variable: '--font-display', display: 'swap' })
const cormorant = Cormorant({ subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' })

const description = profile.shortBio

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Rafael Melo', template: '%s | Rafael Melo' },
  description,
  alternates: {
    types: { 'text/plain': [{ url: '/llms.txt', title: 'llms.txt' }], 'application/json': [{ url: '/resume.json', title: 'JSON Resume' }] },
  },
  openGraph: {
    title: 'Rafael Melo',
    description,
    url: '/',
    siteName: 'Rafael Melo',
    images: [{ url: '/photos/behring-portrait.jpg', width: 1200, height: 1800, alt: 'Rafael Melo' }],
    type: 'profile',
  },
  twitter: { card: 'summary_large_image', title: 'Rafael Melo', description, images: ['/photos/behring-portrait.jpg'] },
}

export const viewport: Viewport = { themeColor: '#0a0a0a' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${cormorant.variable} ${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-ink text-paper">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }} />
        <Effects />
        <Nav />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
