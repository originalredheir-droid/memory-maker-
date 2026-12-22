import type { Metadata } from 'next';
import { Playfair_Display, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import AppShell from '@/components/AppShell';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-source-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://memorymakers.solutions'),
  applicationName: 'Memory Makers',
  title: 'Memory Makers | Corporate Gifts, Souvenirs & Events',
  description:
    'Discover corporate gifts and souvenirs, event services, and community work from Memory Makers in Bhopal, India.',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'Memory Makers | Corporate Gifts, Souvenirs & Events',
    description:
      'Discover corporate gifts and souvenirs, event services, and community work from Memory Makers in Bhopal, India.',
    siteName: 'Memory Makers',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/images/brand/memory-makers-social-share.png',
        width: 1200,
        height: 630,
        alt: 'Memory Makers: souvenirs, events, and social work',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Memory Makers | Souvenirs, Events & Social Work',
    description:
      'Discover corporate gifts and souvenirs, event services, and community work from Memory Makers in Bhopal, India.',
    images: ['/images/brand/memory-makers-social-share.png'],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://memorymakers.solutions/#organization',
      name: 'Memory Makers',
      url: 'https://memorymakers.solutions',
      logo: 'https://memorymakers.solutions/images/brand/memory-makers-logo.jpeg',
      email: 'Memorymakersbpl@gmail.com',
      telephone: '+91-7000016941',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bhopal',
        addressRegion: 'Madhya Pradesh',
        addressCountry: 'IN',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://memorymakers.solutions/#website',
      url: 'https://memorymakers.solutions',
      name: 'Memory Makers',
      publisher: { '@id': 'https://memorymakers.solutions/#organization' },
      inLanguage: 'en-IN',
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${playfair.variable} ${sourceSans.variable}`}>
      <body
        suppressHydrationWarning
        className="bg-canvas-primary font-sans text-on-surface antialiased selection:bg-pastel-peach"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
