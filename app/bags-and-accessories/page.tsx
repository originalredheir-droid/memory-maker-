import { redirectToCanonicalRoute } from '@/lib/route-helpers';

export default function BagsAndAccessoriesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return redirectToCanonicalRoute('/souvenirs/bags-and-accessories', searchParams);
}
