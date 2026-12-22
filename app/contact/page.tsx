import Link from 'next/link';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'Contact Memory Makers | Corporate Gifts & Events',
  'Contact Memory Makers in Bhopal to discuss corporate gifts, custom souvenirs, event services, or community initiatives.',
  '/contact'
);

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ division?: string; eventType?: string; ref?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="bg-canvas-primary">
      <nav
        aria-label="Breadcrumb"
        className="mx-auto flex max-w-[1200px] items-center gap-2 px-6 py-4 text-xs font-medium text-text-secondary"
      >
        <Link href="/" className="transition-colors hover:text-primary">Home</Link>
        <span aria-hidden="true">/</span>
        <span className="text-on-surface">Contact</span>
      </nav>
      <div className="mx-auto max-w-[1200px] px-6 pb-16 sm:pb-20">
        <header className="py-8 text-center sm:py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-pink">
            Get in touch
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium text-on-surface sm:text-6xl">
            Contact Memory Makers
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-text-secondary">
            Reach Memory Makers in Bhopal by email or phone.
          </p>
          {params.eventType && (
            <p className="mx-auto mt-4 inline-flex border border-brand-pink/40 bg-canvas-secondary px-4 py-2 text-sm text-on-surface">
              Event category selected: <span className="ml-1 font-semibold">{params.eventType}</span>
            </p>
          )}
        </header>

        <div className="mx-auto max-w-2xl">
          <aside className="bg-primary p-6 text-on-primary sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary-fixed-dim">
              Visit &amp; connect
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl">
              Memory Makers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-inverse-on-surface/90">
              Contact our team or visit us in Bhopal.
            </p>
            <dl className="mt-7 divide-y divide-inverse-on-surface/20 border-y border-inverse-on-surface/20">
              <div className="py-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary-fixed-dim">
                  Email
                </dt>
                <dd className="mt-1 text-sm text-inverse-on-surface/90">
                  <a
                    href="mailto:Memorymakersbpl@gmail.com"
                    className="break-all underline-offset-4 hover:underline"
                  >
                    Memorymakersbpl@gmail.com
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary-fixed-dim">
                  Phone
                </dt>
                <dd className="mt-1 text-sm text-inverse-on-surface/90">
                  <a href="tel:+917000016941" className="underline-offset-4 hover:underline">
                    7000016941
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary-fixed-dim">
                  Address
                </dt>
                <dd className="mt-1 text-sm not-italic leading-relaxed text-inverse-on-surface/90">
                  Maa Parvati Nagar, Kolar Road
                  <br />
                  Bhopal, Madhya Pradesh
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </div>
  );
}
