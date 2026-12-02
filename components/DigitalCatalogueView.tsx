'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Maximize2,
  Minimize2,
  ShoppingBag,
  Coffee,
  FileEdit,
  Award,
  Gift,
  Sparkles,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { LOOKBOOK_SPREADS, PRODUCTS } from '@/lib/catalog-data';
import { SOUVENIR_CATEGORIES } from '@/lib/catalog-routes';
import SiteImage from './SiteImage';

const QUICK_CATEGORY_CARDS = [
  {
    href: '/souvenirs/bags-and-accessories',
    title: 'Bags & Totes',
    bg: 'bg-pastel-powder-blue',
    icon: ShoppingBag,
  },
  {
    href: '/souvenirs/drinkware',
    title: 'Drinkware',
    bg: 'bg-pastel-peach',
    icon: Coffee,
  },
  {
    href: '/souvenirs/stationery-and-office',
    title: 'Stationery & Office',
    bg: 'bg-pastel-warm-cream',
    icon: FileEdit,
  },
  {
    href: '/souvenirs/awards-and-souvenirs',
    title: 'Awards & Recognition',
    bg: 'bg-pastel-lavender',
    icon: Award,
  },
  {
    href: '/souvenirs/corporate-gifting',
    title: 'Gift Sets & Hampers',
    bg: 'bg-pastel-sage',
    icon: Gift,
  },
];

