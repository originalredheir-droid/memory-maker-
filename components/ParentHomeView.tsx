import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import HomeHeroCarousel from '@/components/HomeHeroCarousel';

const GIFT_COLLECTIONS = [
  {
    title: 'Corporate Gifts',
    category: 'For teams and clients',
    href: '/souvenirs/corporate-gifting',
    imagePlaceholder: 'Large corporate-gifting image placeholder',
    layout: 'sm:col-span-2 lg:col-span-6 lg:row-span-2 lg:min-h-[640px]',
    surface: 'bg-primary text-inverse-on-surface',
  },
  {
    title: 'Wedding Gifts',
    category: 'For celebrations together',
    href: '/souvenirs',
    imagePlaceholder: 'Wedding-gifting image placeholder',
    layout: 'sm:col-span-2 lg:col-span-4',
    surface: 'bg-pastel-warm-cream text-on-surface',
  },
  {
    title: 'Festive Gifts',
    category: 'For the season of giving',
    href: '/souvenirs?occasion=Festive%20%26%20Year-End',
    imagePlaceholder: 'Festive-gifting image placeholder',
    layout: 'lg:col-span-2',
    surface: 'bg-pastel-sage text-on-surface',
  },
  {
    title: 'Gifts for Moments',
    category: 'For moments worth remembering',
    href: '/souvenirs',
    imagePlaceholder: 'Occasion-gifting image placeholder',
    layout: 'lg:col-span-2',
    surface: 'bg-brand-sky text-on-surface',
  },
];

export default function ParentHomeView() {
  return (
    <div className="flex w-full flex-col">
      <HomeHeroCarousel />
      <div aria-hidden="true" className="h-14 bg-canvas-primary sm:h-20" />

      <section
        aria-labelledby="story-numbers-title"
        className="bg-primary px-5 py-16 text-inverse-on-surface sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px]">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.24em] text-secondary-fixed-dim">
            Memory Makers, by the numbers
          </p>
          <h2
            id="story-numbers-title"
            className="mt-3 text-center font-serif text-3xl font-medium sm:text-4xl"
          >
            Our story in numbers
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-primary-fixed">
            Verified milestones will be added when the figures are confirmed.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-0 border-y border-primary-fixed/25 sm:grid-cols-4">
            {['Celebrations', 'Gifts', 'Places', 'Years'].map((label) => (
              <div
                key={label}
                className="flex min-h-40 flex-col items-center justify-center border-b border-primary-fixed/25 px-4 py-8 text-center [&:nth-child(3)]:border-b-0 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
              >
                <span className="font-serif text-4xl text-inverse-on-surface" aria-hidden="true">
                  —
                </span>
                <span className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-fixed-dim">
                  {label}
                </span>
                <span className="mt-2 text-sm text-primary-fixed">
                  Figure to be confirmed
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="celebrity-moments-title"
        className="px-5 py-16 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px]">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold">
            Event moments
          </p>
          <h2
            id="celebrity-moments-title"
            className="mt-3 text-center font-serif text-3xl font-medium text-on-surface sm:text-4xl"
          >
            Faces and moments to remember
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center leading-relaxed text-text-secondary">
            Approved celebrity and event photographs will be added here with
            confirmed captions.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {['Portrait', 'Event moment', 'Event moment'].map((label, index) => (
              <div
                key={`${label}-${index}`}
                className="flex aspect-[4/3] items-end border border-border-subtle bg-canvas-secondary p-5"
              >
                <span className="border-l-2 border-brand-gold pl-3 text-sm font-medium text-on-surface-variant">
                  Approved {label.toLowerCase()} pending
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="bg-canvas-primary px-5 py-16 sm:px-6 sm:py-20"
        aria-labelledby="souvenirs-preview"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Find your gift
            </p>
            <h2
              id="souvenirs-preview"
              className="mt-2 font-serif text-3xl font-medium text-on-surface sm:text-4xl"
            >
              Gifts for life’s moments
            </h2>
            <p className="mt-3 leading-relaxed text-text-secondary">
              Explore thoughtful gifting for teams, celebrations, and every
              moment worth remembering.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:min-h-[640px] lg:grid-cols-10 lg:grid-rows-[minmax(0,1.2fr)_minmax(0,1fr)]">
            {GIFT_COLLECTIONS.map((collection) => (
              <Link
                key={collection.title}
                href={collection.href}
                className={`group relative isolate flex min-h-[280px] flex-col justify-end overflow-hidden p-5 transition-shadow duration-300 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:p-6 ${collection.layout} ${collection.surface}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-5 bottom-24 flex items-center justify-center border border-dashed border-current/30 px-4 text-center text-xs font-semibold uppercase tracking-[0.16em] opacity-70 sm:inset-6 sm:bottom-28"
                >
                  {collection.imagePlaceholder}
                </span>
                <span className="relative z-10">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] opacity-75">
                    {collection.category}
                  </span>
                  <span className="mt-2 flex items-end justify-between gap-3">
                    <span className="font-serif text-2xl font-medium sm:text-3xl">
                      {collection.title}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="mb-1 h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                  <span className="mt-3 inline-block border-b border-current/50 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em]">
                    Explore collection
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="trusted-brands-title"
        className="px-5 py-16 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px]">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold">
            Trusted by
          </p>
          <h2
            id="trusted-brands-title"
            className="mt-3 text-center font-serif text-3xl font-medium text-on-surface sm:text-4xl"
          >
            Brands and partners
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-text-secondary">
            Partner names and logos will appear here once approved for publication.
          </p>
          <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[0, 1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="flex min-h-24 items-center justify-center border border-border-subtle px-3 text-center text-xs font-semibold uppercase tracking-wider text-text-secondary"
              >
                Approved partner logo pending
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-5 bg-primary p-7 text-inverse-on-surface sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="font-serif text-3xl font-medium">
              Get in touch
            </h2>
            <p className="mt-2 max-w-xl text-primary-fixed">
              Contact channels are being confirmed. Enquiry forms will clearly
              indicate whether a message has been delivered.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-secondary-fixed-dim px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-secondary-fixed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-fixed-dim"
          >
            Contact Us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
