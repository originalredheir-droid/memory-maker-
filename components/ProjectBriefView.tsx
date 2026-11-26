'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  BadgeCheck,
  Timer,
  Box,
  Headphones,
  Globe,
  UserCheck,
  Users,
  Sparkles,
  Handshake,
  Package,
  UploadCloud,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Clock,
  Calendar,
  PhoneCall,
  MessageSquare,
  ChevronRight,
  Truck,
  Check,
  SlidersHorizontal,
  Layers,
  Zap,
  Mail,
} from 'lucide-react';
import { FAQS } from '@/lib/catalog-data';
import SiteImage from './SiteImage';

interface ProjectBriefViewProps {
  mode?: 'contact' | 'quote';
  initialRef?: string;
}

const OCCASIONS = [
  { key: 'onboarding', label: 'Employee Onboarding', icon: UserCheck },
  { key: 'leadership', label: 'Executive & Leadership Summit', icon: Users },
  { key: 'festive', label: 'Festive & Year-End', icon: Sparkles },
  {
    key: 'milestones',
    label: 'Client Appreciation & Milestones',
    icon: Handshake,
  },
  { key: 'delegate', label: 'Custom Delegate Packs', icon: Package },
  { key: 'other', label: 'Other Bespoke Concept', icon: Sparkles },
];

const QUANTITIES = [
  { value: '25-50', label: '25–50', sub: 'Boutique' },
  { value: '50-150', label: '50–150', sub: 'Leadership' },
  { value: '150-500', label: '150–500', sub: 'Division' },
  { value: '500-1500', label: '500–1.5k', sub: 'Enterprise' },
  { value: '1500+', label: '1,500+', sub: 'Global Run' },
];

const CRAFT_CATEGORIES = [
  {
    value: 'drinkware',
    title: 'Drinkware & Ceramics',
    sub: 'Vacuum tumblers, fired mugs',
    bg: 'bg-pastel-butter-yellow',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD3WLEKsi5mt41zZZa-fWCFEpGC-vCayyYVRsaBlxSYCCW9JenpcSkaJTrz_q014bvnoGqnbqPBdRkW8u_EoF2QgSk_TYXnREtDGVTO6LpvixhtM541suRNId_oFV4uAjCPS0WKGubdCvML6uoE1Q290nock4C-zRPEIkqY1vbu51i5J07F2zzHZkn5mUCseODZmnWtpXpEM1YFuNVmEmvRooTN3SI2ryCITHXz8xNHrLEr9UBG67AU',
  },
  {
    value: 'bags',
    title: 'Bags & Duffels',
    sub: 'Heavy canvas, veg-tan trim',
    bg: 'bg-pastel-powder-blue',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCkOqstpavYLNeKS41qkm1VaZKxtCQrINthDhKu1xAQP20Mc_zAwyj7wWzCMhMm1qdPJaasZ0pz9wHL2KtEcdDb_X_bwIvoUaacC95aKF4ExFc2Vr-GXxuhkwONtY_6j530j7l7GTSMnVa_2b_QyZnRWVGPy8pXKL7yajxw3_3IXzx95T-ym-4icXx96ChVMEctg3Wu07d7aFYcR_0gfyb6aIy5Cy6Yjk5fIgiUKCXB6xpysYD0-a5x',
  },
  {
    value: 'stationery',
    title: 'Stationery & Pens',
    sub: 'Fine folios, brass rollerballs',
    bg: 'bg-pastel-warm-cream',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBWg0DX-_ccCIBjn68Plb4TryJZcSF7VdUPQy-oZ02PrY6SBs9a0BcyRstqHPjsh8zQtACJR70EuSdnRzSMowzargxRStHZ08K6LgqjUFo3WNDqzG3girS6B7Fk-VyNnZjIWIJMUl033_m7VoIKPlF3TTb9uR6n-KynUpc8yWG8CDiPxtzcGTrwy61hywNmcvwRuTQYPD9MNMs8LFdSMZD2XFwEzQP5ior4dM9eXtbBKkYb_-NU2bGK',
  },
  {
    value: 'awards',
    title: 'Awards & Souvenirs',
    sub: 'Cast metal, walnut plaques',
    bg: 'bg-pastel-sage',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBRsjRjfNXoyT6DIp5-opqgKVYQ3lHlCBvNX1KhQzzj4B5CzOBimfT0Tk5-mWYdWxy36tlCqszBqPZrz8jtCVm734uPxHCH_amo8xiJTjTnnizpPb-7tW_cZX7tbqjlxqY4NPjFfg5g2MmtA7xEyLdpX1LZIMM8Bl9KF30xYpWPRAf2TVBrRL8qvecsjTC2k6ZQpP5Z2pnVoswTYZlntTAUvMrV86s-5lhOngi7ny8JghYAYmNTZiGF',
  },
];

