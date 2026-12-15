import type { Locale } from '@/lib/i18n';
import { en, type Dictionary } from './en';
import { ru } from './ru';
import { kk } from './kk';

const dictionaries: Record<Locale, Dictionary> = { en, ru, kk };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] || en;
}

export type { Dictionary, ServiceDetail, ServiceSlug } from './en';
