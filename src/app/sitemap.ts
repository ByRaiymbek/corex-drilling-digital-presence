import type { MetadataRoute } from 'next';
import { LOCALES, SITE_URL } from '@/lib/i18n';

const ROUTES = [
  '',
  '/services',
  '/services/exploration-drilling',
  '/services/core-recovery',
  '/services/equipment',
  '/services/safety',
  '/services/workflow',
  '/contact',
  '/analytics',
  '/crm',
  '/content-plan',
  '/portfolio-evidence',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const lastModified = new Date('2026-12-15T00:00:00Z');

  for (const route of ROUTES) {
    const languages: Record<string, string> = {};
    for (const loc of LOCALES) {
      languages[loc] = `${SITE_URL}/${loc}${route}`;
    }

    for (const locale of LOCALES) {
      entries.push({
        url: `${SITE_URL}/${locale}${route}`,
        lastModified,
        changeFrequency: route === '' || route.startsWith('/services') ? 'weekly' : 'monthly',
        priority: route === '' ? 1.0 : route.startsWith('/services') ? 0.9 : 0.7,
        alternates: {
          languages,
        },
      });
    }
  }

  return entries;
}
