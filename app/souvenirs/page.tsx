import CatalogueView from '@/components/CatalogueView';
import { CATALOGUE_PRODUCTS } from '@/lib/catalog-data';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'Corporate Gifts & Souvenirs in Bhopal | Memory Makers',
  'Browse corporate gifts, custom merchandise, and souvenirs from Memory Makers in Bhopal, with product details and enquiry options.',
  '/souvenirs',
  {
    url: CATALOGUE_PRODUCTS[0].image,
    alt: `${CATALOGUE_PRODUCTS[0].title} from the Memory Makers catalogue`,
  }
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
