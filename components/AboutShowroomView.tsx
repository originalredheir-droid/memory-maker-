'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ChevronRight,
  ArrowRight,
  FileText,
  BadgeCheck,
  Compass,
  Sprout,
  Sparkles,
  Truck,
  Palette,
  BookOpen,
  Users,
  Calendar,
  MapPin,
  Clock,
  CheckCircle2,
  Leaf,
  Trees,
  Handshake,
  Recycle,
  Droplets,
  Shirt,
  Hammer,
  Store,
  FileEdit,
  Globe,
} from 'lucide-react';
import SiteImage from './SiteImage';

const PILLARS = [
  {
    num: '01',
    title: 'Bespoke Concept & Industrial Design',
    body: 'We translate brand aesthetics into physical prototypes. Complete custom Pantone dyelots, tailor-made silhouettes, custom mold making, and 3D structural sampling before bulk production.',
    label: 'Key Disciplines',
    tags: '3D Prototyping • Material Boards • Ergonomic CAD',
    bg: 'bg-pastel-warm-cream',
    icon: Compass,
  },
  {
    num: '02',
    title: 'Artisanal Guilds & Honest Materials',
    body: 'Direct integration with generational craft clusters across ceramic wheels, brass metalworkers, hand-loomed textiles, and certified FSC hardwood mills for honest tactility.',
    label: 'Material Integrity',
    tags: 'GOTS Cottons • Reclaimed Teak • Heavy Stoneware',
    bg: 'bg-pastel-sage',
    icon: Sprout,
  },
  {
    num: '03',
    title: 'Master Finishing & Subdued Branding',
    body: 'We advocate for quiet luxury. Subdued tone-on-tone blind debossing, fiber laser engraving, copper foil stamping, and micro-embroidery that accentuates rather than overpowers.',
    label: 'Techniques',
    tags: 'Blind Deboss • Matte Screen • Anodized Etch',
    bg: 'bg-pastel-peach',
    icon: Sparkles,
  },
  {
    num: '04',
    title: 'White-Glove Kitting & Global Dispatch',
    body: 'End-to-end fulfillment including hand-tied silk ribbons, personalized recipient calligraphy envelopes, customs clearance, and split shipping to 120+ countries simultaneously.',
    label: 'Logistics Support',
    tags: 'Individual Dropship • Multi-Hub • Climate Safe',
    bg: 'bg-pastel-powder-blue',
    icon: Truck,
  },
];

const SWATCHES = [
  {
    name: 'Slate Linen',
    sub: 'Woven GOTS',
    hex: '#36454F',
    note: 'Heavy 380 GSM organic bookbinding weave suited to rigid boxes, cord rolls, and stitched folios.',
  },
  {
    name: 'Brushed Brass',
    sub: 'Solid turned',
    hex: '#C29B38',
    note: 'Architectural C360 alloy turned and hand-buffed for awards plates, pen clips, and desk monuments.',
  },
  {
    name: 'FSC Oak',
    sub: 'Natural grain',
    hex: '#E5D3B3',
    note: 'Sustainably milled hardwood sealed with beeswax for laser-etched milestone keepsakes.',
  },
  {
    name: 'Sage Ceramic',
    sub: 'Matte glaze',
    hex: '#7D8471',
    note: '1,240°C high-fired stoneware glaze developed with lead-free mineral pigments in Khurja.',
  },
];

