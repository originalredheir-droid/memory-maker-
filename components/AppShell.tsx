'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import HeaderShell from '@/components/HeaderShell';
import FooterShell from '@/components/FooterShell';
import { SOCIAL_WORK_WHATSAPP_HREF } from '@/lib/social-work-content';

const SOCIAL_WORK_LINKS = [
  { href: '/social-work', label: 'Home' },
  { href: '/social-work/about', label: 'About' },
  { href: '/social-work/programs', label: 'Our Work' },
  { href: '/social-work/gallery', label: 'Gallery' },
];

function SocialWorkNavigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#53694F]/30 bg-[#F2E9D7]/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-[1360px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
        <Link
          href="/social-work"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2 font-serif text-lg font-semibold text-[#22342A]"
        >
          <Image
            src="/images/social-work/shubh-shree-seva-samiti.webp"
            alt=""
            width={256}
            height={256}
            sizes="44px"
            className="h-11 w-11 object-contain"
          />
          <span>
            Shubh Shree Seva Samiti <span className="text-[#344E30]">· Social Work</span>
          </span>
        </Link>
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="social-work-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex items-center rounded-sm border border-[#53694F]/45 px-3 py-2 text-sm font-semibold text-[#22342A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F] sm:hidden"
        >
          {menuOpen ? 'Close menu' : 'Menu'}
        </button>
        <nav
          id="social-work-menu"
          aria-label="Social Work navigation"
          className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full z-50 flex-col items-stretch gap-1 border-b border-[#53694F]/30 bg-[#F2E9D7] px-4 pb-4 text-sm text-[#435447] shadow-md sm:static sm:z-auto sm:flex sm:w-auto sm:flex-row sm:items-center sm:gap-3 sm:overflow-x-auto sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none`}
        >
          {SOCIAL_WORK_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== '/social-work' && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
                className={`shrink-0 px-2 py-2 font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F] sm:py-1 ${
                  active
                    ? 'text-[#354B2F]'
                    : 'text-[#435447] hover:text-[#263A2C]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/social-work/donate-and-partner"
            aria-current={pathname === '/social-work/donate-and-partner' ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
            className="shrink-0 rounded-sm bg-[#354B2F] px-4 py-2 font-semibold text-white hover:bg-[#263A2C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F]"
          >
            Donate &amp; Partner
          </Link>
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="shrink-0 px-2 py-2 font-medium text-[#435447] hover:text-[#263A2C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F] sm:py-1"
          >
            Memory Makers
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isSocialWork = pathname === '/social-work' || pathname.startsWith('/social-work/');

  if (isSocialWork) {
    return (
      <>
        <SocialWorkNavigation />
        <main className="min-h-screen w-full bg-[#F2E9D7] pt-28 sm:pt-24">
          {children}
        </main>
        <footer className="border-t border-[#53694F]/30 bg-[#B8CDAE] px-6 py-8 text-center text-sm text-[#435447]">
          <p>Empowering People, Transforming Lives, Building a Better Society.</p>
          <p className="mt-2">
            <a href="mailto:ngoshubhshreesrwasamiti@gmail.com" className="underline underline-offset-2">
              ngosubhshreesrwasamiti@gmail.com
            </a>
            <span aria-hidden="true"> · </span>
            <a href="tel:+917000016941" className="underline underline-offset-2">
              7000016941
            </a>
          </p>
          <p className="mt-2">
            Shree Krishna Housing Society, Chunabhatti, Kolar Road, Bhopal.
          </p>
          <Link href="/" className="mt-2 inline-block font-semibold text-[#354B2F] hover:underline">
            Memory Makers website
          </Link>
        </footer>
        <a
          href={SOCIAL_WORK_WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire with Shubh Shree Seva Samiti on WhatsApp"
          title="Chat with Shubh Shree Seva Samiti on WhatsApp"
          className="group fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#188B48] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#116D38] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F]"
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>WhatsApp Enquiry</span>
          <span className="pointer-events-none absolute bottom-full right-0 mb-2 whitespace-nowrap rounded bg-[#22342A] px-3 py-2 text-xs text-white opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            Chat with the Samiti
          </span>
        </a>
      </>
    );
  }

  return (
    <>
      <HeaderShell />
      <main className="min-h-screen w-full bg-canvas-primary pt-[104px] lg:pt-[116px]">
        {children}
      </main>
      <FooterShell />
    </>
  );
}
