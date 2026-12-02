'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Globe, Share2, ChevronDown } from 'lucide-react';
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
    <footer className="w-full bg-canvas-soft py-10 text-on-surface">
      <div className="max-w-[1360px] mx-auto px-6">
        {/* Desktop & Tablet Editorial Footer */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-5 gap-6 pb-10">
          <div className="flex flex-col gap-4 lg:col-span-2">
            <Image
              src="/memory-makers-logo.jpeg"
              alt="Memory Makers — Souvenirs for every Moment"
              width={1582}
              height={1600}
              sizes="96px"
              className="h-[96px] w-[96px] rounded-lg object-cover"
            />
            <p className="text-sm text-text-secondary max-w-sm leading-relaxed">
              Souvenirs, Events, and Social Work.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-on-surface mb-1">
              Product Categories
            </h3>
            <Link
              href="/souvenirs/corporate-gifting"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Gift Sets
            </Link>
            <Link
              href="/souvenirs/bags-and-accessories"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Bags &amp; Accessories
            </Link>
            <Link
              href="/souvenirs/drinkware"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Drinkware
            </Link>
            <Link
              href="/souvenirs/stationery-and-office"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Stationery &amp; Office
            </Link>
            <Link
              href="/souvenirs/awards-and-souvenirs"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Awards &amp; Souvenirs
            </Link>
            <Link
              href="/souvenirs/custom-merchandise"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Custom Merchandise
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-on-surface mb-1">
              Divisions &amp; Explore
            </h3>
            <Link
              href="/souvenirs"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Souvenirs
            </Link>
            <Link
              href="/events"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Events
            </Link>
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
              href="/social-work"
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Social Work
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
          <div className="mb-5 flex flex-col items-center text-center">
            <Image
              src="/memory-makers-logo.jpeg"
              alt="Memory Makers — Souvenirs for every Moment"
              width={1582}
              height={1600}
              sizes="88px"
              className="h-[88px] w-[88px] rounded-lg object-cover"
            />
            <p className="text-sm text-text-secondary max-w-xs mt-1.5">
              Souvenirs, Events, and Social Work.
            </p>
          </div>

          <details className="group border-b border-border-subtle">
            <summary className="flex justify-between items-center py-3 list-none cursor-pointer text-on-surface font-semibold text-sm">
              <span>Product Categories</span>
              <ChevronDown className="w-4 h-4 text-outline transition-transform group-open:rotate-180" />
            </summary>
            <div className="flex flex-col pb-3 pl-2 space-y-2 text-sm text-text-secondary">
              <Link href="/souvenirs/corporate-gifting">Gift Sets</Link>
              <Link href="/souvenirs/custom-merchandise">Custom Merchandise</Link>
              <Link href="/souvenirs/drinkware">Drinkware</Link>
              <Link href="/souvenirs/bags-and-accessories">Bags &amp; Accessories</Link>
              <Link href="/souvenirs/stationery-and-office">Stationery &amp; Office</Link>
              <Link href="/souvenirs/awards-and-souvenirs">Awards &amp; Souvenirs</Link>
            </div>
          </details>

          <details className="group border-b border-border-subtle">
            <summary className="flex justify-between items-center py-3 list-none cursor-pointer text-on-surface font-semibold text-sm">
              <span>Explore Atelier</span>
              <ChevronDown className="w-4 h-4 text-outline transition-transform group-open:rotate-180" />
            </summary>
            <div className="flex flex-col pb-3 pl-2 space-y-2 text-sm text-text-secondary">
              <Link href="/souvenirs">Souvenirs</Link>
              <Link href="/events">Events</Link>
              <Link href="/collections">Curated Collections</Link>
              <Link href="/our-work">Our Work</Link>
              <Link href="/social-work">Social Work</Link>
              <Link href="/about">About Memory Makers</Link>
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
              <p className="pt-1 text-xs">Contact details will be added when confirmed.</p>
            </div>
          </details>
        </div>

        <div className="pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-text-secondary text-sm">
          <span>© {new Date().getFullYear()} Memory Makers. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-on-surface transition-colors">
              About Memory Makers
            </Link>
            <Link href="/contact" className="hover:text-on-surface transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
