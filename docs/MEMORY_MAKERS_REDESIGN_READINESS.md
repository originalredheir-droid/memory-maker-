# Memory Makers Redesign Readiness

This report translates the repository audit into a preservation-first blueprint for a later, separately authorized redesign. It does not authorize or implement route, component, data, design, content, DNS, or deployment changes.

## Readiness summary

The current Next.js application is technically capable of supporting the proposed parent site and a nested Social Work experience. Existing route-space is available for `/souvenirs`, `/events`, and `/social-work`; current App Router build and static product-page generation work. The main obstacle is not framework capability but the gap between the current merchandise-led information architecture and the requested three-division business structure, plus unfinished lead delivery, unverified content, absent approved local media, and missing SEO/accessibility validation.

**Overall redesign complexity: Large.** A staged redesign can preserve the catalogue as a central asset. Avoid treating the three-division brief as justification for rebuilding the product catalog.

## Current versus proposed website architecture

### Current application

- One Next.js App Router application with one root layout.
- Root layout includes the same global header and footer for all routes.
- Product and category pages live at `/products`, `/products/[slug]`, and six product-category routes at the root.
- `/collections` is another catalogue view, not a separate collections model.
- About/showroom, Our Work, Social Impact, Contact/Quote and Digital Catalogue are separate root routes.
- Static product and case/lookbook data live in TypeScript arrays; no CMS, database, admin or application API route was found.
- No `/souvenirs`, `/events`, or `/social-work` route currently exists.

### Proposed parent website

| Route | Future responsibility | Existing code/data relationship |
|---|---|---|
| `/` | Brand-first homepage that presents Souvenirs, Events, and Social Work with comparable hierarchy. | Reuse selected hero/editorial section patterns, `SiteImage`, product/category entry cards, and verified work patterns. Replace the merchandise-only content hierarchy. |
| `/souvenirs` | Souvenirs division landing and product discovery entry point. | Reuse `CatalogueView`, `PRODUCTS`, category model, search/filter/sort and detail UI. Keep old route aliases/redirects. |
| `/souvenirs/[category]` (or equivalent) | Category browsing under Souvenirs. | Map existing category names/slugs; preserve the current `initialCategory` behavior. Route naming can be finalized before implementation. |
| `/souvenirs/[category]/[slug]` (or equivalent) | Product detail page, specifications, approved imagery, and enquiry action. | Reuse `ProductDetailView` and product data schema, with redirects from `/products/[slug]`. |
| `/events` | Events division landing with approved service/capability information and portfolio discovery. | No direct page exists. Reuse shared layout primitives and selected `OurWorkView` gallery/card patterns, not merchandise case content or unverified capabilities. |
| `/about` | Parent Memory Makers introduction and brand story. | Existing `/about` is a showroom/capability page; retain verified material and reframe around all divisions. |
| `/contact` | Contact options and general enquiry route. | Existing route uses `ProjectBriefView`; preserve form context/layout but implement actual delivery and replace placeholder channels. |

### Proposed Social Work experience

- `/social-work`
- `/social-work/about`
- `/social-work/initiatives`
- `/social-work/gallery`
- `/social-work/contact`

No current path conflicts with this route family. The current `/social-impact` is one route and can be evaluated for a redirect or a transition page after the new information architecture and canonical strategy are approved. Do not silently equate the current Social Impact page with a verified NGO or legal entity.

### Layout boundary and future subdomain feasibility

The present root layout always renders the global Memory Makers header and footer. To support a visibly distinct Social Work navigation while sharing the parent brand, a future implementation should make the root layout a thin document shell and place the main-site shell and Social Work shell in separate nested layouts (route groups or equivalent App Router organization). The Social Work layout can provide its own navigation and page frame while using common design tokens, image components, brand link, and accessible primitives.

