import { notFound } from 'next/navigation';
import { PRODUCTS } from '@/lib/catalog-data';
import { productBySlug, souvenirProductHref } from '@/lib/catalog-routes';
import { redirectToCanonicalRoute } from '@/lib/route-helpers';

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({
  params,
  searchParams,
}: ProductPageProps) {
  const { slug } = await params;
  const product = productBySlug(slug);

  if (!product) {
    notFound();
  }

  return redirectToCanonicalRoute(souvenirProductHref(product), searchParams);
}