function FaqIcon({ name }: { name: string }) {
  switch (name) {
    case 'sliders':
      return <SlidersHorizontal className="w-5 h-5 text-primary" />;
    case 'layers':
      return <Layers className="w-5 h-5 text-primary" />;
    case 'zap':
      return <Zap className="w-5 h-5 text-primary" />;
    case 'box':
      return <Box className="w-5 h-5 text-primary" />;
    case 'mail':
      return <Mail className="w-5 h-5 text-primary" />;
    default:
      return <ShieldCheck className="w-5 h-5 text-primary" />;
  }
}

export default function ProjectBriefView({
  mode = 'contact',
  initialRef = '',
}: ProjectBriefViewProps) {
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([
    'leadership',
  ]);
  const [quantity, setQuantity] = useState('50-150');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    'drinkware',
    'bags',
  ]);
  const [budget, setBudget] = useState('50-100');
  const [inHandDate, setInHandDate] = useState('');
  const [vision, setVision] = useState(
    initialRef ? `Reference interest: ${initialRef}. ` : ''
  );
  const [attachedFileName, setAttachedFileName] = useState('');
  const [contactName, setContactName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [trunkRequested, setTrunkRequested] = useState(false);

  const toggleOccasion = (key: string) => {
    setSelectedOccasions((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const toggleCategory = (val: string) => {
    setSelectedCategories((prev) =>
      prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !companyName.trim() || !workEmail.trim()) return;
    setSubmitted(true);
  };

  const pageLabel =
    mode === 'quote' ? 'Request a Quote' : 'Contact & Project Advisory';

  return (
    <div className="flex flex-col w-full">
      {/* Top Status & Breadcrumb Bar */}
      <div className="w-full bg-surface-container-low py-2">
        <div className="max-w-[1360px] mx-auto px-6 flex items-center justify-between">
          <nav className="flex items-center gap-2 text-[13px] font-medium text-text-secondary">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-outline-variant">/</span>
            <span className="text-on-surface font-semibold">{pageLabel}</span>
          </nav>
          <div className="hidden sm:flex items-center gap-2 text-text-secondary text-[12px] font-semibold">
            <span className="flex items-center gap-1.5 text-primary">
              <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse" />
              Concierge Desk Live
            </span>
            <span className="text-outline-variant">•</span>
            <span>
              Avg. Response Time: <strong>38 mins</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Editorial Page Header */}
      <section className="w-full bg-surface py-10 relative overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high mb-3">
              <BadgeCheck className="w-4 h-4 text-primary" />
              <span className="text-[12px] font-semibold uppercase tracking-widest text-on-surface-variant">
                {mode === 'quote'
                  ? 'Custom Quote & 3D Mockup Brief'
                  : 'Enterprise Advisory & Showroom Consultations'}
              </span>
            </div>
            <h1 className="font-serif text-[36px] leading-[42px] lg:text-[56px] lg:leading-[64px] font-semibold tracking-[-0.02em] text-on-surface mb-4">
              Let’s Craft Something{' '}
              <span className="italic font-normal text-primary">
                Unforgettable
              </span>{' '}
              Together
            </h1>
            <p className="text-[16px] leading-relaxed text-text-secondary max-w-3xl">
              Whether you need a custom-curated onboarding suite for 50
              executives, 2,000 summit welcome bags, or bespoke artisan
              trophies, our gifting consultants and industrial designers will
              bring your vision into reality.
            </p>
          </div>

          {/* Trust Badges Strip */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 bg-canvas-secondary rounded-xl p-4 shadow-sm">
            {[
              {
                title: '4-Hour Response',
                sub: 'Rapid enterprise turnaround',
                icon: Timer,
              },
              {
                title: 'Free 3D CAD Mockup',
                sub: 'Delivered within 24 hours',
                icon: Box,
              },
              {
                title: 'Dedicated Concierge',
                sub: 'Direct artisan account lead',
                icon: Headphones,
              },
              {
                title: 'Multi-Node Dispatch',
                sub: 'Worldwide white-glove transit',
                icon: Globe,
              },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="flex items-center gap-2.5">
                  <Icon className="w-5 h-5 text-primary shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[15px] font-semibold text-on-surface">
                      {b.title}
                    </span>
                    <span className="text-[12px] text-text-secondary">
                      {b.sub}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Split Form & Concierge Sidebar */}
      <section className="w-full bg-canvas-soft py-12" id="brief-form">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left 7 Cols: Comprehensive Brief Form */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="bg-canvas-primary rounded-xl p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 bg-surface-container-low p-4 rounded-lg">
                  <div>
                    <span className="text-[12px] font-semibold text-primary uppercase tracking-widest">
                      Custom Merchandise &amp; Hampers
                    </span>
                    <h2 className="font-serif text-[26px] leading-[34px] text-on-surface">
                      Start Your Project Brief
                    </h2>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-pastel-peach text-on-surface text-[12px] font-semibold self-start sm:self-center">
                    Brief &amp; Requirements
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* 1. Gifting Occasion */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[15px] font-semibold text-on-surface">
                        1. Gifting Occasion &amp; Objective{' '}
                        <span className="text-primary">*</span>
                      </span>
                      <span className="text-[12px] text-text-secondary">
                        Select all that apply
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {OCCASIONS.map((occ) => {
                        const Icon = occ.icon;
                        const active = selectedOccasions.includes(occ.key);
                        return (
                          <button
                            key={occ.key}
                            type="button"
                            onClick={() => toggleOccasion(occ.key)}
                            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
                              active
                                ? 'bg-secondary text-on-secondary shadow-sm'
                                : 'bg-canvas-soft text-on-surface hover:bg-pastel-warm-cream'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                            <span>{occ.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Estimated Volume */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[15px] font-semibold text-on-surface">
                      2. Estimated Volume / Quantity{' '}
                      <span className="text-primary">*</span>
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
                      {QUANTITIES.map((q) => {
                        const active = quantity === q.value;
                        return (
                          <button
                            key={q.value}
                            type="button"
                            onClick={() => setQuantity(q.value)}
                            className={`p-3 text-center rounded-lg transition-all cursor-pointer ${
                              active
                                ? 'bg-primary-container text-on-primary shadow-sm'
                                : 'bg-surface-container-low text-on-surface hover:bg-pastel-warm-cream'
                            }`}
                          >
                            <div className="text-[15px] font-semibold tabular-nums">
                              {q.label}
                            </div>
                            <div className="text-[11px] opacity-80">
                              {q.sub}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Craft Categories */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[15px] font-semibold text-on-surface">
                        3. Craft Categories of Interest{' '}
                        <span className="text-primary">*</span>
                      </span>
                      <span className="text-[12px] text-text-secondary">
                        Choose one or multiple
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-1">
                      {CRAFT_CATEGORIES.map((cat) => {
                        const active = selectedCategories.includes(cat.value);
                        return (
                          <button
                            key={cat.value}
                            type="button"
                            onClick={() => toggleCategory(cat.value)}
                            className={`text-left rounded-xl overflow-hidden p-2 transition-all cursor-pointer ${
                              active
                                ? 'bg-surface-container-highest ring-1 ring-primary'
                                : 'bg-surface-container-low hover:bg-canvas-soft'
                            }`}
                          >
                            <div
                              className={`relative h-24 rounded-lg overflow-hidden ${cat.bg} mb-2`}
                            >
                              <SiteImage
                                src={cat.image}
                                alt={cat.title}
                                sizes="200px"
                              />
                            </div>
                            <span className="text-[13px] font-semibold text-on-surface block">
                              {cat.title}
                            </span>
                            <span className="text-[11px] text-text-secondary block">
                              {cat.sub}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 4 & 5. Budget & In-Hand Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[15px] font-semibold text-on-surface">
                        4. Target Budget Per Unit / Hamper{' '}
                        <span className="text-primary">*</span>
                      </label>
                      <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-lg bg-canvas-soft text-on-surface text-[14px] focus:bg-canvas-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      >
                        <option value="under50">Under $50 / recipient</option>
                        <option value="50-100">$50 – $100 / recipient</option>
                        <option value="100-200">
                          $100 – $200 / recipient (Recommended for Executive)
                        </option>
                        <option value="200plus">
                          $200+ / Heirloom Bespoke
                        </option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[15px] font-semibold text-on-surface">
                        5. Required In-Hand Date{' '}
                        <span className="text-primary">*</span>
                      </label>
                      <input
                        type="date"
                        value={inHandDate}
                        onChange={(e) => setInHandDate(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-lg bg-canvas-soft text-on-surface text-[14px] focus:bg-canvas-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      <span className="text-[11px] text-text-secondary">
                        Standard lead is 14–21 business days. Express 7-day rush
                        available.
                      </span>
                    </div>
                  </div>

                  {/* 6. Vision */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[15px] font-semibold text-on-surface">
                      6. Project Vision &amp; Customisation Details
                    </label>
                    <textarea
                      rows={3}
                      value={vision}
                      onChange={(e) => setVision(e.target.value)}
                      placeholder="Tell us about your brand ethos, event theme, packaging preferences (e.g. linen pull-out boxes, debossed logo), or specific recipient archetypes..."
                      className="w-full px-3 py-2.5 rounded-lg bg-canvas-soft text-on-surface text-[14px] placeholder:text-text-secondary focus:bg-canvas-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                    />
                  </div>

                  {/* 7. File Upload Dropzone */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[15px] font-semibold text-on-surface">
                        7. Upload Brand Assets or RFQ Deck
                      </span>
                      <span className="text-[12px] text-text-secondary">
                        Optional
                      </span>
                    </div>
                    <label className="bg-surface-container-low rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-surface-container transition-colors">
                      <input
                        type="file"
                        accept=".ai,.eps,.pdf,.zip,.svg,.png"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setAttachedFileName(file.name);
                        }}
                      />
                      <div className="w-12 h-12 rounded-full bg-pastel-peach flex items-center justify-center text-primary mb-2">
                        <UploadCloud className="w-6 h-6" />
                      </div>
                      <span className="text-[15px] font-semibold text-on-surface">
                        {attachedFileName
                          ? `Attached: ${attachedFileName}`
                          : 'Select artwork, vector logo, or formal RFQ'}
                      </span>
                      <span className="text-[12px] text-text-secondary mt-1">
                        Accepts .AI, .EPS, .PDF, .SVG, .PNG up to 25MB
                      </span>
                    </label>
                  </div>

                  {/* 8. Contact Info */}
                  <div className="flex flex-col gap-3 pt-1">
                    <span className="text-[15px] font-semibold text-on-surface">
                      8. Enterprise Procurement Contact
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Full Name & Title *"
                        className="px-3 py-2.5 rounded-lg bg-canvas-soft text-on-surface text-[14px] placeholder:text-text-secondary focus:bg-canvas-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      <input
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Company / Organization Name *"
                        className="px-3 py-2.5 rounded-lg bg-canvas-soft text-on-surface text-[14px] placeholder:text-text-secondary focus:bg-canvas-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      <input
                        type="email"
                        required
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        placeholder="Corporate Work Email *"
                        className="px-3 py-2.5 rounded-lg bg-canvas-soft text-on-surface text-[14px] placeholder:text-text-secondary focus:bg-canvas-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Direct Phone or WhatsApp *"
                        className="px-3 py-2.5 rounded-lg bg-canvas-soft text-on-surface text-[14px] placeholder:text-text-secondary focus:bg-canvas-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <select
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        className="px-3 py-2.5 rounded-lg bg-canvas-soft text-on-surface text-[14px] focus:bg-canvas-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      >
                        <option value="">Primary Dispatch Destination</option>
                        <option value="us">
                          United States / North America Hub
                        </option>
                        <option value="uk">
                          United Kingdom &amp; London Direct
                        </option>
                        <option value="eu">European Union Multi-Node</option>
                        <option value="sg">
                          Singapore / APAC Regional Hub
                        </option>
                        <option value="global">
                          Worldwide Multi-Drop to Individual Homes
                        </option>
                      </select>
                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-container-low text-text-secondary text-[12px] font-semibold">
                        <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                        <span>NDAs countersigned upon brief ingestion.</span>
                      </div>
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="flex flex-col gap-2 pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-lg bg-primary-container text-on-primary text-[15px] font-semibold hover:bg-primary transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                    >
                      <span>Request Curated Proposal &amp; 3D Mockup</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <div className="flex flex-wrap items-center justify-center gap-4 text-center text-[12px] font-semibold text-text-secondary mt-1">
                      <span>✓ 100% Complimentary Advisory</span>
                      <span>•</span>
                      <span>✓ Strict Corporate Privacy</span>
                      <span>•</span>
                      <span>✓ No Minimum Commitment</span>
                    </div>
                  </div>
                </form>

                {submitted && (
                  <div className="mt-6 p-4 rounded-xl bg-pastel-sage text-on-surface flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[15px] font-semibold block">
                        Brief Received Successfully for {companyName}!
                      </span>
                      <p className="text-[13px] mt-1">
                        An Enterprise Gifting Director has been assigned to your{' '}
                        <strong>{quantity}</strong> unit scope. Your interactive
                        deck and initial CAD preview will be prepared for{' '}
                        {workEmail} within 4 business hours.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right 5 Cols: Showroom, Concierge, Sample Trunk, Multi-Drop */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Physical Showroom Card */}
              <div className="bg-canvas-primary rounded-xl overflow-hidden shadow-sm flex flex-col">
                <div className="relative h-48 bg-pastel-peach overflow-hidden">
                  <SiteImage
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtRn4xuQhP66WaUnWhw93vnikLT8qsUIMYOfptzmhDGA3CNscwKDgRrPKf-DgD8uCGHkgpdze6mCOmFa1ymzMrjDTf3cmhwIPGburqjwLlsQCsyjhRPq3oQ54LiuNMfqywlM7e34zyRvFU4X3lzkpXTU4ueLYiEK84VwlIIxhL7fH3bDZKOeGLEgHwTP5ee1D8jg3dJrcNRm2iiQel0-V_aQq-KHpy3-JbPyDe7gQ"
                    alt="Memory Maker gifting showroom with luxury packaging boxes and ceramic mugs"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute top-3 right-3 bg-canvas-primary/90 backdrop-blur px-2.5 py-1 rounded-full text-on-surface text-[12px] font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-primary" />{' '}
                    Showroom Open
                  </div>
                </div>
                <div className="p-5 flex flex-col gap-2">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-primary">
                    In-Person Experience
                  </span>
                  <h3 className="font-serif text-[24px] leading-[32px] text-on-surface">
                    The Showroom &amp; Material Library
                  </h3>
                  <p className="text-[14px] text-text-secondary">
                    Experience tactile debossing, inspect vegan leather finishes,
                    and test thermal retention in our dedicated design gallery.
                  </p>
                  <div className="mt-2 bg-surface-container-low rounded-lg p-3 flex flex-col gap-1.5 text-[13px] text-on-surface">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>
                        [Showroom Address Placeholder, City, Country]
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-text-secondary text-[12px] font-semibold mt-0.5">
                      <Clock className="w-4 h-4" />
                      <span>
                        Mon – Fri: 9:30 AM – 6:30 PM (Private Appointments)
                      </span>
                    </div>
                  </div>
                  <Link
                    href="/about#showroom-booking"
                    className="mt-2 w-full py-2.5 px-4 rounded-lg bg-surface-container-high text-on-surface text-[13px] font-semibold hover:bg-pastel-warm-cream transition-colors flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Schedule Private Showroom Walkthrough</span>
                  </Link>
                </div>
              </div>

              {/* Direct Gifting Concierge */}
              <div className="bg-canvas-primary rounded-xl p-5 shadow-sm flex flex-col gap-3">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-secondary">
                  Priority Communications
                </span>
                <h3 className="text-[17px] font-semibold text-on-surface">
                  Direct Gifting Concierge
                </h3>
                <div className="flex flex-col gap-2.5">
                  <a
                    href="tel:+10000000000"
                    className="p-3 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-pastel-powder-blue flex items-center justify-center text-primary">
                        <PhoneCall className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-[14px] font-semibold text-on-surface">
                          +1 (000) 000-0000
                        </div>
                        <div className="text-[12px] text-text-secondary">
                          Enterprise Desk (Mon–Fri, 9am–6pm)
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-text-secondary group-hover:text-primary transition-colors" />
                  </a>

                  <a
                    href="mailto:hello@memorymaker.solution"
                    className="p-3 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-pastel-sage flex items-center justify-center text-on-surface">
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-[14px] font-semibold text-on-surface">
                          hello@memorymaker.solution
                        </div>
                        <div className="text-[12px] text-text-secondary">
                          Direct Curation &amp; Urgent Summit Briefs
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-text-secondary group-hover:text-primary transition-colors" />
                  </a>
                </div>
              </div>

              {/* Executive Sample Trunk */}
              <div className="bg-pastel-warm-cream rounded-xl p-5 shadow-sm">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-primary">
                  Touch &amp; Feel
                </span>
                <h4 className="font-serif text-[21px] text-on-surface mt-1 mb-2">
                  Request the Executive Sample Trunk
                </h4>
                <p className="text-[13px] leading-relaxed text-text-secondary">
                  Need your executive committee to evaluate materials first? We
                  courier a physical box featuring ceramic finishes, material
                  swatches, and debossed ribbon palettes directly to your
                  boardroom.
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => setTrunkRequested(true)}
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-on-primary bg-primary px-4 py-2 rounded-lg hover:bg-primary-container transition-colors shadow-sm cursor-pointer"
                  >
                    <span>
                      {trunkRequested
                        ? 'Sample Trunk Added to Brief'
                        : 'Include Boardroom Sample Trunk'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Global Residential Drop-Shipping */}
              <div className="bg-canvas-primary rounded-xl p-5 shadow-sm flex flex-col gap-2">
                <div className="flex items-center gap-2 text-on-surface">
                  <Truck className="w-5 h-5 text-primary" />
                  <h4 className="text-[16px] font-semibold">
                    Global Residential Drop-Shipping
                  </h4>
                </div>
                <p className="text-[13px] leading-relaxed text-text-secondary">
                  Managing remote employees or international clients? We
                  individually pack, hand-address, clear customs, and drop-ship
                  directly to over 110 countries with zero tariff surprises for
                  recipients.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1 text-[12px] font-semibold text-text-secondary">
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-primary" /> Carbon
                    Neutral
                  </span>
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-primary" /> Live Tracking
                  </span>
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-primary" /> Custom
                    Inserts
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Ways to Curate With Us */}
      <section className="w-full bg-surface py-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10">
            <span className="text-[12px] font-semibold uppercase tracking-widest text-primary mb-1">
              Tailored Collaboration
            </span>
            <h2 className="font-serif text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-medium text-on-surface">
              Three Ways to Curate with Us
            </h2>
            <p className="text-[14px] text-text-secondary mt-2">
              From high-definition digital workshops to boardroom sampling
              trunks, our process adapts smoothly to your executive workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                bg: 'bg-pastel-powder-blue',
                title: 'Virtual Video Curation',
                body: 'A 30-minute private video session featuring our high-resolution macro camera. Inspect debossed foils, stitch textures, and laser markings in real-time.',
                cta: 'Book Video Session',
                href: '#brief-form',
              },
              {
                num: '02',
                bg: 'bg-pastel-butter-yellow',
                title: 'Physical Boardroom Trunk',
                body: 'We courier a curated box containing 8–12 material samples, color chips, and sample merchandise directly to your executive suite for committee sign-off.',
                cta: 'Order Sampler Kit',
                href: '#brief-form',
              },
              {
                num: '03',
                bg: 'bg-pastel-sage',
                title: 'Private Showroom Session',
                body: 'Visit our physical showroom in person. Work alongside our industrial designers to match custom Pantone glazes, archival papers, and box prototypes.',
                cta: 'Reserve Showroom Visit',
                href: '/about#showroom-booking',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="bg-canvas-secondary rounded-xl p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-full ${item.bg} flex items-center justify-center text-primary font-serif text-[22px] mb-3`}
                  >
                    {item.num}
                  </div>
                  <h3 className="font-serif text-[21px] text-on-surface mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-text-secondary mb-4">
                    {item.body}
                  </p>
                </div>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 text-primary text-[13px] font-semibold hover:underline"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise FAQ Section */}
      <section className="w-full bg-canvas-soft py-12">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-widest text-primary">
                Knowledge &amp; Guidelines
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] leading-[36px] lg:leading-[44px] font-medium text-on-surface mt-1">
                Frequently Asked Enterprise Questions
              </h2>
            </div>
            <p className="text-[14px] text-text-secondary max-w-md mt-2 md:mt-0">
              Everything your procurement, legal, and brand governance teams
              need to know about partnering with Memory Maker.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FAQS.map((faq) => (
              <div
                key={faq.question}
                className="bg-canvas-primary rounded-xl p-5 shadow-sm flex flex-col gap-2"
              >
                <div className="flex items-center gap-2.5">
                  <FaqIcon name={faq.icon} />
                  <h3 className="text-[15px] font-semibold text-on-surface">
                    {faq.question}
                  </h3>
                </div>
                <p className="text-[14px] leading-relaxed text-text-secondary">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Reassurance Banner */}
      <section className="w-full bg-surface-container py-8">
        <div className="max-w-[1360px] mx-auto px-6 text-center">
          <span className="text-[12px] font-semibold uppercase tracking-widest text-text-secondary block mb-4">
            Trusted by Enterprise Brand Custodians &amp; People Teams Globally
          </span>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-75">
            {[
              '[CLIENT LOGO 01]',
              '[CLIENT LOGO 02]',
              '[CLIENT LOGO 03]',
              '[CLIENT LOGO 04]',
            ].map((client) => (
              <span
                key={client}
                className="font-serif text-on-surface-variant tracking-widest text-[16px]"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
