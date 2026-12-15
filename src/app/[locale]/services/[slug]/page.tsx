import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { getDictionary, type ServiceSlug } from '@/dictionaries';
import { buildLocalizedAlternates, isValidLocale, LOCALES, SITE_URL } from '@/lib/i18n';
import { PageViewTracker } from '@/components/PageViewTracker';
import { JsonLd } from '@/components/JsonLd';

const SERVICE_SLUGS: ServiceSlug[] = [
  'exploration-drilling',
  'core-recovery',
  'equipment',
  'safety',
  'workflow',
];

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of LOCALES) {
    for (const slug of SERVICE_SLUGS) {
      params.push({ locale, slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const locale = isValidLocale(params.locale) ? params.locale : 'en';
  const dict = getDictionary(locale);
  const service = dict.services[params.slug as ServiceSlug];
  if (!service) return {};

  return {
    title: service.title,
    description: service.summary,
    alternates: buildLocalizedAlternates(`/services/${params.slug}`),
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const locale = isValidLocale(params.locale) ? params.locale : 'en';
  const dict = getDictionary(locale);
  const service = dict.services[params.slug as ServiceSlug];

  if (!service) {
    notFound();
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    provider: {
      '@type': 'Organization',
      name: 'CoreX Drilling (Portfolio Demo)',
      url: `${SITE_URL}/${locale}`,
    },
    areaServed: 'Central Asia',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: dict.nav.home, item: `${SITE_URL}/${locale}` },
      {
        '@type': 'ListItem',
        position: 2,
        name: dict.nav.services,
        item: `${SITE_URL}/${locale}/services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.shortTitle,
        item: `${SITE_URL}/${locale}/services/${service.slug}`,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <PageViewTracker
        locale={locale}
        pagePath={`/${locale}/services/${service.slug}`}
        eventName="service_view"
        metadata={{ service: service.slug }}
      />
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      <Link
        href={`/${locale}/services`}
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-amber-400"
      >
        <ArrowLeft className="h-4 w-4" />
        {dict.servicesOverview.viewAll}
      </Link>

      <header className="mt-6 border-b border-slate-800 pb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
          {service.shortTitle}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">{service.title}</h1>
        <p className="mt-3 text-lg text-amber-200/90">{service.tagline}</p>
        <p className="mt-4 text-base leading-relaxed text-slate-300">{service.summary}</p>
      </header>

      {/* Technical Specifications Table */}
      <section className="mt-10">
        <h2 className="text-xl font-bold text-white">Technical Specifications</h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-slate-800">
              {service.specs.map((row) => (
                <tr key={row.label} className="bg-slate-900/40">
                  <th className="w-1/3 px-5 py-3.5 font-medium text-slate-400">{row.label}</th>
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-100 sm:text-sm">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Operational Highlights & Deliverables */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
          <h2 className="text-lg font-bold text-white">Operational Highlights</h2>
          <ul className="mt-4 space-y-3">
            {service.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
          <h2 className="text-lg font-bold text-white">Client Deliverables</h2>
          <ul className="mt-4 space-y-3">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-10">
        <h2 className="text-xl font-bold text-white">Technical FAQ</h2>
        <div className="mt-4 space-y-4">
          {service.faq.map((item) => (
            <div key={item.q} className="rounded-xl border border-slate-800 bg-slate-900/40 p-5">
              <h3 className="text-sm font-bold text-white">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-white">{dict.servicesOverview.requestQuote}</h2>
          <p className="mt-1 text-sm text-slate-300">{service.shortTitle}</p>
        </div>
        <Link
          href={`/${locale}/contact?service=${service.slug}`}
          className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          {dict.hero.primaryCta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