Implementing `/social-work/*` inside the current Next.js app is feasible. A later move or mapping to `social.memorymakers.solutions` can be considered through Vercel domain assignment plus hostname-based routing/rewrites, or a separately deployed project if independent publishing/security/content ownership is required. The choice depends on deployment independence and organizational governance. This audit did not create a subdomain, configure Vercel, or modify DNS.

## Catalogue preservation strategy

### Existing assets to preserve

The current catalogue is a working architectural asset, even though its content requires confirmation:

- `ProductItem` schema, product and category slugs, MOQ/lead-time and specification fields.
- 12 current `PRODUCTS` records and six category values.
- `CatalogueView` shared listing implementation and search/filter/sort/grid/list interactions.
- Six root category route wrappers that set an initial category.
- `/products/[slug]` route and `generateStaticParams()` behavior.
- `ProductDetailView` imagery, specification sections, customization UI, pairings and enquiry entry points.
- Digital lookbook component and category access patterns.

### Reorganization approach

1. Establish an authoritative product catalogue snapshot and compare it with the 12 local records. Validate product title, category, image ownership, specifications, customization, MOQ and lead-time before publishing.
2. Introduce `/souvenirs` as a new route shell around the existing catalogue rather than replacing the catalogue implementation.
3. Keep the product schema and reusable components stable while route wrappers are added for the new path structure.
4. Choose canonical category and detail URLs. Redirect or alias all existing category routes and `/products/[slug]` paths; keep old URLs resolving and avoid duplicate indexable pages.
5. Preserve query behavior for search/category/occasion if the new route format changes. Add migration tests for representative category and product URLs.
6. Preserve current digital catalogue access, but replace or verify the actual publication, edition and download/embed source when supplied.
7. Treat enquiry delivery as a separate functional requirement: carry the chosen product/category into a validated backend submission and provide real success/error results.

### Specific discrepancy to resolve

The code contains 12 product records while the interface advertises 140+ objects and category counts substantially above the local records. This does **not** prove that the external client catalogue has only 12 products. It does mean the local source and displayed totals cannot both be assumed authoritative. Reconcile against the real catalogue; do not throw away the existing implementation or manufacture additional records to match displayed numbers.

## Recommended homepage structure

The homepage should tell the parent-brand story first and introduce the three equal divisions before deep product browsing. An evidence-safe content outline:

1. Brand-first hero using approved Memory Makers logo, tagline and client-provided photography; use a clear route/action for each division.
2. Three equally weighted division entry panels:
   - Souvenirs: browse products, categories and digital catalogue.
   - Events: explore only client-confirmed event categories/services and enquiry path.
   - Social Work: enter the dedicated Social Work experience.
3. A concise parent-brand introduction using approved company content.
4. Distinct visual/editorial transitions and approved photographs for the divisions.
5. A verified portfolio preview split by division, rather than implying merchandise projects demonstrate event-management capability.
6. A parent-level enquiry/contact section with actual working routes/channels.
7. Shared footer with legal/contact content approved by the client.

Existing hero carousel, campaign block, editorial section spacing, product category cards, image fallbacks and CTA patterns may be reused selectively. Replace the product-only header priorities, placeholder client marks, stale edition dates, and unverifiable metrics. Use clearly labeled content placeholders only where the client approves that approach; do not fill content gaps with invented copy or “sample” achievements that appear real.

## Events section requirements

The Events division needs its own service story and discovery model; it should not be represented solely by event merchandise.

### Potential architecture (subject to confirmed content)

- `/events`: overview and event categories.
- Optional future nested pages for approved services or event types if the client supplies enough distinct content.
- Portfolio/gallery sections with an event type, project summary, approved event photos, descriptions and enquiry action.
- Enquiry form context that identifies an Events request and asks only for the information the team needs.

Potential event categories supplied in the brief include Corporate, Conferences, Exhibitions, College, Cultural Programmes, Weddings, Social Events, and Other. These are route/content taxonomy candidates, not evidence that the business currently offers a particular service. The client must confirm actual service capabilities, event coverage and project content.

