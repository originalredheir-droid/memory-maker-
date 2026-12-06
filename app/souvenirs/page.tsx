import CatalogueView from '@/components/CatalogueView';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'Corporate Gifts & Souvenirs | Memory Makers',
  'Explore corporate gifts, custom merchandise, and souvenirs from Memory Makers. Browse the catalogue and enquire about products.',
  '/souvenirs'
);

export default async function SouvenirsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const params = await searchParams;
  return (
    <CatalogueView
      initialCategory={params.category ?? ''}
      initialSearch={params.q ?? ''}
      pageTitle="Souvenirs & Custom Merchandise"
      pageBreadcrumb="Souvenirs"
    />
  );
}
