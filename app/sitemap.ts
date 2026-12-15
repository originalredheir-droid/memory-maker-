import type { MetadataRoute } from 'next';
import { CATALOGUE_PRODUCTS } from '@/lib/catalog-data';
import { SOUVENIR_CATEGORIES, souvenirProductHref } from '@/lib/catalog-routes';

const SITE_URL = 'https://memorymakers.solutions';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '/',
    '/souvenirs',
    '/events',
    '/about',
    '/contact',
    '/request-a-quote',
    '/digital-catalogue',
    '/our-work',
    '/social-work',
    '/social-work/about',
    '/social-work/programs',
    '/social-work/gallery',
    '/social-work/reports',
    '/social-work/donate-and-partner',
  ];

  return [
    ...staticRoutes.map((route) => ({ url: `${SITE_URL}${route}` })),
    ...SOUVENIR_CATEGORIES.map((category) => ({
      url: `${SITE_URL}/souvenirs/${category.slug}`,
    })),
    ...CATALOGUE_PRODUCTS.map((product) => ({
      url: `${SITE_URL}${souvenirProductHref(product)}`,
    })),
  ];
}
