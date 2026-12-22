import { CATALOGUE_PRODUCTS, type CatalogueProduct } from '@/lib/catalog-data';

export interface SouvenirCategory {
  slug: string;
  label: string;
}

const SOUVENIR_CATEGORY_REDIRECTS: Record<string, string> = {
  'awards-and-souvenirs': 'gifts-and-souvenirs-sets',
  'corporate-gifting': 'gifts-and-souvenirs-sets',
  drinkware: 'gifts-and-souvenirs-sets',
};

export const SOUVENIR_CATEGORIES: SouvenirCategory[] = Array.from(
  new Map(
    CATALOGUE_PRODUCTS.map((product) => [
      product.categorySlug,
      { slug: product.categorySlug, label: product.category },
    ])
  ).values()
);

export function souvenirCategoryHref(categorySlug: string) {
  return `/souvenirs/${categorySlug}`;
}

export function canonicalSouvenirCategorySlug(categorySlug: string) {
  return SOUVENIR_CATEGORY_REDIRECTS[categorySlug] ?? categorySlug;
}

export function souvenirProductHref(
  product: Pick<CatalogueProduct, 'categorySlug' | 'slug'>
) {
  return `${souvenirCategoryHref(product.categorySlug)}/${product.slug}`;
}

export function productBySlug(slug: string) {
  return CATALOGUE_PRODUCTS.find((product) => product.slug === slug);
}

export function categoryBySlug(slug: string) {
  const canonicalSlug = canonicalSouvenirCategorySlug(slug);
  return SOUVENIR_CATEGORIES.find((category) => category.slug === canonicalSlug);
}
