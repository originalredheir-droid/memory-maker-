'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ChevronRight, MessageCircle, Search } from 'lucide-react';
import { PRODUCTS, type ProductItem } from '@/lib/catalog-data';
import {
  SOUVENIR_CATEGORIES,
  souvenirCategoryHref,
  souvenirProductHref,
} from '@/lib/catalog-routes';
import { productEnquiryHref } from '@/lib/whatsapp';
import SiteImage from './SiteImage';

interface CatalogueViewProps {
  initialCategory?: string;
  initialSearch?: string;
  pageTitle?: string;
  pageBreadcrumb?: string;
}

export default function CatalogueView({
  initialCategory = '',
  initialSearch = '',
  pageTitle = 'Souvenirs & Custom Merchandise',
  pageBreadcrumb = 'Souvenirs',
}: CatalogueViewProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PRODUCTS.filter((product) => {
      const matchesCategory =
        !initialCategory || product.category === initialCategory;
      const matchesSearch =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [initialCategory, searchQuery]);

  const renderProductCard = (product: ProductItem) => (
    <article
      key={product.slug}
      className="flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-canvas-primary shadow-sm transition-shadow hover:shadow-md"
    >
      <Link
        href={souvenirProductHref(product)}
        aria-label={`View ${product.title}`}
        className="relative block aspect-[4/3] overflow-hidden bg-canvas-secondary"
      >
        <SiteImage
          src={product.image}
          alt={product.title}
          className="object-contain p-4 transition-transform duration-300 hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col items-start gap-4 p-4">
        <Link
          href={souvenirProductHref(product)}
          className="font-serif text-lg font-medium leading-snug text-on-surface transition-colors hover:text-primary"
        >
          {product.title}
        </Link>
        <a
          href={productEnquiryHref(product.title)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about ${product.title} on WhatsApp`}
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Enquire on WhatsApp
        </a>
      </div>
    </article>
  );

  return (
    <main className="w-full bg-canvas-primary">
      <section className="bg-brand-sky/20 py-8 sm:py-10">
        <div className="mx-auto max-w-[1200px] px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-1.5 text-sm text-text-secondary"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="font-medium text-on-surface">{pageBreadcrumb}</span>
          </nav>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <h1 className="font-serif text-3xl font-medium text-on-surface sm:text-5xl">
              {pageTitle}
            </h1>
            <label className="relative block w-full sm:max-w-sm">
              <span className="sr-only">Search souvenirs by name or category</span>
              <Search
                className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search products..."
                className="w-full rounded-lg border border-border-subtle bg-canvas-primary py-3 pl-10 pr-4 text-sm text-on-surface placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </label>
          </div>

          <nav
            aria-label="Souvenir categories"
            className="mt-7 flex gap-2 overflow-x-auto pb-2"
          >
            <Link
              href="/souvenirs"
              aria-current={!initialCategory ? 'page' : undefined}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                !initialCategory
                  ? 'border-primary bg-primary text-on-primary'
                  : 'border-border-subtle bg-canvas-primary text-on-surface hover:border-primary'
              }`}
            >
              All products
            </Link>
            {SOUVENIR_CATEGORIES.map((category) => {
              const active = initialCategory === category.label;

              return (
                <Link
                  key={category.slug}
                  href={souvenirCategoryHref(category.slug)}
                  aria-current={active ? 'page' : undefined}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-border-subtle bg-canvas-primary text-on-surface hover:border-primary'
                  }`}
                >
                  {category.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-8 sm:py-12">
        <p className="mb-5 text-sm text-text-secondary" aria-live="polite">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
        </p>
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map(renderProductCard)}
          </div>
        ) : (
          <div className="rounded-xl border border-border-subtle bg-canvas-secondary px-6 py-12 text-center">
            <p className="font-serif text-xl text-on-surface">No matching products found.</p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
            >
              Clear search
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
