import { permanentRedirect } from 'next/navigation';

export type RouteSearchParams = Record<
  string,
  string | string[] | undefined
>;

export function searchParamsSuffix(params: RouteSearchParams = {}) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      value.forEach((item) => search.append(key, item));
    } else if (value !== undefined) {
      search.set(key, value);
    }
  }
  const query = search.toString();
  return query ? `?${query}` : '';
}

export async function redirectToCanonicalRoute(
  pathname: string,
  searchParams: Promise<RouteSearchParams>
): Promise<never> {
  const params = await searchParams;
  permanentRedirect(`${pathname}${searchParamsSuffix(params)}`);
}
