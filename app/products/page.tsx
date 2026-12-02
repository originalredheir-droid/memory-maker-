import { redirectToCanonicalRoute } from '@/lib/route-helpers';

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return redirectToCanonicalRoute('/souvenirs', searchParams);
}
