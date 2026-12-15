import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, ShieldAlert, ExternalLink, Cpu, Gauge } from 'lucide-react';
import { getDictionary } from '@/dictionaries';
import { buildLocalizedAlternates, isValidLocale } from '@/lib/i18n';
import { PageViewTracker } from '@/components/PageViewTracker';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isValidLocale(params.locale) ? params.locale : 'en';
  const dict = getDictionary(locale);
  return {
    title: dict.nav.evidence,
    description:
      'Portfolio evidence: implemented technical SEO checklist, architecture diagram, Lighthouse guide, and strict separation of implemented work vs. hypothetical marketing outcomes.',
    alternates: buildLocalizedAlternates('/portfolio-evidence'),
  };
}

const SEO_CHECKLIST = [
  {
    item: 'Multilingual URL Routing (/en, /ru, /kk)',
    status: 'Implemented',
    detail: 'Static-ready App Router segments with preserved-path language switcher.',
  },
  {
    item: 'Canonical & Hreflang Alternates',
    status: 'Implemented',
    detail: 'buildLocalizedAlternates() emits canonical + en, ru, kk, and x-default.',
  },
  {
    item: 'Dynamic XML Sitemap (/sitemap.xml)',
    status: 'Implemented',
    detail: 'Generates all 36 localized URLs with xhtml:link language alternates.',
  },
  {
    item: 'Robots.txt (/robots.txt)',
    status: 'Implemented',
    detail: 'Allows public localized routes, disallows /api/, references sitemap.xml.',
  },
  {
    item: 'JSON-LD Structured Data',
    status: 'Implemented',
    detail: 'Organization, Service, BreadcrumbList, and FAQPage schemas.',
  },
  {
    item: 'Semantic HTML5 & Cyrillic Font Subsetting',
    status: 'Implemented',
    detail: 'header/nav/main/article/footer + Inter & JetBrains Mono with Cyrillic.',
  },
];

