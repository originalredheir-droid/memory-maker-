import Link from 'next/link';
import { ChevronRight, MessageCircle } from 'lucide-react';
import type { ProductItem } from '@/lib/catalog-data';
import { souvenirCategoryHref } from '@/lib/catalog-routes';
import { productEnquiryHref } from '@/lib/whatsapp';
import SiteImage from './SiteImage';

interface ProductDetailViewProps {
  product: ProductItem;
}

export default function ProductDetailView({ product }: ProductDetailViewProps) {
  return (
    <div className="w-full bg-canvas-primary">
      <nav
        aria-label="Breadcrumb"
        className="mx-auto flex max-w-[1200px] items-center gap-2 px-6 py-5 text-sm text-text-secondary"
      >
        <Link href="/" className="transition-colors hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
        <Link href="/souvenirs" className="transition-colors hover:text-primary">
          Souvenirs
        </Link>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
        <Link
          href={souvenirCategoryHref(product.categorySlug)}
          className="transition-colors hover:text-primary"
        >
          {product.category}
        </Link>
      </nav>

      <main className="mx-auto grid max-w-[1200px] items-center gap-8 px-6 pb-16 pt-3 sm:gap-12 sm:pb-24 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-canvas-secondary">
          <SiteImage
            src={product.image}
            alt={product.title}
            priority
            className="object-contain p-6 sm:p-10"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="flex flex-col items-start gap-6">
          <h1 className="font-serif text-3xl font-semibold leading-tight text-on-surface sm:text-5xl">
            {product.title}
          </h1>
          <a
            href={productEnquiryHref(product.title)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${product.title} on WhatsApp`}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Enquire on WhatsApp
          </a>
        </div>
      </main>
    </div>
  );
}
