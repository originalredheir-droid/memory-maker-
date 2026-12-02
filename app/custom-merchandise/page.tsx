import { redirectToCanonicalRoute } from '@/lib/route-helpers';

export default function CustomMerchandisePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return redirectToCanonicalRoute('/souvenirs/custom-merchandise', searchParams);
}
