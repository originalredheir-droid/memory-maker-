import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import ProductDetailView from '@/components/ProductDetailView';
import { CATALOGUE_PRODUCTS } from '@/lib/catalog-data';
import { souvenirProductHref } from '@/lib/catalog-routes';
import { createPageMetadata } from '@/lib/page-metadata';

export function generateStaticParams() {
  return CATALOGUE_PRODUCTS.map((product) => ({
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
  const product = CATALOGUE_PRODUCTS.find(
    (item) => item.categorySlug === category && item.slug === slug
  ) ?? CATALOGUE_PRODUCTS.find((item) => item.slug === slug);
  if (!product) notFound();

  return createPageMetadata(
    `${product.title} | Memory Makers`,
    `Explore ${product.title} in the Memory Makers souvenirs catalogue and enquire about availability and customization.`,
    souvenirProductHref(product),
    {
      url: product.image,
      alt: product.title,
    }
  );
}

export default async function SouvenirProductPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const product = CATALOGUE_PRODUCTS.find(
    (item) => item.categorySlug === category && item.slug === slug
  ) ?? CATALOGUE_PRODUCTS.find((item) => item.slug === slug);
  if (!product) notFound();
  if (product.categorySlug !== category) {
    permanentRedirect(souvenirProductHref(product));
  }
  return <ProductDetailView product={product} />;
}
