import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '@/lib/catalog-data';
import { souvenirProductHref } from '@/lib/catalog-routes';
import { HOME_EVENT_IMAGE } from '@/lib/division-data';
import SiteImage from '@/components/SiteImage';

export default function ParentHomeView() {
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="flex w-full flex-col">
      <section className="relative isolate min-h-[560px] overflow-hidden bg-inverse-surface sm:min-h-[640px]">
        <div className="absolute inset-0">
          <SiteImage
            src={HOME_EVENT_IMAGE.image}
            alt={HOME_EVENT_IMAGE.alt}
            sizes="100vw"
            priority
            className="object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-inverse-surface/90 via-inverse-surface/65 to-inverse-surface/15"
        />
        <div className="relative mx-auto flex min-h-[560px] max-w-[1360px] items-center px-6 py-16 sm:min-h-[640px] sm:px-10 lg:px-12">
          <div className="max-w-3xl text-inverse-on-surface">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-secondary-fixed-dim">
              <span className="h-px w-10 bg-brand-gold" />
              Memory Makers
            </p>
            <h1 className="mt-5 max-w-3xl font-serif text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Souvenirs for every <span className="italic text-secondary-fixed-dim">Moment.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-inverse-on-surface/90">
              One name, three ways to make moments matter: Souvenirs, Events,
              and Social Work.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 rounded-sm bg-secondary-fixed-dim px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-secondary-fixed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-fixed-dim"
              >
                Explore Events <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/souvenirs"
                className="inline-flex items-center gap-2 rounded-sm border border-inverse-on-surface/60 bg-inverse-surface/25 px-6 py-3 text-sm font-semibold text-inverse-on-surface transition-colors hover:bg-inverse-surface/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-fixed-dim"
              >
                Explore Souvenirs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-canvas-secondary px-5 py-14 sm:px-6 sm:py-20" aria-labelledby="souvenirs-preview">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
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
                className="group overflow-hidden rounded-sm border border-border-subtle bg-canvas-primary transition-shadow duration-300 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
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
                  <h3 className="mt-1 font-serif text-xl font-medium text-on-surface transition-colors group-hover:text-primary">
                    {product.title}
                  </h3>
                </div>
              </Link>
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
