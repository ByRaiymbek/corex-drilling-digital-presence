import type { ServiceSlug } from '@/dictionaries';
import type { Locale } from './i18n';
import type { LeadStatus } from './validation';

export interface LeadRecord {
  id: string;
  companyName: string;
  contactName: string;
  workEmail: string;
  phone: string;
  serviceType: ServiceSlug;
  targetDepthMeters: number;
  siteRegion: string;
  timeline: string;
  technicalNotes: string;
  locale: Locale;
  utmSource: string;
  status: LeadStatus;
  isDemoSample: boolean;
  createdAt: string;
}

export interface AnalyticsEventRecord {
  id: string;
  eventName: string;
  locale: Locale;
  pagePath: string;
  source: string;
  sessionId: string;
  metadata: Record<string, unknown>;
  isDemoSample: boolean;
  createdAt: string;
}

// Pre-seeded [SAMPLE] records clearly flagged as demo data
const INITIAL_SAMPLE_LEADS: LeadRecord[] = [
  {
    id: 'sample-lead-001',
    companyName: 'Altyn Steppe Exploration LLP [SAMPLE]',
    contactName: 'Marat Suleimenov',
    workEmail: 'm.suleimenov@example-mining.kz',
    phone: '+7 (701) 555-0142',
    serviceType: 'exploration-drilling',
    targetDepthMeters: 4200,
    siteRegion: 'Karaganda Region',
    timeline: 'Q1 2027 (1–3 months)',
    technicalNotes: '12 inclined DDH holes (HQ3/NQ3) to 350m average depth in fractured granite.',
    locale: 'ru',
    utmSource: 'linkedin_b2b',
    status: 'qualified',
    isDemoSample: true,
    createdAt: '2026-12-10T09:15:00Z',
  },
  {
    id: 'sample-lead-002',
    companyName: 'Eurasia Copper Resources [SAMPLE]',
    contactName: 'Elena Voronova',
    workEmail: 'evoronova@example-copper.com',
    phone: '+7 (702) 555-0198',
    serviceType: 'core-recovery',
    targetDepthMeters: 2800,
    siteRegion: 'East Kazakhstan (Oskemen)',
    timeline: 'Immediate (< 30 days)',
    technicalNotes: 'Requires triple-tube PQ3/HQ3 oriented core in oxidized shear zone; >95% recovery target.',
    locale: 'en',
    utmSource: 'organic_search',
    status: 'proposal_sent',
    isDemoSample: true,
    createdAt: '2026-12-11T14:30:00Z',
  },
  {
    id: 'sample-lead-003',
    companyName: 'Qazaq GeoTech Services [SAMPLE]',
    contactName: 'Nurlan Bekov',
    workEmail: 'n.bekov@example-geotech.kz',
    phone: '+7 (777) 555-0115',
    serviceType: 'equipment',
    targetDepthMeters: 1500,
    siteRegion: 'Ulytau Region',
    timeline: 'Q2 2027 (3–6 months)',
    technicalNotes: 'Closed-loop mud recirculation system + winterized track-mounted rig inquiry.',
    locale: 'kk',
    utmSource: 'industry_directory',
    status: 'new',
    isDemoSample: true,
    createdAt: '2026-12-13T11:05:00Z',
  },
];

// Clearly labeled [SAMPLE DEMO BENCHMARK] baseline numbers
export const SAMPLE_ANALYTICS_BASELINE = {
  totalVisits: 1420,
  uniqueSessions: 985,
  formStarts: 64,
  baseSubmittedLeads: 18,
  baseSpamBlocked: 7,
  bySource: [
    { source: 'Organic Search (SEO)', visits: 590, formStarts: 28, leads: 8 },
    { source: 'LinkedIn B2B', visits: 380, formStarts: 21, leads: 6 },
    { source: 'Direct / Tender Links', visits: 265, formStarts: 10, leads: 3 },
    { source: 'Industry Directories', visits: 185, formStarts: 5, leads: 1 },
  ],
  byLocale: [
    { locale: 'ru' as Locale, label: 'Русский (RU)', visits: 640, leads: 9 },
    { locale: 'en' as Locale, label: 'English (EN)', visits: 470, leads: 6 },
    { locale: 'kk' as Locale, label: 'Қазақша (KK)', visits: 310, leads: 3 },
  ],
};

