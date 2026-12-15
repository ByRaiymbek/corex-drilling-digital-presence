import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { getDictionary, type ServiceSlug } from '@/dictionaries';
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
    title: dict.nav.services,
    description: dict.servicesOverview.subtitle,
    alternates: buildLocalizedAlternates('/services'),
  };
}

export default function ServicesHubPage({ params }: { params: { locale: string } }) {
  const locale = isValidLocale(params.locale) ? params.locale : 'en';
  const dict = getDictionary(locale);
  const serviceSlugs = Object.keys(dict.services) as ServiceSlug[];

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <PageViewTracker locale={locale} pagePath={`/${locale}/services`} />

      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
          {dict.servicesOverview.eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
          {dict.servicesOverview.title}
        </h1>
        <p className="mt-4 text-base text-slate-300">{dict.servicesOverview.subtitle}</p>
      </div>

      <div className="mt-12 space-y-6">
        {serviceSlugs.map((slug) => {
          const svc = dict.services[slug];
          return (
            <article
              key={slug}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <h2 className="text-xl font-bold text-white">{svc.title}</h2>
                  <p className="mt-2 text-sm text-amber-300/90">{svc.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{svc.summary}</p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3">
                  <Link
                    href={`/${locale}/services/${slug}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white hover:border-amber-500/50"
                  >
                    {dict.servicesOverview.learnMore}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/${locale}/contact?service=${slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400"
                  >
                    {dict.servicesOverview.requestQuote}
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
