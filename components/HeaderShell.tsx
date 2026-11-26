'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  User,
  BookOpen,
  Menu,
  X,
  ChevronRight,
  Sparkles,
  LayoutGrid,
  FileEdit,
  Headphones,
  ArrowRight,
} from 'lucide-react';
import { PRODUCTS, CASE_STUDIES } from '@/lib/catalog-data';
import SiteImage from './SiteImage';

const PRIMARY_UTILITY_LINKS = [
  { href: '/contact', label: 'Contact Us' },
  { href: '/request-a-quote', label: 'Request a Quote' },
  { href: '/digital-catalogue', label: 'Digital Catalogue' },
];

const CATEGORY_NAV_LINKS = [
  { href: '/corporate-gifting', label: 'Corporate Gifting' },
  { href: '/bags-and-accessories', label: 'Bags & Accessories' },
  { href: '/drinkware', label: 'Drinkware' },
  { href: '/stationery-and-office', label: 'Stationery & Office' },
  { href: '/awards-and-souvenirs', label: 'Awards & Souvenirs' },
  { href: '/custom-merchandise', label: 'Custom Merchandise' },
  { href: '/collections', label: 'Collections' },
  { href: '/our-work', label: 'Our Work' },
  { href: '/social-impact', label: 'Social Impact' },
  { href: '/about', label: 'About' },
];