export default function DigitalCatalogueView() {
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [viewerMode, setViewerMode] = useState<'lookbook' | 'paperturn'>('lookbook');
  const [paperturnInput, setPaperturnInput] = useState('');
  const [activePaperturnUrl, setActivePaperturnUrl] = useState('');
  const [urlError, setUrlError] = useState('');
  const [expanded, setExpanded] = useState(false);

  const currentSpread = LOOKBOOK_SPREADS[spreadIndex];

  const goToSpread = (nextIdx: number) => {
    const normalized =
      (nextIdx + LOOKBOOK_SPREADS.length) % LOOKBOOK_SPREADS.length;
    setDirection(nextIdx > spreadIndex ? 1 : -1);
    setSpreadIndex(normalized);
  };

  const handleLoadPaperturn = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = paperturnInput.trim();
    if (!trimmed) {
      setUrlError('Please paste a valid https:// Paperturn flipbook URL.');
      return;
    }
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        setUrlError('URL must start with https:// or http://.');
        return;
      }
      setUrlError('');
      setActivePaperturnUrl(parsed.toString());
    } catch {
      setUrlError('Please enter a valid URL including https://.');
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Editorial Hero Header */}
      <section className="w-full bg-canvas-secondary pb-14 pt-10">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-text-secondary mb-8"
          >
            <Link href="/" className="hover:text-on-surface transition-colors">
              Home
            </Link>
            <span className="text-outline-variant">/</span>
            <span className="text-primary">Digital Catalogue</span>
          </nav>

          <div className="grid grid-cols-12 gap-8 items-end">
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <span className="h-px w-9 bg-brand-gold" />
                <span className="text-[12px] font-semibold uppercase tracking-widest text-primary">
                  2025 Edition · Interactive Lookbook
                </span>
              </div>
              <h1 className="font-serif text-[40px] leading-[46px] font-medium tracking-[-0.02em] text-on-surface sm:text-[48px] sm:leading-[54px] lg:text-[60px] lg:leading-[66px]">
                Explore the Complete Catalogue
              </h1>
              <p className="text-[16px] leading-[24px] text-text-secondary max-w-2xl">
                Browse our full range of corporate gifting, custom merchandise,
                packaging options, and branding specifications in one interactive
                digital lookbook—or embed your live Paperturn publication URL.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href="#flipbook-viewer"
                  className="inline-flex items-center gap-2 bg-primary-container text-on-primary text-[13px] font-semibold tracking-[0.02em] px-7 py-3.5 rounded-lg shadow-sm hover:bg-primary transition-all"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Open Full Catalogue</span>
                </a>
                <a
                  href="#category-access"
                  className="inline-flex items-center gap-2 bg-canvas-soft text-on-surface text-[13px] font-semibold tracking-[0.02em] px-7 py-3.5 rounded-lg hover:bg-pastel-warm-cream transition-colors"
                >
                  <span>Browse Native Product Catalogue</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 flex lg:justify-end">
              <div className="flex w-full max-w-sm flex-col gap-4 rounded-2xl border border-border-subtle bg-canvas-primary p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.04em] text-text-secondary">
                    Lookbook Specs
                  </span>
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <span className="font-serif text-[28px] leading-[36px] font-medium text-on-surface tabular-nums">
                      {PRODUCTS.length}
                    </span>
                    <span className="text-[14px] text-text-secondary">
                      Products listed
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-serif text-[28px] leading-[36px] font-medium text-on-surface tabular-nums">
                      {SOUVENIR_CATEGORIES.length}
                    </span>
                    <span className="text-[14px] text-text-secondary">
                      Catalogue categories
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Flipbook / Lookbook Viewer Section */}
      <section className="w-full bg-canvas-secondary py-14" id="flipbook-viewer">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <div
            className={`flex w-full flex-col justify-between gap-6 rounded-3xl border border-border-subtle bg-canvas-soft p-5 shadow-md transition-all sm:p-6 lg:p-10 ${
              expanded ? 'min-h-[680px]' : ''
            }`}
          >
            {/* Top Toolbar: Mode Switcher + Zoom */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.04em] text-on-surface">
                  {viewerMode === 'lookbook'
                    ? 'Interactive Digital Lookbook Reader'
                    : 'Paperturn Interactive Flipbook Embed (16:10 iframe)'}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex bg-canvas-primary p-1 rounded-lg shadow-sm">
                  <button
                    type="button"
                    onClick={() => setViewerMode('lookbook')}
                    className={`px-3.5 py-1.5 rounded-md text-[12px] font-semibold transition-colors cursor-pointer ${
                      viewerMode === 'lookbook'
                        ? 'bg-primary text-on-primary'
                        : 'text-text-secondary hover:text-on-surface'
                    }`}
                  >
                    Interactive Lookbook
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewerMode('paperturn')}
                    className={`px-3.5 py-1.5 rounded-md text-[12px] font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                      viewerMode === 'paperturn'
                        ? 'bg-secondary text-on-secondary'
                        : 'text-text-secondary hover:text-on-surface'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Paperturn URL</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  aria-label={expanded ? 'Compact view' : 'Expand reader'}
                  className="p-2 rounded-lg bg-canvas-primary text-on-surface-variant hover:text-on-surface shadow-sm transition-colors cursor-pointer"
                >
                  {expanded ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Body: Built-in Interactive Lookbook OR Paperturn iframe Embed */}
            {viewerMode === 'lookbook' ? (
              <div className="flex flex-col gap-6">
                <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-canvas-primary p-5 shadow-sm sm:p-8 lg:p-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSpread.id}
                      initial={{ opacity: 0, x: direction * 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -24 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                    >
                      {/* Left Page Spread */}
                      <div className="lg:col-span-7 flex items-center justify-center gap-4 sm:gap-6 relative">
                        <div
                          className={`w-full max-w-[360px] ${currentSpread.accentBg} rounded-xl p-3 shadow-md`}
                        >
                          <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-canvas-primary">
                            <SiteImage
                              src={currentSpread.primaryImage}
                              alt={currentSpread.title}
                              sizes="(max-width: 1024px) 100vw, 360px"
                            />
                          </div>
                          <div className="pt-3 px-1 flex items-center justify-between gap-2">
                            <span className="text-[14px] font-semibold text-on-surface truncate">
                              {currentSpread.chapter}
                            </span>
                            <span className="text-[12px] font-semibold text-text-secondary shrink-0">
                              {currentSpread.pageNumber}
                            </span>
                          </div>
                        </div>

                        <div className="hidden sm:block w-full max-w-[230px] bg-canvas-secondary rounded-xl p-3 shadow-lg mt-8">
                          <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-pastel-warm-cream">
                            <SiteImage
                              src={currentSpread.secondaryImage}
                              alt={currentSpread.subtitle}
                              sizes="230px"
                            />
                          </div>
                          <div className="pt-3 px-1 flex items-center justify-between gap-2">
                            <span className="text-[13px] font-medium text-on-surface truncate">
                              Material Detail
                            </span>
                            <span className="text-[11px] font-semibold uppercase text-primary shrink-0">
                              Spread 0{spreadIndex + 1}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right Page Editorial Specification */}
                      <div className="lg:col-span-5 flex flex-col gap-4 bg-canvas-secondary p-6 sm:p-7 rounded-xl">
                        <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-primary">
                          {currentSpread.chapter} · {currentSpread.pageNumber}
                        </span>
                        <h2 className="font-serif text-[26px] leading-[34px] font-medium text-on-surface">
                          {currentSpread.title}
                        </h2>
                        <p className="text-[14px] font-semibold text-secondary">
                          {currentSpread.subtitle}
                        </p>
                        <p className="text-[14px] leading-[21px] text-on-surface-variant">
                          {currentSpread.description}
                        </p>

                        <div className="grid grid-cols-2 gap-2.5 pt-1">
                          {currentSpread.highlights.map((item) => (
                            <div
                              key={item.label}
                              className="bg-canvas-primary px-3.5 py-2.5 rounded-lg"
                            >
                              <span className="block text-[11px] font-semibold uppercase text-text-secondary">
                                {item.label}
                              </span>
                              <span className="block text-[13px] font-semibold text-on-surface mt-0.5">
                                {item.value}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          <Link
                            href={currentSpread.featuredCategoryPath}
                            className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm transition-colors"
                          >
                            <span>{currentSpread.featuredCategoryLabel}</span>
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                          <Link
                            href="/request-a-quote"
                            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-secondary hover:text-primary transition-colors px-2 py-2"
                          >
                            <span>Request Pricing</span>
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Page Turn Controls & Chapter Jump Strip */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => goToSpread(spreadIndex - 1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-canvas-primary hover:bg-pastel-warm-cream text-on-surface text-[13px] font-semibold shadow-sm transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous Spread</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => goToSpread(spreadIndex + 1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-canvas-primary hover:bg-pastel-warm-cream text-on-surface text-[13px] font-semibold shadow-sm transition-colors cursor-pointer"
                    >
                      <span>Next Spread</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {LOOKBOOK_SPREADS.map((spread, idx) => (
                      <button
                        key={spread.id}
                        type="button"
                        onClick={() => goToSpread(idx)}
                        className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors cursor-pointer ${
                          idx === spreadIndex
                            ? 'bg-primary text-on-primary shadow-sm'
                            : 'bg-canvas-primary text-text-secondary hover:text-on-surface'
                        }`}
                      >
                        0{idx + 1} · {spread.chapter.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Paperturn URL Embed Mode */
              <div className="flex flex-col gap-5">
                <form
                  onSubmit={handleLoadPaperturn}
                  className="bg-canvas-primary rounded-xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
                >
                  <div className="flex-1">
                    <label htmlFor="paperturn-url" className="sr-only">
                      Paperturn Embed URL
                    </label>
                    <input
                      id="paperturn-url"
                      type="url"
                      value={paperturnInput}
                      onChange={(e) => setPaperturnInput(e.target.value)}
                      placeholder="Paste Paperturn embed URL (e.g. https://www.paperturn-view.com/?pid=...)"
                      className="w-full px-4 py-2.5 rounded-lg bg-canvas-soft text-[14px] text-on-surface placeholder:text-text-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-primary-container hover:bg-primary text-on-primary text-[13px] font-semibold transition-colors shrink-0 cursor-pointer"
                  >
                    Load Flipbook URL
                  </button>
                  {activePaperturnUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setActivePaperturnUrl('');
                        setPaperturnInput('');
                      }}
                      className="px-4 py-2.5 rounded-lg bg-canvas-soft text-on-surface text-[13px] font-semibold hover:bg-pastel-peach transition-colors shrink-0 cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </form>

                {urlError && (
                  <p className="text-[13px] font-medium text-primary px-1">
                    {urlError}
                  </p>
                )}

                {activePaperturnUrl ? (
                  <div className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-canvas-primary shadow-md">
                    <iframe
                      src={activePaperturnUrl}
                      title="Memory Makers Digital Catalogue"
                      className="w-full h-full border-0"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="w-full aspect-[16/10] max-h-[520px] rounded-xl bg-canvas-primary p-8 flex flex-col items-center justify-center text-center gap-4 shadow-sm">
                    <div className="w-14 h-14 rounded-full bg-pastel-lavender flex items-center justify-center text-secondary">
                      <Code2 className="w-7 h-7" />
                    </div>
                    <div className="max-w-lg flex flex-col gap-2">
                      <span className="text-[12px] font-semibold uppercase tracking-widest text-primary">
                        16:10 Responsive Embed Frame Ready
                      </span>
                      <h3 className="font-serif text-[24px] leading-[32px] font-medium text-on-surface">
                        Connect Your Live Paperturn Publication
                      </h3>
                      <p className="text-[14px] leading-[21px] text-text-secondary">
                        Paste any Paperturn share or HTML5 embed URL above to
                        preview your live flipbook directly inside this container,
                        or return to the built-in interactive lookbook at any time.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setViewerMode('lookbook')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-[13px] font-semibold hover:bg-primary transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Return to Built-in Lookbook</span>
                      </button>
                      <Link
                        href="/request-a-quote"
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-canvas-soft text-on-surface text-[13px] font-semibold hover:bg-pastel-warm-cream transition-colors"
                      >
                        <span>Request PDF Press Kit</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Container Footer Meta */}
            <div className="flex flex-wrap items-center justify-between gap-4 text-text-secondary pt-2 border-t border-border-subtle">
              <span className="text-[14px] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Memory Makers · Digital Catalogue</span>
              </span>
              <div className="flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.04em]">
                <span>Full-Screen Ready</span>
                <span>·</span>
                <span>Mobile &amp; Desktop Responsive</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prefer to Browse by Category? */}
      <section className="w-full bg-canvas-primary py-16" id="category-access">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-semibold uppercase tracking-[0.04em] text-primary">
                Native Product Catalogue
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-medium text-on-surface">
                Prefer to browse by category?
              </h2>
            </div>
            <p className="text-[14px] leading-[21px] text-text-secondary max-w-md">
              Jump directly to our curated product collections to view minimum
              order quantities, material finishes, and customisation options.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {QUICK_CATEGORY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className={`group ${card.bg} rounded-2xl p-6 flex flex-col justify-between min-h-[168px] hover:shadow-md hover:-translate-y-1 transition-all`}
                >
                  <div className="w-10 h-10 rounded-full bg-canvas-primary flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5 text-on-surface" />
                  </div>
                  <div className="flex items-end justify-between gap-2 pt-6">
                    <span className="text-[16px] font-semibold text-on-surface">
                      {card.title}
                    </span>
                    <ArrowRight className="w-4 h-4 text-on-surface-variant group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bespoke Curation CTA */}
      <section className="w-full bg-canvas-soft py-16">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="bg-canvas-primary rounded-2xl p-8 sm:p-10 lg:p-14 shadow-sm grid grid-cols-12 gap-8 items-center">
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-4">
              <span className="text-[12px] font-semibold uppercase tracking-[0.04em] text-primary">
                Bespoke Curation
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-medium text-on-surface">
                Have Something in Mind?
              </h2>
              <p className="text-[16px] leading-[24px] text-text-secondary max-w-2xl">
                Whether you are planning an upcoming conference, employee welcome
                programme, or festive gifting campaign, our team is ready to
                curate a tailored proposal.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-4">
              <Link
                href="/request-a-quote"
                className="inline-flex items-center justify-center bg-primary-container hover:bg-primary text-on-primary text-[13px] font-semibold px-7 py-3.5 rounded-lg shadow-sm transition-all"
              >
                Request a Quote
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-canvas-soft text-on-surface text-[13px] font-semibold px-7 py-3.5 rounded-lg hover:bg-pastel-warm-cream transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
