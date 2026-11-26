import type { Metadata } from 'next';
import { Playfair_Display, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import HeaderShell from '@/components/HeaderShell';
import FooterShell from '@/components/FooterShell';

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
  title: 'Memory Maker — Curated Corporate Gifting & Custom Merchandise',
  description:
    'Curated corporate gifting, customised merchandise, and tactile souvenirs crafted to leave a lasting impression.',
  openGraph: {
    title: 'Memory Maker — Curated Corporate Gifting & Custom Merchandise',
    description:
      'Curated corporate gifting, customised merchandise, and tactile souvenirs crafted to leave a lasting impression.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Memory Maker — Curated Corporate Gifting & Custom Merchandise',
    description:
      'Curated corporate gifting, customised merchandise, and tactile souvenirs crafted to leave a lasting impression.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSans.variable}`}>
      <body
        suppressHydrationWarning
        className="bg-canvas-primary font-sans text-on-surface antialiased selection:bg-pastel-peach"
      >
        <HeaderShell />
        <main className="w-full pt-16 lg:pt-[104px] bg-canvas-primary min-h-screen">
          {children}
        </main>
        <FooterShell />
      </body>
    </html>
  );
}
