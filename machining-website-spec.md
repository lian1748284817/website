# Precision Machining Website Specification

This document captures the current product decisions and implementation direction for a display-focused machining company website. It is intended for a future coding agent. Do not treat open content questions as confirmed facts.

## Project Goal

Build a formal company website for a precision machining business.

The site should primarily communicate:

- The company is real and trustworthy.
- The company has strong machining technology.
- The company has reliable quality control.
- The company has real equipment, real factory capability, and representative machining cases.
- Customers can contact the company and send drawings or requirements for inquiry.

The first version is a display website, not an order-management product.

## Reference Direction

Reference sites/images discussed:

- Runsom-style CNC machining company site: capability-led, industrial, bilingual-style presentation, strong hero, cards for capabilities/equipment/industries/quality.
- Horisawa Seiko-style Japanese machining site: trustworthy manufacturer tone, technology, equipment, work examples, and company credibility.
- Provided image reference: industrial blue/white/dark-gray machining homepage with hero image, capability cards, equipment section, metrics, industry/application cards, and footer contact area.

Common traits to preserve:

- First screen immediately communicates CNC machining and high quality.
- Real machining/factory/equipment imagery is important.
- Equipment and quality sections are used to build trust.
- Cases/examples are used to show past capability rather than sell standard products.
- Contact paths are visible and practical.

Do not copy text, images, or design details directly from competitor sites. Use them only as structural and tonal references.

## Confirmed Decisions

- Site type: multi-page display website.
- Main purpose: showcase company strength, machining capabilities, equipment, cases, and quality control.
- No online order confirmation, order delivery, payment, inventory, or customer portal in version one.
- Target audience: domestic Chinese customers plus overseas customers.
- Languages: Chinese, English, and Japanese.
- Language URL strategy: independent paths:
  - `/zh/`
  - `/en/`
  - `/ja/`
- First impression: company capability, strong technology, high quality, trustworthy factory.
- First version should be as simple as possible.
- Pages should have clear responsibilities and avoid heavy overlap.
- Desktop and mobile must both be supported with responsive design.
- Existing deployment target: Aliyun Shenzhen server.
- Backend/admin system: not included in version one.
- Contact page should show a drawing/file upload entry visually, but actual backend upload handling is not required in version one.

## Preferred Technical Direction

Use an Astro static website approach.

Rationale:

- Good fit for multi-page, multilingual display websites.
- Fast static output.
- Easier to maintain repeated layout elements than raw HTML/CSS/JS.
- Suitable for cases/equipment/capabilities stored as structured content files.
- Does not require a persistent Node backend after build.

Suggested template base:

- Prefer `ScrewFast` as the starting template if licensing and code quality remain acceptable.
- ScrewFast is MIT licensed, so it can be commercially modified and deployed if the license/copyright notice is preserved in the source.
- Use the template for structure and components, not for industry content.

Recommended adaptation from ScrewFast:

- Keep: responsive navigation, layout patterns, service/product card structures, contact page patterns, SEO basics, language-related structure if useful.
- Remove: login, registration, pricing, ecommerce/product-sales framing, unnecessary blog/news sections, cart-like behavior, heavy marketing copy.
- Rename/rework:
  - Services -> Capabilities
  - Products -> Cases
  - Contact -> Inquiry/contact page

If ScrewFast is not used, choose another MIT-licensed Astro business/company template with clean responsive layout and simple content structure.

## First Version Navigation

Chinese:

- 首页
- 关于我们
- 加工能力
- 设备展示
- 案例展示
- 质量控制
- 联系我们

English:

- Home
- About
- Capabilities
- Equipment
- Cases
- Quality
- Contact

Japanese:

- ホーム
- 会社案内
- 加工能力
- 設備紹介
- 実績紹介
- 品質管理
- お問い合わせ

Do not include a separate Industry Applications page in version one. Industry should be a case category/filter, not a top-level page.

Do not include News/Blog in version one unless explicitly requested later.

## Home Page Structure

The home page should summarize the company and route users to detail pages. It should not duplicate full page content.

Recommended order:

1. Hero
   - Real-looking CNC machining/factory/precision parts image.
   - Company logo/name placeholder.
   - Main headline focused on precision CNC machining and high-quality custom metal parts.
   - CTA buttons, for example contact/inquiry and view capabilities.
   - Language selector: 中文 / EN / 日本語.

