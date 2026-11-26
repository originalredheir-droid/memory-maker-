import CatalogueView from '@/components/CatalogueView';

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string;
    occasion?: string;
    q?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  return (
    <CatalogueView
      initialCategory={params.category ?? ''}
      initialOccasion={params.occasion ?? ''}
      initialSearch={params.q ?? ''}
    />
  );
}
