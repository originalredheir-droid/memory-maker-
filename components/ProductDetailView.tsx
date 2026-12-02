'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ChevronRight,
  Flame,
  PenTool,
  Package,
  ShieldCheck,
  Ruler,
  Leaf,
  Palette,
  FileText,
  MailCheck,
  Truck,
  Box,
  Award,
  Clock,
  CheckCircle2,
  X,
  Plus,
  Calendar,
  ArrowRight,
  Hand,
} from 'lucide-react';
import { PRODUCTS, type ProductItem } from '@/lib/catalog-data';
import { souvenirCategoryHref, souvenirProductHref, productBySlug } from '@/lib/catalog-routes';
import SiteImage from './SiteImage';

interface ProductDetailViewProps {
  product: ProductItem;
}

const PAIRINGS = [
  {
    tag: 'Stationery',
    meta: 'MOQ: 25 units · 10-day lead',
    title: 'Executive Brass Rollerball & Folio',
    slug: 'executive-vegan-leather-folio-suite',
    bg: 'bg-pastel-warm-cream',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCE2GgjK5BOD7ZQz351-_UphUjWowL4QFtXd0scKWfAi7YwdRZQtAtWNt-ezOnucchK_Y9KxRb-brGa9HtGftSfPb2ztnMa6FuAG-0S5rjdR5DCnvRry8huzcS7NyWmHuaB2ZM5xInxu5zAjDuev_Yw__IPFriF92dqtxWwQBY45Ee6YvW9AhmiaIN7RYHR1SqVHu5D_KwBLmToKfV-yI0JUludPlZtJm05nG9gsQGIFPX1RnKaNSiE',
  },
  {
    tag: 'Travel & Carry',
    meta: 'MOQ: 40 units · 14-day lead',
    title: 'Heavyweight Canvas Weekender Tote',
    slug: 'travel-tech-duffel-companion-set',
    bg: 'bg-pastel-powder-blue',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDzukkRc-Z-tNi8QIU8FraBlbXiW02cL_g7CVIr78bCt9X4dexaBE7LakwraEOGUvhDnDbvnt1xJfyYfkn6Qh4dDHkzqiGzzNnIquhVYhgoKyetEF3U2PYe2E0MWc04uMK299XyzVNcLZVHQAa0gE7ZdL-axX9Z2sqdwkvUH8YhGC4v_S7a8t1YftdAj1lcuXSjDo9V7OfZXmRX6xc-a-Kgj75aTQa8LEJNmIG0Hz89_AvH6C8fGSFA',
  },
  {
    tag: 'Awards & Honor',
    meta: 'MOQ: 10 units · 18-day lead',
    title: 'Sculpted Walnut & Brass Monolith',
    slug: 'sculpted-walnut-brass-plaque',
    bg: 'bg-pastel-peach',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBcL136RqLVdweG7RxtbtOV5abxcjVMJ75o9s7c3hf1_lpgn3rqDvINAX76sXfVXRVN98p1xyD37PcZ3FVRfzQamzpIBJtDK5eY2wWnLUX4bILgPfMeuJHDwf4xrkEzRx6wu-PYX-X5WCmu3SLitusiimJznnMt65GRyP8ZU5hbUQ-4_XzzDdgWT9J13TO3gSW69mV55cOlzNJPXUxe5ABG8R-yobeedF0IzoainWtTCvPqfZDhqcni',
  },
  {
    tag: 'Complete Hamper',
    meta: 'MOQ: 30 units · 12-day lead',
    title: 'The Morning Ritual Executive Hamper',
    slug: 'curated-executive-welcome-hamper',
    bg: 'bg-pastel-lavender',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA9nznNiDhV_tsgPhjSKQo_eziEHv6QgIElC_HdNsfHVxqnmHE7eAD74IDqnD1oxHQZ4MZQRrrKCINyr_kBoDjIGrGVCffARXegS6XAPidI2AfiNhWm0gZO-nc07p82uN-4-vGH1YMD2PQ-0-6a3kEN3P4kdMLk_mIqU_n9FS_8Sg7Cmyz_xtItt6FenFY8S11bokZRWMWyK37Cbr4RL1E92m7MKCY6n6RCs3QN43g',
  },
];