`OurWorkView` provides reusable visual patterns for a project grid, filters, large featured story and enquiry action. Its case studies currently describe gifting/merchandise production and include placeholder identities; do not relabel those as event-management case studies. The repository has no local event-photo inventory, gallery schema, or dedicated event routes.

## Social Work section requirements

The future Social Work experience should have:

- Its own internal homepage and navigation.
- About and organization-context pages using client-approved identity/legal details.
- Initiatives with verified program descriptions and current status.
- A gallery using approved photos, captions, consent/rights data, and accessible descriptions.
- Contact and enquiry routing appropriate to the confirmed organization.
- A clear connection back to the Memory Makers parent brand without assuming that both names represent the same legal entity.

The existing `/social-impact` page can contribute layout ideas, section composition, image handling and accessible content structures. It should not be treated as an approved source of claims: the current implementation includes hardcoded metrics, standards, case details and downloadable sample ledger values without provenance. No separate initiatives or gallery interactions exist today.

When implementing nested routes, verify the shared shell does not render two headers/footers. Plan how the current `/social-impact` route should be handled, including canonical/redirect behavior and any search backlinks, before cutover.

## Logo and colour integration requirements

### Current state

- Only one supplied asset, `photos/logo].jpeg`, exists locally. It is an opaque 1582×1600 JPEG with a pale-blue background, green mark/wordmark, pink flourish and tagline.
- No transparent logo, SVG/vector file, horizontal/compact lockup, favicon, or local public image assets were found.
- Current header and footer use `[MEMORY MAKER LOGO]` text placeholders; the tagline is not in page source.
- Existing theme tokens use warm orange, purple, cyan and pastel surfaces, not the provisional green/blue/pink palette.

### Future design-system scope

Treat these as candidate starting tokens, pending client approval and contrast checks:

- Forest green `#034123` — candidate primary/action/text accent; test foregrounds on all surfaces.
- Pale blue `#BFE0E8` — candidate brand surface, not automatically a text color.
- Blush pink `#FDE6F5` — candidate accent/surface, not automatically a text color.
- Add supporting off-white, neutral gray, dark ink, border and state colors with documented contrast pairings.

The later design-system migration should centralize color roles and neutrals, typography scale, spacing/container widths, buttons, form controls, cards, navigation, focus/hover/disabled states, border/shadow/image treatments, responsive rules, and reduced-motion behavior. Compute WCAG contrast for actual text/action combinations before sign-off. Avoid applying the logo-derived palette directly to every current component without establishing accessible roles.

## Shared component opportunities

| Shared capability | Existing basis | Future direction |
|---|---|---|
| Image loading/fallback | `SiteImage` and Next image config | Keep a reusable image wrapper; support approved local assets, meaningful alt text and consistent ratios. |
| Product discovery/detail | `CatalogueView`, `ProductDetailView`, `ProductItem` | Retain and re-theme; preserve filter and route semantics through migration. |
| Navigation/footer | `HeaderShell`, `FooterShell` | Separate parent-site and Social Work shells, with shared accessible primitives and correct contact details. |
| Editorial cards/sections | `HomeView`, `OurWorkView`, `AboutShowroomView` | Extract only recurring patterns that simplify code; avoid a generic component abstraction for unique editorial sections. |
| Form fields and validation | `ProjectBriefView`, booking and product modals | Reuse field patterns, but add one real submission contract, field labeling, server validation and accessible feedback. |
| Portfolio/gallery | `OurWorkView` and `SiteImage` | Share presentational card/gallery components while using separate Events, Souvenirs and Social Work data schemas. |
| Tokens | Tailwind v4 `@theme` in `globals.css` | Extend/replace shared tokens as an explicit design-system migration with measured contrast. |

## Implementation risks and decisions for the authorized phase