export default function PortfolioEvidencePage({ params }: { params: { locale: string } }) {
  const locale = isValidLocale(params.locale) ? params.locale : 'en';

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <PageViewTracker locale={locale} pagePath={`/${locale}/portfolio-evidence`} />

      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
          PORTFOLIO EVIDENCE & TECHNICAL SPECIFICATION
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
          Implemented Technical Work vs. Hypothetical Outcomes
        </h1>
        <p className="mt-3 text-base text-slate-300">
          This demo positions CoreX Drilling as a technical B2B web/marketing implementation.
          Below is the explicit boundary between verifiable engineering deliverables and marketing
          metrics that cannot be claimed from a demo.
        </p>
      </div>

      {/* Honesty / Separation Matrix */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-emerald-300">
            <CheckCircle2 className="h-5 w-5" />
            Implemented Technical Deliverables (Verifiable)
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            <li>• Multilingual Next.js 14 App Router delivery (EN / RU / KK)</li>
            <li>• Domain-accurate B2B service pages (Drilling, Core Recovery, Fleet, HSE, Workflow)</li>
            <li>• Technical SEO: canonical, hreflang, sitemap.xml, robots.txt, JSON-LD</li>
            <li>• Server-validated Quote Form (Zod + honeypot + dwell-time + rate limiting)</li>
            <li>• Live conversion event telemetry (/api/events) & CRM Lead Inbox (/api/leads)</li>
            <li>• PostgreSQL schema (db/schema.sql) + zero-config local demo runtime</li>
          </ul>
        </div>

        <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-amber-300">
            <ShieldAlert className="h-5 w-5" />
            Not Claimable From a Demo (Hypothetical)
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            <li>• Real Google/Yandex SEO rankings or organic keyword positions</li>
            <li>• Paid ad performance, CPC, ROAS, or LinkedIn Ads conversion cost</li>
            <li>• Real B2B lead volume, qualified pipeline value, or closed contracts</li>
            <li>• Client testimonials or commissioned CoreX Drilling commercial results</li>
            <li>• All historical numbers on the Analytics page are labeled [SAMPLE DEMO DATA]</li>
          </ul>
        </div>
      </section>

      {/* Architecture Diagram (Inline SVG) */}
      <section className="mt-12 rounded-xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8">
        <div className="flex items-center gap-2 text-white">
          <Cpu className="h-5 w-5 text-amber-400" />
          <h2 className="text-xl font-bold">System Architecture Diagram</h2>
        </div>
        <div className="mt-6 overflow-x-auto">
          <svg
            viewBox="0 0 880 250"
            className="w-full min-w-[680px]"
            role="img"
            aria-label="CoreX Drilling Demo System Architecture"
          >
            <rect width="880" height="250" rx="12" fill="#070b12" />
            {/* Box 1: Frontend */}
            <rect x="24" y="35" width="190" height="180" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="40" y="65" fill="#fbbf24" fontSize="12" fontWeight="bold" fontFamily="monospace">
              NEXT.JS APP ROUTER
            </text>
            <text x="40" y="92" fill="#e2e8f0" fontSize="11">/en, /ru, /kk Pages</text>
            <text x="40" y="114" fill="#94a3b8" fontSize="10">• 5 Service Specs</text>
            <text x="40" y="134" fill="#94a3b8" fontSize="10">• JSON-LD + Hreflang</text>
            <text x="40" y="154" fill="#94a3b8" fontSize="10">• Quote RFQ Form</text>
            <text x="40" y="174" fill="#94a3b8" fontSize="10">• Analytics &amp; CRM UI</text>

            {/* Arrows 1 -> 2 */}
            <path d="M214 95 L268 95" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#arrow)" />
            <path d="M214 165 L268 165" stroke="#34d399" strokeWidth="2" />

            {/* Box 2: API & Guardrails */}
            <rect x="270" y="35" width="210" height="180" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="286" y="65" fill="#fbbf24" fontSize="12" fontWeight="bold" fontFamily="monospace">
              API &amp; GUARDRAILS
            </text>
            <text x="286" y="92" fill="#e2e8f0" fontSize="11">POST /api/leads</text>
            <text x="286" y="112" fill="#94a3b8" fontSize="10">• Zod Schema Validation</text>
            <text x="286" y="132" fill="#94a3b8" fontSize="10">• Honeypot + Dwell Check</text>
            <text x="286" y="152" fill="#94a3b8" fontSize="10">• Sliding Rate Limiter</text>
            <text x="286" y="176" fill="#34d399" fontSize="11">POST /api/events</text>

            {/* Arrows 2 -> 3 */}
            <path d="M480 95 L536 95" stroke="#fbbf24" strokeWidth="2" />
            <path d="M480 165 L536 165" stroke="#34d399" strokeWidth="2" />

            {/* Box 3: Data Layer */}
            <rect x="538" y="35" width="160" height="180" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="554" y="65" fill="#fbbf24" fontSize="12" fontWeight="bold" fontFamily="monospace">
              DATA LAYER
            </text>
            <text x="554" y="94" fill="#e2e8f0" fontSize="11">PostgreSQL Schema</text>
            <text x="554" y="114" fill="#94a3b8" fontSize="10">(db/schema.sql)</text>
            <text x="554" y="144" fill="#e2e8f0" fontSize="11">Demo Runtime Store</text>
            <text x="554" y="164" fill="#94a3b8" fontSize="10">• Sample + Live Leads</text>
            <text x="554" y="184" fill="#94a3b8" fontSize="10">• Event Telemetry</text>

            {/* Arrows 3 -> 4 */}
            <path d="M698 125 L736 125" stroke="#38bdf8" strokeWidth="2" />

            {/* Box 4: Outputs */}
            <rect x="738" y="35" width="120" height="180" rx="8" fill="#0f172a" stroke="#334155" />
            <text x="752" y="65" fill="#38bdf8" fontSize="12" fontWeight="bold" fontFamily="monospace">
              OPS VIEWS
            </text>
            <text x="752" y="98" fill="#e2e8f0" fontSize="11">CRM Inbox</text>
            <text x="752" y="118" fill="#94a3b8" fontSize="10">Status + CSV</text>
            <text x="752" y="152" fill="#e2e8f0" fontSize="11">Analytics</text>
            <text x="752" y="172" fill="#94a3b8" fontSize="10">Funnel + Live</text>
          </svg>
        </div>
      </section>

      {/* SEO Checklist */}
      <section className="mt-12">
        <h2 className="text-xl font-bold text-white">Technical SEO Audit Checklist</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/50">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 bg-slate-900 font-mono text-xs uppercase text-slate-400">
              <tr>
                <th className="px-4 py-3">SEO Requirement</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Implementation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {SEO_CHECKLIST.map((row) => (
                <tr key={row.item}>
                  <td className="px-4 py-3 font-medium text-white">{row.item}</td>
                  <td className="px-4 py-3">
                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-300">
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-300">{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/sitemap.xml"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 font-mono text-xs text-slate-200 hover:border-amber-500"
          >
            Inspect /sitemap.xml <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/robots.txt"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 font-mono text-xs text-slate-200 hover:border-amber-500"
          >
            Inspect /robots.txt <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Lighthouse Verification Guide */}
      <section className="mt-12 rounded-xl border border-slate-800 bg-slate-900/40 p-6">
        <div className="flex items-center gap-2 text-white">
          <Gauge className="h-5 w-5 text-amber-400" />
          <h2 className="text-lg font-bold">Performance &amp; Lighthouse Verification</h2>
        </div>
        <p className="mt-2 text-sm text-slate-300">
          Rather than fabricating static Lighthouse screenshots, the app is engineered with Server
          Components by default, zero heavy chart/UI bloat, inline SVG visuals, and{' '}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-amber-300">
            next/font/google
          </code>{' '}
          subsetting. Run a live audit against the production build:
        </p>
        <pre className="mt-4 overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-emerald-300">
          {`npm run build && npm run start\nnpx lighthouse http://localhost:3000/en --only-categories=performance,accessibility,best-practices,seo`}
        </pre>
      </section>
    </div>
  );
}
