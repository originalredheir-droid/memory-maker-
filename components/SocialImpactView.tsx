'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  BadgeCheck,
  Hammer,
  Users,
  Leaf,
  Scale,
  MapPin,
  Palette,
  Trees,
  CheckCircle2,
  ShieldCheck,
  Download,
  Award,
  Recycle,
  Handshake,
  PackageCheck,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import SiteImage from './SiteImage';

const IMPACT_METRICS = [
  {
    value: '85%+',
    label: 'Natural Materials',
    detail: 'Biodegradable cotton, jute, ceramics & reclaimed woods.',
  },
  {
    value: '340+',
    label: 'Artisan Families',
    detail: 'Sustained with continuous living-wage corporate commissions.',
  },
  {
    value: '12',
    label: 'Regional Guilds',
    detail: 'Active craft communities spanning 7 traditional states.',
  },
  {
    value: '10k kg',
    label: 'Plastic Replaced',
    detail: 'Eliminated via unbleached reusable cotton & linen sleeves.',
  },
];

const IMPACT_PILLARS = [
  {
    code: '01 / Heritage',
    title: 'Artisan Revival & Heritage Crafts',
    body: 'Partnering with traditional wood-turners, brass sculptors, and pottery guilds to keep generational handicraft traditions commercially viable in contemporary markets.',
    footer: 'Over 14 Guild Partnerships',
    bg: 'bg-pastel-peach',
    textColor: 'text-primary',
    icon: Hammer,
  },
  {
    code: '02 / Empowerment',
    title: 'Women-Led Sewing Collectives',
    body: 'All cotton totes, linen bags, and merchandise pouches are cut, sewn, and quality-inspected by certified fair-wage women self-help groups and rural cooperatives.',
    footer: '100% Certified Fair Wage',
    bg: 'bg-pastel-lavender',
    textColor: 'text-secondary',
    icon: Users,
  },
  {
    code: '03 / Circularity',
    title: 'Zero-Plastic Packaging',
    body: 'We engineer presentation rigid boxes from FSC-certified recycled pulp, unbleached kraft papers, plant-based seed paper, and vegetable soy inks.',
    footer: 'Zero Plastic Policy',
    bg: 'bg-pastel-sage',
    textColor: 'text-primary-container',
    icon: Leaf,
  },
  {
    code: '04 / Integrity',
    title: 'Transparent Fair-Wage Supply',
    body: 'Every client project accounts for artisan remuneration above regional living wage standards, monitored with open-book ledger accounting and semi-annual guild visits.',
    footer: 'Semi-Annual Audits',
    bg: 'bg-pastel-powder-blue',
    textColor: 'text-tertiary',
    icon: Scale,
  },
];

const STANDARDS = [
  {
    title: 'GOTS Certified',
    desc: '100% organic cotton fibers grown without synthetic pesticides or chemicals.',
    bg: 'bg-pastel-sage',
    color: 'text-primary-container',
    icon: Leaf,
  },
  {
    title: 'FSC Recycled Stock',
    desc: 'Rigid boxes and presentation sleeves manufactured from certified post-consumer pulps.',
    bg: 'bg-pastel-warm-cream',
    color: 'text-primary',
    icon: Trees,
  },
  {
    title: 'Fair Trade Principles',
    desc: 'Guaranteed fair minimums, safe work spaces, and non-exploitative production schedules.',
    bg: 'bg-pastel-lavender',
    color: 'text-secondary',
    icon: Handshake,
  },
  {
    title: 'Zero Single-Use Plastic',
    desc: 'Replaced plastic bubble wrap and tape with biodegradable corrugate and paper string.',
    bg: 'bg-pastel-powder-blue',
    color: 'text-tertiary',
    icon: Recycle,
  },
];

