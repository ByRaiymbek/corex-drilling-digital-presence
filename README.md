# CoreX Drilling Digital Presence — B2B Industrial Website & Lead Analytics Demo

> **Portfolio Disclaimer:** CoreX Drilling is a **fictional exploration-drilling company** created strictly as a technical B2B web, SEO, and lead-analytics portfolio demonstration. It is **not** commissioned work for CoreX or any real entity.

## Positioning & Outcome Separation

This project is positioned as a **technical B2B web and marketing engineering implementation** (multilingual delivery, technical SEO, lead-funnel engineering, and conversion telemetry).

| Implemented Technical Work (Verifiable in Repo) | Not Claimable From a Demo (Hypothetical) |
| :--- | :--- |
| Multilingual App Router (`/en`, `/ru`, `/kk`) with consistent drilling terminology | Live Google/Yandex SEO rankings or organic traffic volume |
| Technical SEO: canonical URLs, `hreflang`, `sitemap.xml`, `robots.txt`, JSON-LD | Paid advertising ROI, CPC, or LinkedIn Ads conversion cost |
| Lead RFQ form with Zod validation, honeypot, dwell-time check & rate limiting | Real B2B lead volume, qualified pipeline value, or closed revenue |
| Live conversion event tracking (`/api/events`) & CRM Lead Inbox (`/api/leads`) | Client testimonials or commercial drilling campaign results |

All historical metrics in the Analytics Dashboard and pre-seeded CRM rows are explicitly labeled `[SAMPLE DEMO DATA]`.

---

## Implemented Scope

1. **Multilingual Web Delivery (`EN / RU / KK`)**
   - URL-prefixed routing (`/en`, `/ru`, `/kk`) with a preserved-path language switcher in the header.
   - Domain-accurate exploration drilling terminology in English, Russian, and Kazakh.

2. **B2B Service Pages (`/[locale]/services/*`)**
   - **Exploration Drilling:** Wireline Diamond Core (DDH) & Reverse Circulation (RC), depth capacities, survey logging.
   - **Core Recovery:** Triple-tube `PQ3 / HQ3 / NQ3` coring, oriented core, RQD & chain-of-custody QA/QC.
   - **Equipment & Fleet:** Track-mounted and modular rigs, closed-loop mud recirculation, digital telemetry.
   - **Safety & HSE:** ISO 45001-aligned protocols, pre-shift JSA, Stop-Work Authority, spill containment.
   - **Project Workflow:** 5-stage execution from tender desk review to pad rehabilitation.

3. **Technical SEO**
   - Semantic HTML5 structure (`header`, `nav`, `main`, `article`, `footer`).
   - Per-route `generateMetadata` with `canonical` and `hreflang` (`en`, `ru`, `kk`, `x-default`).
   - Dynamic `/sitemap.xml` (`src/app/sitemap.ts`) and `/robots.txt` (`src/app/robots.ts`).
   - JSON-LD structured data (`Organization`, `Service`, `BreadcrumbList`, `FAQPage`).

4. **Lead Funnel & CRM-Style Lead Inbox (`/[locale]/contact`, `/[locale]/crm`)**
   - Technical RFQ form with client + server-side Zod validation.
   - Multi-layer spam protection: hidden honeypot (`website_url`), minimum dwell-time check (`>= 1.5s`), and sliding-window rate limiter.
   - CRM Lead Inbox with pipeline status updates (`new`, `qualified`, `proposal_sent`, `archived`), status filtering, detail inspection, and CSV export.

5. **Analytics Dashboard (`/[locale]/analytics`)**
   - Clearly labeled `[SAMPLE DEMO DATA]` benchmark charts (traffic by source, sessions by language, conversion funnel).
   - **Real-Time Session Event Stream** capturing live events (`page_view`, `language_switch`, `service_view`, `form_start`, `lead_submit_success`, `lead_submit_spam_blocked`) via `/api/events`.

6. **Content Plan & Portfolio Evidence (`/[locale]/content-plan`, `/[locale]/portfolio-evidence`)**
   - Monthly B2B editorial calendar with UTM attribution tags.
   - Two complete monthly post samples adapted for **LinkedIn (in English)**, **Instagram**, and **Telegram / Industry Channels**.
   - System architecture diagram (SVG), SEO audit checklist, and Lighthouse verification instructions.

---

## Tech Stack

- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS (dark industrial blueprint theme, Cyrillic-ready `Inter` & `JetBrains Mono`)
- **Validation:** Zod
- **Database Schema:** PostgreSQL (`db/schema.sql`) + zero-config in-memory demo runtime store for immediate local evaluation

---

## Quick Start

```bash
npm install
npm run typecheck
npm run dev
```

Open `http://localhost:3000` (redirects to `/en`).

### Production Build & Lighthouse Audit

```bash
npm run build
npm run start
npx lighthouse http://localhost:3000/en --only-categories=performance,accessibility,best-practices,seo
```
