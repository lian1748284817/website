# Precision Machining Website

A multilingual Astro static website for a precision CNC machining company. The project was adapted from the MIT-licensed ScrewFast template and now focuses on company credibility, machining capabilities, equipment, representative cases, quality control, and drawing-based inquiries.

## Current Scope

- Static display website with no backend, CMS, account system, ecommerce, or order workflow.
- Languages: Chinese, English, and Japanese.
- Localized URL prefixes: `/zh/`, `/en/`, and `/ja/`.
- Pages: Home, About, Capabilities, Equipment, Cases, Quality, and Contact.
- The Contact page contains a disabled inquiry-form and drawing-upload presentation only. Real submission and upload handling are out of scope for version one.
- The intended production target is a static deployment on the existing Aliyun Shenzhen server.

## Current Implementation Status

The seven-page structure is implemented for all three languages. Shared navigation, footer, metadata, language switching, responsive layouts, and static route generation are in place.

The project is currently in the content-integration stage:

- Company and equipment information has been collected in the Word documents in the repository.
- The website still displays generic company names, sample contact information, placeholder equipment values, sample cases, and template imagery.
- Conflicting or sensitive source information must be confirmed and sanitized before it is published.
- Detailed progress and verification notes are maintained in `PROJECT_STATUS.md`.

## Tech Stack

- Astro 6
- Tailwind CSS 4
- Preline UI
- Lenis smooth scrolling
- Astro sitemap
- TypeScript

## Routes

The root route `/` currently renders the Chinese homepage directly. It does not redirect.

Localized routes are generated statically:

```text
/zh/  /en/  /ja/
/:locale/about/
/:locale/capabilities/
/:locale/equipment/
/:locale/cases/
/:locale/quality/
/:locale/contact/
```

All locale path segments currently use the same English slugs. The language switcher keeps the current page and changes only the locale prefix.

## Main Project Structure

```text
src/
  pages/
    index.astro
    [locale]/index.astro
    [locale]/[page].astro
    404.astro
    favicon.ico.ts
    manifest.json.ts
    robots.txt.ts
  layouts/
    MainLayout.astro
  components/
    BrandLogo.astro
    Meta.astro
    ThemeIcon.astro
    sections/
      machining/
        MachiningHome.astro
        MachiningAboutPage.astro
        MachiningCapabilitiesPage.astro
        MachiningEquipmentPage.astro
        MachiningCasesPage.astro
        MachiningQualityPage.astro
        MachiningContactPage.astro
      navbar&footer/
        Navbar.astro
        FooterSection.astro
    ui/
      LanguagePicker.astro
      buttons/Btn404.astro
      icons/
      links/NavLink.astro
  data_files/
    machiningAssets.ts
    constants.ts
  i18n/
    config.ts
    types.ts
    index.ts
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
  assets/
  images/
```

## Content and Localization

The typed localization layer is now in place for the complete public website:

1. `src/i18n/config.ts` is the source of truth for supported locales, labels, HTML/SEO locale metadata, route keys, route segments, and path helpers.
2. `src/i18n/types.ts` defines the required field structure shared by all languages.
3. `src/i18n/{zh,en,ja}/common.ts` stores navigation, CTAs, footer placeholders, page introductions, and shared site copy.
4. `src/i18n/{zh,en,ja}/{home,about,capabilities,equipment,cases,quality,contact}.ts` stores the page-level translations. Their Astro components now contain layout only.
5. Chinese page modules define the required field structure; English and Japanese modules are checked against that structure during the build.
6. `src/data_files/machiningAssets.ts` contains only the shared machining-page image registry.

Missing or misspelled fields in any migrated English or Japanese page fail during `astro check` instead of becoming silent production omissions.

See `AI_GUIDE.md` for the current language-switching flow and the preferred localization architecture.

## Development

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
pnpm format:check
pnpm format:fix
```

`pnpm build` runs Astro diagnostics, builds the static site into `dist/`, then minifies generated HTML with `process-html.mjs`.

The latest verification on 2026-07-15 completed with zero Astro errors or warnings and generated 23 static pages.

## SEO and Deployment

- The canonical site URL is configured as `https://www.lifan-tech.com` in `astro.config.mjs` and `src/data_files/constants.ts`.
- `Meta.astro` generates canonical, Open Graph, X/Twitter, and alternate-language metadata.
- `@astrojs/sitemap` generates the sitemap during build.
- The output is a static `dist/` directory suitable for Nginx or another static server.
- `vercel.json` remains in the repository from the template/deployment history, but the current product specification names Aliyun as the intended production target.

## Content Required Before Public Launch

- Confirmed company name and approved translations
- Final logo, brand colors, favicon, and social image
- Real factory, workshop, equipment, inspection, and case photos
- Confirmed equipment list, quantities, models, and public parameters
- Confirmed process, material, finishing, size, and tolerance statements
- Sanitized representative cases with publication approval
- Confirmed phone, email, address, map, and contact channels
- Final Chinese source copy and reviewed English/Japanese translations
- ICP and public-security filing details when applicable

Do not publish customer names, drawings, proprietary dimensions, certification claims, or extreme capability claims without explicit confirmation.

## License

This project keeps the original MIT license from ScrewFast. Preserve the license notice when modifying or deploying commercially.
