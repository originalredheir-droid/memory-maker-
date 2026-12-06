import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import HomeHeroCarousel from '@/components/HomeHeroCarousel';
import SiteImage from '@/components/SiteImage';
import StoryNumbers from '@/components/StoryNumbers';

const GIFT_COLLECTIONS = [
  {
    title: 'Corporate Gifts',
    category: 'For teams and clients',
    href: '/souvenirs/corporate-gifting',
    image: '/images/home/corporate-gifts.webp',
    alt: 'A corporate gift box with branded accessories and drinkware.',
    layout: 'sm:col-span-2 lg:col-span-6 lg:row-span-2 lg:min-h-[640px]',
  },
  {
    title: 'Wedding Gifts',
    category: 'For celebrations together',
    href: '/souvenirs',
    image: '/images/home/wedding-gifts.webp',
    alt: 'Decorative wedding favors with flowers and keepsake boxes.',
    layout: 'sm:col-span-2 lg:col-span-4',
  },
  {
    title: 'Festive Gifts',
    category: 'For the season of giving',
    href: '/souvenirs?occasion=Festive%20%26%20Year-End',
    image: '/images/home/festive-gifts.webp',
    alt: 'A festive gift hamper with sweets, nuts, and decorative packaging.',
    layout: 'lg:col-span-2',
  },
  {
    title: 'Gifts for Moments',
    category: 'For moments worth remembering',
    href: '/souvenirs',
    image: '/images/home/moments-gifts.webp',
    alt: 'Canvas bags arranged as thoughtful gifts for everyday moments.',
    layout: 'lg:col-span-2',
  },
];

const EVENT_MOMENTS = [
  {
    image: '/images/home/event-moments/stage-guest.webp',
    alt: 'A guest in a bright pink outfit stands with an attendee at a stage event.',
  },
  {
    image: '/images/home/event-moments/award-moment.webp',
    alt: 'A guest holds an award during a stage event.',
  },
  {
    image: '/images/home/event-moments/event-team.webp',
    alt: 'Event participants pose together in front of a decorated stage.',
  },
];

const CLIENT_LOGOS = [
  { name: 'REC', image: '/images/clients/REC_logo.svg' },
  { name: 'Chhattisgarh', image: '/images/clients/CHHATISGARLOGO.svg' },
  {
    name: 'Madhya Pradesh Tourism',
    image: '/images/clients/Madhya Pradesh Tourism Logo Vector.svg',
  },
  { name: 'Indian Oil', image: '/images/clients/Indian_Oil_Logo.svg' },
  { name: 'BSNL', image: '/images/clients/BSNL_logo_with_slogan.svg' },
  { name: 'LIC', image: '/images/clients/LIC.svg' },
  { name: 'Dabur', image: '/images/clients/Dabur-Logo.wine.svg' },
  { name: 'Airtel', image: '/images/clients/Bharti_Airtel_Logo.svg' },
  { name: 'Coca-Cola', image: '/images/clients/Coca-Cola_logo.svg' },
];

export default function ParentHomeView() {
  return (
    <div className="flex w-full flex-col">
      <HomeHeroCarousel />
      <div aria-hidden="true" className="h-14 bg-canvas-primary sm:h-20" />

      <StoryNumbers />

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
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {EVENT_MOMENTS.map((item) => (
              <figure
                key={item.image}
                className="relative aspect-[4/3] overflow-hidden border border-border-subtle bg-canvas-secondary"
              >
                <SiteImage
                  src={item.image}
                  alt={item.alt}
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </figure>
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
                className={`group relative isolate flex min-h-[280px] flex-col justify-end overflow-hidden bg-inverse-surface p-5 text-inverse-on-surface transition-shadow duration-300 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:p-6 ${collection.layout}`}
              >
                <SiteImage
                  src={collection.image}
                  alt={collection.alt}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/30 to-transparent"
                />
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
          <div
            role="group"
            aria-label="Client brands"
            className="client-logo-marquee mt-8"
          >
            <div className="client-logo-marquee-track">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy === 1 ? true : undefined}
                  className="client-logo-marquee-group"
                >
                  {CLIENT_LOGOS.map((logo) => (
                    <div
                      key={logo.name}
                      className="client-logo-marquee-item"
                    >
                      <Image
                        src={logo.image}
                        alt={copy === 0 ? logo.name : ''}
                        width={160}
                        height={72}
                        sizes="160px"
                        aria-hidden={copy === 1 ? true : undefined}
                        className="h-14 w-36 object-contain"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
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
