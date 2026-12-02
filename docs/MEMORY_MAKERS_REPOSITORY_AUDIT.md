# Memory Makers Repository Audit

**Scope:** Audit-only review of the current application and its readiness for the proposed Memory Makers redesign. No application source, configuration, product data, assets, dependencies, deployment settings, or DNS were changed. The only repository files created for this task are this report and the companion [redesign readiness report](./MEMORY_MAKERS_REDESIGN_READINESS.md).

**Evidence standard:** Repository facts are based on source inspection and local checks. Current production routes and selected headers were checked with non-mutating HTTP GET requests. No browser automation or visual viewport tool was available, so responsive and interaction assessments below are explicitly code-inspection-only unless identified as HTTP/build verified. Public pages for [IZZHAAR](https://izzhaar.com/) and [The Bombay Store](https://www.thebombaystore.com/) were consulted for high-level reference characteristics only; no designs, copy, or assets are proposed for copying.

## Executive summary

The repository is a buildable Next.js 15 App Router site with a sizeable, reusable souvenir/product experience: typed static product data, category entry pages, search/filter/sort UI, product detail routes, enquiry entry points, a digital-lookbook component, shared navigation, and a project portfolio component. Preserve and reorganize these assets; the source does **not** justify a catalogue rebuild.

The current implementation is still strongly oriented around corporate gifting and merchandise, not three equal divisions. There is no `/souvenirs` or `/events` route, and Social Impact is one long page at `/social-impact`, not a dedicated Social Work experience. Sampled live production routes match the inspected source: `/`, `/products`, a product detail, `/social-impact`, and `/digital-catalogue` return 200; `/events` and `/social-work` return 404. The `www` host redirects to the root domain.

The most important readiness risks are:

1. Contact, quote, showroom-booking, and product sample/quote forms produce client-side success states but do not send or persist submissions.
2. User-facing text contains placeholders, non-production contact values, and many precise capability, sustainability, certification, delivery, and impact claims without source or verification in the repository. The Social Impact sample CSV is generated from hardcoded sample values.
3. Catalogue data has 12 product records while the interface advertises “140+” products and much larger per-category counts. The current structures are reusable, but data authority and claim accuracy need client validation.
4. The supplied logo is present only as the user's untracked JPEG under `photos/`; it is not integrated. Header/footer show text placeholders. No other local public assets were found.
5. Dependency audit reports 3 production-tree advisories (1 critical, 1 high, 1 moderate) and 21 total-tree findings (1 critical, 2 high, 18 moderate). No dependency remediation was performed.
6. `/robots.txt` and `/sitemap.xml` return 404; only global metadata is defined.

**Overall redesign complexity: Large.** The visual and content transformation, Events and dedicated Social Work experiences, contact-flow integration, and migration/redirect strategy are substantial. Catalogue component/data preservation is a medium-complexity reorganization, not a rebuild. No P0 finding was verified.

## Business understanding and audit boundaries

Memory Makers is intended to present three connected but distinct business divisions: Souvenirs (including the existing catalogue), Events (end-to-end event management), and Social Work (a dedicated internal website experience). The future experience should place these divisions at comparable prominence, retain the parent brand connection, and avoid implying an unverified legal relationship between Memory Makers and any NGO or other organization.

This report distinguishes existing code from client-verified business facts. Text currently present in code is not treated as proof of a real capability, client, certification, achievement, price, contact channel, or impact result. The supplied forest green, pale blue, and blush palette is provisional and is not applied or endorsed here.

## Technology stack and repository architecture

| Area | Observed implementation |
|---|---|
| Framework / routing | Next.js App Router; package range `^15.4.9`, lock/build-resolved version **15.5.29**. Routes are under `app/`; product details use `[slug]`. |
| UI | React 19.2.1; TypeScript 5.9.3 with `strict: true`; many page-view components are client components (`'use client'`). |
| Styling | Tailwind CSS 4.1.11 through `@tailwindcss/postcss`; design tokens are declared in `app/globals.css` with `@theme inline`. No separate Tailwind config file was found. |
| Animation / icons | `motion` 12.x (`motion/react`) and `lucide-react`. |
| Fonts | `Playfair_Display` and `Source_Sans_3` loaded through `next/font/google` in the root layout; no local font files found. |
| Data | Static TypeScript arrays in `lib/catalog-data.ts`; no database, CMS, admin interface, product API, or app API route found. |
| Image handling | Shared `SiteImage` wraps `next/image`; image host allowlist includes `lh3.googleusercontent.com` and `picsum.photos`. Product and editorial image URLs are remote. |
| Hosting | `vercel.json` declares the Next.js framework. `next.config.ts` enables React strict mode, image host patterns, `motion` transpilation, and optional dev HMR suppression. |
| Package identity | `package.json` is named `ai-studio-applet`; `.env.example` and `metadata.json` retain Gemini/AI Studio scaffold references. No application import/use of `@google/genai` or `GEMINI_API_KEY` was found in the app source. |
| Local utilities | `hooks/use-mobile.ts` exports `useIsMobile`, and `lib/utils.ts` exports `cn`; neither has a call site in the inspected application source. |

The application structure is compact: route files mostly select a shared page-view component, while the component files hold page content and most interactive state. The product views read the same in-repository `PRODUCTS` data. The root layout supplies a single global header and footer to all routes.

## Complete route inventory

There are **16 source page routes**. Source route files are listed in [`app/`](../app/). Production status below is based on sampled live GET checks, not a crawl of every category/product URL.

| Route | Page implementation / purpose | Data, shared parts, and interaction | Status and redesign reuse |
|---|---|---|---|
| `/` | [`app/page.tsx`](../app/page.tsx) renders `HomeView`; gifting/merchandise-led campaign homepage. Sections include hero carousel, occasions, brand introduction, featured products/categories, collections, work, social impact, catalogue, and contact CTAs. | Hardcoded editorial arrays plus `PRODUCTS`/`CASE_STUDIES` concepts; `HeaderShell`, `FooterShell`, `SiteImage`; carousel controls and links. | Production 200, build succeeds. Reuse section patterns, selected product/category modules, and image components; structurally redesign around three equal divisions. |
| `/products` | [`app/products/page.tsx`](../app/products/page.tsx) renders `CatalogueView`; primary product discovery page. | Reads `category`, `occasion`, and `q` query values; uses `PRODUCTS`; filters, search, sort, grid/list, mobile filter toggle. | Production 200, build succeeds. Preserve as a legacy/alias route when moving catalogue beneath `/souvenirs`. |
| `/products/[slug]` | [`app/products/[slug]/page.tsx`](../app/products/%5Bslug%5D/page.tsx) resolves a product and uses `notFound()` for unknown slugs; statically generates paths from `PRODUCTS`. | `ProductDetailView`, `PRODUCTS`; image thumbnails, option selectors, specification tabs, related-item selection, quote/sample modals. | Sample slug production 200; build statically generated 12 product paths. Preserve data and detail component; plan URL migration carefully. |
| `/corporate-gifting` | [`app/corporate-gifting/page.tsx`](../app/corporate-gifting/page.tsx) catalogue pre-filtered to Gift Sets. | Shared `CatalogueView` with `initialCategory="Gift Sets"`. | Build succeeds. Reorganize under Souvenirs, retaining a legacy path/redirect. |
| `/bags-and-accessories` | [`app/bags-and-accessories/page.tsx`](../app/bags-and-accessories/page.tsx) category catalogue. | Shared `CatalogueView`, category “Bags & Totes”. | Build succeeds. Same preservation path. |
| `/drinkware` | [`app/drinkware/page.tsx`](../app/drinkware/page.tsx) category catalogue. | Shared `CatalogueView`, category “Drinkware & Ceramics”. | Build succeeds. Same preservation path. |
| `/stationery-and-office` | [`app/stationery-and-office/page.tsx`](../app/stationery-and-office/page.tsx) category catalogue. | Shared `CatalogueView`, category “Stationery & Folios”. | Build succeeds. Same preservation path. |
| `/awards-and-souvenirs` | [`app/awards-and-souvenirs/page.tsx`](../app/awards-and-souvenirs/page.tsx) category catalogue. | Shared `CatalogueView`, category “Awards & Souvenirs”. | Build succeeds. Same preservation path. |
| `/custom-merchandise` | [`app/custom-merchandise/page.tsx`](../app/custom-merchandise/page.tsx) category catalogue. | Shared `CatalogueView`, category “Custom Merchandise”. | Build succeeds. Same preservation path. |
| `/collections` | [`app/collections/page.tsx`](../app/collections/page.tsx) renders the same catalogue without an initial category. | Shared `CatalogueView`; it is not a separate collections data model. | Build succeeds. Could remain a curated landing view if later populated from verified collections. |
| `/about` | [`app/about/page.tsx`](../app/about/page.tsx) renders `AboutShowroomView`; brand/craft story, showroom, capability claims, material swatch selector and booking section. | Hardcoded text and remote images; local swatch selection; booking form only changes local state. | Production route not separately status-tested. Reuse layout primitives, not unverified claims. New `/about` remains part of proposed architecture. |
| `/our-work` | [`app/our-work/page.tsx`](../app/our-work/page.tsx) renders `OurWorkView`; flagship case study, filtered case cards, partner placeholders, process, spec modal. | Six `CASE_STUDIES` records and hardcoded case/partner details; filter pills and modal. | Build succeeds. Reuse gallery/card/filter patterns only after separating Events and Souvenirs content schemas and verifying all projects. |
| `/social-impact` | [`app/social-impact/page.tsx`](../app/social-impact/page.tsx) renders one long `SocialImpactView`; metrics, pillars, maker stories, sample ledger, standards and CTA. | Hardcoded metrics/claims, remote imagery, client-side sample CSV generation. | Production 200. No `/social-work` descendants. Audit before reusing text/data; page/layout can inform a dedicated experience. |
| `/digital-catalogue` | [`app/digital-catalogue/page.tsx`](../app/digital-catalogue/page.tsx) renders a built-in interactive lookbook and optional Paperturn iframe mode. | Six `LOOKBOOK_SPREADS`; state-based page turns; URL form and iframe. | Production 200. Useful existing catalogue-access feature, but current spread content and asset references require validation. |
| `/contact` | [`app/contact/page.tsx`](../app/contact/page.tsx) passes `ref` query data to `ProjectBriefView` in contact mode. | Same enquiry component as quote; query string seeds form text. | Production source route exists. Form does not transmit submissions. |
| `/request-a-quote` | [`app/request-a-quote/page.tsx`](../app/request-a-quote/page.tsx) passes product/ref query data to `ProjectBriefView` in quote mode. | Same multi-field stateful brief form; local confirmation only. | Build succeeds. Form integration is a prerequisite for treating this as a working conversion path. |

**Proposed paths verified absent:** `/souvenirs`, `/events`, `/social-work`, `/social-work/about`, `/social-work/initiatives`, `/social-work/gallery`, and `/social-work/contact` have no source page implementation. Live GETs confirmed `/events` and `/social-work` currently return 404.

## Component and feature inventory

| Component / module | Current responsibility and dependencies | Reuse potential / limitation |
|---|---|---|
| [`HomeView`](../components/HomeView.tsx) | Long, client-rendered landing page; hero carousel, product/category cards, social/work sections; uses `motion/react` and remote imagery. | Reuse the carousel/section compositions selectively; content hierarchy and current single-division emphasis need redesign. |
| [`HeaderShell`](../components/HeaderShell.tsx) | Global desktop/mobile navigation, catalogue search overlay, drawer, fixed bottom mobile tabs, concierge popover. Reads product/case arrays. | Navigation and search behavior are reusable; information architecture and logo placeholders need redesign. Focus/dialog behavior needs accessibility work. |
| [`FooterShell`](../components/FooterShell.tsx) | Global links, mobile disclosure groups, clipboard sharing, contact information. | Reuse the structural pattern only after verified contact/domain data and division navigation are supplied. |
| [`CatalogueView`](../components/CatalogueView.tsx) | Shared product grid/list, category/occasion/material/customization/MOQ/lead filters, search, sort, quick-category chips, enquiry links. Reads `PRODUCTS`. | Core asset to preserve. Its data and displayed counts/claims need audit; route shell and visual styling can change independently. |
| [`ProductDetailView`](../components/ProductDetailView.tsx) | Product imagery, specifications, finish/branding/packaging selectors, pairings, quote and sample modals. Reads `ProductItem`. | Strong reusable product-detail architecture; verify data and replace local-only lead actions with a real submission integration in a later authorized phase. |
| [`DigitalCatalogueView`](../components/DigitalCatalogueView.tsx) | Six-spread lookbook, native page-turn controls, optional Paperturn URL iframe, category links. | Existing catalogue-access functionality can be preserved; source of final downloadable/publication asset is not in repository. |
| [`AboutShowroomView`](../components/AboutShowroomView.tsx) | About/capability story, showroom, swatch selector, booking form. | Reuse generic layouts and selector patterns; content currently has extensive unverified business claims and placeholder location. |
| [`OurWorkView`](../components/OurWorkView.tsx) | Six-card case-study array, filter controls, flagship case, partner placeholders, specification modal. | Reuse cards, filter, and gallery shell; verify all project facts and split future Events/Souvenirs portfolios. |
| [`SocialImpactView`](../components/SocialImpactView.tsx) | Single-page social-impact story, hardcoded metrics/standards, sample CSV, CTA. | Reuse only layout components after claim review; not a dedicated Social Work route system or gallery. |
| [`ProjectBriefView`](../components/ProjectBriefView.tsx) | Shared contact/quote form, brief choices, file-name selection, contact details, FAQs and CTA. | Form layout/field definitions are reusable; current “success” is local state only and file bytes are not uploaded. |
| [`SiteImage`](../components/SiteImage.tsx) | `next/image` wrapper with `fill`, sizes, priority, and fallback card on missing/error. | Reusable; migration should preserve this abstraction where suitable and consolidate approved local imagery. |
| [`catalog-data.ts`](../lib/catalog-data.ts) | TypeScript definitions plus `PRODUCTS`, `CASE_STUDIES`, `LOOKBOOK_SPREADS`, and FAQs. | Central data source for the current app. Keep structures/mappings where valid; verify every record before using it as business truth. |

## Catalogue functionality audit — high priority

### What is implemented

- `ProductItem` is typed and contains slug/SKU/title/category/category slug, occasions, materials, customization options, badges, MOQ, lead-time fields, descriptions, remote main/gallery imagery, optional glaze choices, and material/dimension/care specification arrays.
- **12** product records are present in `PRODUCTS`; six category values are modeled. Six top-level category routes share `CatalogueView` and pass their initial category.
- `/products` reads `category`, `occasion`, and `q` from `searchParams`. Search matches title, category, material, SKU, and short description. Filters include category, occasion, material, customization, MOQ and express lead-time; sort supports featured/default, lead time and MOQ; grid/list and reset controls exist.
- Product cards link to `/products/[slug]`. `generateStaticParams()` derives detail routes from product records; the build generated all 12.
- Product detail view provides image thumbnails, a glaze selector when data exists, branding/packaging selectors, three specification tabs, related-item selection, and quote/sample modals.
- Header search matches products and case-study data; the digital catalogue has a built-in six-spread experience plus a user-entered external iframe mode.
- Enquiry navigation is present from listings/details, but its submission behavior is not a functioning service (see findings).

### Current limitations and data integrity

- The interface says **“140+ Curated Items”**, the lookbook says “140+”, and quick categories display counts such as “28 Objects”, “34 Objects”, and “22 Objects”; there are only 12 records in the source array. The data code contains no feed/CMS/admin synchronization to explain a larger external catalogue.
- Product records include precise claims such as certification, material origin, food-safety compliance, dimensions, care performance, production windows and environmental properties. No source, provenance, or update workflow is included. Treat these as unverified, not as approved facts.
- The catalogue includes static image URLs hosted on `lh3.googleusercontent.com`; no local product image set or content management linkage exists. Availability, rights, and correspondence to real products are not established by this repository review.
- Data is embedded in a single large TypeScript module. There is no in-repository admin workflow; future content authors need a validated source-of-truth process.
- The UI’s large claimed counts and categories should not be “fixed” by rebuilding the catalogue. First reconcile the 12 local records against the actual approved catalogue and preserve any existing upstream product data the client supplies.

### Reorganization recommendation

Create a future `/souvenirs` entry using the existing catalogue data and `CatalogueView` as the first choice. Retain the category model, search/filter state, cards, product-detail component and enquiry destinations. Add category and detail route wrappers under the new prefix only after deciding a stable URL scheme. Preserve current `/products`, category, and product detail URLs as permanent redirects or compatible aliases, with updated canonical URLs and internal links, to protect bookmarks and search equity. Keep the existing code path and data intact until the new routes are tested against the old ones.

| Catalogue element | Recommendation |
|---|---|
| Product schema, category values, product records | Preserve; reconcile with client-authoritative data before copy migration. |
| Search, filter, sort, cards, product specifications | Reuse; verify behavior and data correctness, then apply future visual system. |
| Category page wrappers | Reorganize beneath `/souvenirs`; preserve old paths via redirects/aliases. |
| Product detail URLs | Keep old URLs resolving; migrate to a chosen `/souvenirs/...` structure with redirects/canonicals. |
| Quote/sample actions | Retain entry points and selected product context, but do not represent local confirmation as a real enquiry. Implement a verified delivery path only in a later authorized phase. |
| Digital catalogue | Preserve the feature; replace or verify catalogue content and publication source when supplied. |
| Existing product data | Do not discard, overwrite, or rebuild without an evidenced blocker. |

## Homepage and brand presentation

The current homepage is a long corporate-gifting/merchandise landing page. It already has editorial panels, a rotating hero, occasion and category discovery, a philosophy section, featured products/collections, Our Work, social-impact promotion, digital lookbook and enquiry CTAs. These are useful presentation and discovery building blocks.

It does not currently introduce Souvenirs, Events, and Social Work as equal business pillars. “Events & Summits” appears within a merchandise-oriented slide and conference products; Social Impact is presented as responsible sourcing for gifts, not as the requested social-work division. The layout is dense, with a large number of product and claim sections, placeholder client/project marks, and hardcoded “2025” references. The header nav is category-first and the footer mirrors that catalogue-led structure.

The current production page’s source-rendered content matches this general composition. The reference sites support the requested *direction* at a pattern level: IZZHAAR places brand storytelling, campaign photography, occasions, product highlights, and editorial proof in sequence; The Bombay Store emphasizes category/collection navigation and browsable product grids. The future experience can combine brand-first storytelling with functional discovery without adopting either site’s exact visual identity, content, or assets.

**Reuse:** image wrapper, section/card patterns, carousel behavior, selected merchandise/categorization sections, and catalogue CTAs. **Redesign:** information architecture, division balance, logo, content order, photography, current corporate-gifting-only navigation, and all claim-dependent sections after client content is supplied.

## Events readiness

There is no Events route, page-specific event service architecture, event category model, or event portfolio/gallery in the source. Event-related language appears in gifting occasion filters, summit/delegate-kit examples, homepage copy, and a small set of gifting case-study descriptions. That is not equivalent to a complete event-management service experience.

The future `/events` experience can be introduced without conflict: the route currently returns 404. Existing work-card/filter layouts, responsive image components, enquiry form layout, and selected project presentation patterns could be reused as *UI*, but not assumed event capabilities or portfolios. A separate Events content model should represent only client-approved event types, services, project summaries, imagery, dates/locations if approved, and enquiry requirements. The client’s event photographs are not present in the repository inventory.

## Social Work readiness

Only `/social-impact` exists, implemented by one large `SocialImpactView`. It inherits the same global header/footer as merchandise routes. There are no dedicated About, Initiatives, Gallery, or Contact routes, and no separate navigation/layout. No repository route suggests a distinct NGO site or organization relationship.

The current page contains a narrative, four numeric impact metrics, four pillars, maker stories, sustainability standards, a sample certificate/ledger, CSV export and enquiry links. Those details are hardcoded. They must be verified before reuse; the page itself does not establish that the metrics/certifications/relationships are factual. Its three inline story images are remote URLs, not a managed social-work gallery. No dialog/lightbox gallery exists.

The planned `/social-work` route family does not conflict with current paths. In a future build, add a separate layout/navigation and content model while retaining a parent-brand link. The root layout currently owns the global header and footer, so isolating a visually distinct experience will require a small layout-boundary refactor or equivalent nested-layout design. A future `social.memorymakers.solutions` mapping is technically feasible in Next/Vercel with hostname routing or a separate Vercel project/domain assignment; this audit makes no DNS or Vercel changes and does not presume which legal entity operates it.

## Logo and asset inventory

| Asset class | Findings |
|---|---|
| Logo | User-provided `photos/logo].jpeg` is the only local image found. It is an 84 KB, 1582×1600 JPEG with the Memory Makers “M” mark, wordmark, pale-blue background, pink accent and tagline. JPEG is opaque; no transparent/vector or alternate logo lockup was found. It is outside `public/`, untracked at audit time, and was left untouched. |
| Logo placeholders | Literal `[MEMORY MAKER LOGO]` text appears in desktop/mobile/drawer header and desktop/mobile footer. The tagline does not appear in application source. |
| Product imagery | Product and category imagery is referenced through remote `lh3.googleusercontent.com` URLs in data/components. No local product photos were found. |
| Event imagery | No local event asset collection or event-gallery data structure was found. The portfolio imagery is also remote. |
| Social-work imagery | The current Social Impact page references remote editorial images. No local Social Work gallery, approved project photo set, captions, or asset metadata was found. |
| Certificates/client marks | UI contains text placeholders and a programmatic sample ledger; no certificate file or real client logo file was found. |
| Decorative/UI assets | Icons come from `lucide-react`; some swatch colors are represented by inline hex data values. |
| Fonts | No local font assets. Google font families are requested using `next/font/google`. |
| Public directory | No tracked files in `public/`; `public/assets/` contained no files during inspection. |

Image dimensions, rights, provenance, and compression for remote product/editorial URLs cannot be established from repository metadata alone. The JPEG supplied logo is not a transparent production-ready lockup; obtain approved vector/transparent and responsive variants in the design phase if available. Do not edit the supplied file as part of this audit.

## Design-system assessment

`app/globals.css` centralizes Tailwind v4 theme tokens for backgrounds, text, borders, brand roles and pastel utilities. The current system is therefore not entirely ad hoc, and components generally use semantic utility tokens. However, the current primary/secondary palette is an unrelated warm orange, purple and cyan set with cream, peach, sage, powder-blue, lavender and yellow surfaces. The proposed provisional forest/pale-blue/blush values are not applied. The future system should update the shared token layer first, while auditing contrast and component states rather than replacing colors piecemeal.

Typography currently pairs Playfair Display with Source Sans 3. Spacing mostly uses Tailwind utilities; repeated container widths include 1320px and 1360px, and breakpoints follow Tailwind’s `sm`, `md`, `lg`, and `xl`. Buttons, cards, forms and navigation are styled inline with utility strings rather than a small documented shared component library. Some visual patterns repeat across page-view files. No central spacing scale beyond Tailwind defaults, documented color-contrast matrix, or motion/reduced-motion policy was found.

Recommended future scope: define provisional brand tokens and neutral/on-color pairs; test WCAG contrast before approval; document typography scale, spacing/container widths, breakpoints, button/card/form/navigation states, focus states, image aspect/crop roles and reduced-motion behavior; then migrate shared shell and page components. Product-specific glaze values should remain content attributes, not be conflated with brand tokens.

## Responsive assessment (code inspection only)

No browser viewport tool was available; there are no observed screenshots or visual results for 1440, 1024, 768, 390, or 360 px. The following are code-only observations:

- Desktop header is enabled from Tailwind `lg` (1024 px); a mobile header, slide-out drawer, and fixed bottom navigation are used below that breakpoint. The mobile footer uses disclosure elements.
- Product cards support 1/2/3/4-column grids at successive breakpoints; the product detail, About, Social Impact, and portfolio layouts switch from single column to multi-column at `lg`/`md`.
- Mobile product filters have a show/hide control. Some horizontal navigation/filter strips intentionally use horizontal overflow and hidden scrollbars.
- The fixed mobile bottom bar contains several navigation groups and a prominent catalogue control; at 360/390 px the combined labels and minimum item widths merit visual, touch and overlap verification. This is a risk inferred from CSS, not a demonstrated overflow defect.
- The global layout reserves top spacing for the fixed header. Footer padding accounts for the mobile bottom bar near the page end; individual page layouts still require viewport review.
- No explicit safe-area inset handling, reduced-motion stylesheet, or documented target-viewport test was found.

Future visual verification should cover all requested widths, keyboard/zoom behavior, image crops, header/drawer, filter disclosure, forms, fixed controls, footer and long headings. Do not treat this code inspection as a passing responsive test.

## Functional assessment

| Feature | Classification | Evidence / qualification |
|---|---|---|
| Existing route rendering | **Working and verified (server/build only)** | Production returned 200 for `/`, `/products`, a sample product, `/social-impact`, and `/digital-catalogue`; Next build generated routes. No browser UI testing. |
| `www` canonical host | **Working and verified (HTTP)** | `https://www.memorymakers.solutions/` returned 308 to `https://memorymakers.solutions/`. |
| Search, catalogue filters/sort, mobile menu, carousel, swatches, tabs, and gallery controls | **Present but unverified in a browser** | Handlers/state are present in source and the app builds. Keyboard, actual rendered behavior, filter correctness at runtime, touch and visual states were not exercised. |
| Product detail/static params | **Present; build verified** | 12 product routes are generated by `generateStaticParams`; sample production URL returned 200. |
| Contact/quote/showroom booking | **Partially implemented** | Client-side required fields and success messages exist; handlers prevent default and set React state. No server action, API route, email integration, storage, or external form endpoint was found. |
| Product quote/sample modals | **Partially implemented** | Local fields and success copy are present; submit only updates `quoteSubmitted` / `sampleSubmitted`. No request is sent. |
| Brand asset upload | **Partially implemented** | File input is limited by `accept` and displays the selected filename; only the filename is stored, not file bytes or upload request. |
| Paperturn catalogue mode | **Partially implemented / unverified** | URL is parsed and accepted over HTTP or HTTPS, then placed in an iframe. No supplied production publication URL or browser verification. URL is not restricted to Paperturn host. |
| Sample impact CSV | **Present but unverified; sample-only** | Client-side Blob generation exists with hardcoded sample values. It is not a verified, real report. |
| WhatsApp action | **Missing** | No `wa.me` link or WhatsApp integration was found. |
| Social Work gallery/lightbox | **Missing** | No gallery route or lightbox implementation found. |
| Events browsing/enquiry experience | **Missing** | No `/events` route; live `/events` returned 404. Existing merchandise event references do not provide event service pages. |
| Placeholder contact links | **Broken for production use** | Source contains an all-zero phone number, placeholder showroom address and `hello@memorymaker.solution`; these are not verified company contacts and are used as links. |

## SEO assessment

- The root layout defines one title, description, Open Graph title/description/type, and Twitter card/title/description. Production HTML confirms these appear on `/`.
- No `metadataBase`, canonical URL, per-route `metadata`/`generateMetadata`, page-specific product metadata, explicit OG image, `robots` file, sitemap, or structured-data implementation was found.
- Live checks returned **404** for `/robots.txt` and `/sitemap.xml`.
- The `www` hostname redirects to the root domain with 308, consistent with the supplied production-domain direction.
- Product detail pages have slugs and static generation, but there is no product JSON-LD or route-specific title/description.
- Internal links cover current catalogue and utility routes. The proposed `/souvenirs`, `/events`, and `/social-work` architecture will require internal-link updates, canonical decisions and redirects. A future route migration should preserve old URLs and avoid duplicate-indexable content.
- Main content uses headings, but metadata uses the singular “Memory Maker” while the stated brand name is “Memory Makers”; footer uses the old `memorymaker.solution` domain.

## Accessibility assessment (source inspection only)

Positive patterns include semantic `<header>`, `<nav>`, `<main>`, `<footer>`, headings and links; descriptive `alt` text is generally supplied to image components; native checkboxes, radio buttons, selects and mobile `<details>` are used; icon-only controls usually have accessible labels.

Risks to address in a later design/implementation phase:

- Several visible labels in `ProjectBriefView` and `AboutShowroomView` are not associated with their inputs using `htmlFor`/`id`; some inputs rely on placeholder text for identification.
- Search input has a placeholder but no explicit accessible name. Menu and filter toggles omit state semantics such as `aria-expanded`/`aria-controls`.
- Product, portfolio and search overlays are visually modal-like `<div>` structures without consistent dialog semantics, `aria-modal`, focus trapping/restoration, or verified Escape behavior. The root header Escape listener does not itself provide complete dialog management.
- Focus styling is inconsistent; several link/button styles specify hover but no explicit `focus-visible` state. Some form controls suppress the outline while adding a ring, which should be tested for contrast and keyboard visibility.
- No `prefers-reduced-motion` treatment was found despite animated carousel/lookbook transitions and hover transforms.
- Contrast was not programmatically measured, and the proposed palette has not been applied. Do not infer WCAG AA compliance from appearance or token names.
- Touch target sizes and screen-reader behavior have not been tested with assistive technology or browser tools.

## Performance assessment

The production build succeeds and reports a 102 kB shared first-load JS baseline. Next’s build summary reports `/` at 166 kB first-load JS, `/digital-catalogue` at 177 kB, `/our-work` at 139 kB, `/social-impact` at 120 kB, and product detail at 121 kB. These are build-reported JavaScript sizes, not Core Web Vitals or field performance measurements.

Positive foundations: static prerendering is used for most pages; product details use static params; `next/image` is used with `sizes`, and above-fold hero/product images can be marked priority. Risks/opportunities: major page views are client components; large data and long view components ship with interactive code; many images are remote and pass through Next image optimization; the allowlist includes broad host paths; no image files are locally managed; Google font loading may depend on build-time retrieval if not cached. No Lighthouse, Web Vitals, bundle analyzer, or real-device measurement was available. No performance score is claimed.

## Security and deployment assessment

- The root response observed HSTS (`max-age=63072000`). The checked root response did not expose Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, or Permissions-Policy headers. This was a response snapshot, not an exhaustive header assessment of all routes.
- The Paperturn input accepts any syntactically valid HTTP(S) URL and renders it in an iframe. This is not evidence of script execution in the parent origin, but it enables arbitrary third-party embedding/tracking and insecure HTTP selection. A future implementation should use a confirmed provider/domain allowlist and appropriate iframe/referrer/sandbox policy.
- `.env.example` contains placeholder Gemini and app URL values, not observed live credentials. `.gitignore` ignores `.env*` except `.env.example`. No app API routes or secret-dependent server handlers were found in source. No secret values were printed.
- `next.config.ts` uses an image host allowlist; `vercel.json` is a minimal `framework: nextjs` declaration. No Vercel build configuration, DNS, production setting, or domain record was changed.
- `npm audit --omit=dev` reported **3 findings: 1 critical, 1 high, 1 moderate**. The production dependency tree includes `cross-spawn@7.0.6` through `@google/genai` → MCP SDK (reported critical command-injection advisory affecting Windows batch-file spawning), and vulnerable `postcss@8.4.31` nested under Next (high PostCSS advisories; Next is reported moderate through PostCSS). `npm audit` suggested a Next major-version update for the PostCSS chain. Applicability/reachability is not demonstrated for the deployed Linux request path; this remains a dependency remediation item, not a verified exploit.
- Full `npm audit` reports **21 total findings (18 moderate, 2 high, 1 critical)**; the additional findings include development dependency chains such as Firebase CLI and related transitive packages. Audit data is a point-in-time registry result and should be rechecked before a later release.
- Package constraints declare Next `^15.4.9` while the lock/build resolves 15.5.29; `eslint-config-next` is 16.0.8. Both lint and build pass, but aligning framework and lint-config majors should be evaluated during an authorized dependency update.

## Verification results

| Command/check | Result |
|---|---|
| `npm run lint` | **Pass**, exit 0. |
| `npx tsc --noEmit` | **Pass**, exit 0. |
| `npm run build` | **Pass**, exit 0. Optimized build and static generation completed; 12 product detail paths generated. |
| Existing tests | No test script or test files were present in the repository inventory; no test suite ran. |
| `npm audit --omit=dev` | **Fail/nonzero due to findings**: 3 production-tree vulnerabilities (1 critical, 1 high, 1 moderate). No fix command was run. |
| Full `npm audit` | 21 findings: 18 moderate, 2 high, 1 critical. No fix command was run. |
| Production GET route checks | 200: `/`, `/products`, `/products/matte-pastel-stoneware-mug`, `/social-impact`, `/digital-catalogue`; 404: `/events`, `/social-work`. |
| Production host/resource checks | `www` returned 308 to root domain; `/robots.txt` and `/sitemap.xml` returned 404. |
| Browser/viewport checks | Not available; no visual or interaction result is claimed. |

The TypeScript command generated `tsconfig.tsbuildinfo` during verification; it was removed. Final worktree check showed only the original untracked user logo plus the two requested report files.

## Prioritized findings

No P0 issue was verified. Severity describes audit priority, not an exploitability claim.

### MM-P1-01 — Lead forms report success without delivering submissions

- **Severity:** P1 — High
- **Category:** Functional / conversion
- **Affected files/routes:** [`ProjectBriefView.tsx`](../components/ProjectBriefView.tsx), [`AboutShowroomView.tsx`](../components/AboutShowroomView.tsx), [`ProductDetailView.tsx`](../components/ProductDetailView.tsx); `/contact`, `/request-a-quote`, `/about`, product details.
- **Evidence:** Submit handlers call `preventDefault()` and set local `submitted`/`quoteSubmitted`/`sampleSubmitted` state; no server action, API route, storage, email integration, or external form endpoint was found. The upload handler stores only a file name.
- **Current behavior:** UI shows “registered”, “logged”, or similar success language without sending the data.
- **Business impact:** Potentially loses high-intent souvenir leads and gives users a false impression that a request reached the business.
- **Recommendation:** In a later authorized phase, agree on a real, privacy-reviewed lead destination and upload flow; use explicit success/error states tied to verified server responses.
- **Reuse implications:** Retain form fields, query-to-product context and layout; replace the submit mechanism, not the catalogue or form UI wholesale.
- **Complexity:** Medium.

### MM-P1-02 — Placeholder/unverified contact details are wired as production actions

- **Severity:** P1 — High
- **Category:** Content / conversion / brand
- **Affected files/routes:** [`FooterShell.tsx`](../components/FooterShell.tsx), [`ProjectBriefView.tsx`](../components/ProjectBriefView.tsx), [`AboutShowroomView.tsx`](../components/AboutShowroomView.tsx).
- **Evidence:** Source includes `[Showroom Address Placeholder, City, Country]`, `+1 (000) 000-0000`, `tel:+10000000000`, and `hello@memorymaker.solution`; footer copyright/domain is `memorymaker.solution`. Header/footer logo is literal `[MEMORY MAKER LOGO]`.
- **Current behavior:** Placeholder phone/email/address appear in public-facing UI and phone/email links point to those values.
- **Business impact:** Users may be unable to contact the organization; apparent contact details and singular/old domain undermine trust and the required plural brand.
- **Recommendation:** Replace only with client-confirmed contact channels/address/domain; until supplied, use clearly labeled nonfunctional placeholders rather than live-looking fake contacts. Integrate approved logo assets only in a future authorized design phase.
- **Reuse implications:** Footer/navigation structure is reusable; values and logo slot require replacement.
- **Complexity:** Small for content insertion; Medium for responsive logo treatments.

### MM-P1-03 — Product inventory totals conflict with the actual data array

- **Severity:** P1 — High
- **Category:** Catalogue / content integrity
- **Affected files/routes:** [`catalog-data.ts`](../lib/catalog-data.ts), [`CatalogueView.tsx`](../components/CatalogueView.tsx), [`DigitalCatalogueView.tsx`](../components/DigitalCatalogueView.tsx).
- **Evidence:** `PRODUCTS` contains 12 records. UI copy advertises 140+ objects and category chips show counts such as 28, 34, 22, 19, 26, and 15; no CMS/feed is present in the repository.
- **Current behavior:** Filtered results and category counts are computed from 12 local product records while other visible counts imply a much larger catalogue.
- **Business impact:** A discrepancy between represented inventory and claims can confuse buyers and weaken product discovery. It is not evidence that the client's external catalog lacks other products.
- **Recommendation:** Reconcile the current records and figures with the client's actual catalogue source; retain and map existing product data. Generate displayed counts from the validated dataset or use approved aggregate copy.
- **Reuse implications:** Strongly favors preserving `ProductItem`, catalogue filters, category wrappers, detail pages and query behavior.
- **Complexity:** Medium.

### MM-P1-04 — High-impact business and social-impact claims lack source/provenance

- **Severity:** P1 — High
- **Category:** Content integrity / trust
- **Affected files/routes:** [`SocialImpactView.tsx`](../components/SocialImpactView.tsx), [`AboutShowroomView.tsx`](../components/AboutShowroomView.tsx), [`ProjectBriefView.tsx`](../components/ProjectBriefView.tsx), [`OurWorkView.tsx`](../components/OurWorkView.tsx), [`catalog-data.ts`](../lib/catalog-data.ts).
- **Evidence:** Hardcoded numerical metrics, certification/standard statements, supplier and artisan relationships, delivery regions, client placeholders, response-time promises and case-study details appear in code. The Social Impact page creates a downloadable CSV from values such as `CERT-2025-0842`, `180 hrs`, and `320 kg`. No source references, verification status, or external authoritative content feed is included.
- **Current behavior:** Specific claims render like factual business statements; one downloadable artifact is explicitly built from sample/hardcoded data.
- **Business impact:** Carrying unverified claims into production risks misleading customers and reputational/compliance issues. This audit does not conclude the claims are false.
- **Recommendation:** Treat all such content as unverified until the client approves it and supplies evidence. Remove fabricated-looking sample metrics from any public production experience or clearly label them as a non-public prototype in a later implementation.
- **Reuse implications:** Reuse visual section and card components, not claims or sample CSV values. The user-provided product catalogue remains a separate preservation target.
- **Complexity:** Medium (content/source validation); Large if claims require broad data governance.

### MM-P1-05 — Events and dedicated Social Work experiences are absent

- **Severity:** P1 — High
- **Category:** Information architecture / business fit
- **Affected files/routes:** [`app/`](../app), [`HomeView.tsx`](../components/HomeView.tsx), [`SocialImpactView.tsx`](../components/SocialImpactView.tsx), [`OurWorkView.tsx`](../components/OurWorkView.tsx).
- **Evidence:** No `/events` or `/social-work` route files exist; production GETs return 404. The only Social Impact page is `/social-impact`; event references occur mainly in merchandise-focused copy and case examples.
- **Current behavior:** The site does not provide complete Events service discovery or the requested separate Social Work information architecture.
- **Business impact:** The site does not express all three business divisions with equal clarity; users seeking those areas encounter no dedicated destination.
- **Recommendation:** Add `/events` and `/social-work` route families in a future authorized phase, using only verified service/content material. Preserve the existing souvenir catalogue under `/souvenirs` without treating Events as a merchandise category.
- **Reuse implications:** Reuse image cards, portfolio patterns, enquiry layout and global primitives; add separate content models and a distinct Social Work navigation/layout.
- **Complexity:** Large.

### MM-P1-06 — Dependency audit reports critical/high production-tree advisories

- **Severity:** P1 — High (triage required; no exploit verified)
- **Category:** Dependency security
- **Affected files:** [`package.json`](../package.json), [`package-lock.json`](../package-lock.json); runtime dependency tree.
- **Evidence:** `npm audit --omit=dev` reports 3 findings: critical `cross-spawn@7.0.6` (nested via `@google/genai`/MCP SDK), high vulnerable PostCSS via Next’s nested `postcss@8.4.31`, and moderate Next. Full audit reports 21 total (18 moderate, 2 high, 1 critical).
- **Current behavior:** Vulnerable ranges remain in the lockfile. Audit metadata describes command injection for Windows batch-file spawning and PostCSS XSS/source-map disclosures; the tested Vercel response runs on the production platform but vulnerability reachability was not demonstrated.
- **Business impact:** Unresolved dependency findings increase supply-chain and future build/runtime exposure; a blanket forced upgrade could be breaking.
- **Recommendation:** Have the release owner triage exploitability and upgrade paths in a separately authorized dependency task; re-run audit and tests. Do not run `npm audit fix --force` as part of this report-only task.
- **Reuse implications:** No catalogue/UI redesign is needed to address this finding. The unused-looking Gemini dependency/scaffold deserves verification before removal or retention.
- **Complexity:** Medium (version/compatibility assessment); potentially Large if a framework major upgrade is selected.

### MM-P2-01 — Global-only SEO metadata and missing crawl resources

- **Severity:** P2 — Medium
- **Category:** SEO / discoverability
- **Affected files/routes:** [`app/layout.tsx`](../app/layout.tsx), `app/` route tree.
- **Evidence:** Only root-layout metadata is exported; no canonical, `metadataBase`, route/product metadata, sitemap, robots, or structured data was found. Production `/robots.txt` and `/sitemap.xml` return 404.
- **Current behavior:** Page routes inherit the same generic title/description; route-specific search/social snippets and crawl guidance are absent.
- **Business impact:** New Souvenirs, Events, and Social Work content may be poorly described or indexed, and route migration could create duplicate/obsolete URLs without a canonical/redirect plan.
- **Recommendation:** Define production `metadataBase`, per-route metadata, product metadata/structured data where appropriate, a sitemap and robots policy; preserve redirects and canonicals during migration.
- **Reuse implications:** Metadata can be added at route/layout level without replacing catalogue UI or data.
- **Complexity:** Medium.

### MM-P2-02 — Logo is not integrated and no production variants are stored

- **Severity:** P2 — Medium
- **Category:** Brand assets / design readiness
- **Affected files/routes:** [`photos/logo].jpeg` (untracked user asset), [`HeaderShell.tsx`](../components/HeaderShell.tsx), [`FooterShell.tsx`](../components/FooterShell.tsx), `public/`.
- **Evidence:** One opaque JPEG at 1582×1600 is present outside `public/`; no other logo file or tracked public asset exists. Five header/footer placements display `[MEMORY MAKER LOGO]`.
- **Current behavior:** The supplied brand image is unused; production code renders text placeholders and does not show the supplied tagline.
- **Business impact:** Current brand presentation does not match the client-provided logo or tagline; square, background-baked JPEG may not fit all navigation contexts.
- **Recommendation:** In the later design phase, request approved vector/transparent and responsive variants (and favicon if available), verify the provisional color samples, and plan header/footer logo lockups. Do not alter the provided asset during this audit.
- **Reuse implications:** Replace the placeholder slots; keep navigation/footer structures otherwise reusable.
- **Complexity:** Small to Medium.

### MM-P2-03 — Accessibility semantics and keyboard behavior need validation

- **Severity:** P2 — Medium
- **Category:** Accessibility
- **Affected files/routes:** [`ProjectBriefView.tsx`](../components/ProjectBriefView.tsx), [`AboutShowroomView.tsx`](../components/AboutShowroomView.tsx), [`HeaderShell.tsx`](../components/HeaderShell.tsx), [`ProductDetailView.tsx`](../components/ProductDetailView.tsx), [`OurWorkView.tsx`](../components/OurWorkView.tsx), [`app/globals.css`](../app/globals.css).
- **Evidence:** Labels are not consistently programmatically associated with inputs; modal-like overlays lack consistent dialog/focus semantics; toggles lack expanded-state attributes; global reduced-motion rules and a consistent `focus-visible` system were not found.
- **Current behavior:** Some controls have accessible names and native semantics, but keyboard focus, screen-reader announcements and dialog focus management are incomplete or unverified.
- **Business impact:** Keyboard and assistive-technology users may have difficulty understanding form fields, toggles, dialogs, and navigation state.
- **Recommendation:** Audit with keyboard and assistive technology; associate labels, provide state semantics, add dialog focus/escape/restoration, establish visible focus and reduced-motion support, then validate color contrast against WCAG 2.2 AA.
- **Reuse implications:** Improvements can be made in shared shell/form/modal patterns and reused across new sections.
- **Complexity:** Medium.

### MM-P2-04 — Remote-image dependency and missing approved local asset library

- **Severity:** P2 — Medium
- **Category:** Assets / performance / provenance
- **Affected files:** [`catalog-data.ts`](../lib/catalog-data.ts), page-view components, [`next.config.ts`](../next.config.ts), `public/`.
- **Evidence:** Product, lookbook, portfolio and editorial imagery uses remote Googleusercontent URLs; no tracked local public assets were found. Remote image dimensions/provenance are not documented in source.
- **Current behavior:** Rendering depends on third-party URLs and Next image optimization; no local approved photo library or content metadata is managed here.
- **Business impact:** Assets may not reflect the client’s actual product/event/social portfolio; availability, ownership, size/crop and accessibility descriptions cannot be centrally validated from this repo.
- **Recommendation:** Obtain approved licensed images and metadata, store/serve them using the future asset strategy, and preserve `SiteImage` fallback behavior. Avoid assuming that the client’s later event photographs are already present.
- **Reuse implications:** Reuse `SiteImage`, but replace/verify source URLs and descriptive alt text as assets are approved.
- **Complexity:** Medium.

### MM-P2-05 — Externally entered URL can embed any HTTP(S) origin

- **Severity:** P2 — Medium
- **Category:** Security / privacy / integration
- **Affected files/routes:** [`DigitalCatalogueView.tsx`](../components/DigitalCatalogueView.tsx), `/digital-catalogue`.
- **Evidence:** URL parsing accepts both `http:` and `https:` and assigns the parsed URL directly to an iframe `src`; no host allowlist, sandbox, or explicit referrer policy is present.
- **Current behavior:** A user can embed a third-party origin unrelated to Paperturn; no production URL is supplied. This is not a demonstrated same-origin script-injection vulnerability.
- **Business impact:** Unexpected third-party content, insecure mixed-content failures, tracking, or phishing-like content could be shown within the branded site.
- **Recommendation:** If retaining this feature, constrain allowed provider hosts and HTTPS, verify the provider’s required embed URL format, and apply appropriate iframe sandbox/referrer controls.
- **Reuse implications:** The native lookbook remains reusable regardless of whether the optional embed feature is retained.
- **Complexity:** Small to Medium.

### MM-P2-06 — One shared shell and large client components constrain separate experiences

- **Severity:** P2 — Medium
- **Category:** Architecture / maintainability / performance
- **Affected files:** [`app/layout.tsx`](../app/layout.tsx), page-view components, [`package.json`](../package.json).
- **Evidence:** Root layout owns the same `HeaderShell`/`FooterShell` for every route; most long page views are client components. The build reports 102 kB shared first-load JS and up to 177 kB for a route. `eslint-config-next` is 16.0.8 while Next resolves to 15.5.29.
- **Current behavior:** Merchandise navigation and client code are inherited by the single Social Impact page; new visually distinct Social Work pages would need a shell boundary. Build currently succeeds despite version-major mismatch.
- **Business impact:** Adding multiple branded experiences directly into the current shell risks duplicated navigation, unnecessary client JavaScript and harder future maintenance.
- **Recommendation:** In a later phase, define a thin root document layout and separate main-site/social-work layouts; extract shared server-renderable content and common UI only where useful. Align compatible framework/lint package versions during a planned dependency change.
- **Reuse implications:** Shared design primitives, image handling and data contracts remain reusable; page shells should be independently composed.
- **Complexity:** Medium to Large.

### MM-P3-01 — Legacy scaffold identity and year-stamped copy remain

- **Severity:** P3 — Low
- **Category:** Maintenance / brand consistency
- **Affected files:** [`package.json`](../package.json), [`metadata.json`](../metadata.json), `.env.example`, multiple page-view components.
- **Evidence:** Package/app metadata is still named `ai-studio-applet`, Gemini capability/environment notes remain, and several UI sections say “2025 Edition” or “Updated for 2025”.
- **Current behavior:** Internal product and content labels do not consistently reflect the Memory Makers production brand/current catalogue cycle.
- **Business impact:** Can confuse future maintainers and make content appear stale; no exposed secret or active Gemini feature was found in app source.
- **Recommendation:** Confirm whether AI Studio scaffolding is intentional, then clean only what is demonstrably obsolete in a later authorized maintenance task; make catalogue edition/date content source-driven.
- **Reuse implications:** Does not affect catalogue component reuse.
- **Complexity:** Small.

### MM-P3-02 — No automated UI regression tests are included

- **Severity:** P3 — Low
- **Category:** Quality assurance
- **Affected files:** `package.json`; repository test inventory.
- **Evidence:** Package scripts include dev/build/start/lint/clean but no test script; no test files were found in the source inventory.
- **Current behavior:** Lint, typecheck, and production build provide static validation but no repeatable tests for filter behavior, lead routing, menus, or migration redirects.
- **Business impact:** Route and behavior regressions during a broad information-architecture change may be harder to catch.
- **Recommendation:** In the later implementation phase, add focused tests around catalogue filtering/query behavior, redirects, form success/error integration, and division navigation once the implementation contracts are agreed.
- **Reuse implications:** Tests should lock in preserved catalogue behavior rather than require a new catalogue implementation.
- **Complexity:** Medium.

## Reuse opportunities and missing inputs

### Preserve and reuse

- `ProductItem`, `PRODUCTS`, category values and slugs, existing catalogue/detail views, category route wrappers, query-based product search, filters, product images/gallery references, specification components, and digital-lookbook interaction.
- Shared responsive image fallback, typography/layout utilities, header search concepts, footer grouping, portfolio card/filter/modal patterns, and verified form-field context.
- Current product route generation and category slug mapping; keep existing URLs resolving during any migration.

### Content/assets still required from the client

- Approved company introduction, brand story and exact legal/organizational identity.
- Verified list of product records, categories, current specifications, customization terms, actual product imagery, and digital catalogue publication/download source.
- Events service description, approved event categories/capabilities, event enquiry process, project case studies and licensed photographs/captions.
- Social Work mission/initiatives, verified outcomes, organizational/legal relationship details (if any), leadership/contact information, approved project narratives and gallery photos.
- Current contact email, phone/WhatsApp if used, address/location, actual showroom status/hours, privacy/terms copy.
- Evidence and approval for every certification, client, testimonial, numeric impact metric, service promise and response-time statement that may be retained.
- Logo source variants suitable for web navigation and social sharing; confirm final palette and typography.

## Final recommendations

1. Treat the current repository as a strong catalogue/UI starting point, not a blank slate. Preserve the existing data and components while validating which records reflect the actual production catalogue.
2. Prioritize a verified lead-capture path and replace public-facing fake contact details before relying on the current site for enquiries.
3. Review unsupported claims and sample outputs with the business owner before moving any copy into the redesigned site.
4. Plan `/souvenirs` as a route reorganization with legacy redirects/aliases, and create separate Events and Social Work content models.
5. Define parent/social layout boundaries before implementing the Social Work route family; do not assume organization/legal relationships.
6. Request and inventory approved imagery/logo variants; use explicitly labeled placeholders rather than fabricated event, client, testimonial, or impact content.
7. Address SEO, accessibility and security findings in their own implementation stages. Triage dependency advisories without an unreviewed forced major upgrade.
8. Perform browser-based responsive/keyboard testing at 1440, 1024, 768, 390, and 360 px once a preview environment is available.

