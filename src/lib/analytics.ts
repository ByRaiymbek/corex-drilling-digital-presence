'use client';

import type { Locale } from './i18n';

export type TrackedEventName =
  | 'page_view'
  | 'language_switch'
  | 'service_view'
  | 'cta_click'
  | 'form_start'
  | 'form_validation_error'
  | 'lead_submit_success'
  | 'lead_submit_spam_blocked';

function getSessionId(): string {
  if (typeof window === 'undefined') return 'ssr';
  const key = 'corex_demo_session_id';
  let id = window.sessionStorage.getItem(key);
  if (!id) {
    id = `sess_${Math.random().toString(36).slice(2, 10)}`;
    window.sessionStorage.setItem(key, id);
  }
  return id;
}

export async function trackEvent(
  eventName: TrackedEventName,
  locale: Locale,
  pagePath: string,
  metadata: Record<string, unknown> = {}
) {
  if (typeof window === 'undefined') return;
  try {
    const params = new URLSearchParams(window.location.search);
    const source = params.get('utm_source') || 'direct';

    await fetch('/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventName,
        locale,
        pagePath,
        source,
        sessionId: getSessionId(),
        metadata,
      }),
      keepalive: true,
    });
  } catch {
    // Non-blocking telemetry
  }
}
