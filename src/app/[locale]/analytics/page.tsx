import type { Metadata } from 'next';
import { getDictionary } from '@/dictionaries';
import { buildLocalizedAlternates, isValidLocale } from '@/lib/i18n';
import { AnalyticsDashboardClient } from '@/components/AnalyticsDashboardClient';
import { PageViewTracker } from '@/components/PageViewTracker';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isValidLocale(params.locale) ? params.locale : 'en';
  const dict = getDictionary(locale);
  return {
    title: dict.nav.analytics,
    description: dict.analytics.subtitle,
    alternates: buildLocalizedAlternates('/analytics'),
  };
}

export default function AnalyticsPage({ params }: { params: { locale: string } }) {
  const locale = isValidLocale(params.locale) ? params.locale : 'en';
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <PageViewTracker locale={locale} pagePath={`/${locale}/analytics`} />

      <div className="mb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
          {dict.analytics.eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
          {dict.analytics.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base text-slate-300">{dict.analytics.subtitle}</p>
      </div>

      <AnalyticsDashboardClient dict={dict} />
    </div>
  );
}
