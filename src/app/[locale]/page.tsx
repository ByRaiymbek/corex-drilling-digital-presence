import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Compass,
  Database,
  FileCheck2,
  HardHat,
  Layers,
  Wrench,
} from 'lucide-react';
import { getDictionary, type ServiceSlug } from '@/dictionaries';
import { buildLocalizedAlternates, isValidLocale, SITE_URL } from '@/lib/i18n';
import { PageViewTracker } from '@/components/PageViewTracker';
import { JsonLd } from '@/components/JsonLd';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isValidLocale(params.locale) ? params.locale : 'en';
  const dict = getDictionary(locale);
  return {
    title: dict.meta.defaultTitle,
    description: dict.meta.defaultDescription,
    alternates: buildLocalizedAlternates('/'),
  };
}

const SERVICE_ICONS: Record<ServiceSlug, React.ReactNode> = {
  'exploration-drilling': <Compass className="h-5 w-5 text-amber-400" />,
  'core-recovery': <Layers className="h-5 w-5 text-amber-400" />,
  equipment: <Wrench className="h-5 w-5 text-amber-400" />,
  safety: <HardHat className="h-5 w-5 text-amber-400" />,
  workflow: <CheckCircle2 className="h-5 w-5 text-amber-400" />,
};

export default function LocaleHomePage({ params }: { params: { locale: string } }) {
  const locale = isValidLocale(params.locale) ? params.locale : 'en';
  const dict = getDictionary(locale);
  const serviceSlugs = Object.keys(dict.services) as ServiceSlug[];

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'CoreX Drilling (Portfolio Demo)',
    url: `${SITE_URL}/${locale}`,
    description: dict.meta.defaultDescription,
    areaServed: ['Kazakhstan', 'Central Asia'],
    knowsLanguage: ['en', 'ru', 'kk'],
  };

  return (
    <>
      <PageViewTracker locale={locale} pagePath={`/${locale}`} />
      <JsonLd data={orgSchema} />

      {/* Hero Section */}
      <section className="industrial-grid relative border-b border-slate-800/80 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
              {dict.hero.eyebrow}
            </p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {dict.hero.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {dict.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
              >
                {dict.hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/${locale}/services`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-600 hover:bg-slate-800"
              >
                {dict.hero.secondaryCta}
              </Link>
            </div>
          </div>

          {/* Technical Metrics Strip */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dict.hero.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  {m.label}
                </p>
                <p className="mt-2 text-2xl font-bold text-amber-400">{m.value}</p>
                <p className="mt-1 text-xs text-slate-500">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="border-b border-slate-800/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
                {dict.servicesOverview.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                {dict.servicesOverview.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                {dict.servicesOverview.subtitle}
              </p>
            </div>
            <Link
              href={`/${locale}/services`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300"
            >
              {dict.servicesOverview.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {serviceSlugs.map((slug) => {
              const svc = dict.services[slug];
              return (
                <article
                  key={slug}
                  className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-amber-500/40"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10">
                      {SERVICE_ICONS[slug]}
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">{svc.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{svc.tagline}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-800/80">
                    <Link
                      href={`/${locale}/services/${slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300"
                    >
                      {dict.servicesOverview.learnMore}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Implementation & Portfolio Modules */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Link
              href={`/${locale}/analytics`}
              className="group rounded-xl border border-slate-800 bg-slate-900/40 p-6 transition hover:border-amber-500/40"
            >
              <BarChart3 className="h-6 w-6 text-amber-400" />
              <h3 className="mt-4 text-base font-bold text-white group-hover:text-amber-300">
                {dict.nav.analytics}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {dict.analytics.subtitle}
              </p>
            </Link>

            <Link
              href={`/${locale}/crm`}
              className="group rounded-xl border border-slate-800 bg-slate-900/40 p-6 transition hover:border-amber-500/40"
            >
              <Database className="h-6 w-6 text-amber-400" />
              <h3 className="mt-4 text-base font-bold text-white group-hover:text-amber-300">
                {dict.nav.crm}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {dict.crm.subtitle}
              </p>
            </Link>

            <Link
              href={`/${locale}/content-plan`}
              className="group rounded-xl border border-slate-800 bg-slate-900/40 p-6 transition hover:border-amber-500/40"
            >
              <CalendarDays className="h-6 w-6 text-amber-400" />
              <h3 className="mt-4 text-base font-bold text-white group-hover:text-amber-300">
                {dict.nav.contentPlan}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Monthly B2B editorial calendar + LinkedIn (EN), Instagram & Telegram samples.
              </p>
            </Link>

            <Link
              href={`/${locale}/portfolio-evidence`}
              className="group rounded-xl border border-slate-800 bg-slate-900/40 p-6 transition hover:border-amber-500/40"
            >
              <FileCheck2 className="h-6 w-6 text-amber-400" />
              <h3 className="mt-4 text-base font-bold text-white group-hover:text-amber-300">
                {dict.nav.evidence}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                SEO checklist, architecture diagram, Lighthouse guide & outcome separation.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
