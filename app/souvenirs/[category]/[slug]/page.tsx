import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductDetailView from '@/components/ProductDetailView';
import { PRODUCTS } from '@/lib/catalog-data';
import { souvenirProductHref } from '@/lib/catalog-routes';
import { createPageMetadata } from '@/lib/page-metadata';

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    category: product.categorySlug,
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const product = PRODUCTS.find(
    (item) => item.categorySlug === category && item.slug === slug
  );
  if (!product) notFound();

  return createPageMetadata(
    `${product.title} | Souvenirs | Memory Makers`,
    `${product.title} from Memory Makers Souvenirs. Enquire on WhatsApp.`,
    souvenirProductHref(product)
  );
}

export default async function SouvenirProductPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const product = PRODUCTS.find(
    (item) => item.categorySlug === category && item.slug === slug
  );
  if (!product) notFound();
  return <ProductDetailView product={product} />;
}
