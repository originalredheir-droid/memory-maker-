import { PRODUCTS, type ProductItem } from '@/lib/catalog-data';

export interface SouvenirCategory {
  slug: string;
  label: string;
}

export const SOUVENIR_CATEGORIES: SouvenirCategory[] = Array.from(
  new Map(
    PRODUCTS.map((product) => [
      product.categorySlug,
      { slug: product.categorySlug, label: product.category },
    ])
  ).values()
);

export function souvenirCategoryHref(categorySlug: string) {
  return `/souvenirs/${categorySlug}`;
}

export function souvenirProductHref(
  product: Pick<ProductItem, 'categorySlug' | 'slug'>
) {
  return `${souvenirCategoryHref(product.categorySlug)}/${product.slug}`;
}

export function productBySlug(slug: string) {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function categoryBySlug(slug: string) {
  return SOUVENIR_CATEGORIES.find((category) => category.slug === slug);
}