export default function SocialImpactView() {
  const [csvDownloaded, setCsvDownloaded] = useState(false);

  const handleDownloadSampleCsv = () => {
    const csvRows = [
      ['Certificate ID', 'CERT-2025-0842'],
      ['Client Campaign', 'Sample Leadership Summit — 500 Stoneware & Handloom Suites'],
      ['Artisan Living Wage Hours', '180 hrs'],
      ['Plastic Diverted', '320 kg'],
      ['Primary Clusters', 'Khurja Stoneware Guild & Bagru Handloom Weavers'],
      ['Material Origin', 'GOTS Organic Cotton + Lead-Free River Clay'],
      ['Independent Wage Audit', 'Tier 1 Certified (Passed)'],
    ];
    const csvContent = csvRows.map((r) => `"${r[0]}","${r[1]}"`).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'memory-maker-esg-impact-CERT-2025-0842.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setCsvDownloaded(true);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Breadcrumb Bar */}
      <section className="w-full bg-canvas-primary py-3">
        <div className="max-w-[1360px] mx-auto px-6">
          <nav
            aria-label="Breadcrumbs"
            className="flex items-center gap-1.5 text-text-secondary text-[12px] font-semibold uppercase"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-on-surface-variant/40">/</span>
            <span className="text-on-surface font-semibold">Social Impact</span>
          </nav>
        </div>
      </section>

      {/* Editorial Hero */}
      <section className="w-full bg-canvas-primary pt-6 pb-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-container" />
                <span className="text-[12px] font-semibold uppercase tracking-wider text-primary">
                  Ethical Craft &amp; Purposeful Sourcing
                </span>
              </div>
              <h1 className="font-serif text-[36px] leading-[42px] lg:text-[56px] lg:leading-[64px] font-semibold tracking-[-0.02em] text-on-surface">
                Gifts That Give Back to the Hands That Make Them
              </h1>
              <p className="text-[16px] leading-[24px] text-on-surface-variant max-w-2xl">
                We believe corporate gifting can create lasting dignity. Every
                Memory Maker campaign actively channels production to rural
                artisan clusters, women-led stitching collectives, and
                eco-conscious paper mills across regional craft centers.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-end pt-4 lg:pt-0">
              <div className="p-4 bg-canvas-secondary rounded-xl flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <BadgeCheck className="w-7 h-7 text-primary shrink-0" />
                  <div>
                    <p className="text-[12px] font-semibold uppercase text-on-surface">
                      Audited Sourcing
                    </p>
                    <p className="text-[13px] text-text-secondary">
                      Direct-to-Guild Partnership Model
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold uppercase text-primary px-2 py-1 bg-pastel-warm-cream rounded">
                  2025 Tier 1
                </span>
              </div>
            </div>
          </div>

          {/* Key Impact Metrics Bar */}
          <div className="mt-10 bg-pastel-warm-cream/70 rounded-xl p-6 shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
              {IMPACT_METRICS.map((m) => (
                <div key={m.label} className="flex flex-col gap-1">
                  <span className="font-serif text-[34px] leading-[40px] text-primary font-bold tabular-nums">
                    {m.value}
                  </span>
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-on-surface">
                    {m.label}
                  </span>
                  <span className="text-[13px] leading-[20px] text-on-surface-variant">
                    {m.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars of Purposeful Craft */}
      <section className="w-full bg-canvas-secondary py-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <span className="text-[12px] font-semibold uppercase text-primary tracking-widest">
                Our Guiding Framework
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-medium text-on-surface mt-1">
                Four Pillars of Purposeful Craft
              </h2>
            </div>
            <p className="text-[14px] leading-[21px] text-text-secondary max-w-md">
              Corporate merchandise should never compromise dignity. Memory Maker
              collaborates as a creative bridge between enterprises and craft
              guilds, guaranteeing strict oversight at every tier.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMPACT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.code}
                  className="bg-canvas-primary rounded-xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <div
                      className={`w-12 h-12 rounded-lg ${pillar.bg} flex items-center justify-center ${pillar.textColor} mb-4`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[12px] font-semibold text-text-secondary uppercase">
                      {pillar.code}
                    </span>
                    <h3 className="text-[16px] font-semibold text-on-surface mt-1 mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-on-surface-variant">
                      {pillar.body}
                    </p>
                  </div>
                  <div className="mt-6 pt-3 flex items-center gap-2 text-text-secondary text-[12px] font-semibold border-t border-border-subtle">
                    <Award className={`w-4 h-4 ${pillar.textColor}`} />
                    <span>{pillar.footer}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet the Makers Documentary Showcase */}
      <section className="w-full bg-canvas-primary py-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="mb-10 max-w-2xl">
            <span className="text-[12px] font-semibold uppercase text-primary tracking-widest">
              Documentary Showcase
            </span>
            <h2 className="font-serif text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-medium text-on-surface mt-1">
              Meet the Makers Behind Your Gifts
            </h2>
            <p className="text-[14px] leading-[21px] text-on-surface-variant mt-2">
              A glimpse into the independent regional collectives and generational
              masters who handcraft, throw, stitch, and finish Memory Maker
              corporate gifting collections.
            </p>
          </div>

          {/* Story 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
            <div className="lg:col-span-7 relative">
              <div className="relative w-full h-[360px] sm:h-[440px] rounded-xl overflow-hidden bg-pastel-peach/30 shadow-md">
                <SiteImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHpj7fBWkjP_nYFdboFTG2BPc1osTM9u9zuPxHMiRnfV1DivPYG-z8POk4NgUR6Nk0__p_f_I84NA-LmXEpNENLvT50kaAjwnWP2ony5tJhXxGTxaX25fxdnSODjuxKHQT12OpX5xQeRyIYpUNdkZQPgxoqUZ-VB76QMcNL7fYeK3B6rtGCrTYZg41_1ZHJ58GqQGLfCP9YHw77MXWGrymZJVnSV7_FIloAen9-tY"
                  alt="Artisanal ceramic studio with hand-thrown matte glaze coffee mugs on wooden drying shelves"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
              <div className="absolute -bottom-5 right-6 hidden sm:flex items-center gap-2 bg-canvas-primary py-2.5 px-4 rounded-lg shadow-md">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-[12px] font-semibold text-on-surface">
                  Khurja Ceramic District • Uttar Pradesh
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-3 lg:pl-4">
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase">
                <span className="text-text-secondary">Artisan Chapter 01</span>
                <span className="text-text-secondary">•</span>
                <span className="text-primary">Stoneware Guild</span>
              </div>
              <h3 className="font-serif text-[28px] leading-[36px] font-medium text-on-surface">
                The Clay &amp; Glaze Collective
              </h3>
              <p className="text-[14px] leading-relaxed text-on-surface-variant">
                By shifting high-volume corporate drinkware contracts from
                mass-industrial imports to the Khurja craft cluster, Memory Maker
                guarantees 45 ceramicists reliable year-round work. Each piece
                features non-toxic food-safe feldspar glaze, hand-dipped rims, and
                bespoke company monogramming fired directly into the body.
              </p>
              <div className="bg-pastel-warm-cream/60 p-4 rounded-lg flex items-center justify-between mt-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase text-text-secondary block">
                    Community Impact
                  </span>
                  <span className="text-[15px] font-semibold text-on-surface">
                    45 Potters Sustained
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-semibold uppercase text-text-secondary block">
                    Average Tenure
                  </span>
                  <span className="text-[15px] font-semibold text-primary">
                    12+ Years Guild Member
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Story 2 (Reversed) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
            <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-3 lg:pr-4">
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase">
                <span className="text-text-secondary">Artisan Chapter 02</span>
                <span className="text-text-secondary">•</span>
                <span className="text-secondary">Textile Collective</span>
              </div>
              <h3 className="font-serif text-[28px] leading-[36px] font-medium text-on-surface">
                The Weavers of Bagru &amp; Natural Dyeing
              </h3>
              <p className="text-[14px] leading-relaxed text-on-surface-variant">
                Our corporate tote bags, tech pouches, and event swags are woven
                from 100% GOTS-certified organic cotton canvas. Colored with
                indigo, harda, and madder root extracts in communal dye tubs,
                these bags celebrate tactile textures while replacing single-use
                poly packaging for conferences worldwide.
              </p>
              <div className="bg-pastel-lavender/50 p-4 rounded-lg flex items-center justify-between mt-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase text-text-secondary block">
                    Artisan Leadership
                  </span>
                  <span className="text-[15px] font-semibold text-on-surface">
                    88% Women Artisans
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-semibold uppercase text-text-secondary block">
                    Dye Standard
                  </span>
                  <span className="text-[15px] font-semibold text-secondary">
                    Zero Synthetic Runoff
                  </span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2 relative">
              <div className="relative w-full h-[360px] sm:h-[440px] rounded-xl overflow-hidden bg-pastel-powder-blue/40 shadow-md">
                <SiteImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBu_DTuR-NoQScxJkdVSEFnlpuROrCOKROPO6ryxeS_jfclurIiw35hwB7fLtIQowYk_N1QVzCiWRKzEJBAOSh2SvQ39gktVWFCr2BmaHvQ7YHd_wp6ySRyDS_huTbJulA6b86blO7W4XqYcct_58FGu8j-shA_Bik8M33Omg1d-ZRkJeOINIfb9SwKo1SUAHLEHTT_q1msukyHcJfzi9Iezo7BgLpi0gD9xyXTJiI"
                  alt="Pastel canvas and organic cotton tote bags hanging against a clean studio wall"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
              <div className="absolute -bottom-5 left-6 hidden sm:flex items-center gap-2 bg-canvas-primary py-2.5 px-4 rounded-lg shadow-md">
                <Palette className="w-4 h-4 text-secondary" />
                <span className="text-[12px] font-semibold text-on-surface">
                  Bagru Handloom Cluster • Rajasthan
                </span>
              </div>
            </div>
          </div>

          {/* Story 3 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 relative">
              <div className="relative w-full h-[360px] sm:h-[440px] rounded-xl overflow-hidden bg-pastel-sage/30 shadow-md">
                <SiteImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDl_yfyg2PyeH6fxPWfpGd7-pf_oTo1xArLDGgZEiJcrb7TRtL2hPpW3217yHdiGjFCBEUXyz8GSzffifG79ox0OaxUHXv1fzQtOj2dL4DkunviZVcCDDePxr9SmnDumcdUJUzJnyu8azgZ1uHcnCZs5YMI8zhe8KcYdzYGkTWBztIwHSMnVL4W--Z0bulZu4Kn7I47LytDJj7Nh7zbQY5o7Kveb2X-na-Ym4UkbxE2Ims7oUpOHnos"
                  alt="Reclaimed timber and brass corporate recognition trophies"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
              <div className="absolute -bottom-5 right-6 hidden sm:flex items-center gap-2 bg-canvas-primary py-2.5 px-4 rounded-lg shadow-md">
                <Trees className="w-4 h-4 text-primary" />
                <span className="text-[12px] font-semibold text-on-surface">
                  Saharanpur Joinery Cluster • Uttar Pradesh
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-3 lg:pl-4">
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase">
                <span className="text-text-secondary">Artisan Chapter 03</span>
                <span className="text-text-secondary">•</span>
                <span className="text-primary">Sculptural Trophies</span>
              </div>
              <h3 className="font-serif text-[28px] leading-[36px] font-medium text-on-surface">
                Reclaimed Timber &amp; Bespoke Trophies
              </h3>
              <p className="text-[14px] leading-relaxed text-on-surface-variant">
                Rather than sourcing virgin acrylics or synthetic resins, Memory
                Maker awards utilize sustainably salvaged urban timber and
                deadwood orchards. Local turners shape geometric monoliths sealed
                solely with organic beeswax polish, individualized by laser
                typography.
              </p>
              <div className="bg-pastel-sage/50 p-4 rounded-lg flex items-center justify-between mt-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase text-text-secondary block">
                    Material Origin
                  </span>
                  <span className="text-[15px] font-semibold text-on-surface">
                    100% Upcycled Wood
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-semibold uppercase text-text-secondary block">
                    Zero Resins
                  </span>
                  <span className="text-[15px] font-semibold text-primary">
                    Beeswax Natural Finish
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Accountability & Sample ESG Certificate */}
      <section className="w-full bg-canvas-soft py-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="text-[12px] font-semibold uppercase text-primary tracking-widest">
                Enterprise Accountability
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-medium text-on-surface">
                Measurable Data for Your Annual ESG Disclosures
              </h2>
              <p className="text-[14px] leading-relaxed text-on-surface-variant">
                Procurement teams face rigorous sustainability reporting
                mandates. Every bulk order fulfilled through Memory Maker
                includes an auditable{' '}
                <strong>Impact Summary &amp; Digital Certificate</strong>{' '}
                detailing the precise social hours supported, raw material
                origins, and plastic packaging diverted.
              </p>
              <div className="flex flex-col gap-3 pt-1">
                {[
                  {
                    title: 'GRI & BRSR Compliant Documentation',
                    desc: 'Integrate verifiable craft hours directly into your company social equity and vendor diversity statements.',
                  },
                  {
                    title: 'Calculated Carbon & Plastic Offset',
                    desc: 'Specific metrics quantifying single-use plastic bags and petrochemical components eliminated by chosen pack styles.',
                  },
                  {
                    title: 'Custom Story Cards in Every Gift Box',
                    desc: 'Recipients scan an unbranded seed-paper card to discover the village cluster that shaped their specific keepsake.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-[15px] font-semibold text-on-surface">
                        {item.title}
                      </h4>
                      <p className="text-[13px] text-text-secondary">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificate Card */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-lg bg-canvas-primary rounded-xl p-6 shadow-md relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary-container via-primary to-secondary" />
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-border-subtle pt-1">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                    <span className="text-[12px] font-bold uppercase tracking-wider text-on-surface">
                      Memory Maker Impact Ledger
                    </span>
                  </div>
                  <span className="text-[12px] uppercase text-text-secondary font-mono">
                    CERT-2025-0842
                  </span>
                </div>

                <div className="mb-4">
                  <span className="text-[11px] font-semibold text-text-secondary uppercase">
                    Sample Order Allocation Profile
                  </span>
                  <h3 className="text-[16px] font-semibold text-on-surface mt-0.5">
                    Enterprise Annual Leadership Summit
                  </h3>
                  <p className="text-[14px] text-on-surface-variant">
                    500 Bespoke Stoneware &amp; Handloom Gift Suites
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="p-3 bg-pastel-warm-cream/50 rounded-lg">
                    <span className="text-[11px] font-semibold uppercase text-text-secondary">
                      Artisan Living Wage
                    </span>
                    <p className="font-serif text-[26px] text-primary mt-0.5 tabular-nums">
                      180 hrs
                    </p>
                    <span className="text-[12px] text-on-surface-variant">
                      Handloom weaving &amp; sewing
                    </span>
                  </div>
                  <div className="p-3 bg-pastel-sage/40 rounded-lg">
                    <span className="text-[11px] font-semibold uppercase text-text-secondary">
                      Plastic Diverted
                    </span>
                    <p className="font-serif text-[26px] text-primary mt-0.5 tabular-nums">
                      320 kg
                    </p>
                    <span className="text-[12px] text-on-surface-variant">
                      Through compostable sleeves
                    </span>
                  </div>
                </div>

                <div className="space-y-2 py-3 text-[13px] border-t border-border-subtle">
                  <div className="flex justify-between items-center text-on-surface">
                    <span className="text-text-secondary">
                      Primary Production Cluster
                    </span>
                    <span className="font-semibold">
                      Khurja Guild &amp; Bagru Weavers
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-on-surface">
                    <span className="text-text-secondary">Material Origin</span>
                    <span className="font-semibold">
                      GOTS Cotton + Local Clay
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-on-surface">
                    <span className="text-text-secondary">
                      Independent Wage Audit
                    </span>
                    <span className="text-primary font-semibold">
                      Tier 1 Certified (Passed)
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleDownloadSampleCsv}
                  className="mt-4 w-full p-3 bg-canvas-secondary hover:bg-pastel-warm-cream rounded-lg flex items-center justify-between text-on-surface transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-[12px] font-semibold">
                    <Download className="w-4 h-4 text-primary" />
                    <span>
                      {csvDownloaded
                        ? 'Sample ESG Ledger CSV Downloaded'
                        : 'Download Sample Raw CSV for ESG Audits'}
                    </span>
                  </div>
                  <span className="text-[12px] text-primary font-semibold">
                    {csvDownloaded ? 'Saved' : 'CSV'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Third-Party Standards */}
      <section className="w-full bg-canvas-primary py-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-[12px] font-semibold uppercase text-primary tracking-widest">
              Ethical Rigor
            </span>
            <h2 className="font-serif text-[28px] leading-[36px] font-medium text-on-surface mt-1">
              Third-Party Standards We Uphold
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STANDARDS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className="p-6 bg-canvas-secondary rounded-xl flex flex-col items-center text-center shadow-sm"
                >
                  <div
                    className={`w-14 h-14 rounded-full ${s.bg} flex items-center justify-center ${s.color} mb-3`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <h4 className="text-[16px] font-semibold text-on-surface">
                    {s.title}
                  </h4>
                  <p className="text-[13px] leading-relaxed text-text-secondary mt-1">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Collaborative Enquiry CTA */}
      <section className="w-full bg-canvas-secondary py-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="bg-primary text-on-primary rounded-xl p-8 lg:p-12 shadow-lg relative overflow-hidden">
            <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-primary-container/20 pointer-events-none" />
            <div className="max-w-3xl relative z-10">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-primary-fixed">
                Partner with Memory Maker
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-medium mt-1 mb-4 text-on-primary">
                Build Your Next Gifting Campaign with Purpose
              </h2>
              <p className="text-[16px] leading-relaxed text-primary-fixed max-w-2xl mb-6">
                Align your enterprise ESG goals with tactile, unforgettable
                merchandise. Whether you are assembling 100 executive packages
                or 10,000 conference welcome kits, let’s co-create items that
                share a story of human empowerment.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link
                  href="/request-a-quote?ref=Social+Impact+Gifting+Campaign"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-canvas-primary text-primary text-[13px] font-semibold py-3 px-6 rounded-lg shadow-sm hover:bg-canvas-secondary transition-colors"
                >
                  <span>Consult Our Impact Team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/digital-catalogue"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-transparent border border-on-primary/40 text-on-primary text-[13px] font-semibold py-3 px-6 rounded-lg hover:border-on-primary transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Request Ethical Gifting Guide</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
