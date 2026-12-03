'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { CASE_STUDIES, PRODUCTS } from '@/lib/catalog-data';
import { souvenirCategoryHref, souvenirProductHref } from '@/lib/catalog-routes';
import SiteImage from './SiteImage';

const PRIMARY_LINKS = [
  { href: '/events', label: 'Events' },
  { href: '/social-work', label: 'Social Work' },
  { href: '/about', label: 'About' },
];

const SOUVENIR_LINKS = [
  { href: souvenirCategoryHref('corporate-gifting'), label: 'Gift Sets' },
  { href: souvenirCategoryHref('bags-and-accessories'), label: 'Bags & Accessories' },
  { href: souvenirCategoryHref('drinkware'), label: 'Drinkware' },
  { href: souvenirCategoryHref('stationery-and-office'), label: 'Stationery & Office' },
  { href: souvenirCategoryHref('awards-and-souvenirs'), label: 'Awards & Souvenirs' },
  { href: souvenirCategoryHref('custom-merchandise'), label: 'Custom Merchandise' },
  { href: '/digital-catalogue', label: 'Digital Catalogue' },
];

export default function HeaderShell() {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setDrawerOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeDialogId = drawerOpen
    ? 'main-navigation-drawer'
    : searchOpen
      ? 'catalogue-search-dialog'
      : null;

  useEffect(() => {
    if (!activeDialogId) {
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const dialog = document.getElementById(activeDialogId);
    const focusable = dialog?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), summary'
    );
    const first = focusable?.[0];
    const last = focusable?.[focusable.length - 1];
    first?.focus();

    const keepFocusInside = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', keepFocusInside);
    return () => document.removeEventListener('keydown', keepFocusInside);
  }, [activeDialogId]);

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return {
        products: PRODUCTS.slice(0, 4),
        cases: CASE_STUDIES.slice(0, 2),
      };
    }

    return {
      products: PRODUCTS.filter(
        (product) =>
          product.title.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.material.toLowerCase().includes(query) ||
          product.sku.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query)
      ).slice(0, 6),
      cases: CASE_STUDIES.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.materials.some((material) => material.toLowerCase().includes(query))
      ).slice(0, 3),
    };
  }, [searchQuery]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const openCatalogueSearch = () => {
    setDrawerOpen(false);
    setSearchOpen(true);
  };

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/souvenirs?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border-subtle bg-canvas-primary/95 shadow-[0_1px_12px_rgba(3,65,35,0.08)] backdrop-blur-xl">
        <div className="h-7 overflow-hidden bg-primary text-on-primary">
          <p className="sr-only">
            Pan-India delivery.
          </p>
          <div className="overflow-hidden" aria-hidden="true">
            <div className="pan-india-marquee-track">
              {[0, 1].map((group) => (
                <div
                  key={group}
                  className="pan-india-marquee-group"
                  aria-hidden={group === 1 ? 'true' : undefined}
                >
                  {Array.from({ length: 8 }, (_, item) => (
                    <span
                      key={item}
                      className="pan-india-marquee-item text-[10px] font-semibold uppercase tracking-[0.2em]"
                    >
                      PAN-INDIA DELIVERY
                      <span className="ml-8 text-secondary-fixed-dim">✦</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto hidden h-[72px] max-w-[1360px] items-center justify-between gap-6 px-6 lg:flex">
          <Link
            href="/"
            aria-label="Memory Makers home"
            className="flex shrink-0 items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <Image
              src="/memory-makers-logo.jpeg"
              alt=""
              width={1582}
              height={1600}
              priority
              sizes="52px"
              className="h-[52px] w-[52px] rounded-md object-cover"
            />
            <span className="flex flex-col">
              <span className="font-serif text-[20px] font-semibold leading-tight tracking-tight text-primary">
                Memory Makers
              </span>
              <span className="mt-0.5 text-[10px] font-medium tracking-wide text-text-secondary">
                Souvenirs for every Moment
              </span>
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="flex min-w-0 items-center justify-center gap-5 xl:gap-7"
          >
            <div className="relative flex items-center">
              <Link
                href="/souvenirs"
                aria-current={isActive('/souvenirs') ? 'page' : undefined}
                className={`rounded-sm border-b-2 px-1 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isActive('/souvenirs')
                    ? 'border-brand-gold text-primary'
                    : 'border-transparent text-on-surface-variant hover:text-primary'
                }`}
              >
                Souvenirs
              </Link>
              <details className="group relative">
                <summary
                  aria-label="Browse Souvenirs categories"
                  className="flex h-9 w-8 cursor-pointer list-none items-center justify-center rounded-full text-on-surface-variant hover:bg-canvas-soft hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden"
                >
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                </summary>
                <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-border-subtle bg-canvas-primary p-2 shadow-xl">
                  <Link
                    href="/souvenirs"
                    className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-primary hover:bg-canvas-soft"
                  >
                    Browse all Souvenirs
                  </Link>
                  {SOUVENIR_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-sm text-on-surface-variant hover:bg-canvas-soft hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </details>
            </div>
            {PRIMARY_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`whitespace-nowrap rounded-sm border-b-2 px-1 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isActive(item.href)
                    ? 'border-brand-gold text-primary'
                    : 'border-transparent text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              aria-current={isActive('/contact') ? 'page' : undefined}
              className="whitespace-nowrap rounded-sm bg-secondary-fixed-dim px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:bg-secondary-fixed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Contact
            </Link>
          </nav>

          <button
            type="button"
            aria-label="Search catalogue"
            onClick={openCatalogueSearch}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-canvas-soft hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Search className="h-5 w-5" />
          </button>
        </div>

        <div className="flex h-16 items-center justify-between bg-primary px-4 text-on-primary lg:hidden">
          <Link
            href="/"
            aria-label="Memory Makers home"
            className="flex items-center gap-2 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-fixed-dim"
          >
            <Image
              src="/memory-makers-logo.jpeg"
              alt=""
              width={1582}
              height={1600}
              priority
              sizes="40px"
              className="h-10 w-10 rounded object-cover"
            />
            <span className="font-serif text-[15px] font-semibold text-on-primary">
              Memory Makers
            </span>
          </Link>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Search catalogue"
              onClick={openCatalogueSearch}
              className="flex h-11 w-11 items-center justify-center rounded-full text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary-fixed-dim"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={drawerOpen}
              aria-controls={drawerOpen ? 'main-navigation-drawer' : undefined}
              onClick={() => setDrawerOpen((open) => !open)}
              className="flex h-11 w-11 items-center justify-center rounded-full text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary-fixed-dim"
            >
              {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-inverse-surface/45 backdrop-blur-sm"
          />
          <div
            id="main-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation"
            className="absolute inset-y-0 right-0 flex w-[min(88vw,24rem)] flex-col overflow-y-auto border-l border-border-subtle bg-canvas-primary p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border-subtle pb-4">
              <span className="font-serif text-lg font-semibold text-primary">
                Explore Memory Makers
              </span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setDrawerOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-canvas-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile main navigation" className="flex flex-col py-3">
              <Link
                href="/souvenirs"
                onClick={() => setDrawerOpen(false)}
                aria-current={isActive('/souvenirs') ? 'page' : undefined}
                className="flex min-h-12 items-center justify-between rounded-lg px-3 text-base font-semibold text-on-surface hover:bg-canvas-soft"
              >
                Souvenirs <ChevronRight className="h-4 w-4 text-text-secondary" />
              </Link>
              <details className="group border-b border-border-subtle px-3 py-2">
                <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between text-sm font-medium text-text-secondary [&::-webkit-details-marker]:hidden">
                  Browse categories and catalogue
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                </summary>
                <div className="flex flex-col pb-2 pl-3">
                  {SOUVENIR_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="rounded-md px-3 py-2.5 text-sm text-on-surface-variant hover:bg-canvas-soft hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </details>

              {PRIMARY_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className="flex min-h-12 items-center justify-between rounded-lg px-3 text-base font-semibold text-on-surface hover:bg-canvas-soft"
                >
                  {item.label} <ChevronRight className="h-4 w-4 text-text-secondary" />
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setDrawerOpen(false)}
                aria-current={isActive('/contact') ? 'page' : undefined}
                className="mt-3 flex min-h-12 items-center justify-center rounded-sm bg-secondary-fixed-dim px-4 text-base font-semibold text-primary hover:bg-secondary-fixed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Contact
              </Link>
              <button
                type="button"
                onClick={openCatalogueSearch}
                className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-full border border-border-subtle px-4 text-sm font-semibold text-primary hover:bg-canvas-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Search className="h-4 w-4" />
                Search Souvenirs
              </button>
            </nav>
          </div>
        </div>
      )}

      {searchOpen && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center bg-inverse-surface/50 p-4 pt-20 backdrop-blur-sm sm:pt-24">
          <section
            id="catalogue-search-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Search the Souvenirs catalogue"
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border-subtle bg-canvas-primary shadow-2xl"
          >
            <form
              role="search"
              onSubmit={submitSearch}
              className="flex items-center gap-3 border-b border-border-subtle px-5 py-4"
            >
              <Search className="h-5 w-5 shrink-0 text-primary" />
              <input
                autoFocus
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search products, SKU, material, or case studies..."
                aria-label="Search products, SKU, material, or case studies"
                className="flex-1 bg-transparent text-base text-on-surface placeholder:text-text-secondary focus:outline-none"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-text-secondary hover:bg-canvas-soft hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <X className="h-5 w-5" />
              </button>
            </form>

            <div className="max-h-[65vh] space-y-6 overflow-y-auto p-5">
              <section aria-labelledby="product-search-results">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2
                    id="product-search-results"
                    className="text-xs font-semibold uppercase tracking-wider text-text-secondary"
                  >
                    {searchQuery.trim() ? 'Matching products' : 'Popular products'}
                  </h2>
                  <Link
                    href={
                      searchQuery.trim()
                        ? `/souvenirs?q=${encodeURIComponent(searchQuery.trim())}`
                        : '/souvenirs'
                    }
                    onClick={() => setSearchOpen(false)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    View catalogue <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {searchResults.products.length === 0 ? (
                  <p className="py-3 text-sm text-text-secondary">
                    No matching products found for “{searchQuery}”.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {searchResults.products.map((product) => (
                      <Link
                        key={product.slug}
                        href={souvenirProductHref(product)}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3 rounded-xl bg-canvas-secondary p-2.5 transition-colors hover:bg-pastel-warm-cream"
                      >
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-canvas-soft">
                          <SiteImage src={product.image} alt={product.title} sizes="56px" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-text-secondary">
                            {product.category} · {product.sku}
                          </p>
                          <p className="truncate text-sm font-semibold text-on-surface">
                            {product.title}
                          </p>
                          <p className="text-xs font-medium text-primary">
                            MOQ {product.moq} · {product.leadLabel}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </section>

              {searchResults.cases.length > 0 && (
                <section aria-labelledby="work-search-results">
                  <h2
                    id="work-search-results"
                    className="mb-3 block text-xs font-semibold uppercase tracking-wider text-text-secondary"
                  >
                    Client commissions
                  </h2>
                  <div className="grid grid-cols-1 gap-2">
                    {searchResults.cases.map((item) => (
                      <Link
                        key={item.id}
                        href="/our-work"
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between rounded-xl bg-canvas-soft/80 p-3 transition-colors hover:bg-pastel-warm-cream"
                      >
                        <span>
                          <span className="block text-sm font-semibold text-on-surface">
                            {item.title}
                          </span>
                          <span className="block text-xs text-text-secondary">
                            {item.category} · {item.volume}
                          </span>
                        </span>
                        <ChevronRight className="h-4 w-4 text-text-secondary" />
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
