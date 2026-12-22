# Memory Makers

The Memory Makers website is a Next.js app for the Souvenirs, Events, and Social Work divisions.

## Development

```bash
npm ci
npm run dev
```

The app runs locally at `http://localhost:3000`.

## Checks and production build

```bash
npm run lint
npm run build
npm run start
```

## Image and media assets

Only images used by the app belong in `public/images`. Keep them in the matching feature folder:

- `public/images/brand/` — Memory Makers logo and social sharing image
- `public/images/clients/` — trusted partner logos
- `public/images/events/` — event feature images and gallery photos
- `public/images/home/` — homepage gifts and event moments
- `public/images/products/` — catalogue product photos, organized by category
- `public/images/social-work/` — Samiti logo and gallery photos
- `public/videos/` — videos used on the site

The Next.js app icon is `app/icon.jpg`; Next.js serves it as the site icon.

The souvenir catalogue is ordered newest-first. Add each new product batch at the start of `NEW_PRODUCT_IMAGE_DETAILS` in `lib/catalog-data.ts` and add its category mapping so new uploads appear before older products.

Use optimized, descriptive assets in the site folders rather than committing unused originals, duplicate exports, or design screenshots. Keep the Social Work source video and editorial/content reference in `photos/` when needed; that folder is not used to serve website images. Before removing or moving an asset, search its path in `app/`, `components/`, and `lib/`, including dynamically generated gallery paths.

## SEO

The site metadata, canonical URLs, social-sharing tags, and Organization/WebSite structured data are defined in the App Router. The sitemap and crawler rules are available at `/sitemap.xml` and `/robots.txt`.
