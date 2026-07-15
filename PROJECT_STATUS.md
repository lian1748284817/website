# Project Status

This document records the current state of the machining website adaptation. It describes the latest source code rather than the earlier implementation plan and is not customer-facing copy.

Last updated: 2026-07-15.

## Current Stage

The generic ScrewFast template has been reduced to a multilingual precision-machining company website. The page and routing skeleton is substantially complete.

The first business-content integration pass is complete. The active stage is now content confirmation, real-image replacement, and launch preparation:

- confirm the remaining conflicts in the supplied business documents;
- replace inherited/template imagery with approved factory, equipment, inspection, and part photos;
- review the machine-assisted English and Japanese copy;
- finalize address, map, ICP information, and SEO keywords;
- complete mobile/browser QA and deployment preparation.

## Completed Structure

- Removed most unrelated ecommerce, login, pricing, blog, docs, authentication, testimonial, and generic template sections.
- Preserved the Astro static-site architecture, Tailwind CSS, Preline UI, Lenis, image optimization, sitemap, and HTML minification.
- Implemented Chinese, English, and Japanese route generation.
- Implemented shared layout, navigation, footer, metadata, dark mode, language picker, and responsive section patterns.
- Implemented dedicated page components for Home, About, Capabilities, Equipment, Cases, Quality, and Contact.
- Removed the unused generic subpage fallback after every public route received a dedicated component.
- Configured the public site URL as `https://www.lifan-tech.com`.

## Page Status

### Home

Status: structure complete; first approved-content pass integrated in all three languages.

Current sections:

- hero and primary inquiry CTAs;
- four advantage cards;
- capability preview;
- equipment preview;
- representative-case preview;
- quality workflow summary;
- final drawing/inquiry CTA.

The homepage now uses LIFAN company positioning, confirmed production scale, safe equipment counts, supported machining processes, anonymized cases, the confirmed four-step quality workflow, and real inquiry details. Template images remain until approved factory and component photography is supplied.

### About

Status: dedicated three-language page structure and first business-content pass complete.

Current sections:

- hero;
- four trust checks;
- company positioning;
- pre-launch confirmation list;
- service principles;
- factory/team placeholders;
- inquiry communication path;
- contact CTA.

Integrated content includes the legal company names, 2017 founding year, approximately 1,000 m² workshop, approximately 28-person team, two-shift CNC production, core-team experience wording, service industries, and OEM positioning. Real factory/team photos and a confirmed full address remain pending.

### Capabilities

Status: dedicated three-language page structure and safe capability content complete.

Current sections:

- hero and capability overview;
- main machining processes;
- drawing-review points;
- materials and finishing;
- production modes;
- capability boundaries requiring confirmation;
- equipment CTA.

Integrated content includes CNC milling, 3-axis/4-axis machining, grinding, drilling/tapping, build-to-print and sample-based work, 6061/7075 aluminum, 304/316 stainless steel, coordinated finishing, reference machining size, tolerance and roughness wording, one-piece minimum order, 7–15 day typical lead time, and prototype-to-volume production. CNC turning and mill-turn claims remain excluded because the supplied documents conflict.

### Equipment

Status: dedicated three-language page structure and non-conflicting equipment counts integrated.

Current sections:

- hero and equipment-information summary;
- equipment categories;
- recommended machine fields;
- inspection and quality support;
- photo requirements;
- pre-launch confirmation list;
- quality CTA.

Integrated content includes five model-850 CNC machines, eleven model-650 drilling/tapping machines, conventional milling and grinding counts, auxiliary processing equipment, and the non-conflicting inspection-tool list. Brands, full models, travels, spindle details, CMM status, turning equipment, and real photographs remain pending confirmation.

### Cases

Status: dedicated three-language page structure complete; three supplied cases anonymized and integrated.

Current sections:

- hero and disclosure guidance;
- case-card information guide;
- sample case list;
- sample case-detail layout;
- privacy/confirmation checklist;
- inquiry CTA.

Customer names and extreme/sensitive numeric claims were removed. The site now presents generalized camera-component and precision-fixture cases using safe material, volume, challenge, and inspection wording. Approved part photos and process confirmation remain pending.

### Quality

Status: dedicated three-language page structure and confirmed quality workflow integrated.

Current sections:

- hero and sample-status notice;
- workflow metrics;
- six-step sample quality workflow;
- pre-production, in-process, and pre-shipment quality gates;
- inspection categories and example tools;
- risk grading examples;
- deliverable quality-record placeholders;
- inquiry CTA.

The page now presents the supplied four-step workflow, confirmed first-piece/process/outgoing records, material certificates, dimensional reports, and non-conflicting inspection tools. It does not imply ISO certification or CMM availability.

### Contact

Status: dedicated three-language presentation and real contact information complete; functional submission intentionally absent.

Current sections:

