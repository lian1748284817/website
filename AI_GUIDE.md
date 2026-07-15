# AI Guide

This repository is an Astro + Tailwind CSS static website for a precision-machining company. It was adapted from ScrewFast, but the active product is no longer a general landing/blog/docs template.

## Product Boundaries

- Build a simple multilingual company display website focused on credibility, machining capability, equipment, cases, quality control, and drawing-based inquiries.
- Support Chinese, English, and Japanese with separate, shareable URLs.
- Do not add login, ecommerce, pricing, news/blog, cart, payment, order tracking, CMS, or real backend upload handling unless explicitly requested.
- Treat the supplied business documents as source material, not automatically approved public copy. Resolve contradictions and privacy issues first.

## Active Routes

The root route `/` currently renders the Chinese homepage directly. It does not redirect.

```text
/zh/  /en/  /ja/
/:locale/about/
/:locale/capabilities/
/:locale/equipment/
/:locale/cases/
/:locale/quality/
/:locale/contact/
```

All three locales currently use the same route slugs. Static paths are generated in `src/pages/[locale]/index.astro` and `src/pages/[locale]/[page].astro`.

## Runtime/Page Composition

```text
Astro route
  -> MainLayout
     -> Meta
     -> Navbar
     -> localized page component
     -> FooterSection
```

`MainLayout.astro` also loads global styles, dark-mode initialization, Lenis, and Preline.

## Key Files

- `src/pages/index.astro`: root Chinese homepage.
- `src/pages/[locale]/index.astro`: localized home static paths.
- `src/pages/[locale]/[page].astro`: localized subpage static paths and page-component dispatch.
- `src/layouts/MainLayout.astro`: shared document shell.
- `src/components/sections/machining/MachiningHome.astro`: homepage layout.
- `src/components/sections/machining/Machining{About,Capabilities,Equipment,Cases,Quality,Contact}Page.astro`: subpage layouts; copy comes from `src/i18n`.
- `src/components/sections/navbar&footer/Navbar.astro`: localized navigation.
- `src/components/sections/navbar&footer/FooterSection.astro`: localized footer.
- `src/components/ui/LanguagePicker.astro`: equivalent-page language links and dropdown behavior.
- `src/i18n/config.ts`: locale/route source of truth and path helpers.
- `src/i18n/types.ts`: required common and page-level translation structures.
- `src/i18n/index.ts`: typed message registry and lookup functions.
- `src/i18n/{zh,en,ja}/common.ts`: shared navigation, CTA, footer, and page-introduction copy.
- `src/i18n/{zh,en,ja}/{home,about,capabilities,equipment,cases,quality,contact}.ts`: homepage and subpage copy.
- `src/data_files/machiningAssets.ts`: shared machining-page image registry.
- `src/data_files/constants.ts`: site-wide SEO/OG defaults.
- `src/components/Meta.astro`: canonical, alternate-language, Open Graph, X/Twitter, manifest, and favicon metadata.

## Path Aliases

Use aliases defined in `tsconfig.json`:

| Alias           | Resolves to            |
| --------------- | ---------------------- |
| `@/*`           | `src/*`                |
| `@components/*` | `src/components/*`     |
| `@data/*`       | `src/data_files/*`     |
| `@images/*`     | `src/images/*`         |
| `@scripts/*`    | `src/assets/scripts/*` |
| `@styles/*`     | `src/assets/styles/*`  |

## Current Multilingual Flow

### 1. Locale and route definitions

`src/i18n/config.ts` defines:

```ts
export type Locale = 'zh' | 'en' | 'ja';
export type RouteKey =
  | 'home'
  | 'about'
  | 'capabilities'
  | 'equipment'
  | 'cases'
  | 'quality'
  | 'contact';
```

`locales` controls which locale homepages/subpages are statically generated. `routeSegments` maps a stable `RouteKey` to each locale's URL segment. `pathFor(locale, route)` creates links.

### 2. Locale detection

`getLocaleFromPath(pathname)` reads the first URL segment and falls back to Chinese. Navbar and footer use it with `getCommonMessages(locale)`.

### 3. Current-page detection

`getRouteKeyFromPath(pathname)` converts the URL back to the stable route key. This allows language switching to preserve the current page.

Example:

```text
/zh/equipment/ -> route key: equipment -> /ja/equipment/
```

### 4. Static route generation

- `[locale]/index.astro` generates one homepage for every entry in `locales`.
- `[locale]/[page].astro` combines every locale with every public subpage route.
- The selected locale and route key are passed to the appropriate page component.

### 5. Language picker

