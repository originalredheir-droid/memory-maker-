'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  ChevronRight,
  Search,
  SlidersHorizontal,
  X,
  LayoutGrid,
  List,
  Package,
  Headphones,
  ArrowRight,
  Compass,
  Shirt,
} from 'lucide-react';
import { PRODUCTS, type ProductItem } from '@/lib/catalog-data';
import { souvenirProductHref } from '@/lib/catalog-routes';
import SiteImage from './SiteImage';

interface CatalogueViewProps {
  initialCategory?: string;
  initialOccasion?: string;
  initialSearch?: string;
  pageTitle?: string;
  pageBreadcrumb?: string;
}

const QUICK_CATEGORIES = [
  {
    label: 'Bags & Totes',
    categoryValue: 'Bags & Totes',
    hoverBg: 'hover:bg-pastel-peach',
    thumbBg: 'bg-pastel-powder-blue',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCKRMhrwpRpWQGhro2EkAWuyBQOSF31crg7sKbc8gvxYmzVQprZGbiDCOU81eXxeEZW2q6VJMPGREN26WcujrpzbkiOiBLQJ2-wpuiEPcXmTEHqE4o-5LgVYXEoK6PMFu5UGqfYM_eGfB-P9YgYtxWT9wWJVuiKd0MMw2u_c9tXiMU7AFlNRrqBpPy5SxHEisSNN1Yx1Z9YO4StNScJeBvey2Oa6sS9sRUZ6MndoI8',
  },
  {
    label: 'Drinkware & Ceramics',
    categoryValue: 'Drinkware & Ceramics',
    hoverBg: 'hover:bg-pastel-warm-cream',
    thumbBg: 'bg-pastel-butter-yellow',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB2Y41TlKQDGR8XyH26YRPTNsnjlpnetT0yJ38vdaqxgAER1-73U-6TlJjuoZ0S8iX_MWurZhHDYuudj5z431qXdHLVDVqJ2EhNEojZWYS2-kxiN8kOW4PR7aIUaaOGPdPubnU1-9ugeUc8wxvDRrLFE7U9ao1rGQIB8ZDAbFamac1MXGCJF1Q8YDpxnBlW49CmdpzeOBhquGRq1r_KCHCitTxdkoGgdFTJWwozT7I',
  },
  {
    label: 'Stationery & Folios',
    categoryValue: 'Stationery & Folios',
    hoverBg: 'hover:bg-pastel-sage',
    thumbBg: 'bg-pastel-sage',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBn7T79CTLMHpDeo9dHnM1ibAyd-RYb9nNpRezOvjBueRu_K02b97o_zA-E3hCmqhYyRiF0AYD_hYaoDvEmSsV-kjogkhqeUkB09BBRGAc8wDDkipXAFcVIqYcuIjNxrZEL_cQDHipD_8qeBRW2XmIpPcn07EnPBrqHgaZp8yqSlLMuHQ-rVUxE6pR7pq8bP2xtM9sZM1iLfJxPoc8oz0eaN6XRppm_5ZEZkVrxHEY',
  },
  {
    label: 'Awards & Souvenirs',
    categoryValue: 'Awards & Souvenirs',
    hoverBg: 'hover:bg-pastel-lavender',
    thumbBg: 'bg-pastel-lavender',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBwz6Jpo-2M-tj88pPol6peUg6YW3ZXVOhkVFJwKppQTkg-I999h48Phfo42XzaZFwDob5wnKY7Advi_TpHKs80mJbQfILQecs3VwZnC9RJE4_Sjk0cbTwsMM1inm4G2rA3oXjlly5zUH-tYjJCjHDGKMaQOXFUrBWT1fG76YRibCdwvQGBEpwAurZ6C_oStQUU7mHbTB1VdsX95cS_pxKffH4Uc8Tzx4ra1LSm794',
  },
  {
    label: 'Gift Sets',
    categoryValue: 'Gift Sets',
    hoverBg: 'hover:bg-pastel-peach',
    thumbBg: 'bg-pastel-peach',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDAJZ8kVykWh8HICliq-QTwSYvrruhSOo4JpCuVddbkEE9CCOK6DPuZHk9NawGcFs4MTnlGVZLIoMT4OhEOpcwkMiMKFjHUS3ccBemVVo3t0s_vXfsck7T3uYue6u6-U3IDepbkCyUflb05sJNBh9rXJTXlZYGgvCMwPJlCjwXHahiY2-U2KyesvRl11wV03OmXGA99VnzDyEWlEfc71zXkvdBR8SQHSGRJ4n5FFHiO_UK35i9nE-XZ',
  },
];