- hero and sample contact cards;
- disabled inquiry fields;
- drawing/file upload placeholder;
- required-inquiry-information checklist;
- China/overseas/Japan contact-channel guidance;
- four-step inquiry workflow;
- closing CTA.

The page now contains the supplied inquiry email, phone, project engineer, WeChat ID, business hours, factory town, and extracted LINE QR code. The conflicting street address is intentionally omitted. Inputs and the send button remain disabled; users are directed to email drawings in version one.

## Current Routing Behavior

`src/pages/[locale]/[page].astro` generates all locale/subpage combinations and dispatches:

- `about` -> `MachiningAboutPage`
- `capabilities` -> `MachiningCapabilitiesPage`
- `equipment` -> `MachiningEquipmentPage`
- `cases` -> `MachiningCasesPage`
- `quality` -> `MachiningQualityPage`
- `contact` -> `MachiningContactPage`

`src/pages/[locale]/index.astro` generates `/zh/`, `/en/`, and `/ja/` homepages. `src/pages/index.astro` currently renders another Chinese homepage at `/`; it does not redirect to `/zh/`.

## Current Multilingual Implementation

- Supported locales, locale metadata, route keys, route segments, and path helpers are centralized in `src/i18n/config.ts`.
- `src/i18n/types.ts` defines the required common structure and typed structures for every public page.
- `src/i18n/{zh,en,ja}/common.ts` now stores navigation, CTAs, page introductions, footer placeholders, and shared site copy.
- `src/i18n/{zh,en,ja}/{home,about,capabilities,equipment,cases,quality,contact}.ts` stores all public-page translations.
- The navbar/footer infer the locale from the request path and read the typed common-message store.
- `LanguagePicker.astro` resolves the current route key, then links to the equivalent path for each locale.
- `Meta.astro` reads hreflang and Open Graph locale values from the same locale configuration.
- `machiningAssets.ts` contains only the shared machining-page image registry.
- `machiningFacts.ts` centralizes stable company, contact, capability, and equipment values shared by all three locale modules.
- Homepage, About, Capabilities, Equipment, Cases, Quality, and Contact components now contain layout only and use typed locale getters.

The page-copy migration and first content-integration phases are complete. URLs and layouts are unchanged, stable numeric/contact facts are centralized, and missing English or Japanese fields are caught by TypeScript during the build.

## Business Information Integration

The completed company-information questionnaire and separate equipment document have been reviewed. Non-conflicting and disclosure-safe information is now integrated into the Chinese source copy and synchronized to English and Japanese.

The following issues require confirmation before publishing:

- the two documents contain different factory addresses;
- CNC turning is marked unsupported in one checklist area but appears in the company profile and equipment list;
- some measurement units appear to contain likely `um`/`mm` transcription errors;
- CMM availability is not described consistently;
- candidate cases include customer names and sensitive capability/inspection claims;
- “founded in 2017” and “more than 20 years of experience” should be worded as company age versus team experience;
- the supplied information states that ISO 9001 is not available and the website must not imply certification.

## Verification

Latest source verification on 2026-07-15:

- `pnpm build` passed;
- Astro diagnostics: 0 errors, 0 warnings, 0 hints;
- static build completed successfully;
- 23 pages were generated, including the root Chinese homepage, three localized homepages, 18 localized subpages, and the 404 page;
- sitemap, image optimization, and post-build HTML minification completed.
- the new LINE QR asset was optimized successfully during the build;
- the live local Chinese, English, Japanese homepages and Chinese Contact page returned HTTP 200 after content integration.

Earlier browser checks covered the Chinese, English, and Japanese About, Capabilities, Equipment, and Cases pages. A fresh complete browser/mobile QA pass is still pending for the current seven-page set.

## Recommended Next Steps

1. Confirm the full factory address, CNC turning status, CMM availability, and any publishable machine-level parameters.
2. Review the machine-assisted English and Japanese terminology against the approved Chinese source.
3. Replace template imagery with real approved factory, equipment, inspection, and component photos.
4. Confirm whether the supplied LINE QR and WeChat details are approved for public launch.
5. Complete desktop/mobile/browser QA for all locales.
6. Finalize SEO keywords, structured data, map/ICP information, and Aliyun/Nginx deployment configuration.
7. Commit and back up the current working tree before further large changes.

## GitHub Status

The local `main` branch is ahead of `origin/main`, and the working tree contains a large set of template deletions plus new/modified machining-site files.

A previous push to `lian1748284817/website.git` failed because the active GitHub credentials did not have permission. Do not treat the current work as remotely backed up until a push succeeds.

## Publication Rules

Do not invent or publish unconfirmed:

- legal names or translated names;
- addresses or contact channels;
- equipment models, quantities, travels, or precision;
- tolerance, roughness, batch, or lead-time promises;
- certifications or full-inspection claims;
- customer names, drawings, dimensions, or proprietary structures;
- case details without explicit public-use approval.
