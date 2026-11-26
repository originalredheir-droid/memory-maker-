'use client';

import Link from 'next/link';
import { Globe, Share2, Mail, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FooterShell() {
  const [copiedNotice, setCopiedNotice] = useState(false);

  const handleShare = async () => {
    try {
      if (typeof window !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopiedNotice(true);
        setTimeout(() => setCopiedNotice(false), 2500);
      }
    } catch {
      setCopiedNotice(false);
    }
  };

  return (
    <footer className="w-full bg-canvas-soft text-on-surface py-10 pb-24 lg:pb-10">
      <div className="max-w-[1360px] mx-auto px-6">
        {/* Desktop & Tablet Editorial Footer */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-5 gap-6 pb-10">
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="font-serif text-[26px] leading-[34px] font-medium text-on-surface">
              [MEMORY MAKER LOGO]
            </div>
            <p className="text-sm text-text-secondary max-w-sm leading-relaxed">
              Curated corporate gifting, customised merchandise, and tactile souvenirs crafted to leave a lasting impression.
            </p>
            <div className="flex flex-col gap-1 pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-on-surface">
                Showroom Location
              </span>
              <span className="text-sm text-text-secondary">
                [Showroom Address Placeholder, City, Country]
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-on-surface">
                Contact Details
              </span>
              <span className="text-sm text-text-secondary">
                hello@memorymaker.solution · +1 (000) 000-0000
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-on-surface mb-1">
              Product Categories
            </h3>
            <Link
              href="/corporate-gifting"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Corporate Gifting
            </Link>
            <Link
              href="/bags-and-accessories"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Bags &amp; Accessories
            </Link>
            <Link
              href="/drinkware"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Drinkware
            </Link>
            <Link
              href="/stationery-and-office"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Stationery &amp; Office
            </Link>
            <Link
              href="/awards-and-souvenirs"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Awards &amp; Souvenirs
            </Link>
            <Link
              href="/custom-merchandise"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Custom Merchandise
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-on-surface mb-1">
              Explore
            </h3>
            <Link
              href="/collections"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Collections
            </Link>
            <Link
              href="/our-work"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Our Work
            </Link>
            <Link
              href="/social-impact"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Social Impact
            </Link>
            <Link
              href="/about"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              About
            </Link>
            <Link
              href="/digital-catalogue"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Digital Catalogue
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-on-surface mb-1">
              Connect
            </h3>
            <Link
              href="/contact"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Contact Us
            </Link>
            <Link
              href="/request-a-quote"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Request a Quote
            </Link>
            <div className="flex items-center gap-4 pt-2">
              <Link
                href="/"
                aria-label="Website"
                className="text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <Globe className="w-5 h-5" />
              </Link>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Copy Page Link"
                className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                <Share2 className="w-5 h-5" />
              </button>
              <a
                href="mailto:hello@memorymaker.solution"
                aria-label="Email"
                className="text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
            {copiedNotice && (
              <span className="text-xs font-medium text-primary">
                Link copied to clipboard
              </span>
            )}
          </div>
        </div>

        {/* Mobile Collapsible Footer */}
        <div className="md:hidden space-y-2 pb-6">
          <div className="flex flex-col items-center text-center mb-5">
            <span className="font-serif text-xl font-semibold tracking-wider text-on-surface uppercase">
              [MEMORY MAKER LOGO]
            </span>
            <p className="text-sm text-text-secondary max-w-xs mt-1.5">
              Curated corporate gifting, customised merchandise, and tactile souvenirs crafted to leave a lasting impression.
            </p>
          </div>

          <details className="group border-b border-border-subtle">
            <summary className="flex justify-between items-center py-3 list-none cursor-pointer text-on-surface font-semibold text-sm">
              <span>Product Categories</span>
              <ChevronDown className="w-4 h-4 text-outline transition-transform group-open:rotate-180" />
            </summary>
            <div className="flex flex-col pb-3 pl-2 space-y-2 text-sm text-text-secondary">
              <Link href="/corporate-gifting">Corporate Gifting</Link>
              <Link href="/custom-merchandise">Custom Merchandise</Link>
              <Link href="/drinkware">Drinkware</Link>
              <Link href="/bags-and-accessories">Bags &amp; Accessories</Link>
              <Link href="/stationery-and-office">Stationery &amp; Office</Link>
              <Link href="/awards-and-souvenirs">Awards &amp; Souvenirs</Link>
            </div>
          </details>

          <details className="group border-b border-border-subtle">
            <summary className="flex justify-between items-center py-3 list-none cursor-pointer text-on-surface font-semibold text-sm">
              <span>Explore Atelier</span>
              <ChevronDown className="w-4 h-4 text-outline transition-transform group-open:rotate-180" />
            </summary>
            <div className="flex flex-col pb-3 pl-2 space-y-2 text-sm text-text-secondary">
              <Link href="/collections">Curated Collections</Link>
              <Link href="/our-work">Our Work</Link>
              <Link href="/social-impact">Social Impact</Link>
              <Link href="/about">About &amp; Showroom</Link>
              <Link href="/digital-catalogue">Digital Catalogue</Link>
            </div>
          </details>

          <details className="group border-b border-border-subtle">
            <summary className="flex justify-between items-center py-3 list-none cursor-pointer text-on-surface font-semibold text-sm">
              <span>Showroom &amp; Connect</span>
              <ChevronDown className="w-4 h-4 text-outline transition-transform group-open:rotate-180" />
            </summary>
            <div className="flex flex-col pb-3 pl-2 space-y-2 text-sm text-text-secondary">
              <Link href="/contact">Contact Us</Link>
              <Link href="/request-a-quote">Request a Quote</Link>
              <p className="pt-1 text-xs">[Showroom Address Placeholder, City, Country]</p>
              <p className="text-xs">hello@memorymaker.solution · +1 (000) 000-0000</p>
            </div>
          </details>
        </div>

        <div className="pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-text-secondary text-sm">
          <span>© 2025 Memory Maker (memorymaker.solution). All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-on-surface transition-colors">
              Sustainability Commitment
            </Link>
            <Link href="/contact" className="hover:text-on-surface transition-colors">
              Terms &amp; Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
