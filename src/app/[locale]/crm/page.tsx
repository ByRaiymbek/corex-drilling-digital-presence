import type { Metadata } from 'next';
import { getDictionary } from '@/dictionaries';
import { buildLocalizedAlternates, isValidLocale } from '@/lib/i18n';
import { CrmInboxClient } from '@/components/CrmInboxClient';
import { PageViewTracker } from '@/components/PageViewTracker';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isValidLocale(params.locale) ? params.locale : 'en';
  const dict = getDictionary(locale);
  return {
    title: dict.nav.crm,
    description: dict.crm.subtitle,
    alternates: buildLocalizedAlternates('/crm'),
  };
}

export default function CrmPage({ params }: { params: { locale: string } }) {
  const locale = isValidLocale(params.locale) ? params.locale : 'en';
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <PageViewTracker locale={locale} pagePath={`/${locale}/crm`} />

      <div className="mb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
          {dict.crm.eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">{dict.crm.title}</h1>
        <p className="mt-3 max-w-3xl text-base text-slate-300">{dict.crm.subtitle}</p>
      </div>

      <CrmInboxClient dict={dict} />
    </div>
  );
}