export default function AboutShowroomView() {
  const [selectedSwatch, setSelectedSwatch] = useState(SWATCHES[0]);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [sessionType, setSessionType] = useState('In-Person Atelier Visit');
  const [volume, setVolume] = useState('50 – 200 Bespoke Units');
  const [occasion, setOccasion] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !company.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Breadcrumb Bar */}
      <section className="w-full bg-canvas-primary py-3">
        <div className="max-w-[1360px] mx-auto px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-text-secondary text-[12px] font-semibold uppercase tracking-wider"
          >
            <Link href="/" className="hover:text-on-surface transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-on-surface font-semibold">
              About Us &amp; Showroom
            </span>
          </nav>
        </div>
      </section>

      {/* Editorial Hero Section */}
      <section className="w-full bg-canvas-primary pt-4 pb-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Text Column */}
            <div className="lg:col-span-6 flex flex-col justify-center lg:pr-6">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-8 h-[1px] bg-primary" />
                <span className="text-[12px] font-semibold uppercase tracking-widest text-primary">
                  Our Ethos &amp; Craft Philosophy
                </span>
              </div>
              <h1 className="font-serif text-[36px] leading-[42px] lg:text-[54px] lg:leading-[60px] font-semibold tracking-[-0.02em] text-on-surface mb-4">
                Transforming Brand Stories Into Tactile Memories
              </h1>
              <p className="text-[16px] leading-relaxed text-text-secondary mb-3">
                Memory Maker was founded to eliminate thoughtless, disposable
                corporate merchandise. We partner with forward-thinking
                enterprises, creative directors, and procurement leaders to
                engineer heirloom-grade physical objects, mindful keepsake
                packaging, and sensory unboxing journeys that honor your brand
                narrative.
              </p>
              <p className="text-[14px] leading-[21px] text-on-surface-variant mb-6">
                Every curation is born from deliberate material selection—sustainably
                harvested timber, hand-cast ceramics, unbleached heavy linens,
                and precision-turned metals—designed to earn a permanent place on
                an executive’s desk or in a partner&apos;s daily ritual.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#showroom-booking"
                  className="bg-primary-container hover:bg-primary text-on-primary text-[13px] font-semibold px-6 py-3 rounded-lg shadow-sm transition-all inline-flex items-center gap-1.5"
                >
                  <span>Book Private Showroom Walkthrough</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/digital-catalogue"
                  className="bg-canvas-soft hover:bg-pastel-warm-cream text-on-surface text-[13px] font-semibold px-6 py-3 rounded-lg transition-all inline-flex items-center gap-1.5"
                >
                  <FileText className="w-4 h-4" />
                  <span>Open Capabilities Lookbook</span>
                </Link>
              </div>

              {/* Micro Stats Row */}
              <div className="grid grid-cols-3 gap-4 mt-8 bg-canvas-secondary p-4 rounded-xl">
                <div>
                  <span className="font-serif text-[26px] text-on-surface font-medium block tabular-nums">
                    50+
                  </span>
                  <span className="text-[11px] font-semibold text-text-secondary uppercase">
                    Tactile Materials
                  </span>
                </div>
                <div>
                  <span className="font-serif text-[26px] text-on-surface font-medium block tabular-nums">
                    100%
                  </span>
                  <span className="text-[11px] font-semibold text-text-secondary uppercase">
                    Plastic-Free Pack
                  </span>
                </div>
                <div>
                  <span className="font-serif text-[26px] text-on-surface font-medium block">
                    Direct
                  </span>
                  <span className="text-[11px] font-semibold text-text-secondary uppercase">
                    Guild Sourcing
                  </span>
                </div>
              </div>
            </div>

            {/* Right Asymmetric Visual Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-8 relative h-[380px] sm:h-[460px] overflow-hidden rounded-xl shadow-md bg-pastel-warm-cream">
                  <SiteImage
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBq9P8MyENqizs_myCzI8OLGrvPaSkKz1DyGd64ef916MRSemB69SGWIA7QOdJeK64XgGzqImp6rw-cFNTrnIurV7xHJlVPqLpszGjXFQDrRZoyqm7_2caTcUYRVCipsemctmtwqkguVCPZBaRDq2a32dbw2SED6x8VbH_DdX3jVi7FKPulN4d9mWK28-5CjSqA1NuFT97b_qIW2ELNGmpdS6BMPB5E0r164gV5fJQ"
                    alt="Tabletop composition of custom corporate merchandise suites and tailored gift packaging"
                    sizes="(max-width: 1024px) 66vw, 35vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    priority
                  />
                </div>
                <div className="col-span-4 relative h-[260px] sm:h-[320px] -mb-3 overflow-hidden rounded-xl shadow-lg bg-pastel-peach">
                  <SiteImage
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8JdYwYtnzTlef3wBc2c5cC6aC_rh-O-hOBipeAGmnQYRrkzemQ1vRzotPPOvmxBMfneUeG0Jdg3jaqLsOfgRouQBXRPq_PeJ-cfRm0dtyQ68Sccn46ZeSxI3f5fAPnwzjbyGP9EaI6PPYivi6bVEJ7qF2jPrQFPkjEG1670Nfl-SCdXm4AYGfAuaSGSEVoCJXglqSxLMMSQ3isBI2HcMffbwNvaiPaXruee8E5Ro"
                    alt="Overhead flat-lay unboxing view of bespoke corporate gift box"
                    sizes="(max-width: 1024px) 33vw, 20vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
              <div className="absolute -bottom-3 left-4 bg-canvas-primary/95 backdrop-blur-md px-4 py-2.5 rounded-lg shadow-sm flex items-center gap-2.5">
                <BadgeCheck className="w-5 h-5 text-primary" />
                <div className="flex flex-col">
                  <span className="text-[12px] font-semibold text-on-surface uppercase">
                    Heirloom Grade
                  </span>
                  <span className="text-[11px] text-text-secondary">
                    Consciously Crafted Artifacts
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Four Pillars of Memory Maker */}
      <section className="w-full bg-canvas-secondary py-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div className="max-w-2xl">
              <span className="text-[12px] font-semibold uppercase tracking-widest text-primary block mb-1">
                Capabilities &amp; Workflow
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-medium text-on-surface">
                The Four Pillars of Memory Maker
              </h2>
              <p className="text-[14px] leading-[21px] text-text-secondary mt-2">
                From initial sketch and raw material formulation to hand-tied
                ribbons and worldwide multi-node fulfillment, our vertically
                aligned workflow guarantees impeccable brand cohesion.
              </p>
            </div>
            <Link
              href="/request-a-quote"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary hover:text-on-surface transition-colors shrink-0"
            >
              <span>Explore Customization Guides</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.num}
                  className="bg-canvas-primary p-6 rounded-xl shadow-sm flex flex-col justify-between group hover:shadow-md transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif text-[28px] text-secondary/35 group-hover:text-primary transition-colors tabular-nums">
                        {p.num}
                      </span>
                      <div
                        className={`w-10 h-10 rounded-full ${p.bg} flex items-center justify-center text-primary`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="font-serif text-[21px] leading-snug text-on-surface mb-2">
                      {p.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-text-secondary">
                      {p.body}
                    </p>
                  </div>
                  <div className="pt-4 mt-5 bg-canvas-soft/70 -mx-6 -mb-6 p-4 rounded-b-xl">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary block mb-1">
                      {p.label}
                    </span>
                    <span className="text-[13px] font-medium text-on-surface">
                      {p.tags}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Physical Showroom Experience */}
      <section
        className="w-full bg-canvas-primary py-12"
        id="showroom-walkthrough"
      >
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[12px] font-semibold uppercase tracking-widest text-primary block mb-1">
              Tactile Discovery
            </span>
            <h2 className="font-serif text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-medium text-on-surface">
              The Memory Maker Physical Showroom
            </h2>
            <p className="text-[16px] leading-[24px] text-text-secondary mt-2">
              Screen swatches can never replace the true weight of bookbinding
              linen, the thermal touch of wheel-thrown ceramic mugs, or the feel
              of brushed solid brass. Step inside our showroom to co-create your
              corporate collection.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 7 Cols */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="relative h-[340px] sm:h-[380px] rounded-xl overflow-hidden shadow-md bg-pastel-butter-yellow">
                <SiteImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAToPy6tZT_OdJexz5fjXyI7MHBQlzWU7rAezbq1K0b7Fj82l6pMJFpN9x-vQiPeReXfJ-UQl969GtaBPWdTrzYg-xkq1qqLRAJIm1D8ma_OIukMrbzfFbNyUUglSR_IxG2Ix7ztgBjkirS-mX-bOdwb5Wfc27NxIPQvy_mfbc7jlbgntcEkyJnJ5ALypD-wM8LQm-g3gZElaNSAegzL9nfgLLyCsvchlbb35Zy8qM"
                  alt="Physical showroom sample table with pastel ceramic mugs and linen envelopes"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent flex flex-col justify-end p-6 text-on-primary">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-pastel-peach mb-1">
                    Showroom Sample Suites
                  </span>
                  <h3 className="font-serif text-[26px] leading-snug">
                    The Curated Material &amp; Object Library
                  </h3>
                  <p className="text-[14px] text-canvas-soft/90 max-w-lg mt-1">
                    Browse over 400 finished gift architectures, bespoke ribbon
                    bars, and packaging finishes organized by corporate
                    milestone.
                  </p>
                </div>
              </div>

              {/* 3 Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-canvas-soft p-4 rounded-lg">
                  <div className="flex items-center gap-1.5 text-primary mb-1.5">
                    <Palette className="w-4 h-4" />
                    <span className="text-[12px] font-semibold uppercase text-on-surface">
                      Swatch Bar
                    </span>
                  </div>
                  <p className="text-[13px] text-text-secondary">
                    Examine 50+ swatches spanning vegan leathers, organic linens,
                    heavy matte cards, and anodized hardware.
                  </p>
                </div>
                <div className="bg-canvas-soft p-4 rounded-lg">
                  <div className="flex items-center gap-1.5 text-primary mb-1.5">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-[12px] font-semibold uppercase text-on-surface">
                      Live Mockups
                    </span>
                  </div>
                  <p className="text-[13px] text-text-secondary">
                    Assemble unboxing trays in real time with sample inserts,
                    custom tissue, wax seals, and welcome envelopes.
                  </p>
                </div>
                <div className="bg-canvas-soft p-4 rounded-lg">
                  <div className="flex items-center gap-1.5 text-primary mb-1.5">
                    <Users className="w-4 h-4" />
                    <span className="text-[12px] font-semibold uppercase text-on-surface">
                      Concierge Lead
                    </span>
                  </div>
                  <p className="text-[13px] text-text-secondary">
                    One-on-one session with our senior industrial designers and
                    sourcing curators allocated to your project.
                  </p>
                </div>
              </div>

              {/* Interactive Swatch Bar Simulator */}
              <div className="bg-canvas-secondary p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-serif text-[20px] text-on-surface">
                      Material Finishing Library
                    </h4>
                    <p className="text-[12px] text-text-secondary">
                      Select a finish below to inspect specifications in our
                      physical archive
                    </p>
                  </div>
                  <span className="text-[12px] bg-canvas-primary px-3 py-1 rounded-full text-secondary font-medium">
                    Physical Archive
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {SWATCHES.map((sw) => {
                    const active = selectedSwatch.name === sw.name;
                    return (
                      <button
                        key={sw.name}
                        type="button"
                        onClick={() => setSelectedSwatch(sw)}
                        className={`p-3 rounded-lg flex items-center gap-2.5 text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-canvas-primary ring-1 ring-primary shadow-sm'
                            : 'bg-canvas-primary/70 hover:bg-canvas-primary'
                        }`}
                      >
                        <span
                          className="w-6 h-6 rounded-full shrink-0 border border-border-subtle"
                          style={{ backgroundColor: sw.hex }}
                        />
                        <div className="flex flex-col min-w-0">
                          <span className="text-[12px] font-semibold text-on-surface truncate">
                            {sw.name}
                          </span>
                          <span className="text-[11px] text-text-secondary truncate">
                            {sw.sub}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 bg-canvas-primary rounded-lg p-3.5 text-[13px] text-on-surface-variant flex items-center gap-2.5">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: selectedSwatch.hex }}
                  />
                  <span>
                    <strong className="text-on-surface">
                      {selectedSwatch.name}:
                    </strong>{' '}
                    {selectedSwatch.note}
                  </span>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Booking Card */}
            <div
              className="lg:col-span-5 bg-canvas-soft p-6 sm:p-8 rounded-xl shadow-sm"
              id="showroom-booking"
            >
              <div className="flex items-center gap-1.5 text-primary mb-1">
                <Calendar className="w-4 h-4" />
                <span className="text-[12px] font-semibold uppercase tracking-wider">
                  Reserve An Appointment
                </span>
              </div>
              <h3 className="font-serif text-[26px] leading-[34px] text-on-surface mb-2">
                Schedule a Showroom Session
              </h3>
              <p className="text-[14px] text-text-secondary mb-6">
                Showroom consultations are dedicated private engagements
                arranged for enterprise procurement teams, brand leads, and
                event producers.
              </p>

              <div className="flex flex-col gap-3 bg-canvas-primary p-4 rounded-lg mb-6">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    <span className="text-[11px] font-semibold uppercase text-on-surface">
                      Showroom Location
                    </span>
                    <span className="text-[13px] text-text-secondary">
                      [Showroom Address Placeholder, City, Country]
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 pt-1">
                  <Clock className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    <span className="text-[11px] font-semibold uppercase text-on-surface">
                      Hours of Operation
                    </span>
                    <span className="text-[13px] text-text-secondary">
                      Monday – Friday: 10:00 AM – 6:30 PM (By Appointment Only)
                    </span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-on-surface mb-1">
                    Full Name &amp; Title
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Eleanor Vance, VP People & Culture"
                    className="w-full bg-canvas-primary text-on-surface px-4 py-2.5 rounded-lg text-[14px] focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-on-surface mb-1">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company Name"
                      className="w-full bg-canvas-primary text-on-surface px-4 py-2.5 rounded-lg text-[14px] focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-on-surface mb-1">
                      Corporate Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full bg-canvas-primary text-on-surface px-4 py-2.5 rounded-lg text-[14px] focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-on-surface mb-1">
                      Session Preference
                    </label>
                    <select
                      value={sessionType}
                      onChange={(e) => setSessionType(e.target.value)}
                      className="w-full bg-canvas-primary text-on-surface px-3 py-2.5 rounded-lg text-[14px] focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
                    >
                      <option>In-Person Atelier Visit</option>
                      <option>Virtual Interactive Walkthrough</option>
                      <option>On-Site Curated Trunk at Your Office</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-on-surface mb-1">
                      Estimated Unit Volume
                    </label>
                    <select
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                      className="w-full bg-canvas-primary text-on-surface px-3 py-2.5 rounded-lg text-[14px] focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
                    >
                      <option>50 – 200 Bespoke Units</option>
                      <option>201 – 1,000 Units</option>
                      <option>1,000+ Enterprise Scale</option>
                      <option>Boutique C-Suite VIP (&lt;50)</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-on-surface mb-1">
                    Gifting Occasion / Focus
                  </label>
                  <input
                    type="text"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    placeholder="e.g. Annual Leadership Summit, Employee Onboarding Kits"
                    className="w-full bg-canvas-primary text-on-surface px-4 py-2.5 rounded-lg text-[14px] focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary-container hover:bg-primary text-on-primary text-[13px] font-semibold py-3 rounded-lg shadow-sm transition-all mt-1 cursor-pointer"
                >
                  Confirm Showroom Appointment Request
                </button>
                <p className="text-[12px] text-text-secondary text-center">
                  Our lead curation consultant responds within 4 business hours
                  to confirm your calendar slot.
                </p>
              </form>

              {submitted && (
                <div className="mt-4 p-4 bg-pastel-sage rounded-lg text-on-surface flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div className="text-[13px]">
                    <strong>Request registered for {company}.</strong> A
                    concierge will send calendar invitations for your{' '}
                    {sessionType.toLowerCase()} to {email} shortly.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Sustainable & Ethical Production Standards */}
      <section className="w-full bg-canvas-secondary py-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-6 h-[1px] bg-primary" />
                <span className="text-[12px] font-semibold uppercase tracking-widest text-primary">
                  Conscious Materiality
                </span>
              </div>
              <h2 className="font-serif text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-medium text-on-surface mb-4">
                Sustainable &amp; Ethical Production Standards
              </h2>
              <p className="text-[16px] leading-relaxed text-text-secondary mb-6">
                Corporate gifts are ambassadors of your brand’s commitments. We
                refuse synthetic single-use fillers, plastic wraps, and anonymous
                assembly lines. Our environmental pledge is backed by verified
                supplier chains and closed-loop cycles.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: '100% Zero Single-Use Plastic',
                    desc: 'Custom honeycomb paper wrap, biodegradable water-activated paper tape, and raw unbleached calico dust bags.',
                    bg: 'bg-pastel-sage',
                    icon: Leaf,
                  },
                  {
                    title: 'FSC & Seed Paper Integration',
                    desc: 'Printed collateral uses 100% post-consumer recycled pulp or plantable wildflower seed stock printed with pure soy inks.',
                    bg: 'bg-pastel-warm-cream',
                    icon: Trees,
                  },
                  {
                    title: 'Fair Wage Guild Contracts',
                    desc: 'We procure directly from verified artisan cooperatives and craft clusters with guaranteed fair living compensation.',
                    bg: 'bg-pastel-powder-blue',
                    icon: Handshake,
                  },
                  {
                    title: 'Longevity-First Philosophy',
                    desc: 'Every keepsake is structurally tested for years of daily use, ensuring your gifting investment avoids disposal.',
                    bg: 'bg-pastel-lavender',
                    icon: Recycle,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3">
                      <div
                        className={`w-8 h-8 rounded-full ${item.bg} flex items-center justify-center shrink-0 text-on-surface`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-[12px] font-semibold uppercase text-on-surface">
                          {item.title}
                        </h4>
                        <p className="text-[13px] text-text-secondary mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-canvas-primary p-6 rounded-xl shadow-sm">
                <h3 className="font-serif text-[20px] text-on-surface mb-1">
                  Raw Material Origins
                </h3>
                <p className="text-[12px] text-text-secondary mb-4">
                  Documented provenance of our primary physical inputs
                </p>
                <div className="flex flex-col gap-2.5">
                  {[
                    {
                      name: 'Terracotta & Stoneware',
                      sub: 'Artisanal potter guilds',
                      badge: 'Lead-Free',
                      icon: Droplets,
                    },
                    {
                      name: 'Upcycled Seasoned Teak',
                      sub: 'Certified salvaged wood blocks',
                      badge: 'FSC Certified',
                      icon: Trees,
                    },
                    {
                      name: 'Canvas & Khadi Linens',
                      sub: 'Hand-spun organic botanical dyes',
                      badge: 'GOTS Grade',
                      icon: Shirt,
                    },
                    {
                      name: 'Cast Pure Brass & Copper',
                      sub: 'Traditional sand casting',
                      badge: 'Zero Plastic Coat',
                      icon: Hammer,
                    },
                  ].map((mat) => {
                    const Icon = mat.icon;
                    return (
                      <div
                        key={mat.name}
                        className="p-3 rounded-lg bg-canvas-soft flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 text-primary shrink-0" />
                          <div>
                            <span className="text-[13px] font-semibold text-on-surface block">
                              {mat.name}
                            </span>
                            <span className="text-[11px] text-text-secondary">
                              {mat.sub}
                            </span>
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold text-text-secondary uppercase shrink-0">
                          {mat.badge}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 pt-3 border-t border-border-subtle flex items-center justify-between text-[12px]">
                  <span className="text-text-secondary">
                    Full traceability audit on request
                  </span>
                  <Link
                    href="/social-impact"
                    className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    <span>Read Social Impact Pledge</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="w-full bg-canvas-primary py-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="bg-gradient-to-r from-canvas-soft via-pastel-warm-cream/40 to-canvas-soft p-8 sm:p-10 lg:p-14 rounded-2xl shadow-sm text-center relative overflow-hidden">
            <div className="relative max-w-3xl mx-auto flex flex-col items-center">
              <span className="text-[12px] font-semibold uppercase tracking-widest text-primary mb-2 block">
                Start Your Curated Project
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-medium text-on-surface mb-3">
                Bring Your Next Gifting Project to Life
              </h2>
              <p className="text-[16px] leading-relaxed text-text-secondary mb-6 max-w-2xl">
                Whether you are envisioning an exclusive C-suite induction box,
                2,000 global summit delegate packs, or bespoke milestone awards,
                our gifting specialists are ready to curate every detail with
                precision.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 w-full">
                <a
                  href="#showroom-booking"
                  className="bg-primary-container hover:bg-primary text-on-primary text-[13px] font-semibold px-7 py-3.5 rounded-lg shadow-sm transition-all inline-flex items-center gap-2"
                >
                  <Store className="w-4 h-4" />
                  <span>Schedule a Showroom Consultation</span>
                </a>
                <Link
                  href="/request-a-quote"
                  className="bg-canvas-primary hover:bg-canvas-soft text-on-surface text-[13px] font-semibold px-7 py-3.5 rounded-lg shadow-sm transition-all inline-flex items-center gap-2"
                >
                  <FileEdit className="w-4 h-4" />
                  <span>Request a Quote</span>
                </Link>
                <Link
                  href="/collections"
                  className="text-on-surface-variant hover:text-primary text-[13px] font-semibold px-4 py-3 transition-colors inline-flex items-center gap-1"
                >
                  <span>Explore Curated Collections</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="mt-6 pt-4 flex flex-wrap items-center justify-center gap-6 text-[12px] text-text-secondary">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-primary" /> 4-Hour Response
                  Turnaround
                </span>
                <span className="flex items-center gap-1.5">
                  <BadgeCheck className="w-4 h-4 text-primary" /> Digital
                  Proofing &amp; 3D Sampling
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-primary" /> Worldwide
                  Door-to-Door Delivery
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
