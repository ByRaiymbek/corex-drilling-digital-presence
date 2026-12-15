# CoreX Drilling Digital Presence — B2B Industrial Website & Lead Analytics Demo

![CoreX Drilling Digital Presence — Product Preview](docs/screenshots/product-preview.jpg)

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

## Screenshots of Main Functions

### 1. Multilingual B2B Home & Capabilities (`/en`, `/ru`, `/kk`)
URL-prefixed localization with preserved-path language switching (`EN | RU | KK`), industrial blueprint grid, and technical benchmark strip.

![Home Page (English)](docs/screenshots/01-home-en.png)

### 2. Localized Technical Service Pages (`/ru/services/core-recovery`)
Five domain-specific service pages (Exploration Drilling, Core Recovery, Equipment & Fleet, HSE & Safety, Project Workflow) with specification tables, deliverables, FAQs, and JSON-LD structured data.

![Core Recovery Service Page (Russian)](docs/screenshots/02-service-core-recovery-ru.png)

### 3. Lead Funnel & Validated RFQ Form (`/kk/contact`)
Server-validated B2B quote request form (shown in Kazakh) with Zod schema checks, hidden honeypot trap, minimum dwell-time check, rate limiting, and `form_start` / `lead_submit_success` event tracking.

![Quote Request Form (Kazakh)](docs/screenshots/03-quote-form-kk.png)

### 4. Analytics Dashboard (`/en/analytics`)
Separates `[SAMPLE DEMO DATA]` source/language benchmarks from the **Live Session Conversion Events** stream captured via `/api/events`.

![B2B Lead Funnel & Event Analytics](docs/screenshots/04-analytics-dashboard.png)

### 5. CRM-Style Lead Inbox (`/en/crm`)
Displays `[LIVE DEMO]` submissions alongside `[SAMPLE]` records, with pipeline status updates (`PATCH /api/leads`), filtering, and CSV export.

![CRM-Style Lead Inbox](docs/screenshots/05-crm-lead-inbox.png)

### 6. B2B Content Plan & Multi-Channel Samples (`/en/content-plan`)
Monthly editorial calendar with UTM attribution and two complete post samples adapted for LinkedIn (English), Instagram, and Telegram/industry channels.

![Content Plan & Multi-Channel Samples](docs/screenshots/06-content-plan.png)

### 7. Portfolio Evidence, Architecture & SEO Audit (`/en/portfolio-evidence`)
Explicit technical vs. marketing outcome separation matrix, inline SVG system architecture diagram, technical SEO checklist, and Lighthouse verification instructions.

![Portfolio Evidence & Architecture](docs/screenshots/07-portfolio-evidence.png)

---

## Tech Stack

- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS (dark industrial slate & amber theme)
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
