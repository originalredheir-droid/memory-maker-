import { redirectToCanonicalRoute } from '@/lib/route-helpers';

export default function StationeryAndOfficePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return redirectToCanonicalRoute('/souvenirs/stationery-and-office', searchParams);
}
