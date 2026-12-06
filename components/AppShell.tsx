'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import HeaderShell from '@/components/HeaderShell';
import FooterShell from '@/components/FooterShell';

const SOCIAL_WORK_LINKS = [
  { href: '/social-work', label: 'Home' },
  { href: '/social-work/gallery', label: 'Gallery' },
];

function SocialWorkNavigation() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#6B5A4A]/15 bg-[#FBF8F3]/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-[1360px] flex-col justify-center gap-2 px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link
          href="/social-work"
          className="flex items-center gap-2 font-serif text-lg font-semibold text-[#721013]"
        >
          <Image
            src="/images/social-work/shubh-shree-seva-samiti.svg"
            alt=""
            width={1170}
            height={1164}
            sizes="44px"
            className="h-11 w-11 object-contain"
          />
          <span>
            Shubh Shree Seva Samiti <span className="text-[#9A0F11]">· Social Work</span>
          </span>
        </Link>
        <nav
          aria-label="Social Work navigation"
          className="flex items-center gap-4 overflow-x-auto text-sm text-[#594341]"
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
                className={`shrink-0 py-1 font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A0F11] ${
                  active
                    ? 'text-[#9A0F11]'
                    : 'text-[#594341] hover:text-[#721013]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/"
            className="shrink-0 rounded-full bg-[#9A0F11] px-3 py-1.5 font-semibold text-white hover:bg-[#721013] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A0F11]"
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
        <main className="min-h-screen w-full bg-[#FBF8F3] pt-28 sm:pt-24">
          {children}
        </main>
        <footer className="border-t border-[#6B5A4A]/15 bg-[#F1EAE0] px-6 py-8 text-center text-sm text-[#51483F]">
          <p>Empowering People, Transforming Lives, Building a Better Society.</p>
          <Link href="/" className="mt-2 inline-block font-semibold text-[#9A0F11] hover:underline">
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