const MASTER_CATEGORIES = [
  'Bags & Totes',
  'Drinkware & Ceramics',
  'Stationery & Folios',
  'Awards & Souvenirs',
  'Gift Sets',
  'Custom Merchandise',
];

const OCCASION_FILTERS = [
  'Employee Welcome',
  'Leadership Retreat',
  'Client Appreciation',
  'Festive & Year-End',
  'Annual Summit & Gala',
];

const MATERIAL_FILTERS = [
  'GOTS Organic Cotton',
  'FSC Reclaimed Hardwoods',
  'Lead-Free Stoneware',
  'Cast Brass & Copper',
  'Plantable Seed Paper',
  'Vegan Leatherette',
  'Recycled Steel',
];

const CUSTOMISATION_FILTERS = [
  'Blind Debossing',
  'Laser Precision Etch',
  'Water-Based Silkscreen',
  'Metallic Foil Stamping',
];

export default function CatalogueView({
  initialCategory = '',
  initialOccasion = '',
  initialSearch = '',
  pageTitle = 'Tactile Merchandise & Corporate Keepsakes',
  pageBreadcrumb = 'Products & Curated Catalogue',
}: CatalogueViewProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>(
    initialOccasion ? [initialOccasion] : []
  );
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedMethods, setSelectedMethods] = useState<string[]>([]);
  const [moqFilter, setMoqFilter] = useState<string>('all');
  const [expressOnly, setExpressOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'lead' | 'moq'>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleItem = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const resetAll = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedOccasions([]);
    setSelectedMaterials([]);
    setSelectedMethods([]);
    setMoqFilter('all');
    setExpressOnly(false);
  };

  const filteredProducts = useMemo(() => {
    let items = [...PRODUCTS];

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      items = items.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (selectedCategories.length > 0) {
      items = items.filter((p) => selectedCategories.includes(p.category));
    }

    if (selectedOccasions.length > 0) {
      items = items.filter((p) =>
        p.occasions.some((occ) => selectedOccasions.includes(occ))
      );
    }

    if (selectedMaterials.length > 0) {
      items = items.filter((p) => selectedMaterials.includes(p.material));
    }

    if (selectedMethods.length > 0) {
      items = items.filter((p) =>
        p.customisation.some((m) => selectedMethods.includes(m))
      );
    }

    if (moqFilter === 'under25') items = items.filter((p) => p.moq <= 25);
    else if (moqFilter === 'under50') items = items.filter((p) => p.moq <= 50);
    else if (moqFilter === 'over50') items = items.filter((p) => p.moq >= 50);

    if (expressOnly) items = items.filter((p) => p.leadDays <= 10);

    if (sortBy === 'lead') items.sort((a, b) => a.leadDays - b.leadDays);
    if (sortBy === 'moq') items.sort((a, b) => a.moq - b.moq);

    return items;
  }, [
    searchQuery,
    selectedCategories,
    selectedOccasions,
    selectedMaterials,
    selectedMethods,
    moqFilter,
    expressOnly,
    sortBy,
  ]);

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedOccasions.length > 0 ||
    selectedMaterials.length > 0 ||
    selectedMethods.length > 0 ||
    moqFilter !== 'all' ||
    expressOnly ||
    searchQuery.trim() !== '';

  const renderProductCard = (product: ProductItem) => {
    if (viewMode === 'list') {
      return (
        <div
          key={product.slug}
          className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-canvas-primary shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg sm:flex-row"
        >
          <Link
            href={souvenirProductHref(product)}
            className={`relative w-full sm:w-52 aspect-[4/3] sm:aspect-auto ${product.pastelBg} p-2 shrink-0 overflow-hidden`}
          >
            <SiteImage
              src={product.image}
              alt={product.title}
              className="object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
              sizes="220px"
            />
          </Link>
          <div className="p-5 flex-1 flex flex-col justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary">
                <span className="uppercase tracking-wider font-semibold">{product.category}</span>
                <span>·</span>
                <span>{product.sku}</span>
                <span>·</span>
                <span>{product.badge}</span>
              </div>
              <Link href={souvenirProductHref(product)}>
                <h3 className="font-serif text-xl text-on-surface mt-1 group-hover:text-primary transition-colors">
                  {product.title}
                </h3>
              </Link>
              <p className="text-sm text-on-surface-variant mt-1.5">{product.longDescription}</p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border-subtle">
              <div className="text-xs font-semibold text-text-secondary tabular-nums">
                MOQ: {product.moqLabel} · Lead: {product.leadLabel}
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={souvenirProductHref(product)}
                  className="px-4 py-2 rounded-lg bg-canvas-primary hover:bg-primary hover:text-on-primary text-on-surface text-xs font-semibold shadow-sm transition-colors"
                >
                  View Specifications
                </Link>
                <Link
                  href={`/request-a-quote?product=${encodeURIComponent(product.title)}`}
                  className="px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container transition-colors"
                >
                  Enquire
                </Link>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div
        key={product.slug}
        className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-canvas-primary shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <Link
          href={souvenirProductHref(product)}
          className={`relative w-full aspect-[4/5] ${product.pastelBg} p-2 overflow-hidden block`}
        >
          <div className="relative w-full h-full rounded-lg overflow-hidden">
            <SiteImage
              src={product.image}
              alt={product.title}
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw"
            />
          </div>
          <span className="absolute top-4 left-4 bg-canvas-primary/90 text-on-surface text-[11px] font-semibold px-2.5 py-0.5 rounded-full shadow-sm">
            {product.badge}
          </span>
        </Link>

        <div className="p-4 flex flex-col flex-1 justify-between gap-3">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
              {product.category}
            </span>
            <Link href={souvenirProductHref(product)}>
              <h3 className="font-serif text-[18px] leading-snug text-on-surface mt-0.5 group-hover:text-primary transition-colors">
                {product.title}
              </h3>
            </Link>
            <p className="text-sm text-on-surface-variant line-clamp-2 mt-1">
              {product.description}
            </p>
          </div>
          <div className="pt-1">
            <div className="flex items-center justify-between text-text-secondary text-xs font-semibold pb-2.5 tabular-nums">
              <span>MOQ: {product.moqLabel}</span>
              <span>Lead: {product.leadLabel}</span>
            </div>
            <Link
              href={souvenirProductHref(product)}
              className="w-full py-2 bg-canvas-primary hover:bg-primary hover:text-on-primary text-on-surface text-[13px] font-semibold rounded-lg shadow-sm transition-colors text-center block"
            >
              Enquire for Pricing
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const firstBatch = filteredProducts.slice(0, 8);
  const secondBatch = filteredProducts.slice(8);

  return (
    <div className="flex flex-col w-full">
      {/* Breadcrumbs & Editorial Header */}
      <section className="w-full bg-canvas-primary py-8 sm:py-10">
        <div className="max-w-[1360px] mx-auto px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-text-secondary text-[13px] font-medium mb-4"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-on-surface font-semibold">{pageBreadcrumb}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-6">
            <div className="lg:col-span-8 flex flex-col gap-2">
              <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-primary">
                <span className="h-px w-9 bg-brand-gold" />
                Curated Merchandise &amp; Bespoke Objects
              </span>
              <h1 className="font-serif text-[40px] leading-[46px] font-medium tracking-tight text-on-surface sm:text-[48px] sm:leading-[56px] lg:text-[56px] lg:leading-[64px]">
                {pageTitle}
              </h1>
              <p className="text-base text-text-secondary max-w-2xl mt-1 leading-relaxed">
                Explore our archive of corporate gifting essentials, handcrafted ceramic sets, custom textile bags, tailored folios, and heirloom awards crafted for forward-thinking enterprises.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between gap-4">
              <div className="bg-canvas-soft px-4 py-2 rounded-full text-xs font-semibold text-on-surface">
                {PRODUCTS.length} products across {new Set(PRODUCTS.map((product) => product.categorySlug)).size} categories
              </div>
              <div className="relative w-full">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by material, craft, or SKU..."
                  className="w-full rounded-xl border border-border-subtle bg-canvas-secondary py-3 pl-10 pr-4 text-sm text-on-surface shadow-sm placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>
            </div>
          </div>

          {/* Quick Category Navigation Strip */}
          <div className="w-full pt-3 pb-2 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-3 min-w-max">
              {QUICK_CATEGORIES.map((cat) => {
                const active = selectedCategories.includes(cat.categoryValue);
                return (
                  <button
                    key={cat.label}
                    type="button"
                    onClick={() =>
                      toggleItem(selectedCategories, cat.categoryValue, setSelectedCategories)
                    }
                    className={`group flex items-center gap-3 p-1.5 pr-4 rounded-full shadow-sm transition-all cursor-pointer shrink-0 ${
                      active
                        ? 'bg-pastel-warm-cream ring-1 ring-primary'
                        : `bg-canvas-secondary ${cat.hoverBg}`
                    }`}
                  >
                    <div
                      className={`relative w-11 h-11 rounded-full overflow-hidden ${cat.thumbBg} shrink-0`}
                    >
                      <SiteImage src={cat.image} alt={cat.label} sizes="44px" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-sm font-semibold text-on-surface whitespace-nowrap">
                        {cat.label}
                      </span>
                      <span className="text-xs text-text-secondary">
                        {PRODUCTS.filter((product) => product.category === cat.categoryValue).length} products
                      </span>
                    </div>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() =>
                  toggleItem(selectedCategories, 'Custom Merchandise', setSelectedCategories)
                }
                className={`group flex items-center gap-3 p-1.5 pr-4 rounded-full shadow-sm transition-all cursor-pointer shrink-0 ${
                  selectedCategories.includes('Custom Merchandise')
                    ? 'bg-pastel-powder-blue ring-1 ring-primary'
                    : 'bg-canvas-secondary hover:bg-pastel-powder-blue'
                }`}
              >
                <div className="w-11 h-11 rounded-full bg-pastel-powder-blue shrink-0 flex items-center justify-center">
                  <Shirt className="w-5 h-5 text-secondary" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-semibold text-on-surface whitespace-nowrap">
                    Apparel &amp; Tech
                  </span>
                  <span className="text-xs text-text-secondary">
                    {PRODUCTS.filter((product) => product.category === 'Custom Merchandise').length} products
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection Editorial Banner */}
      <section className="w-full bg-canvas-secondary py-6">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border-l-4 border-brand-gold bg-pastel-warm-cream p-6 shadow-sm lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-6 flex flex-col gap-3">
              <span className="inline-flex items-center bg-canvas-primary/90 px-3 py-1 rounded-full w-fit text-xs font-semibold uppercase tracking-wider text-primary">
                Special Release Curation
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] font-medium text-on-surface">
                The 2025 Executive Welcome &amp; Onboarding Edit
              </h2>
              <p className="text-sm text-on-surface-variant max-w-lg leading-relaxed">
                Engineered for seamless executive integrations. Hand-bound journals, thermal double-wall vessels, fine canvas duffels, and bespoke tactile unboxing sleeves personalized with your enterprise monogram.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-1 max-w-md tabular-nums">
                <div>
                  <span className="block text-base font-semibold text-on-surface">25 Units</span>
                  <span className="text-xs text-text-secondary">Minimum Order</span>
                </div>
                <div>
                  <span className="block text-base font-semibold text-on-surface">12–14 Days</span>
                  <span className="text-xs text-text-secondary">Production Window</span>
                </div>
                <div>
                  <span className="block text-base font-semibold text-on-surface">Full Bespoke</span>
                  <span className="text-xs text-text-secondary">Logo Deboss &amp; Ribbon</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <Link
                  href="/request-a-quote?product=Curated%20Executive%20Welcome%20Hamper"
                  className="bg-primary hover:bg-primary-container text-on-primary text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-lg shadow-sm transition-colors"
                >
                  Enquire for Curated Sample Box
                </Link>
                <Link
                  href="/souvenirs/corporate-gifting/curated-executive-welcome-hamper"
                  className="text-xs font-semibold uppercase tracking-wider text-secondary hover:text-on-surface transition-colors inline-flex items-center gap-1"
                >
                  <span>View Bundle Contents Breakdown</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full h-[300px] lg:h-[340px] rounded-xl overflow-hidden shadow-md">
                <SiteImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwlGnGamm5SvsYcz5u0DTgymibVNrnt4z0ValQq1PhnEBQGhzX3dZzPR3Am8FegbmSTAGjmh6jNJXeGjysf6FIlBpB_Jd8Jdinxu3RPaNt-KQNWbGLi1itgG52lLaymxBRYV7C4SSNJ6VbKDeh3vCNyRATBWtpixmh81no3XYlB1IzbP5ECfXuw4eJYkOS72u_KBFmhx03syYrY2J1IN3GpUH7r-kMT6f6FzzEtUk"
                  alt="2025 Executive Welcome & Onboarding Edit"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute bottom-4 right-4 bg-canvas-primary/95 backdrop-blur-sm px-4 py-1.5 rounded-lg shadow-sm">
                  <span className="text-xs font-semibold text-on-surface">
                    Memory Makers
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalogue Experience */}
      <section className="w-full bg-canvas-primary py-10">
        <div className="max-w-[1360px] mx-auto px-6">
          {/* Mobile filter trigger */}
          <div className="lg:hidden flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-canvas-secondary text-sm font-semibold text-on-surface shadow-sm"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>{mobileFiltersOpen ? 'Hide Filters' : 'Refine Catalogue'}</span>
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Reset All
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Filter Sidebar */}
            <aside
              className={`lg:col-span-3 flex-col gap-5 ${
                mobileFiltersOpen ? 'flex' : 'hidden lg:flex'
              }`}
            >
              <div className="flex items-center justify-between pb-1">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-on-surface" />
                  <h2 className="text-base font-semibold text-on-surface">Refine Catalogue</h2>
                </div>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    Reset All
                  </button>
                )}
              </div>

              {/* Active Filter Chips */}
              {hasActiveFilters && (
                <div className="flex flex-wrap gap-1.5">
                  {selectedCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() =>
                        toggleItem(selectedCategories, cat, setSelectedCategories)
                      }
                      className="inline-flex items-center gap-1 bg-pastel-warm-cream px-2.5 py-1 rounded-full text-on-surface text-xs font-semibold cursor-pointer"
                    >
                      <span>{cat}</span>
                      <X className="w-3.5 h-3.5" />
                    </button>
                  ))}
                  {selectedOccasions.map((occ) => (
                    <button
                      key={occ}
                      type="button"
                      onClick={() =>
                        toggleItem(selectedOccasions, occ, setSelectedOccasions)
                      }
                      className="inline-flex items-center gap-1 bg-pastel-peach px-2.5 py-1 rounded-full text-on-surface text-xs font-semibold cursor-pointer"
                    >
                      <span>{occ}</span>
                      <X className="w-3.5 h-3.5" />
                    </button>
                  ))}
                  {expressOnly && (
                    <button
                      type="button"
                      onClick={() => setExpressOnly(false)}
                      className="inline-flex items-center gap-1 bg-pastel-powder-blue px-2.5 py-1 rounded-full text-on-surface text-xs font-semibold cursor-pointer"
                    >
                      <span>Express (≤10 Days)</span>
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}

              {/* Master Category */}
              <div className="bg-canvas-secondary p-4 rounded-xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-on-surface block mb-3">
                  Master Category
                </span>
                <div className="flex flex-col gap-2">
                  {MASTER_CATEGORIES.map((cat) => (
                    <label
                      key={cat}
                      className="flex items-center justify-between text-sm text-on-surface cursor-pointer hover:text-primary transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat)}
                          onChange={() =>
                            toggleItem(selectedCategories, cat, setSelectedCategories)
                          }
                          className="w-4 h-4 rounded accent-primary"
                        />
                        <span>{cat}</span>
                      </span>
                      <span className="text-xs text-text-secondary tabular-nums">
                        {PRODUCTS.filter((p) => p.category === cat).length}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Occasion & Purpose */}
              <div className="bg-canvas-secondary p-4 rounded-xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-on-surface block mb-3">
                  Occasion &amp; Purpose
                </span>
                <div className="flex flex-col gap-2">
                  {OCCASION_FILTERS.map((occ) => (
                    <label
                      key={occ}
                      className="flex items-center justify-between text-sm text-on-surface cursor-pointer hover:text-primary transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectedOccasions.includes(occ)}
                          onChange={() =>
                            toggleItem(selectedOccasions, occ, setSelectedOccasions)
                          }
                          className="w-4 h-4 rounded accent-primary"
                        />
                        <span>{occ}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Material Integrity */}
              <div className="bg-canvas-secondary p-4 rounded-xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-on-surface block mb-3">
                  Material Integrity
                </span>
                <div className="flex flex-col gap-2">
                  {MATERIAL_FILTERS.map((mat) => (
                    <label
                      key={mat}
                      className="flex items-center gap-2 text-sm text-on-surface cursor-pointer hover:text-primary transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={selectedMaterials.includes(mat)}
                        onChange={() =>
                          toggleItem(selectedMaterials, mat, setSelectedMaterials)
                        }
                        className="w-4 h-4 rounded accent-primary"
                      />
                      <span>{mat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Customisation Method */}
              <div className="bg-canvas-secondary p-4 rounded-xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-on-surface block mb-3">
                  Customisation Method
                </span>
                <div className="flex flex-col gap-2">
                  {CUSTOMISATION_FILTERS.map((method) => (
                    <label
                      key={method}
                      className="flex items-center gap-2 text-sm text-on-surface cursor-pointer hover:text-primary transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={selectedMethods.includes(method)}
                        onChange={() =>
                          toggleItem(selectedMethods, method, setSelectedMethods)
                        }
                        className="w-4 h-4 rounded accent-primary"
                      />
                      <span>{method}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* MOQ */}
              <div className="bg-canvas-secondary p-4 rounded-xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-on-surface block mb-3">
                  Minimum Order (MOQ)
                </span>
                <div className="flex flex-col gap-2 text-sm">
                  {[
                    { value: 'all', label: 'All Quantities' },
                    { value: 'under25', label: '15 – 25 units' },
                    { value: 'under50', label: 'Up to 50 units' },
                    { value: 'over50', label: '50+ units' },
                  ].map((opt) => (
                    <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="moq"
                        checked={moqFilter === opt.value}
                        onChange={() => setMoqFilter(opt.value)}
                        className="w-4 h-4 accent-primary"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Lead Time */}
              <div className="bg-canvas-secondary p-4 rounded-xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-on-surface block mb-3">
                  Production Lead Time
                </span>
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={expressOnly}
                    onChange={(e) => setExpressOnly(e.target.checked)}
                    className="w-4 h-4 rounded accent-primary"
                  />
                  <span>Express Tier (7–10 Days)</span>
                </label>
              </div>

              {/* Concierge Box */}
              <div className="bg-pastel-peach/60 p-4 rounded-xl flex flex-col gap-2">
                <Headphones className="w-6 h-6 text-primary" />
                <h3 className="text-base font-semibold text-on-surface">
                  Custom Curation Concierge
                </h3>
                <p className="text-sm text-on-surface-variant">
                  Need a custom curation deck aligned with your brand guidelines and budget?
                </p>
                <Link
                  href="/request-a-quote"
                  className="mt-1 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-primary hover:underline"
                >
                  <span>Request Dedicated Deck</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="lg:col-span-9 flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-semibold text-on-surface tabular-nums">
                    Showing {filteredProducts.length} of {PRODUCTS.length} Curated Objects
                  </span>
                  <span className="hidden sm:inline text-text-secondary">·</span>
                  <span className="hidden sm:inline text-xs font-semibold text-text-secondary">
                    Updated for 2025
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center bg-canvas-secondary p-1 rounded-lg">
                    <button
                      type="button"
                      aria-label="Grid View"
                      onClick={() => setViewMode('grid')}
                      className={`p-1.5 rounded transition-colors cursor-pointer ${
                        viewMode === 'grid'
                          ? 'bg-canvas-primary shadow-sm text-on-surface'
                          : 'text-text-secondary hover:text-on-surface'
                      }`}
                    >
                      <LayoutGrid className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="List View"
                      onClick={() => setViewMode('list')}
                      className={`p-1.5 rounded transition-colors cursor-pointer ${
                        viewMode === 'list'
                          ? 'bg-canvas-primary shadow-sm text-on-surface'
                          : 'text-text-secondary hover:text-on-surface'
                      }`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>

                  <select
                    aria-label="Sort products"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'featured' | 'lead' | 'moq')}
                    className="bg-canvas-secondary text-on-surface text-[13px] font-medium px-3 py-2 rounded-lg border border-border-subtle shadow-sm focus:outline-none focus:ring-1 focus:ring-secondary cursor-pointer"
                  >
                    <option value="featured">Sort: Featured Curation</option>
                    <option value="lead">Lead Time: Quickest</option>
                    <option value="moq">MOQ: Low to High</option>
                  </select>
                </div>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="rounded-xl bg-canvas-secondary p-10 text-center flex flex-col items-center gap-3">
                  <Package className="w-8 h-8 text-primary/70" />
                  <h3 className="font-serif text-xl text-on-surface">
                    No curated objects match your current filters
                  </h3>
                  <p className="text-sm text-text-secondary max-w-md">
                    Reset filters or describe your custom merchandise concept to our studio team.
                  </p>
                  <button
                    type="button"
                    onClick={resetAll}
                    className="mt-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary text-xs font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <>
                  <div
                    className={
                      viewMode === 'grid'
                        ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
                        : 'flex flex-col gap-4'
                    }
                  >
                    {firstBatch.map(renderProductCard)}
                  </div>

                  {/* Mid-Grid Editorial Inset */}
                  <div className="w-full bg-pastel-sage/50 rounded-xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-canvas-primary flex items-center justify-center text-primary shrink-0 shadow-sm">
                        <Package className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                          Bulk Delegate &amp; Summit Production
                        </span>
                        <h3 className="font-serif text-2xl text-on-surface mt-0.5">
                          Looking for 500+ Custom Delegate Kits for an Upcoming Summit?
                        </h3>
                        <p className="text-sm text-on-surface-variant max-w-xl mt-1">
                          Request our physical Swag Sample Trunk delivered directly to your boardroom. Includes unboxing swatches, material tests, and pre-production proof prints.
                        </p>
                      </div>
                    </div>
                    <Link
                      href="/request-a-quote"
                      className="bg-primary hover:bg-primary-container text-on-primary text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-lg shadow-sm whitespace-nowrap transition-colors"
                    >
                      Speak to a Gifting Strategist
                    </Link>
                  </div>

                  {secondBatch.length > 0 && (
                    <div
                      className={
                        viewMode === 'grid'
                          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
                          : 'flex flex-col gap-4'
                      }
                    >
                      {secondBatch.map(renderProductCard)}
                    </div>
                  )}
                </>
              )}

              {/* Custom Studio Prototyping Note */}
              <div className="w-full bg-canvas-soft rounded-xl p-4 flex items-center gap-3">
                <Compass className="w-5 h-5 text-secondary shrink-0" />
                <p className="text-sm text-text-secondary">
                  <strong className="text-on-surface font-semibold">
                    Don&apos;t see exactly what you envision?
                  </strong>{' '}
                  Our industrial designers and guild artisans craft completely custom merchandise from CAD sketches to turnkey unboxing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Bespoke Enquiry CTA */}
      <section className="w-full bg-canvas-secondary py-10">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="bg-pastel-peach/50 rounded-xl p-6 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Custom Design Consultation
              </span>
              <h2 className="font-serif text-[32px] lg:text-[42px] text-on-surface leading-tight">
                Have Something in Mind?
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Whether preparing for a thousand-person global leadership summit or curating bespoke thank-you keepsakes for executive partners, our studio handles sourcing, prototyping, packaging design, and worldwide delivery.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto shrink-0">
              <Link
                href="/request-a-quote"
                className="bg-primary hover:bg-primary-container text-on-primary text-xs font-semibold uppercase tracking-wider px-8 py-4 rounded-lg shadow-sm text-center transition-colors"
              >
                Request a Quote
              </Link>
              <Link
                href="/contact"
                className="bg-canvas-primary hover:bg-canvas-soft text-on-surface text-xs font-semibold uppercase tracking-wider px-8 py-4 rounded-lg shadow-sm text-center transition-colors"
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
