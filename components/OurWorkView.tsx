'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  ChevronRight,
  Star,
  BadgeCheck,
  Eye,
  ArrowRight,
  Building2,
  Landmark,
  Palette,
  Stethoscope,
  Rocket,
  GraduationCap,
  SlidersHorizontal,
  Compass,
  Hammer,
  ClipboardCheck,
  Truck,
  FileEdit,
  BookOpen,
  X,
} from 'lucide-react';
import { CASE_STUDIES } from '@/lib/catalog-data';
import { SOCIAL_WORK_UPCOMING_INITIATIVES } from '@/lib/social-work-content';
import SiteImage from './SiteImage';

const FILTER_PILLS = [
  { key: 'all', label: 'All Projects' },
  { key: 'executive', label: 'Executive Welcome Kits' },
  { key: 'conference', label: 'Conference & Summit Swag' },
  { key: 'awards', label: 'Milestone Awards & Trophies' },
  { key: 'apparel', label: 'Custom Apparel & Totes' },
  { key: 'hampers', label: 'Client Appreciation Hampers' },
];

const PARTNER_LOGOS = [
  {
    name: '[Enterprise Tech Partner]',
    sector: 'Global Tech Group',
    icon: Building2,
  },
  {
    name: '[Global Financial Group]',
    sector: 'Banking & Wealth',
    icon: Landmark,
  },
  {
    name: '[Creative Industry Guild]',
    sector: 'Design Consortium',
    icon: Palette,
  },
  {
    name: '[Healthcare Network]',
    sector: 'Life Sciences',
    icon: Stethoscope,
  },
  {
    name: '[Venture Collective]',
    sector: 'Growth Capital',
    icon: Rocket,
  },
  {
    name: '[Academic Institution]',
    sector: 'Executive Education',
    icon: GraduationCap,
  },
];

const QA_STEPS = [
  {
    step: '01',
    title: 'Brief & Curation',
    body: 'We define your recipient archetypes, brand ethos, timeline, and sensory touchpoints. We provide tailored material swatches, Pantone matching, and realistic 3D mockups.',
    deliverable: 'Deliverable: Curated Concept Deck & Sample Box',
    icon: Compass,
  },
  {
    step: '02',
    title: 'Artisan Craft',
    body: 'Precision execution using master woodwork, letterpress debossing, laser engraving, ceramic kilns, and certified ethical textile workshops with strict provenance tracking.',
    deliverable: 'Deliverable: Pre-Production Golden Sample',
    icon: Hammer,
  },
  {
    step: '03',
    title: 'Quality Verification',
    body: 'Each piece undergoes tactile inspection for seam strength, foil alignment, weight calibration, and odorless packaging materials before kit nesting.',
    deliverable: 'Deliverable: 100% Manual Inspection Log',
    icon: ClipboardCheck,
  },
  {
    step: '04',
    title: 'White-Glove Dispatch',
    body: 'Assembled with tissue and protective wraps. Shipped via multi-node courier to event venues, regional offices, or directly to executive residential addresses worldwide.',
    deliverable: 'Deliverable: Tracking Dashboard & Delivery Concierge',
    icon: Truck,
  },
];

