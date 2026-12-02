import type { Metadata } from 'next';
import CatalogueView from '@/components/CatalogueView';

export const metadata: Metadata = {
  title: 'Souvenirs Catalogue | Memory Makers',
  description:
    'Browse the Memory Makers Souvenirs catalogue, including categories and product details.',
  alternates: { canonical: '/souvenirs' },
};

export default async function SouvenirsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; occasion?: string; q?: string }>;
}) {
  const params = await searchParams;
  return (
    <CatalogueView
      initialCategory={params.category ?? ''}
      initialOccasion={params.occasion ?? ''}
      initialSearch={params.q ?? ''}
      pageTitle="Souvenirs & Custom Merchandise"
      pageBreadcrumb="Souvenirs"
    />
  );
}
