import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CalendarDays, HeartHandshake, Package } from 'lucide-react';
import { PRODUCTS } from '@/lib/catalog-data';
import { souvenirProductHref } from '@/lib/catalog-routes';
import SiteImage from '@/components/SiteImage';

const DIVISIONS = [
  {
    title: 'Souvenirs',
    description:
      'Explore the existing catalogue of souvenirs, customised merchandise, and gifts.',
    href: '/souvenirs',
    label: 'Browse the catalogue',
    icon: Package,
    surface: 'bg-pastel-warm-cream',
  },
  {
    title: 'Events',
    description:
      'Find information about Memory Makers’ event-management division and event categories.',
    href: '/events',
    label: 'Explore Events',
    icon: CalendarDays,
    surface: 'bg-pastel-powder-blue',
  },
  {
    title: 'Social Work',
    description:
      'Visit the dedicated Social Work experience and its information pages.',
    href: '/social-work',
    label: 'Explore Social Work',
    icon: HeartHandshake,
    surface: 'bg-pastel-peach',
  },
];

export default function ParentHomeView() {
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="flex w-full flex-col">
      <section className="relative overflow-hidden bg-canvas-secondary">
        <div className="mx-auto grid min-h-[560px] max-w-[1360px] items-center gap-10 px-6 py-12 sm:px-10 lg:grid-cols-12 lg:gap-6 lg:px-12 lg:py-16">
          <div className="relative z-10 lg:col-span-7">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              <span className="h-px w-10 bg-brand-gold" />
              Memory Makers
            </p>
            <h1 className="mt-5 max-w-3xl font-serif text-5xl font-medium leading-[1.05] tracking-tight text-on-surface sm:text-6xl lg:text-7xl">
              Souvenirs for every <span className="text-primary">Moment.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-surface-variant">
              One name, three ways to make moments matter: Souvenirs, Events,
              and Social Work.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/souvenirs"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Explore Souvenirs <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/events"
                className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-canvas-primary px-6 py-3 text-sm font-semibold text-on-surface transition-colors hover:bg-pastel-powder-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Discover Events
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-pastel-peach"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 h-28 w-28 rounded-full border border-brand-gold/50"
            />
            <div className="relative overflow-hidden rounded-[2rem] border-[10px] border-canvas-primary shadow-[0_24px_70px_rgba(3,65,35,0.12)]">
              <Image
                src="/memory-makers-logo.jpeg"
                alt="Memory Makers logo and tagline, Souvenirs for every Moment"
                width={1582}
                height={1600}
                priority
                sizes="(max-width: 1024px) 90vw, 36vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-14 sm:py-20" aria-labelledby="divisions-title">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Three divisions
          </p>
          <h2
            id="divisions-title"
            className="mt-2 font-serif text-3xl font-medium text-on-surface sm:text-4xl"
          >
            One Memory Makers website
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {DIVISIONS.map(({ title, description, href, label, icon: Icon, surface }) => (
              <article
                key={title}
                className={`group flex min-h-64 flex-col rounded-2xl border border-border-subtle p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg ${surface}`}
              >
                <Icon className="h-8 w-8 text-brand-gold" aria-hidden="true" />
                <h3 className="mt-5 font-serif text-2xl font-semibold text-on-surface">
                  {title}
                </h3>
                <p className="mt-2 flex-1 leading-relaxed text-text-secondary">
                  {description}
                </p>
                <Link
                  href={href}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {label} <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas-secondary px-6 py-14 sm:py-20" aria-labelledby="souvenirs-preview">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Souvenirs catalogue
              </p>
              <h2
                id="souvenirs-preview"
                className="mt-2 font-serif text-3xl font-medium text-on-surface sm:text-4xl"
              >
                Discover existing products
              </h2>
            </div>
            <Link
              href="/souvenirs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Browse all products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <Link
                key={product.slug}
                href={souvenirProductHref(product)}
                className="overflow-hidden rounded-2xl border border-border-subtle bg-canvas-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`relative aspect-[4/3] ${product.pastelBg}`}>
                  <SiteImage
                    src={product.image}
                    alt={product.title}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    {product.category}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-on-surface">
                    {product.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-14 sm:py-20">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-5 rounded-3xl border border-border-subtle bg-pastel-sage p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="font-serif text-3xl font-medium text-on-surface">
              Get in touch
            </h2>
            <p className="mt-2 max-w-xl text-text-secondary">
              Contact channels are being confirmed. Enquiry forms will clearly
              indicate whether a message has been delivered.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-on-primary hover:bg-primary-container"
          >
            Contact Us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