export default function OurWorkView() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [specModalOpen, setSpecModalOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return CASE_STUDIES;
    return CASE_STUDIES.filter((item) =>
      item.filterKeys.includes(activeFilter)
    );
  }, [activeFilter]);

  return (
    <div className="flex flex-col w-full">
      {/* Top Breadcrumb & Editorial Header */}
      <section className="w-full bg-canvas-primary py-8">
        <div className="max-w-[1360px] mx-auto px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[13px] font-medium text-text-secondary mb-6"
          >
            <Link href="/" className="hover:text-on-surface transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-on-surface font-semibold">Our Work</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-primary-container" />
                <span className="text-[12px] font-semibold uppercase tracking-wider text-primary">
                  Portfolio &amp; Case Archive
                </span>
              </div>
              <h1 className="font-serif text-[36px] leading-[42px] lg:text-[56px] lg:leading-[64px] font-semibold tracking-[-0.02em] text-on-surface">
                Crafted for Moments That Matter
              </h1>
            </div>
            <p className="text-[16px] leading-[24px] text-text-secondary max-w-md pb-1">
              A curated record of bespoke corporate gifting suites, custom
              merchandise programs, and milestone recognition keepsakes produced
              for forward-thinking enterprises, summits, and institutions.
            </p>
          </div>

          {/* Filter Pills Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-2 no-scrollbar">
            {FILTER_PILLS.map((pill) => {
              const isSelected = activeFilter === pill.key;
              return (
                <button
                  key={pill.key}
                  type="button"
                  onClick={() => setActiveFilter(pill.key)}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-secondary text-on-secondary shadow-sm font-semibold'
                      : 'bg-canvas-soft text-on-surface hover:bg-pastel-warm-cream'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="upcoming-social-initiatives"
        className="w-full bg-canvas-secondary py-12"
      >
        <div className="mx-auto max-w-[1360px] px-6">
          <div className="mb-8 max-w-3xl">
            <span className="text-[12px] font-semibold uppercase tracking-widest text-primary">
              Upcoming social initiatives
            </span>
            <h2
              id="upcoming-social-initiatives"
              className="mt-2 font-serif text-[28px] font-medium leading-tight text-on-surface lg:text-[36px]"
            >
              Building awareness, dignity, and safer communities.
            </h2>
            <p className="mt-3 leading-relaxed text-text-secondary">
              These planned community initiatives are led by Shubh Shree Seva
              Samiti. Details about timing and activities will be shared when
              confirmed by the organization.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {SOCIAL_WORK_UPCOMING_INITIATIVES.map((initiative) => (
              <article
                key={initiative.id}
                className="rounded-xl border border-border-subtle bg-canvas-primary p-6 shadow-sm sm:p-8"
              >
                <span className="inline-flex rounded-full bg-primary-container px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-on-primary">
                  Upcoming
                </span>
                <p className="mt-5 text-[12px] font-semibold uppercase tracking-wider text-text-secondary">
                  An initiative by Shubh Shree Seva Samiti
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-on-surface">
                  {initiative.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-text-secondary">
                  {initiative.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-border-subtle pt-4 text-[13px] text-on-surface-variant">
                  {initiative.focusAreas.map((focusArea) => (
                    <li key={focusArea} className="flex gap-2">
                      <span aria-hidden="true" className="text-primary">
                        •
                      </span>
                      {focusArea}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <Link
            href="/social-work/about"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-on-primary-container"
          >
            Learn about the Samiti <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Flagship Case Study */}
      <section className="w-full bg-canvas-secondary py-10">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="bg-canvas-primary rounded-xl overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left 7 Cols: Studio Composition */}
              <div className="lg:col-span-7 bg-pastel-warm-cream/70 p-6 lg:p-10 flex flex-col justify-between relative overflow-hidden">
                <div className="flex items-center justify-between z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-canvas-primary text-secondary text-[12px] font-semibold shadow-sm">
                    <Star className="w-3.5 h-3.5" /> Flagship Case Study
                  </span>
                  <span className="text-[13px] font-medium text-text-secondary tabular-nums">
                    Vol. 850 Bespoke Suites
                  </span>
                </div>

                <div className="my-6 relative flex items-center justify-center">
                  <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden shadow-md bg-canvas-soft">
                    <SiteImage
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIG8DEnOugNrnA4NeSTg7q1p9nSp6lGgQK5hnWCFeoLA2iiMKfK7iL3jP4fFos6xP-1-K4IuRucKusjz_0Rj6evd2xO-W0cCpfgR5r5gYpNx7lVXtLHHxrU0zRBQb89KGBXImtWQlKI3ZTXOhWggJ_fuNJqIKUBspH4uzW2K51Agh1einW6VZi1fTqS5Qr-yCY-EZjpWuVm0QVtDG6hhrQ7N79cxg8xZ9D_nN-naM"
                      alt="Global Leadership Summit executive gift hamper suite on warm linen"
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                      priority
                    />
                  </div>
                  <div className="hidden sm:block absolute -bottom-5 -right-4 w-44 h-44 rounded-lg overflow-hidden shadow-lg bg-canvas-primary p-2">
                    <div className="relative w-full h-full rounded overflow-hidden">
                      <SiteImage
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbO9pQ3yafQOet9bNJzazhQ4X0rDsa_gsn4v47tmVeVvURor6mYYeutaE0Mu1-YI4b11BFFVyITysTraq7gBtsydVBaftIAtu4JF45S6IL-qzIUSqOIzbCIDn48LGAqnkbJuYlsTf5QxdTfZF628fcDOoU7dBDgVMV1m5tLtvuoaxHrNYWnnRR7H304hlXrhCMQ7lFZoGwOjuBuAsaFj2qvl_KDF9X-HNcWMt7GmA"
                        alt="Macro detail of custom debossed gold foil monogram on navy bookbinding cloth"
                        sizes="180px"
                      />
                    </div>
                  </div>
                </div>

                {/* Deliverables mini-grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 z-10">
                  {[
                    { k: 'Discipline', v: 'Custom Boxwork' },
                    { k: 'Material', v: 'Textile Sourcing' },
                    { k: 'Finishing', v: 'Laser Engraving' },
                    { k: 'Logistics', v: 'Global Dispatch' },
                  ].map((d) => (
                    <div
                      key={d.k}
                      className="bg-canvas-primary/90 backdrop-blur-sm rounded-lg p-2.5 px-3"
                    >
                      <p className="text-[11px] font-semibold uppercase text-text-secondary">
                        {d.k}
                      </p>
                      <p className="text-[14px] font-semibold text-on-surface mt-0.5">
                        {d.v}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 5 Cols: Summary */}
              <div className="lg:col-span-5 p-6 lg:p-10 flex flex-col justify-between bg-canvas-primary">
                <div>
                  <div className="flex items-center gap-2 text-text-secondary text-[13px] font-medium mb-2">
                    <span>[Enterprise Tech Partner]</span>
                    <span>•</span>
                    <span>Annual Summit</span>
                  </div>
                  <h2 className="font-serif text-[28px] lg:text-[34px] leading-[36px] lg:leading-[42px] font-medium text-on-surface mb-6">
                    Global Leadership Summit 2024 — Executive Welcome Collection
                  </h2>
                  <div className="space-y-4 mb-8 text-on-surface-variant">
                    <div>
                      <h3 className="text-[12px] font-semibold uppercase text-secondary tracking-wider mb-1">
                        The Brief
                      </h3>
                      <p className="text-[14px] leading-relaxed">
                        Elevate the welcome experience for 850 C-suite delegates
                        attending the 3-day symposium in Geneva, demanding tactile
                        luxury without wasteful corporate cliches.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-[12px] font-semibold uppercase text-secondary tracking-wider mb-1">
                        Our Solution
                      </h3>
                      <p className="text-[14px] leading-relaxed">
                        A handmade rigid presentation box bound in tactile navy
                        linen, bearing subtle warm-gold blind debossing. Within
                        lay a refillable vegan-leather journal, solid brass
                        weighted rollerball pen, vacuum ceramic flask, and
                        single-estate artisan tea tins nestled into bespoke cut
                        paper pulp partitions.
                      </p>
                    </div>
                    <div className="bg-canvas-soft rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-1.5">
                        <BadgeCheck className="w-5 h-5 text-primary-container" />
                        <span className="text-[15px] font-semibold text-on-surface">
                          Turnkey Fulfillment
                        </span>
                      </div>
                      <p className="text-[13px] leading-relaxed text-text-secondary">
                        Individual hotel room delivery across 4 partner
                        properties, coordinated with zero breakage and 100%
                        custom name-personalized welcome stationery.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4">
                  <Link
                    href="/request-a-quote?ref=Global+Leadership+Summit+Suite"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary-container hover:bg-primary text-on-primary text-[14px] font-semibold transition-colors shadow-sm text-center"
                  >
                    Inquire About Similar Suite
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSpecModalOpen(true)}
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-lg bg-canvas-soft hover:bg-pastel-warm-cream text-on-surface text-[14px] font-semibold transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Spec Sheet</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtered Case Studies Grid */}
      <section className="w-full bg-canvas-primary py-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[12px] font-semibold uppercase text-primary tracking-widest block mb-1">
                Curated Archive
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-medium text-on-surface">
                Recent Commissions &amp; Bespoke Suites
              </h2>
            </div>
            <div className="flex items-center gap-2 text-text-secondary text-[13px] font-medium">
              <SlidersHorizontal className="w-4 h-4 text-secondary" />
              <span>
                Showing {filteredProjects.length} of {CASE_STUDIES.length}{' '}
                highlighted productions
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group bg-canvas-secondary rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`aspect-square ${project.pastelBg} overflow-hidden relative p-4 flex items-center justify-center`}
                  >
                    <div className="relative w-full h-full rounded-lg overflow-hidden">
                      <SiteImage
                        src={project.image}
                        alt={project.title}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <span className="absolute top-4 left-4 text-[12px] font-semibold px-2.5 py-1 rounded-full bg-canvas-primary/95 text-on-surface shadow-sm">
                      {project.tag}
                    </span>
                    <span className="absolute bottom-4 right-4 text-[12px] font-semibold px-2.5 py-1 rounded bg-secondary text-on-secondary tabular-nums">
                      {project.volume}
                    </span>
                  </div>
                  <div className="p-6">
                    <span className="text-[12px] font-semibold uppercase text-text-secondary block mb-1">
                      {project.category}
                    </span>
                    <h3 className="font-serif text-[22px] leading-snug font-medium text-on-surface mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[14px] leading-[21px] text-text-secondary mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.materials.map((m) => (
                        <span
                          key={m}
                          className="px-2.5 py-0.5 rounded bg-canvas-soft text-text-secondary text-[12px] font-medium"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2 flex items-center justify-between">
                  <Link
                    href={`/request-a-quote?ref=${encodeURIComponent(
                      project.title
                    )}`}
                    className="text-[13px] font-semibold text-primary hover:text-on-primary-container flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Enquire About Similar Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Organizations Strip */}
      <section className="w-full bg-canvas-secondary py-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[12px] font-semibold uppercase tracking-widest text-primary block mb-1">
              Collaborations &amp; Trust
            </span>
            <h2 className="font-serif text-[28px] leading-[36px] font-medium text-on-surface">
              Trusted by Thoughtful Organisations
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {PARTNER_LOGOS.map((partner) => {
              const Icon = partner.icon;
              return (
                <div
                  key={partner.name}
                  className="bg-canvas-primary rounded-lg p-4 flex flex-col items-center justify-center text-center shadow-sm gap-1"
                >
                  <Icon className="w-6 h-6 text-secondary mb-1" />
                  <span className="text-[14px] font-semibold text-on-surface">
                    {partner.name}
                  </span>
                  <span className="text-[12px] text-text-secondary">
                    {partner.sector}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-6 text-center">
            <p className="text-[14px] text-text-secondary italic max-w-xl mx-auto">
              Certain project identities, proprietary logos, and bespoke artworks
              are withheld under client privacy agreements. Contact our concierge
              to view tailored physical samples in our private showroom.
            </p>
          </div>
        </div>
      </section>

      {/* 4-Step Craft & Quality Assurance Process */}
      <section className="w-full bg-canvas-primary py-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-[12px] font-semibold uppercase text-primary tracking-widest block mb-1">
                Methodology &amp; Standards
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-medium text-on-surface">
                The Craft &amp; Quality Assurance Process
              </h2>
            </div>
            <p className="text-[14px] leading-[21px] text-text-secondary max-w-sm">
              Every custom merchandise run follows our four-tier quality gate to
              ensure flawless execution and enduring emotional resonance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {QA_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-canvas-soft rounded-xl p-6 flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif text-[28px] text-primary font-bold tabular-nums">
                        {item.step}
                      </span>
                      <span className="w-10 h-10 rounded-full bg-canvas-primary flex items-center justify-center text-secondary shadow-sm">
                        <Icon className="w-5 h-5" />
                      </span>
                    </div>
                    <h3 className="font-serif text-[22px] leading-snug font-medium text-on-surface mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[21px] text-text-secondary mb-5">
                      {item.body}
                    </p>
                  </div>
                  <div className="bg-canvas-primary/70 rounded-lg p-2.5 text-text-secondary text-[12px] font-semibold">
                    {item.deliverable}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bespoke Enquiry Banner */}
      <section className="w-full bg-canvas-secondary py-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="bg-canvas-soft rounded-xl p-6 sm:p-8 lg:p-12 relative overflow-hidden shadow-sm">
            <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-pastel-peach/40 blur-2xl pointer-events-none" />
            <div className="absolute -left-16 -bottom-16 w-80 h-80 rounded-full bg-pastel-powder-blue/40 blur-2xl pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container text-on-primary text-[12px] font-semibold mb-3 shadow-sm">
                  <FileEdit className="w-3.5 h-3.5" /> Custom Project Inquiries
                </span>
                <h2 className="font-serif text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-medium text-on-surface mb-2">
                  Planning a Corporate Milestone or Upcoming Event?
                </h2>
                <p className="text-[16px] leading-[24px] text-text-secondary">
                  From 50 bespoke executive kits to 5,000 conference sets, our
                  gifting concierge oversees every detail from concept to
                  unboxing. Share your vision and receive a tailored concept
                  deck.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <Link
                  href="/request-a-quote"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-primary-container hover:bg-primary text-on-primary text-[14px] font-semibold transition-colors shadow-sm text-center"
                >
                  Request a Custom Proposal
                </Link>
                <Link
                  href="/digital-catalogue"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-canvas-primary text-on-surface hover:bg-pastel-warm-cream text-[14px] font-semibold transition-colors shadow-sm text-center"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Download 2025 Lookbook</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Spec Sheet Modal */}
      {specModalOpen && (
        <div className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-canvas-primary rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setSpecModalOpen(false)}
              aria-label="Close spec sheet"
              className="absolute top-4 right-4 p-2 rounded-lg text-text-secondary hover:text-on-surface hover:bg-canvas-soft cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[12px] font-semibold uppercase tracking-widest text-primary">
              Case Specification Sheet · 850 Suites
            </span>
            <h3 className="font-serif text-[24px] leading-[32px] font-medium text-on-surface mt-1 mb-4">
              Global Leadership Summit 2024
            </h3>

            <div className="space-y-3 bg-canvas-secondary rounded-xl p-4 text-[14px]">
              <div className="flex justify-between gap-4 border-b border-border-subtle pb-2">
                <span className="text-text-secondary">Box Construction</span>
                <span className="font-semibold text-on-surface text-right">
                  1200gsm FSC Rigid Board + Navy Linen Wrap
                </span>
              </div>
              <div className="flex justify-between gap-4 border-b border-border-subtle pb-2">
                <span className="text-text-secondary">Branding Method</span>
                <span className="font-semibold text-on-surface text-right">
                  Blind Deboss + Warm Champagne Foil Stamp
                </span>
              </div>
              <div className="flex justify-between gap-4 border-b border-border-subtle pb-2">
                <span className="text-text-secondary">Included Keepsakes</span>
                <span className="font-semibold text-on-surface text-right">
                  A5 Folio, Brass Rollerball, Ceramic Flask, Tea Tin
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-text-secondary">Dispatch Protocol</span>
                <span className="font-semibold text-on-surface text-right">
                  4-Property Hotel Room Staging · 0% Breakage
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setSpecModalOpen(false)}
                className="px-5 py-2.5 rounded-lg bg-canvas-soft text-on-surface text-[13px] font-semibold hover:bg-pastel-warm-cream cursor-pointer"
              >
                Close
              </button>
              <Link
                href="/request-a-quote?ref=Global+Leadership+Summit+Suite"
                className="px-6 py-2.5 rounded-lg bg-primary-container hover:bg-primary text-on-primary text-[13px] font-semibold"
              >
                Request Quote for This Architecture
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