| Risk / decision | Why it matters | Decision needed before implementation |
|---|---|---|
| Existing catalogue data is small relative to displayed counts | Could represent only a subset, fixture data, or stale data; repository does not establish which. | Client provides authoritative product data and approves any records/specifications to retain. |
| Lead forms do not deliver submissions | Existing UX implies a completed request. | Select a verified email/API/CRM destination, data-retention/privacy requirements and upload constraints. |
| Many client-facing claims lack evidence | Reusing current copy risks carrying false or outdated statements. | Approve claims and source owner; otherwise use explicitly marked content placeholders. |
| `/products` and category URL migration | Existing traffic/backlinks can be lost or duplicate URLs indexed. | Final route pattern, redirect map, canonical policy and launch verification. |
| Independent Social Work visual system | Root layout currently imposes the same header/footer. | Decide shared brand elements vs separate shell, ownership and navigation model. |
| Future `social.memorymakers.solutions` | Same-app route vs independent deployment affects routing, analytics, publishing and access. | Decide whether hostname mapping is sufficient or separate deployment is required; domain/DNS work remains separately authorized. |
| Remote image URLs and supplied logo format | Rights, availability, crop, transparency and local asset distribution are not established. | Client supplies licensed, approved image library and logo variants with usage notes. |
| Dependency advisories/framework mismatch | Fixes may require nontrivial major-version upgrades. | Release owner approves dependency upgrade path and compatibility test matrix. |
| Responsive/accessibility unknowns | No browser/viewport testing occurred. | Provide a preview browser/test workflow and accessibility review before sign-off. |
| AI Studio scaffold references | App metadata and package names differ from the requested business app identity. | Confirm whether Gemini/AI Studio integration is intentional before removing or retaining dependencies/config. |

## Recommended phased execution sequence

This is a future implementation sequence, not work performed by this audit.

### Phase 0 — Content, asset, and technical sign-off

- Confirm source of truth for products and reconcile 12 local records with the actual catalogue.
- Obtain verified contact details, service definitions, approved brand story, legal/organization relationship information, project claims and content ownership.
- Gather approved logo variants, product/event/social photographs, captions, alt-text guidance, image rights and digital-catalogue source.
- Triage `npm audit` findings and agree a framework/lint dependency strategy.
- Define enquiry destination, file-upload policy, privacy expectations and error behavior.

### Phase 1 — Design-system and route architecture

- Approve brand colors/typography and test accessible pairings.
- Define reusable tokens and shared responsive primitives.
- Decide the main-site and Social Work layout boundaries, navigation and common-brand elements.
- Approve the new route map, canonical paths, legacy redirect table and sitemap strategy.

### Phase 2 — Parent website and preserved Souvenirs

- Rebuild the homepage hierarchy around the three divisions using verified assets/content.
- Introduce `/souvenirs` while adapting the existing catalogue and product detail wrappers.
- Keep current catalogue data, category behavior, search/filter, image fallback and product routes available during migration.
- Add redirect/alias coverage and route-level metadata; verify actual enquiry navigation.

### Phase 3 — Events and Social Work experiences

- Add `/events` using confirmed event categories, services, photographs and a dedicated enquiry context.
- Add `/social-work` nested pages with a clear, separately governed content model and navigation.
- Decide and implement the existing `/social-impact` redirect/transition only after content ownership and SEO decisions.

### Phase 4 — Functional integrations and quality hardening

- Connect all forms and uploads to approved systems with server validation and explicit error/success feedback.
- Restrict and harden any external publication iframe if retained.
- Complete accessibility review, responsive visual testing at 1440/1024/768/390/360 px, internal-link checks, route migration checks, SEO crawl checks, and performance measurement.
- Re-run lint, typecheck, build, tests and dependency audit; verify production redirects and metadata after launch authorization.

## Final recommendation

Proceed with a layered redesign, not a catalogue replacement. Preserve the existing souvenir data model, listing/detail implementations, query/filter behavior, and digital-lookbook feature while validating their real-world data. Build the new division architecture and brand presentation around that foundation. Treat functional lead delivery, content verification, legal/organizational clarity, approved assets, accessibility, SEO and dependency triage as explicit release workstreams rather than assuming the current demo-like implementations already satisfy them.