export default function HeaderShell() {
  const pathname = usePathname();
  const router = useRouter();
  const pathnameRef = useRef(pathname);
  const [drawerOpenPath, setDrawerOpenPath] = useState<string | null>(null);
  const [searchOpenPath, setSearchOpenPath] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [conciergeTipOpen, setConciergeTipOpen] = useState(false);

  useEffect(() => {
    pathnameRef.current = pathname;
  }, [pathname]);

  const drawerOpen = drawerOpenPath === pathname;
  const searchOpen = searchOpenPath === pathname;

  const setDrawerOpen = (open: boolean) => {
    setDrawerOpenPath(open ? pathnameRef.current : null);
  };

  const setSearchOpen = (
    next: boolean | ((prev: boolean) => boolean)
  ) => {
    setSearchOpenPath((prev) => {
      const currentOpen = prev === pathnameRef.current;
      const target = typeof next === 'function' ? next(currentOpen) : next;
      return target ? pathnameRef.current : null;
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpenPath((prev) =>
          prev === pathnameRef.current ? null : pathnameRef.current
        );
      }
      if (e.key === 'Escape') {
        setSearchOpenPath(null);
        setDrawerOpenPath(null);
        setConciergeTipOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        products: PRODUCTS.slice(0, 4),
        cases: CASE_STUDIES.slice(0, 2),
      };
    }
    return {
      products: PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      ).slice(0, 6),
      cases: CASE_STUDIES.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.materials.some((m) => m.toLowerCase().includes(q))
      ).slice(0, 3),
    };
  }, [searchQuery]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <>
      {/* Desktop Header */}
      <header className="hidden lg:block fixed top-0 left-0 right-0 z-50 bg-canvas-primary/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="max-w-[1360px] mx-auto px-6 h-14 flex items-center justify-between gap-8">
          <div className="flex items-center gap-2 w-1/3">
            <button
              type="button"
              aria-label="Search Catalogue"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface transition-colors text-[13px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
          </div>

          <div className="flex items-center justify-center w-1/3">
            <Link
              href="/"
              className="font-serif text-[26px] leading-[34px] font-medium text-on-surface tracking-tight whitespace-nowrap shrink-0"
            >
              [MEMORY MAKER LOGO]
            </Link>
          </div>

          <div className="flex items-center justify-end gap-6 w-1/3">
            <nav className="flex items-center gap-5" aria-label="Utility Navigation">
              {PRIMARY_UTILITY_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[13px] tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors ${
                    isActive(item.href)
                      ? 'text-primary font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface font-medium'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="relative">
              <button
                type="button"
                aria-label="Client Concierge Quick Menu"
                onClick={() => setConciergeTipOpen((prev) => !prev)}
                className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 hover:bg-primary-container transition-colors cursor-pointer"
              >
                <User className="w-4 h-4" />
              </button>
              {conciergeTipOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-xl bg-canvas-primary shadow-lg border border-border-subtle p-3 z-50">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                    B2B Procurement Concierge
                  </p>
                  <p className="text-xs text-text-secondary mb-3">
                    Request bespoke mockups, sample kits, or a private atelier tour.
                  </p>
                  <div className="flex flex-col gap-1.5">
                    <Link
                      href="/request-a-quote"
                      onClick={() => setConciergeTipOpen(false)}
                      className="text-xs font-semibold px-3 py-2 rounded-lg bg-primary text-on-primary text-center hover:bg-primary-container transition-colors"
                    >
                      Start Project Brief
                    </Link>
                    <Link
                      href="/about#showroom-booking"
                      onClick={() => setConciergeTipOpen(false)}
                      className="text-xs font-medium px-3 py-2 rounded-lg bg-canvas-soft text-on-surface text-center hover:bg-pastel-warm-cream transition-colors"
                    >
                      Book Showroom Walkthrough
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-canvas-secondary/85 border-t border-border-subtle/50">
          <nav
            aria-label="Primary Categories"
            className="max-w-[1360px] mx-auto px-6 h-12 flex items-center justify-center gap-6 overflow-x-auto no-scrollbar"
          >
            {CATEGORY_NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors ${
                  isActive(item.href)
                    ? 'text-primary font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface font-medium'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Fixed Right-Edge Floating Digital Catalogue Tab (Desktop) */}
      <Link
        href="/digital-catalogue"
        className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 group items-center bg-primary text-on-primary rounded-l-lg shadow-[0_4px_16px_rgba(0,0,0,0.12)] py-4 px-2.5 transition-all duration-300 hover:bg-primary-container"
      >
        <BookOpen className="w-4 h-4 shrink-0" />
        <span className="text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap ml-1.5 group-hover:hidden">
          View Catalogue
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap ml-1.5 hidden group-hover:inline">
          Explore Digital Catalogue
        </span>
      </Link>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-canvas-primary/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-16 px-4 flex items-center justify-between">
          <button
            type="button"
            aria-label="Open Menu"
            onClick={() => setDrawerOpen(true)}
            className="w-11 h-11 flex items-center justify-center text-on-surface rounded-full active:bg-canvas-soft transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>

          <Link href="/" className="flex flex-col items-center justify-center text-center px-2">
            <span className="font-serif text-[16px] font-semibold tracking-wider text-on-surface uppercase whitespace-nowrap">
              [MEMORY MAKER LOGO]
            </span>
            <span className="text-[9px] font-semibold tracking-[0.22em] text-text-secondary uppercase -mt-0.5">
              Artisanal &amp; Bespoke
            </span>
          </Link>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Search Catalogue"
              onClick={() => setSearchOpen(true)}
              className="w-11 h-11 flex items-center justify-center text-on-surface rounded-full active:bg-canvas-soft transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
            <Link
              href="/request-a-quote"
              className="hidden sm:inline-flex items-center justify-center h-8 px-3 rounded-full bg-primary-container text-on-primary text-xs font-semibold tracking-wide shadow-sm whitespace-nowrap"
            >
              Enquire
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-[60]">
          <div
            className="absolute inset-0 bg-inverse-surface/40 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative w-4/5 max-w-xs h-full bg-canvas-primary shadow-2xl flex flex-col">
            <div className="h-16 px-4 flex items-center justify-between border-b border-border-subtle">
              <div className="flex flex-col">
                <span className="font-serif text-[15px] font-semibold text-on-surface uppercase tracking-wide">
                  [MEMORY MAKER LOGO]
                </span>
                <span className="text-[10px] font-semibold tracking-widest text-text-secondary uppercase">
                  Catalogue &amp; Atelier
                </span>
              </div>
              <button
                type="button"
                aria-label="Close Drawer"
                onClick={() => setDrawerOpen(false)}
                className="w-11 h-11 flex items-center justify-center text-on-surface rounded-full active:bg-canvas-soft"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-3">
              <div className="py-1">
                <p className="px-2 pb-1.5 text-[11px] font-semibold text-text-secondary tracking-widest uppercase">
                  Curated Collections
                </p>
                <nav className="flex flex-col space-y-0.5">
                  {CATEGORY_NAV_LINKS.slice(0, 7).map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between px-2.5 py-2.5 rounded-lg text-sm font-medium ${
                        isActive(item.href)
                          ? 'bg-pastel-warm-cream text-primary font-semibold'
                          : 'text-on-surface hover:bg-canvas-secondary'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-4 h-4 text-outline" />
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="mt-4 pt-3 border-t border-border-subtle">
                <p className="px-2 pb-1.5 text-[11px] font-semibold text-text-secondary tracking-widest uppercase">
                  Editorial &amp; Impact
                </p>
                <nav className="flex flex-col space-y-0.5">
                  {CATEGORY_NAV_LINKS.slice(7).map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between px-2.5 py-2.5 rounded-lg text-sm font-medium ${
                        isActive(item.href)
                          ? 'bg-pastel-warm-cream text-primary font-semibold'
                          : 'text-on-surface hover:bg-canvas-secondary'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-4 h-4 text-outline" />
                    </Link>
                  ))}
                </nav>
              </div>
            </div>

            <div className="p-4 bg-canvas-secondary space-y-2 border-t border-border-subtle">
              <Link
                href="/digital-catalogue"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-canvas-soft text-on-surface text-sm font-semibold"
              >
                <BookOpen className="w-4 h-4 text-primary" />
                <span>Digital Catalogue</span>
              </Link>
              <Link
                href="/request-a-quote"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-primary text-on-primary text-sm font-semibold"
              >
                <FileEdit className="w-4 h-4" />
                <span>Request a Quote</span>
              </Link>
              <Link
                href="/contact"
                className="flex items-center justify-center w-full py-1.5 text-text-secondary text-xs font-medium text-center"
              >
                Need immediate assistance? Contact Us
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Tab Navigation */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-canvas-primary/95 backdrop-blur-xl shadow-[0_-2px_12px_rgba(0,0,0,0.06)] border-t border-border-subtle/70"
      >
        <div className="flex justify-between items-center h-16 px-3">
          <div className="flex items-center gap-1">
            <Link
              href="/"
              className={`flex flex-col items-center justify-center min-w-[54px] h-12 ${
                pathname === '/' ? 'text-primary font-bold' : 'text-on-surface-variant'
              }`}
            >
              <Sparkles className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Curated</span>
            </Link>
            <Link
              href="/products"
              className={`flex flex-col items-center justify-center min-w-[54px] h-12 ${
                pathname.startsWith('/products') || pathname === '/collections'
                  ? 'text-primary font-bold'
                  : 'text-on-surface-variant'
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Browse</span>
            </Link>
          </div>

          <Link
            href="/digital-catalogue"
            className="flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-primary text-on-primary shadow-md hover:bg-primary-container transition-colors whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" />
            <span className="text-[11px] font-semibold tracking-wide uppercase">
              Digital Catalogue
            </span>
          </Link>

          <div className="flex items-center gap-1">
            <Link
              href="/request-a-quote"
              className={`flex flex-col items-center justify-center min-w-[54px] h-12 ${
                pathname === '/request-a-quote' ? 'text-primary font-bold' : 'text-on-surface-variant'
              }`}
            >
              <FileEdit className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Enquire</span>
            </Link>
            <Link
              href="/contact"
              className={`flex flex-col items-center justify-center min-w-[54px] h-12 ${
                pathname === '/contact' ? 'text-primary font-bold' : 'text-on-surface-variant'
              }`}
            >
              <Headphones className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Concierge</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Global Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[70] bg-inverse-surface/50 backdrop-blur-sm flex items-start justify-center p-4 pt-20 sm:pt-24">
          <div className="bg-canvas-primary rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-border-subtle">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border-subtle">
              <Search className="w-5 h-5 text-primary shrink-0" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim()) {
                    router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
                    setSearchOpen(false);
                  }
                }}
                placeholder="Search products, SKU, material, or case studies..."
                className="flex-1 bg-transparent text-on-surface text-base placeholder:text-text-secondary focus:outline-none"
              />
              <button
                type="button"
                aria-label="Close Search"
                onClick={() => setSearchOpen(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-text-secondary hover:text-on-surface hover:bg-canvas-soft cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                    {searchQuery.trim() ? 'Matching Products' : 'Popular Curated Objects'}
                  </span>
                  <Link
                    href={
                      searchQuery.trim()
                        ? `/products?q=${encodeURIComponent(searchQuery.trim())}`
                        : '/products'
                    }
                    className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
                  >
                    <span>View in Catalogue</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {searchResults.products.length === 0 ? (
                  <p className="text-sm text-text-secondary py-3">
                    No matching products found for &ldquo;{searchQuery}&rdquo;. Try searching stoneware, canvas, walnut, or tumbler.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {searchResults.products.map((product) => (
                      <Link
                        key={product.slug}
                        href={`/products/${product.slug}`}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-canvas-secondary hover:bg-pastel-warm-cream/60 transition-colors"
                      >
                        <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-canvas-soft">
                          <SiteImage src={product.image} alt={product.title} sizes="56px" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-text-secondary">
                            {product.category} · {product.sku}
                          </p>
                          <p className="text-sm font-semibold text-on-surface truncate">
                            {product.title}
                          </p>
                          <p className="text-xs text-primary font-medium">
                            MOQ {product.moq} · {product.leadLabel}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {searchResults.cases.length > 0 && (
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary block mb-2.5">
                    Client Commissions
                  </span>
                  <div className="grid grid-cols-1 gap-2">
                    {searchResults.cases.map((item) => (
                      <Link
                        key={item.id}
                        href="/our-work"
                        className="flex items-center justify-between p-3 rounded-xl bg-canvas-soft/80 hover:bg-pastel-warm-cream/60 transition-colors"
                      >
                        <div>
                          <p className="text-sm font-semibold text-on-surface">{item.title}</p>
                          <p className="text-xs text-text-secondary">
                            {item.category} · {item.volume}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-text-secondary" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
