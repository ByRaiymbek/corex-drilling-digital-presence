import Link from 'next/link';
import type { Dictionary } from '@/dictionaries';
import type { Locale } from '@/lib/i18n';

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  const serviceSlugs = [
    'exploration-drilling',
    'core-recovery',
    'equipment',
    'safety',
    'workflow',
  ] as const;

  return (
    <footer className="border-t border-slate-800 bg-slate-950/90 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <p className="text-sm font-bold text-white">CoreX Drilling (Portfolio Demo)</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
            {dict.footer.disclaimer}
          </p>
          <p className="mt-3 font-mono text-xs text-slate-500">{dict.footer.stackLabel}</p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
            {dict.footer.servicesLinks}
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            {serviceSlugs.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/${locale}/services/${slug}`}
                  className="transition hover:text-amber-400"
                >
                  {dict.services[slug].shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
            {dict.footer.quickLinks}
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href={`/${locale}/analytics`} className="transition hover:text-amber-400">
                {dict.nav.analytics}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/crm`} className="transition hover:text-amber-400">
                {dict.nav.crm}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/content-plan`} className="transition hover:text-amber-400">
                {dict.nav.contentPlan}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/portfolio-evidence`}
                className="transition hover:text-amber-400"
              >
                {dict.nav.evidence}
              </Link>
            </li>
            <li>
              <Link href="/sitemap.xml" className="font-mono text-xs transition hover:text-amber-400">
                /sitemap.xml
              </Link>
            </li>
            <li>
              <Link href="/robots.txt" className="font-mono text-xs transition hover:text-amber-400">
                /robots.txt
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-900 px-4 py-4 text-center text-xs text-slate-500">
        {dict.footer.copyright}
      </div>
    </footer>
  );
}
