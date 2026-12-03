'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import HeaderShell from '@/components/HeaderShell';
import FooterShell from '@/components/FooterShell';

const SOCIAL_WORK_LINKS = [
  { href: '/social-work', label: 'Home' },
  { href: '/social-work/about', label: 'About' },
  { href: '/social-work/initiatives', label: 'Initiatives' },
  { href: '/social-work/gallery', label: 'Gallery' },
  { href: '/social-work/contact', label: 'Contact' },
];

function SocialWorkNavigation() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border-subtle bg-canvas-primary/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-[1360px] flex-col justify-center gap-2 px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link
          href="/social-work"
          className="flex items-center gap-2 font-serif text-lg font-semibold text-on-surface"
        >
          <Image
            src="/memory-makers-logo.jpeg"
            alt=""
            width={1582}
            height={1600}
            sizes="40px"
            className="h-10 w-10 rounded object-cover"
          />
          <span>
            Memory Makers <span className="text-primary">· Social Work</span>
          </span>
        </Link>
        <nav
          aria-label="Social Work navigation"
          className="flex items-center gap-4 overflow-x-auto text-sm"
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
                className={`shrink-0 py-1 font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  active
                    ? 'text-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/"
            className="shrink-0 rounded-full bg-canvas-soft px-3 py-1.5 font-semibold text-on-surface hover:bg-pastel-warm-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Main website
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
        <main className="min-h-screen w-full bg-canvas-primary pt-28 sm:pt-24">
          {children}
        </main>
        <footer className="border-t border-border-subtle bg-canvas-soft px-6 py-8 text-center text-sm text-text-secondary">
          <p>Social Work information is published as details are confirmed.</p>
          <Link href="/" className="mt-2 inline-block font-semibold text-primary hover:underline">
            Return to Memory Makers
          </Link>
        </footer>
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