2. Core Advantages
   - 3-4 compact advantages.
   - Possible placeholders:
     - Technical capability
     - Strict quality control
     - Equipment strength
     - Trilingual service

3. Capabilities Preview
   - 4-6 capability cards.
   - Link to Capabilities page.

4. Equipment Preview
   - Main equipment categories and quantities if confirmed.
   - Link to Equipment page.

5. Cases Preview
   - 3-6 representative cases.
   - Link to Cases page.

6. Quality Summary
   - Simple process summary and inspection capability.
   - Link to Quality page.

7. Contact/Inquiry CTA
   - Encourage sending drawings or requirements.
   - Link to Contact page.

Avoid in version one:

- Large news areas.
- Complex animation.
- Long company history.
- Order-flow sections.
- Duplicate equipment tables or full case details.

## Page Responsibilities

### About

Purpose: explain who the company is, who it serves, and why it is trustworthy.

Content boundaries:

- Company introduction.
- Factory positioning.
- Service philosophy: technology, quality, delivery, communication.
- Domestic and overseas service.
- Trilingual communication if applicable.
- Factory/team/workshop photos.
- Simple company data if confirmed.

Avoid:

- Full equipment lists.
- Detailed case content.
- Long corporate culture text.
- Unconfirmed certifications.

### Capabilities

Purpose: explain what machining processes and related services the company can provide.

Recommended organization: process-first.

Possible sections:

- CNC milling
- CNC turning
- Mill-turn machining
- Multi-axis machining, such as 4-axis/5-axis if confirmed
- Grinding/surface finishing if confirmed
- Surface treatment/post-processing if confirmed
- Materials range, as supporting content
- Production characteristics, such as small batch, batch production, precision tolerances, complex structures, if confirmed

Avoid:

- Detailed equipment model tables.
- Long case descriptions.
- Unsupported tolerance or precision claims.

### Equipment

Purpose: show what equipment supports the company capability.

First-version granularity:

- Equipment category
- Quantity
- Photo
- Use/purpose

Possible sections:

- Machining equipment
- Inspection equipment

Possible equipment categories, pending confirmation:

- CNC machining center
- CNC lathe
- Mill-turn machine
- 5-axis machining center
- Surface grinder
- CMM
- Height gauge
- Roughness tester
- Calipers/micrometers and other measuring tools

Optional future fields:

- Brand
- Model
- Travel/stroke
- Precision
- Max machining size

Avoid:

- Fake model names.
- Overstated language like "world-leading equipment" unless verified.

### Cases

Purpose: show what the company has made before and what kind of problems it can solve.

This should be a case library, not an ecommerce product catalog.

Case list:

- Image
- Title
- Industry
- Material
- Process
- Short feature/difficulty
- Filter by industry, material, and process if practical.

Case detail:

- Main image and title
- Industry
- Material
- Process
- Key features
- Short project description
- Machining difficulty
- Quality concern/check point
- Image gallery
- Contact CTA

Privacy rules:

- Do not show customer names unless approved.
- Do not show original drawings unless approved.
- Do not reveal sensitive dimensions or proprietary details.
- Use generalized titles such as "Aluminum automation equipment component".

### Quality

Purpose: explain the simplest standard quality-control workflow in a credible way.

The user is not from the machining industry, so version one should use simple, common industry wording and avoid overclaiming.

Recommended sections:

1. Drawing confirmation
   - Confirm drawings, material, key dimensions, tolerances, and surface requirements before machining.

2. Process inspection
   - First-piece inspection and in-process sampling.
   - Adjust promptly when issues are found.

3. Final inspection
   - Check dimensions, appearance, quantity, and packaging before shipment.
   - Provide inspection records if applicable and confirmed.

4. Inspection equipment
   - Show common measuring equipment and inspection tools once confirmed.

Optional, only if confirmed:

- ISO 9001 or other certificates.
- Dimensional reports.
- Material certificates.
- Surface treatment reports.
- FAI reports.
- Batch traceability.

Do not promise:

- Zero defects.
- Full inspection of every product.
- Specific tolerance values.
- Certifications that are not confirmed.

### Contact

Purpose: conversion and inquiry.

Include:

