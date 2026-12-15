'use client';

import { useCallback, useEffect, useState } from 'react';
import { RefreshCw, AlertCircle, Activity } from 'lucide-react';
import type { Dictionary } from '@/dictionaries';
import type { Locale } from '@/lib/i18n';

interface AnalyticsSummaryResponse {
  kpis: {
    totalVisits: number;
    formStarts: number;
    submittedLeads: number;
    conversionRate: number;
    spamBlocked: number;
    liveLeadsCount: number;
    liveEventsCount: number;
  };
  bySource: { source: string; visits: number; formStarts: number; leads: number }[];
  byLocale: { locale: Locale; label: string; visits: number; leads: number }[];
  recentEvents: {
    id: string;
    eventName: string;
    locale: string;
    pagePath: string;
    source: string;
    sessionId: string;
    createdAt: string;
  }[];
}

export function AnalyticsDashboardClient({ dict }: { dict: Dictionary }) {
  const [data, setData] = useState<AnalyticsSummaryResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/events', { cache: 'no-store' });
      if (res.ok) {
        setData(await res.json());
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (!data) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-8 text-sm text-slate-400">
        Loading analytics telemetry...
      </div>
    );
  }

  const maxSourceVisits = Math.max(...data.bySource.map((s) => s.visits), 1);
  const maxLocaleVisits = Math.max(...data.byLocale.map((l) => l.visits), 1);

  return (
    <div className="space-y-8">
      {/* Sample vs Live Notice */}
      <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-5">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <div>
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
              {dict.analytics.sampleNoticeTitle}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-amber-100/90">
              {dict.analytics.sampleNoticeBody}
            </p>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
          <p className="text-xs text-slate-400">{dict.analytics.kpis.visits}</p>
          <p className="mt-2 text-2xl font-bold text-white">{data.kpis.totalVisits.toLocaleString()}</p>
          <span className="mt-1 inline-block rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
            SAMPLE + LIVE
          </span>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
          <p className="text-xs text-slate-400">{dict.analytics.kpis.formStarts}</p>
          <p className="mt-2 text-2xl font-bold text-white">{data.kpis.formStarts}</p>
          <span className="mt-1 inline-block rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
            SAMPLE + LIVE
          </span>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
          <p className="text-xs text-slate-400">{dict.analytics.kpis.submittedLeads}</p>
          <p className="mt-2 text-2xl font-bold text-amber-400">{data.kpis.submittedLeads}</p>
          <span className="mt-1 inline-block rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
            +{data.kpis.liveLeadsCount} LIVE THIS SESSION
          </span>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
          <p className="text-xs text-slate-400">{dict.analytics.kpis.conversionRate}</p>
          <p className="mt-2 text-2xl font-bold text-emerald-400">{data.kpis.conversionRate}%</p>
          <span className="mt-1 inline-block rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
            LEADS / FORM STARTS
          </span>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
          <p className="text-xs text-slate-400">{dict.analytics.kpis.spamBlocked}</p>
          <p className="mt-2 text-2xl font-bold text-rose-400">{data.kpis.spamBlocked}</p>
          <span className="mt-1 inline-block rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
            HONEYPOT / RATE LIMIT
          </span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* By Source */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <h3 className="text-sm font-bold text-white">{dict.analytics.charts.bySource}</h3>
          <div className="mt-5 space-y-4">
            {data.bySource.map((item) => (
              <div key={item.source}>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-200">{item.source}</span>
                  <span className="font-mono text-slate-400">
                    {item.visits} visits · {item.formStarts} starts ·{' '}
                    <strong className="text-amber-400">{item.leads} leads</strong>
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-amber-500"
                    style={{ width: `${(item.visits / maxSourceVisits) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* By Locale */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <h3 className="text-sm font-bold text-white">{dict.analytics.charts.byLocale}</h3>
          <div className="mt-5 space-y-4">
            {data.byLocale.map((item) => (
              <div key={item.locale}>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-200">{item.label}</span>
                  <span className="font-mono text-slate-400">
                    {item.visits} visits ·{' '}
                    <strong className="text-emerald-400">{item.leads} leads</strong>
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${(item.visits / maxLocaleVisits) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Mini Funnel */}
          <div className="mt-8 border-t border-slate-800 pt-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {dict.analytics.charts.funnel}
            </h4>
            <div className="mt-3 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg bg-slate-950 p-3">
                <p className="font-mono text-lg font-bold text-white">{data.kpis.totalVisits}</p>
                <p className="text-[11px] text-slate-400">Visits</p>
              </div>
              <div className="rounded-lg bg-slate-950 p-3">
                <p className="font-mono text-lg font-bold text-amber-400">{data.kpis.formStarts}</p>
                <p className="text-[11px] text-slate-400">Form Starts</p>
              </div>
              <div className="rounded-lg bg-slate-950 p-3">
                <p className="font-mono text-lg font-bold text-emerald-400">
                  {data.kpis.submittedLeads}
                </p>
                <p className="text-[11px] text-slate-400">Submitted Leads</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Session Event Stream */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Activity className="h-5 w-5 text-emerald-400" />
            <div>
              <h3 className="text-base font-bold text-white">{dict.analytics.liveStreamTitle}</h3>
              <p className="text-xs text-slate-400">{dict.analytics.liveStreamSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={loadData}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-800 font-mono text-[11px] uppercase text-slate-400">
              <tr>
                <th className="py-2.5 pr-4">Event</th>
                <th className="py-2.5 pr-4">Locale</th>
                <th className="py-2.5 pr-4">Path</th>
                <th className="py-2.5 pr-4">Source</th>
                <th className="py-2.5">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {data.recentEvents.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-slate-500">
                    Navigate pages, switch languages, or submit the quote form to see live events here.
                  </td>
                </tr>
              ) : (
                data.recentEvents.map((evt) => (
                  <tr key={evt.id}>
                    <td className="py-2.5 pr-4 font-mono font-semibold text-emerald-400">
                      {evt.eventName}
                    </td>
                    <td className="py-2.5 pr-4 uppercase text-slate-300">{evt.locale}</td>
                    <td className="py-2.5 pr-4 font-mono text-slate-300">{evt.pagePath}</td>
                    <td className="py-2.5 pr-4 text-slate-400">{evt.source}</td>
                    <td className="py-2.5 font-mono text-slate-500">
                      {new Date(evt.createdAt).toLocaleTimeString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
