import { redirectToCanonicalRoute } from '@/lib/route-helpers';

export default function DrinkwarePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return redirectToCanonicalRoute('/souvenirs/drinkware', searchParams);
}