`LanguagePicker.astro`:

1. resolves the current `RouteKey` from `Astro.url.pathname`;
2. loops over `locales`;
3. calls `pathFor(targetLocale, currentRoute)`;
4. renders normal links to equivalent static pages.

The switch is URL-based navigation, not client-side text replacement. This supports shareable URLs, static rendering, and search-engine indexing.

### 6. Current content storage and migration state

The typed locale layer is implemented for the complete public website:

- `config.ts` owns locale definitions, route keys, locale metadata, and path helpers.
- `types.ts` defines the shared common structure and derives each page structure from the Chinese source module.
- `zh/en/ja/common.ts` contains shared navigation, CTA, footer, placeholder, and page-introduction copy.
- `zh/en/ja/{home,about,capabilities,equipment,cases,quality,contact}.ts` contains page copy.
- `index.ts` registers every locale with `satisfies Record<Locale, ...>` and exposes typed getters.
- Homepage and all six subpage components now contain layout only and read messages through typed getters.
- `machiningAssets.ts` contains only shared image imports.

Missing common or page fields now fail during Astro's TypeScript check.

## Target Multilingual Architecture

Use Chinese as the approved business source language, while keeping all locale files structurally identical and type-checked.

Current multilingual structure:

```text
src/i18n/
  config.ts
  types.ts
  zh/
    common.ts
    home.ts
    about.ts
    capabilities.ts
    equipment.ts
    cases.ts
    quality.ts
    contact.ts
  en/
    common.ts
    home.ts
    about.ts
    capabilities.ts
    equipment.ts
    cases.ts
    quality.ts
    contact.ts
  ja/
    common.ts
    home.ts
    about.ts
    capabilities.ts
    equipment.ts
    cases.ts
    quality.ts
    contact.ts
  index.ts
```

Principles:

- Components contain layout and rendering only.
- Locale modules contain display copy only.
- Stable business records use IDs such as `cnc-milling`, `machine-850`, and `case-automation-camera-fixture`.
- Shared facts such as equipment counts should have one source record, with localized labels/descriptions layered on top.
- Every locale module must satisfy the same TypeScript type so missing or renamed fields fail during build.
- Adding a locale should require adding it to `locales`, `localeLabels`, metadata mapping, and a complete locale module; page components should not change.
- Route keys remain stable even if localized URL slugs are introduced later.

Example type-checking pattern:

```ts
// types.ts: Chinese defines the required field structure.
export type CommonMessages = typeof import('./zh/common').common;

// en/common.ts and ja/common.ts must match it.
export const common = {
  // ...
} satisfies CommonMessages;
```

For repeated business data, prefer a fact/translation split:

```text
business-data/equipment.ts     IDs, quantities, public technical facts
i18n/zh/equipment.ts           Chinese names and descriptions
i18n/en/equipment.ts           English names and descriptions
i18n/ja/equipment.ts           Japanese names and descriptions
```

This prevents a translated file from accidentally changing a quantity, tolerance, or machine model.

## Next Architecture Steps

The page-copy migration is complete. Continue with the business-data layer when confirmed company information is integrated:

1. Separate equipment/case facts from translated descriptions.
2. Add stable fact IDs and build-time checks for referenced record IDs.
3. Add Chinese source-version and English/Japanese review-status tracking for approved copy.
4. Keep sensitive customer, drawing, and case information out of public locale files.

## Editing Rules

- Do not edit the English and Japanese versions independently before the Chinese source content is approved.
- Keep route keys and business record IDs stable; translate labels, not identifiers.
- Avoid unsupported claims such as exact tolerances, certifications, equipment quantities, customer names, or full inspection unless explicitly confirmed for public use.
- Do not implement real form/file upload handling in version one.
- Preserve responsive behavior for Chinese, English, and Japanese text.
- Use existing Tailwind/Preline patterns unless a reusable component clearly reduces duplication.
- When changing locale/route helpers, verify every locale's equivalent-page switch and alternate-language metadata.

## Commands and Verification

```bash
pnpm dev
pnpm build
pnpm preview
pnpm format:check
pnpm format:fix
```

`pnpm build` runs `astro check`, `astro build`, and `process-html.mjs`.

After localization changes, verify:

- build diagnostics;
- all locale/route combinations;
- language switching from every route;
- `html lang` values;
- canonical and alternate-language links;
- mobile overflow for Chinese, English, and Japanese;
- no missing or fallback placeholder strings.

## Known Placeholders

The current site still needs real company data, brand assets, photos, equipment information, sanitized cases, confirmed contact methods, and approved English/Japanese translations before launch.
