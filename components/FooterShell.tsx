'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, Globe, Instagram, Share2 } from 'lucide-react';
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
    <footer className="w-full bg-primary py-10 text-inverse-on-surface">
      <div className="max-w-[1360px] mx-auto px-6">
        {/* Desktop & Tablet Editorial Footer */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-5 gap-6 pb-10">
          <div className="flex flex-col gap-4 lg:col-span-2">
            <Image
              src="/images/brand/memory-makers-logo.jpeg"
              alt="Memory Makers — Souvenirs for every Moment"
              width={1582}
              height={1600}
              sizes="96px"
              className="h-[96px] w-[96px] rounded-lg object-cover"
            />
            <p className="max-w-sm text-sm leading-relaxed text-primary-fixed">
              Souvenirs, Events, and Social Work.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-secondary-fixed-dim">
              Product Categories
            </h3>
            <Link
              href="/souvenirs/gifts-and-souvenirs-sets"
              className="text-sm text-primary-fixed transition-colors hover:text-inverse-on-surface"
            >
              Gifts and Souvenirs Sets
            </Link>
            <Link
              href="/souvenirs/bags-and-accessories"
              className="text-sm text-primary-fixed transition-colors hover:text-inverse-on-surface"
            >
              Bags &amp; Accessories
            </Link>
            <Link
              href="/souvenirs/stationery-and-office"
              className="text-sm text-primary-fixed transition-colors hover:text-inverse-on-surface"
            >
              Stationery &amp; Office
            </Link>
            <Link
              href="/souvenirs/custom-merchandise"
              className="text-sm text-primary-fixed transition-colors hover:text-inverse-on-surface"
            >
              Custom Merchandise
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-secondary-fixed-dim">
              Divisions &amp; Explore
            </h3>
            <Link
              href="/souvenirs"
              className="text-sm text-primary-fixed transition-colors hover:text-inverse-on-surface"
            >
              Souvenirs
            </Link>
            <Link
              href="/events"
              className="text-sm text-primary-fixed transition-colors hover:text-inverse-on-surface"
            >
              Events
            </Link>
            <Link
              href="/collections"
              className="text-sm text-primary-fixed transition-colors hover:text-inverse-on-surface"
            >
              Collections
            </Link>
            <Link
              href="/our-work"
              className="text-sm text-primary-fixed transition-colors hover:text-inverse-on-surface"
            >
              Our Work
            </Link>
            <Link
              href="/social-work"
              className="text-sm text-primary-fixed transition-colors hover:text-inverse-on-surface"
            >
              Social Work
            </Link>
            <Link
              href="/about"
              className="text-sm text-primary-fixed transition-colors hover:text-inverse-on-surface"
            >
              About
            </Link>
            <Link
              href="/digital-catalogue"
              className="text-sm text-primary-fixed transition-colors hover:text-inverse-on-surface"
            >
              Digital Catalogue
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-secondary-fixed-dim">
              Connect
            </h3>
            <Link
              href="/contact"
              className="text-sm text-primary-fixed transition-colors hover:text-inverse-on-surface"
            >
              Contact Us
            </Link>
            <Link
              href="/request-a-quote"
              className="text-sm text-primary-fixed transition-colors hover:text-inverse-on-surface"
            >
              Request a Quote
            </Link>
            <div className="flex items-center gap-4 pt-2">
              <Link
                href="/"
                aria-label="Website"
                className="text-primary-fixed hover:text-inverse-on-surface transition-colors"
              >
                <Globe className="w-5 h-5" />
              </Link>
              <a
                href="https://www.instagram.com/memorymakersbpl?jplx=MXdjdm9rbWVjb29oZg=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Memory Makers on Instagram"
                className="text-primary-fixed transition-colors hover:text-inverse-on-surface"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Copy Page Link"
                className="cursor-pointer text-primary-fixed transition-colors hover:text-inverse-on-surface"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
            {copiedNotice && (
              <span className="text-xs font-medium text-secondary-fixed-dim">
                Link copied to clipboard
              </span>
            )}
          </div>
        </div>

        {/* Mobile Collapsible Footer */}
        <div className="md:hidden space-y-2 pb-6">
          <div className="mb-5 flex flex-col items-center text-center">
            <Image
              src="/images/brand/memory-makers-logo.jpeg"
              alt="Memory Makers — Souvenirs for every Moment"
              width={1582}
              height={1600}
              sizes="88px"
              className="h-[88px] w-[88px] rounded-lg object-cover"
            />
            <p className="mt-1.5 max-w-xs text-sm text-primary-fixed">
              Souvenirs, Events, and Social Work.
            </p>
          </div>

          <details className="group border-b border-primary-fixed/20">
            <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-sm font-semibold text-inverse-on-surface">
              <span>Product Categories</span>
              <ChevronDown className="h-4 w-4 text-secondary-fixed-dim transition-transform group-open:rotate-180" />
            </summary>
            <div className="flex flex-col space-y-2 pb-3 pl-2 text-sm text-primary-fixed">
              <Link href="/souvenirs/gifts-and-souvenirs-sets">Gifts and Souvenirs Sets</Link>
              <Link href="/souvenirs/custom-merchandise">Custom Merchandise</Link>
              <Link href="/souvenirs/bags-and-accessories">Bags &amp; Accessories</Link>
              <Link href="/souvenirs/stationery-and-office">Stationery &amp; Office</Link>
            </div>
          </details>

          <details className="group border-b border-primary-fixed/20">
            <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-sm font-semibold text-inverse-on-surface">
              <span>Explore Atelier</span>
              <ChevronDown className="h-4 w-4 text-secondary-fixed-dim transition-transform group-open:rotate-180" />
            </summary>
            <div className="flex flex-col space-y-2 pb-3 pl-2 text-sm text-primary-fixed">
              <Link href="/souvenirs">Souvenirs</Link>
              <Link href="/events">Events</Link>
              <Link href="/collections">Curated Collections</Link>
              <Link href="/our-work">Our Work</Link>
              <Link href="/social-work">Social Work</Link>
              <Link href="/about">About Memory Makers</Link>
              <Link href="/digital-catalogue">Digital Catalogue</Link>
            </div>
          </details>

          <details className="group border-b border-primary-fixed/20">
            <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-sm font-semibold text-inverse-on-surface">
              <span>Showroom &amp; Connect</span>
              <ChevronDown className="h-4 w-4 text-secondary-fixed-dim transition-transform group-open:rotate-180" />
            </summary>
            <div className="flex flex-col space-y-2 pb-3 pl-2 text-sm text-primary-fixed">
              <Link href="/contact">Contact Us</Link>
              <Link href="/request-a-quote">Request a Quote</Link>
              <a href="mailto:Memorymakersbpl@gmail.com">Memorymakersbpl@gmail.com</a>
              <a href="tel:+917000016941">7000016941</a>
              <a
                href="https://www.instagram.com/memorymakersbpl?jplx=MXdjdm9rbWVjb29oZg=="
                target="_blank"
                rel="noopener noreferrer"
              >
                Memory Makers on Instagram
              </a>
            </div>
          </details>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-primary-fixed/20 pt-6 text-center text-sm text-primary-fixed sm:flex-row sm:text-left">
          <span>© {new Date().getFullYear()} Memory Makers. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link href="/about" className="transition-colors hover:text-inverse-on-surface">
              About Memory Makers
            </Link>
            <Link href="/contact" className="transition-colors hover:text-inverse-on-surface">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