- Phone
- Email
- Address
- Map if available
- WeChat for domestic customers if available
- WhatsApp for overseas customers if available
- Line for Japanese customers if available
- Lightweight inquiry form
- Drawing/file upload visual entry or instruction

Suggested form fields:

- Name
- Company
- Email
- Phone
- Country/region
- Requirement type
- Message
- Upload drawing/file placeholder

Version one upload behavior:

- Show the upload field or drawing-send entry.
- Do not implement backend file upload unless explicitly requested later.
- Guide users to send drawings by email.

Possible file formats to mention:

- PDF
- DWG
- STEP
- IGES
- X_T
- STL

## Visual Direction

Temporary style direction until brand assets are confirmed:

- Industrial precision style.
- Blue, white, deep gray, and steel-silver palette.
- Clean B2B layout.
- Real machining, equipment, workshop, and precision part imagery.
- Restrained cards and full-width content bands.
- Avoid one-page marketing clutter.

Avoid:

- Purple gradient SaaS style.
- Beige/brown/orange-heavy palettes.
- Cartoon or overly futuristic sci-fi visuals.
- Stock handshake imagery.
- Ecommerce pricing/product-card patterns.
- Excessive animations.

Cards should be compact and professional. Do not nest cards inside cards.

## Responsive Requirements

The website must work well on desktop and mobile.

Mobile requirements:

- Navigation is usable and not cramped.
- Hero remains clear.
- Cards stack cleanly.
- Case list can be browsed comfortably.
- Contact methods are easy to tap.
- Form fields do not overflow.
- Chinese, English, and Japanese text should not overflow containers.

## Multilingual Requirements

Use independent language paths:

- `/zh/...`
- `/en/...`
- `/ja/...`

Each language should have its own URL for SEO and shareability.

Language switcher should link to the equivalent page in the other languages where possible.

Do not implement multilingual support as only client-side JavaScript text switching on the same URL.

Content should be maintained in a way that keeps translations organized and avoids copy-paste drift. For example:

- Language dictionaries for shared labels.
- Structured content collections/data files for cases, equipment, capabilities.
- Separate localized fields or localized files for long page copy.

## Content Data Suggestions

Keep content easy to replace later.

Possible structured content groups:

- capabilities
- equipment
- cases
- quality steps
- contact methods
- navigation labels
- CTA labels

Do not hardcode all repeated cards directly into every page if a template/data-driven approach is practical.

## Deployment Notes

Target server: Aliyun Shenzhen server.

Suggested deployment style:

- Build static files.
- Serve through Nginx or equivalent static web server.
- No persistent Node server should be necessary for version one.

Important note:

- If binding a domain for mainland China access, ICP filing may be required. This is outside the website code scope but should be considered before public launch.

## Explicitly Out of Scope For Version One

- Backend admin/CMS.
- Online order management.
- Order confirmation workflow.
- Delivery tracking.
- Payment.
- User login/register.
- Product pricing.
- Shopping cart.
- Real backend drawing upload handling.
- News/blog/technical articles.
- Independent industry applications page.
- Complex animations.

## Pending Confirmation

Do not invent these. Use placeholders until the user provides confirmed information.

- Company name in Chinese, English, and Japanese.
- Logo.
- Brand colors.
- Font preferences or brand guidelines.
- Real factory photos.
- Real equipment photos.
- Equipment names, quantities, brands, and models.
- Actual machining capabilities.
- Materials that can be processed.
- Surface treatment capabilities.
- Tolerance/precision values.
- Quality certificates.
- Inspection equipment.
- Case images.
- Case titles and safe descriptions.
- Customer industries.
- Contact phone, email, address.
- WeChat/WhatsApp/Line details.
- Map location.
- Final translated copy.

## Recommended First Implementation Milestone

1. Fork or copy the chosen Astro template.
2. Preserve its license file if MIT-licensed.
3. Strip unrelated features: login, pricing, ecommerce-style product pages, blog/news.
4. Build the seven-page navigation in three languages.
5. Create shared layout, navigation, footer, language switcher, and CTA components.
6. Create placeholder content/data for capabilities, equipment, cases, and quality steps.
7. Implement responsive homepage and key subpages with clear page boundaries.
8. Use placeholder industrial images until real assets are available.
9. Verify desktop and mobile layouts.
10. Keep all unconfirmed business claims visibly placeholder-level in source content.
