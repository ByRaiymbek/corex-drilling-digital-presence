import type { Metadata } from 'next';
import { getDictionary, type ServiceSlug } from '@/dictionaries';
import { buildLocalizedAlternates, isValidLocale } from '@/lib/i18n';
import { QuoteForm } from '@/components/QuoteForm';
import { PageViewTracker } from '@/components/PageViewTracker';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isValidLocale(params.locale) ? params.locale : 'en';
  const dict = getDictionary(locale);
  return {
    title: dict.nav.contact,
    description: dict.contact.subtitle,
    alternates: buildLocalizedAlternates('/contact'),
  };
}

export default function ContactPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: { service?: string };
}) {
  const locale = isValidLocale(params.locale) ? params.locale : 'en';
  const dict = getDictionary(locale);
  const validServices: ServiceSlug[] = [
    'exploration-drilling',
    'core-recovery',
    'equipment',
    'safety',
    'workflow',
  ];
  const defaultService = validServices.includes(searchParams.service as ServiceSlug)
    ? (searchParams.service as ServiceSlug)
    : 'exploration-drilling';

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <PageViewTracker locale={locale} pagePath={`/${locale}/contact`} />

      <div className="mb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
          {dict.contact.eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
          {dict.contact.title}
        </h1>
        <p className="mt-3 text-base text-slate-300">{dict.contact.subtitle}</p>
      </div>

      <QuoteForm locale={locale} dict={dict} defaultService={defaultService} />
    </div>
  );
}