export default function ProductDetailView({ product }: ProductDetailViewProps) {
  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const [selectedThumb, setSelectedThumb] = useState(0);
  const [selectedGlaze, setSelectedGlaze] = useState(
    product.glazes?.[0]?.name ?? product.material
  );
  const [brandingMethod, setBrandingMethod] = useState('bisque');
  const [packagingSuite, setPackagingSuite] = useState('kraft');
  const [activeSpecTab, setActiveSpecTab] = useState<'craft' | 'branding' | 'packaging'>(
    'craft'
  );
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [sampleModalOpen, setSampleModalOpen] = useState(false);
  const [quoteAttempted, setQuoteAttempted] = useState(false);
  const [sampleAttempted, setSampleAttempted] = useState(false);
  const [addedPairings, setAddedPairings] = useState<string[]>([]);

  const togglePairing = (slug: string) => {
    setAddedPairings((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  return (
    <div className="flex flex-col w-full">
      {/* Breadcrumbs & SKU Tracking Bar */}
      <section className="w-full border-b border-border-subtle bg-canvas-secondary py-3">
        <div className="max-w-[1360px] mx-auto px-6 flex flex-wrap items-center justify-between gap-y-2 text-text-secondary">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] font-medium">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/souvenirs" className="hover:text-primary transition-colors">
              Souvenirs
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link
              href={souvenirCategoryHref(product.categorySlug)}
              className="hover:text-primary transition-colors"
            >
              {product.category}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-on-surface font-semibold">{product.title}</span>
          </nav>

          <div className="flex items-center gap-4 text-xs">
            <span className="text-on-primary-container font-semibold uppercase tracking-wide">
              Artisanal Guild Series · Khurja Cluster
            </span>
            <span className="text-text-secondary font-medium tabular-nums">
              SKU: {product.sku}
            </span>
          </div>
        </div>
      </section>

      {/* Editorial Split Product Showcase */}
      <section className="w-full bg-canvas-primary py-10 sm:py-14">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Image Gallery */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-pastel-warm-cream shadow-[0_20px_60px_rgba(3,65,35,0.12)]">
                <SiteImage
                  src={gallery[selectedThumb] || product.image}
                  alt={product.title}
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none">
                  <span className="backdrop-blur-md bg-canvas-primary/90 text-on-surface px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                    {product.material}
                  </span>
                  <span className="backdrop-blur-md bg-canvas-primary/90 text-on-surface px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                    Direct Guild Partnership
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 bg-canvas-primary/90 backdrop-blur-md text-on-surface px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-1.5 text-xs font-semibold">
                  <Hand className="w-3.5 h-3.5 text-primary" />
                  <span>100% Handcrafted</span>
                </div>
              </div>

              {gallery.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {gallery.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedThumb(idx)}
                      className={`relative rounded-lg overflow-hidden aspect-square bg-canvas-soft transition-all cursor-pointer ${
                        selectedThumb === idx
                          ? 'ring-2 ring-primary opacity-100'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <SiteImage src={imgUrl} alt={`${product.title} view ${idx + 1}`} sizes="160px" />
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-1 flex items-start gap-4 rounded-2xl border-l-4 border-brand-gold bg-pastel-warm-cream p-5">
                <Flame className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="text-base font-semibold text-on-surface block">
                    {product.guildNote?.title ?? 'The Artisan Guild Difference'}
                  </span>
                  <p className="text-sm text-on-surface-variant mt-0.5 leading-relaxed">
                    {product.guildNote?.body ??
                      'Crafted in small audited batches with food-safe, non-toxic finishes and custom corporate branding calibrated for daily executive use.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Specifications & Configurator */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                  {product.category}
                </span>
                <h1 className="font-serif text-[32px] lg:text-[36px] leading-tight font-medium text-on-surface mt-1">
                  {product.title}
                </h1>
                <p className="text-base text-text-secondary mt-2 leading-relaxed">
                  {product.longDescription}
                </p>
              </div>

              {/* B2B Procurement Matrix */}
              <div className="flex flex-col gap-3 rounded-2xl border border-border-subtle bg-canvas-secondary p-5 shadow-sm tabular-nums">
                <div className="flex items-center justify-between pb-2 border-b border-border-subtle">
                  <span className="text-xs font-semibold uppercase text-text-secondary">
                    Minimum Order Quantity
                  </span>
                  <span className="text-sm font-semibold text-on-surface">
                    {product.moqLabel}{' '}
                    <span className="text-text-secondary font-normal">(Tiers: 100, 250, 500+)</span>
                  </span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-border-subtle">
                  <span className="text-xs font-semibold uppercase text-text-secondary">
                    Production Lead Time
                  </span>
                  <span className="text-sm font-semibold text-on-surface">{product.leadLabel}</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-border-subtle gap-4">
                  <span className="text-xs font-semibold uppercase text-text-secondary shrink-0">
                    Customisation Range
                  </span>
                  <span className="text-sm text-on-surface text-right font-medium">
                    {product.brandingRange}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold uppercase text-text-secondary shrink-0">
                    Packaging Presentation
                  </span>
                  <span className="text-sm text-on-surface text-right font-medium">
                    {product.packagingNote}
                  </span>
                </div>
              </div>

              {/* Glaze / Finish Picker */}
              {product.glazes && product.glazes.length > 0 && (
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold uppercase text-on-surface">
                      Curated Mineral Glazes &amp; Finishes
                    </span>
                    <span className="text-xs text-primary font-semibold">{selectedGlaze}</span>
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    {product.glazes.map((g) => {
                      const active = selectedGlaze === g.name;
                      return (
                        <button
                          key={g.name}
                          type="button"
                          aria-label={g.name}
                          onClick={() => setSelectedGlaze(g.name)}
                          style={{ backgroundColor: g.hex }}
                          className={`w-8 h-8 rounded-full transition-transform cursor-pointer ${
                            active
                              ? 'ring-2 ring-offset-2 ring-primary scale-110'
                              : 'ring-1 ring-offset-1 ring-transparent hover:ring-outline'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Branding Application Method */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase text-on-surface">
                  Atelier Branding Application
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    {
                      id: 'bisque',
                      title: 'Blind Deboss',
                      desc: 'Raw tactile seal stamped cleanly into material',
                    },
                    {
                      id: 'mineral',
                      title: 'Mineral Screen',
                      desc: 'Pigment-matched ink fired or cured to exterior',
                    },
                    {
                      id: 'luster',
                      title: 'Luster Rim',
                      desc: 'Hand-painted metallic rim or foil detail',
                    },
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      className={`cursor-pointer flex flex-col p-3 rounded-lg transition-colors ${
                        brandingMethod === opt.id
                          ? 'bg-pastel-warm-cream ring-1 ring-primary'
                          : 'bg-canvas-soft hover:bg-pastel-warm-cream/50'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <input
                          type="radio"
                          name="branding"
                          checked={brandingMethod === opt.id}
                          onChange={() => setBrandingMethod(opt.id)}
                          className="accent-primary"
                        />
                        <span className="text-[13px] font-semibold text-on-surface">
                          {opt.title}
                        </span>
                      </div>
                      <span className="text-[11px] text-text-secondary leading-tight">
                        {opt.desc}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Presentation Packaging Tier */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase text-on-surface">
                  Presentation Suite
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    {
                      id: 'kraft',
                      title: 'Eco-Kraft Belly Band',
                      desc: 'Biodegradable sleeve with brand story card (Standard)',
                    },
                    {
                      id: 'rigid',
                      title: 'Rigid Executive Gift Box',
                      desc: 'Charcoal gift box with tissue & wax seal (+Bespoke)',
                    },
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      className={`cursor-pointer flex items-start gap-2.5 p-3 rounded-lg transition-colors ${
                        packagingSuite === opt.id
                          ? 'bg-pastel-warm-cream ring-1 ring-primary'
                          : 'bg-canvas-soft hover:bg-pastel-warm-cream/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="packaging"
                        checked={packagingSuite === opt.id}
                        onChange={() => setPackagingSuite(opt.id)}
                        className="mt-0.5 accent-primary"
                      />
                      <div className="flex flex-col">
                        <span className="text-[13px] font-semibold text-on-surface">
                          {opt.title}
                        </span>
                        <span className="text-[11px] text-text-secondary">{opt.desc}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 pt-1">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteAttempted(false);
                      setQuoteModalOpen(true);
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-center text-sm font-semibold text-on-primary shadow-md transition-colors hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <PenTool className="w-4 h-4" />
                    <span>Request Custom Quote &amp; Mockup</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSampleAttempted(false);
                      setSampleModalOpen(true);
                    }}
                    className="flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-canvas-primary px-5 py-3 text-center text-sm font-semibold text-on-surface transition-colors hover:bg-pastel-warm-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <Package className="w-4 h-4" />
                    <span>Order Physical Sample Kit</span>
                  </button>
                </div>
                <div className="flex items-center gap-2 text-text-secondary pt-1 text-[13px]">
                  <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    Complimentary 3D digital visualization within 24 hours of vector artwork submission.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Dossier Tabs */}
      <section className="w-full py-10 bg-canvas-secondary/70">
        <div className="max-w-[1360px] mx-auto px-6 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Technical Dossier
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] font-medium text-on-surface mt-1">
                Tactile Specifications &amp; Imprint Limits
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { key: 'craft' as const, label: 'Craft & Material Integrity' },
                { key: 'branding' as const, label: 'Brand Imprint Guidelines' },
                { key: 'packaging' as const, label: 'Packaging & Fulfillment' },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveSpecTab(t.key)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeSpecTab === t.key
                      ? 'bg-on-surface text-canvas-primary'
                      : 'bg-canvas-soft text-on-surface hover:bg-pastel-warm-cream'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {activeSpecTab === 'craft' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-canvas-primary shadow-sm flex flex-col gap-3">
                <div className="w-10 h-10 rounded-full bg-pastel-warm-cream flex items-center justify-center text-primary">
                  <Flame className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-on-surface">Material &amp; Craft</h3>
                <ul className="space-y-2 text-sm text-text-secondary">
                  {product.specs.material.map((row) => (
                    <li key={row.label} className="flex justify-between gap-3">
                      <span>{row.label}:</span>
                      <strong className="text-on-surface text-right">{row.value}</strong>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-xl bg-canvas-primary shadow-sm flex flex-col gap-3">
                <div className="w-10 h-10 rounded-full bg-pastel-powder-blue flex items-center justify-center text-tertiary">
                  <Ruler className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-on-surface">Dimensions &amp; Weight</h3>
                <ul className="space-y-2 text-sm text-text-secondary tabular-nums">
                  {product.specs.dimensions.map((row) => (
                    <li key={row.label} className="flex justify-between gap-3">
                      <span>{row.label}:</span>
                      <strong className="text-on-surface text-right">{row.value}</strong>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-xl bg-canvas-primary shadow-sm flex flex-col gap-3">
                <div className="w-10 h-10 rounded-full bg-pastel-sage flex items-center justify-center text-on-secondary-container">
                  <Leaf className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-on-surface">Care &amp; Daily Longevity</h3>
                <ul className="space-y-2 text-sm text-text-secondary">
                  {product.specs.care.map((row) => (
                    <li key={row.label} className="flex justify-between gap-3">
                      <span>{row.label}:</span>
                      <strong className="text-on-surface text-right">{row.value}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeSpecTab === 'branding' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-canvas-primary shadow-sm flex flex-col gap-2">
                <PenTool className="w-6 h-6 text-primary" />
                <h3 className="text-base font-semibold text-on-surface">Print Area &amp; Position</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Dual-side brand imprinting available. Max imprint window is{' '}
                  <strong>45mm W × 40mm H</strong> per face to account for curvature. Base stamp diameter: <strong>32mm</strong>.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-canvas-primary shadow-sm flex flex-col gap-2">
                <Palette className="w-6 h-6 text-primary" />
                <h3 className="text-base font-semibold text-on-surface">Pantone Tolerances</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Mineral pigments and organic dyes are formulated to match Pantone PMS within a strict Delta-E &lt; 2.0 tolerance.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-canvas-primary shadow-sm flex flex-col gap-2">
                <FileText className="w-6 h-6 text-primary" />
                <h3 className="text-base font-semibold text-on-surface">Artwork Files Required</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Provide vector assets in .AI, .EPS, or vector .PDF format with fonts converted to outlines. Minimum line stroke for raw deboss: 0.75pt.
                </p>
              </div>
            </div>
          )}

          {activeSpecTab === 'packaging' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-canvas-primary shadow-sm flex flex-col gap-2">
                <Package className="w-6 h-6 text-primary" />
                <h3 className="text-base font-semibold text-on-surface">Molded Pulp Cradle</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Zero-plastic molded sugarcane pulp interior inserts guarantee 0.05% drop transit failure rate while adhering to corporate ESG mandates.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-canvas-primary shadow-sm flex flex-col gap-2">
                <MailCheck className="w-6 h-6 text-primary" />
                <h3 className="text-base font-semibold text-on-surface">Personalized Inserts</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Optional heavyweight 350gsm letterpress welcome cards with variable executive names, dynamic QR onboarding portals, or custom CEO notes.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-canvas-primary shadow-sm flex flex-col gap-2">
                <Truck className="w-6 h-6 text-primary" />
                <h3 className="text-base font-semibold text-on-surface">
                  Multi-Drop Individual Dispatch
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Ship in bulk to corporate HQ hubs or upload your recipient list for individual remote employee home delivery across 48+ countries.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Atelier 3-Step Customisation Journey */}
      <section className="w-full py-10 bg-canvas-primary">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Concierge Methodology
            </span>
            <h2 className="font-serif text-[28px] lg:text-[36px] font-medium text-on-surface mt-1">
              From Boardroom Brief to Fired Ceramic
            </h2>
            <p className="text-sm text-text-secondary mt-2">
              We combine historic artisan guilds with contemporary project management to remove risk from bulk corporate orders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                icon: Box,
                title: 'Digital 3D CAD & Pantone Proof',
                desc: 'Within 24–48 hours, our studio prepares a photorealistic 3D render previewing your deboss depth, glaze tone matching, and gift packaging layout.',
                footerIcon: Clock,
                footerText: 'Turnaround: 24–48 Hours',
              },
              {
                num: '02',
                icon: Award,
                title: 'Pre-Production Golden Sample',
                desc: 'Before full guild production, we cast and finish a single physical specimen shipped to your steering committee for executive touch-and-feel approval.',
                footerIcon: CheckCircle2,
                footerText: 'Zero-Surprise Sign-off',
              },
              {
                num: '03',
                icon: Truck,
                title: 'Guild Craft & White-Glove Dispatch',
                desc: 'Our master artisans craft and inspect every unit. Shipped palletized to event sites or individually delivered with custom ribbons to remote team desks.',
                footerIcon: ShieldCheck,
                footerText: 'Batch Quality Certified',
              },
            ].map((step) => {
              const StepIcon = step.icon;
              const FooterIcon = step.footerIcon;
              return (
                <div
                  key={step.num}
                  className="p-6 rounded-xl bg-canvas-soft flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif text-4xl font-bold text-primary/35 leading-none tabular-nums">
                        {step.num}
                      </span>
                      <StepIcon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-base font-semibold text-on-surface mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">{step.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border-subtle flex items-center gap-1.5 text-primary text-xs font-semibold">
                    <FooterIcon className="w-4 h-4" />
                    <span>{step.footerText}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curated Desk & Summit Pairings */}
      <section className="w-full py-10 bg-canvas-secondary/50">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Harmonious Sets
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] font-medium text-on-surface mt-1">
                Curated Desk &amp; Summit Pairings
              </h2>
              <p className="text-sm text-text-secondary">
                Assemble comprehensive onboarding kits and summit welcome hampers.
              </p>
            </div>
            <Link
              href="/souvenirs"
              className="inline-flex items-center gap-1 text-primary font-semibold hover:underline text-sm"
            >
              <span>Explore Complete Gifting Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PAIRINGS.map((p) => {
              const pairedProduct = productBySlug(p.slug);
              if (!pairedProduct) return null;
              const isAdded = addedPairings.includes(p.slug);
              return (
                <div
                  key={p.slug}
                  className="rounded-xl overflow-hidden bg-canvas-primary shadow-sm flex flex-col group hover:shadow-md transition-all"
                >
                  <Link
                    href={souvenirProductHref(pairedProduct)}
                    className={`relative aspect-square ${p.bg} overflow-hidden block`}
                  >
                    <SiteImage
                      src={p.image}
                      alt={p.title}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 25vw"
                    />
                    <span className="absolute top-3 left-3 bg-canvas-primary/90 text-on-surface text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                      {p.tag}
                    </span>
                  </Link>
                  <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                    <div>
                      <span className="text-xs text-text-secondary tabular-nums">{p.meta}</span>
                      <Link                       href={souvenirProductHref(pairedProduct)}>
                        <h4 className="text-base font-semibold text-on-surface mt-1 group-hover:text-primary transition-colors">
                          {p.title}
                        </h4>
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => togglePairing(p.slug)}
                      className={`w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        isAdded
                          ? 'bg-pastel-sage text-on-surface'
                          : 'bg-canvas-soft hover:bg-pastel-warm-cream text-on-surface'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                          <span>Added to Briefing Notes</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>Include in Briefing Notes</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* High-Impact Atelier Concierge Banner */}
      <section className="w-full py-10 bg-canvas-primary">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="relative overflow-hidden rounded-2xl bg-canvas-soft p-8 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="relative z-10 max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Corporate Advisory
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] font-medium text-on-surface mt-1">
                Planning a Bespoke Gifting Program for 250+ Attendees?
              </h2>
              <p className="text-base text-text-secondary mt-2 leading-relaxed">
                Our atelier crafts custom Pantone ceramic glaze runs, individual desk delivery plans, and bespoke unboxing suites. Receive a comprehensive presentation deck in 24 hours.
              </p>
            </div>
            <div className="relative z-10 flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
              <button
                type="button"
                onClick={() => {
                  setQuoteAttempted(false);
                  setQuoteModalOpen(true);
                }}
                className="py-3 px-8 rounded-lg bg-primary text-on-primary text-sm font-semibold text-center shadow-md hover:bg-primary-container transition-colors cursor-pointer"
              >
                Request Tiered Proposal
              </button>
              <Link
                href="/contact?division=souvenirs"
                className="py-3 px-8 rounded-lg bg-canvas-primary text-on-surface text-sm font-semibold text-center hover:bg-pastel-warm-cream transition-colors flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule Studio Consultation</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Request Modal */}
      {quoteModalOpen && (
        <div className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-canvas-primary rounded-2xl max-w-lg w-full p-6 shadow-xl relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              aria-label="Close Quote Modal"
              onClick={() => setQuoteModalOpen(false)}
              className="absolute top-4 right-4 text-text-secondary hover:text-on-surface cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Custom Specification
            </span>
            <h3 className="font-serif text-2xl font-medium text-on-surface mt-1">
              Request Quote &amp; Digital Proof
            </h3>
            <p className="text-sm text-text-secondary mt-1">
              {product.title} ({product.sku}) · {selectedGlaze}
            </p>
            <p className="mt-3 rounded-lg bg-canvas-soft p-3 text-xs text-text-secondary">
              This request form is not connected. Submissions are not sent or
              stored; do not enter sensitive personal information.
            </p>

            {quoteAttempted ? (
              <div className="mt-5 rounded-xl border border-border-subtle bg-canvas-soft p-4 text-on-surface">
                <div>
                  <p role="status" className="text-sm font-semibold">Request not sent</p>
                  <p className="text-xs text-on-surface-variant mt-1">
                    No enquiry service is configured, so this product request was not delivered.
                  </p>
                </div>
              </div>
            ) : (
              <form
                className="flex flex-col gap-3 mt-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setQuoteAttempted(true);
                }}
              >
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="quote-quantity" className="text-xs font-semibold text-on-surface">
                      Target Quantity
                    </label>
                    <select id="quote-quantity" className="p-2.5 rounded-lg bg-canvas-soft text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary">
                      <option>50 – 99 units</option>
                      <option>100 – 249 units</option>
                      <option>250 – 499 units</option>
                      <option>500+ units (Custom Run)</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="quote-date" className="text-xs font-semibold text-on-surface">
                      Target Delivery Date
                    </label>
                    <input
                      id="quote-date"
                      type="date"
                      required
                      className="p-2.5 rounded-lg bg-canvas-soft text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="quote-email" className="text-xs font-semibold text-on-surface">Corporate Email</label>
                  <input
                    id="quote-email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    className="p-2.5 rounded-lg bg-canvas-soft text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="quote-company" className="text-xs font-semibold text-on-surface">
                    Company &amp; Role
                  </label>
                  <input
                    id="quote-company"
                    type="text"
                    required
                    placeholder="Organization Name · Head of Culture / Events"
                    className="p-2.5 rounded-lg bg-canvas-soft text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="quote-notes" className="text-xs font-semibold text-on-surface">
                    Branding &amp; Packaging Notes
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={3}
                    placeholder="Provide logo details, Pantone codes, or desired packaging elements..."
                    className="p-2.5 rounded-lg bg-canvas-soft text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 py-3 rounded-lg bg-primary text-on-primary text-sm font-semibold shadow hover:bg-primary-container transition-colors cursor-pointer"
                >
                  Submit request (not connected)
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Sample Kit Modal */}
      {sampleModalOpen && (
        <div className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-canvas-primary rounded-2xl max-w-lg w-full p-6 shadow-xl relative">
            <button
              type="button"
              aria-label="Close Sample Modal"
              onClick={() => setSampleModalOpen(false)}
              className="absolute top-4 right-4 text-text-secondary hover:text-on-surface cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Tactile Verification
            </span>
            <h3 className="font-serif text-2xl font-medium text-on-surface mt-1">
              Order Physical Sample Kit
            </h3>
            <p className="text-sm text-text-secondary mt-1">
              Sample availability, contents, pricing, and delivery details are
              pending confirmation.
            </p>
            <p className="mt-3 rounded-lg bg-canvas-soft p-3 text-xs text-text-secondary">
              This request form is not connected. Submissions are not sent or
              stored; do not enter sensitive personal information.
            </p>

            {sampleAttempted ? (
              <div className="mt-5 rounded-xl border border-border-subtle bg-canvas-soft p-4 text-on-surface">
                <div>
                  <p role="status" className="text-sm font-semibold">Request not sent</p>
                  <p className="text-xs text-on-surface-variant mt-1">
                    No enquiry service is configured, so this sample request was not delivered.
                  </p>
                </div>
              </div>
            ) : (
              <form
                className="flex flex-col gap-3 mt-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSampleAttempted(true);
                }}
              >
                <div className="flex flex-col gap-1">
                  <label htmlFor="sample-recipient" className="text-xs font-semibold text-on-surface">
                    Recipient Name &amp; Title
                  </label>
                  <input
                    id="sample-recipient"
                    type="text"
                    required
                    placeholder="Full Name · Brand Director"
                    className="p-2.5 rounded-lg bg-canvas-soft text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="sample-address" className="text-xs font-semibold text-on-surface">
                    Office / Boardroom Shipping Address
                  </label>
                  <input
                    id="sample-address"
                    type="text"
                    required
                    placeholder="Suite, Building, City, Country"
                    className="p-2.5 rounded-lg bg-canvas-soft text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="sample-email" className="text-xs font-semibold text-on-surface">
                    Work Email for Dispatch Tracking
                  </label>
                  <input
                    id="sample-email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    className="p-2.5 rounded-lg bg-canvas-soft text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 py-3 rounded-lg bg-on-surface text-canvas-primary text-sm font-semibold shadow hover:bg-inverse-surface transition-colors cursor-pointer"
                >
                  Submit sample request (not connected)
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