// In-memory runtime store (persists across requests in the running Node process)
const globalStore = globalThis as unknown as {
  __corexLeads?: LeadRecord[];
  __corexEvents?: AnalyticsEventRecord[];
  __corexSpamBlocked?: number;
  __corexRateLimit?: Map<string, number[]>;
};

function getLeadStore(): LeadRecord[] {
  if (!globalStore.__corexLeads) {
    globalStore.__corexLeads = [...INITIAL_SAMPLE_LEADS];
  }
  return globalStore.__corexLeads;
}

function getEventStore(): AnalyticsEventRecord[] {
  if (!globalStore.__corexEvents) {
    globalStore.__corexEvents = [];
  }
  return globalStore.__corexEvents;
}

export function listLeads(): LeadRecord[] {
  return [...getLeadStore()].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function addLead(lead: Omit<LeadRecord, 'id' | 'createdAt' | 'status' | 'isDemoSample'>): LeadRecord {
  const newRecord: LeadRecord = {
    ...lead,
    id: `live-lead-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    status: 'new',
    isDemoSample: false,
    createdAt: new Date().toISOString(),
  };
  getLeadStore().unshift(newRecord);
  return newRecord;
}

export function updateLeadStatus(id: string, status: LeadStatus): LeadRecord | null {
  const store = getLeadStore();
  const target = store.find((l) => l.id === id);
  if (!target) return null;
  target.status = status;
  return target;
}

export function recordEvent(
  event: Omit<AnalyticsEventRecord, 'id' | 'createdAt' | 'isDemoSample'>
): AnalyticsEventRecord {
  const record: AnalyticsEventRecord = {
    ...event,
    id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    isDemoSample: false,
    createdAt: new Date().toISOString(),
  };
  const store = getEventStore();
  store.unshift(record);
  if (store.length > 200) store.pop();
  return record;
}

export function incrementSpamBlocked(): void {
  globalStore.__corexSpamBlocked = (globalStore.__corexSpamBlocked || 0) + 1;
}

export function getAnalyticsSummary() {
  const events = getEventStore();
  const leads = getLeadStore();
  const liveLeads = leads.filter((l) => !l.isDemoSample);
  const liveFormStarts = events.filter((e) => e.eventName === 'form_start').length;
  const livePageViews = events.filter((e) => e.eventName === 'page_view').length;
  const liveSpamBlocked = globalStore.__corexSpamBlocked || 0;

  const totalVisits = SAMPLE_ANALYTICS_BASELINE.totalVisits + livePageViews;
  const formStarts = SAMPLE_ANALYTICS_BASELINE.formStarts + liveFormStarts;
  const submittedLeads = SAMPLE_ANALYTICS_BASELINE.baseSubmittedLeads + liveLeads.length;
  const conversionRate = formStarts > 0 ? Number(((submittedLeads / formStarts) * 100).toFixed(1)) : 0;

  return {
    kpis: {
      totalVisits,
      formStarts,
      submittedLeads,
      conversionRate,
      spamBlocked: SAMPLE_ANALYTICS_BASELINE.baseSpamBlocked + liveSpamBlocked,
      liveLeadsCount: liveLeads.length,
      liveEventsCount: events.length,
    },
    bySource: SAMPLE_ANALYTICS_BASELINE.bySource,
    byLocale: SAMPLE_ANALYTICS_BASELINE.byLocale,
    recentEvents: events.slice(0, 30),
  };
}

// Simple sliding-window rate limiter (max 5 submissions per 60 seconds per IP)
export function checkRateLimit(clientKey: string): boolean {
  if (!globalStore.__corexRateLimit) {
    globalStore.__corexRateLimit = new Map();
  }
  const now = Date.now();
  const windowMs = 60_000;
  const hits = (globalStore.__corexRateLimit.get(clientKey) || []).filter((t) => now - t < windowMs);
  if (hits.length >= 5) {
    return false;
  }
  hits.push(now);
  globalStore.__corexRateLimit.set(clientKey, hits);
  return true;
}
