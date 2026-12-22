import { redirectToCanonicalRoute } from '@/lib/route-helpers';

export default function AwardsAndSouvenirsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return redirectToCanonicalRoute('/souvenirs/gifts-and-souvenirs-sets', searchParams);
}
