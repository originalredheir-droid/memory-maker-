import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CatalogueView from '@/components/CatalogueView';
import { SOUVENIR_CATEGORIES, categoryBySlug } from '@/lib/catalog-routes';
import { createPageMetadata } from '@/lib/page-metadata';

export function generateStaticParams() {
  return SOUVENIR_CATEGORIES.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) notFound();

  return createPageMetadata(
    `${category.label} | Souvenirs | Memory Makers`,
    `Browse ${category.label} in the Memory Makers Souvenirs catalogue.`,
    `/souvenirs/${category.slug}`
  );
}

export default async function SouvenirCategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const [{ category: slug }, query] = await Promise.all([params, searchParams]);
  const category = categoryBySlug(slug);
  if (!category) notFound();

  return (
    <CatalogueView
      initialCategory={category.label}
      initialSearch={query.q ?? ''}
      pageTitle={category.label}
      pageBreadcrumb={`Souvenirs / ${category.label}`}
    />
  );
}
