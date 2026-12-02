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
  title: 'Memory Makers | Souvenirs, Events & Social Work',
  description:
    'Explore Memory Makers through its Souvenirs, Events, and Social Work divisions.',
  openGraph: {
    title: 'Memory Makers | Souvenirs, Events & Social Work',
    description: 'Explore the three divisions of Memory Makers.',
    siteName: 'Memory Makers',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Memory Makers | Souvenirs, Events & Social Work',
    description: 'Explore the three divisions of Memory Makers.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSans.variable}`}>
      <body
        suppressHydrationWarning
        className="bg-canvas-primary font-sans text-on-surface antialiased selection:bg-pastel-peach"
      >
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
