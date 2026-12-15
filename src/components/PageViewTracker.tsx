'use client';

import { useEffect } from 'react';
import { trackEvent, type TrackedEventName } from '@/lib/analytics';
import type { Locale } from '@/lib/i18n';

interface PageViewTrackerProps {
  locale: Locale;
  pagePath: string;
  eventName?: TrackedEventName;
  metadata?: Record<string, unknown>;
}

export function PageViewTracker({
  locale,
  pagePath,
  eventName = 'page_view',
  metadata,
}: PageViewTrackerProps) {
  useEffect(() => {
    trackEvent(eventName, locale, pagePath, metadata);
  }, [eventName, locale, pagePath, metadata]);

  return null;
}
