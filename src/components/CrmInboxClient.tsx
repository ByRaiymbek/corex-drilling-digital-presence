'use client';

import { useCallback, useEffect, useState } from 'react';
import { Download, RefreshCw, Info } from 'lucide-react';
import type { Dictionary } from '@/dictionaries';
import type { LeadRecord } from '@/lib/demo-store';
import type { LeadStatus } from '@/lib/validation';

export function CrmInboxClient({ dict }: { dict: Dictionary }) {
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(null);
  const [loading, setLoading] = useState(true);

  const loadLeads = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/leads', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setLeads(data.leads || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  const handleStatusChange = async (id: string, status: LeadStatus) => {
    const res = await fetch('/api/leads', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
      if (selectedLead?.id === id) {
        setSelectedLead({ ...selectedLead, status });
      }
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Type',
      'Company',
      'Contact',
      'Email',
      'Phone',
      'Service',
      'Depth(m)',
      'Region',
      'Timeline',
      'Locale',
      'Status',
      'CreatedAt',
    ];
    const rows = leads.map((l) => [
      l.id,
      l.isDemoSample ? 'SAMPLE' : 'LIVE_DEMO',
      `"${l.companyName.replace(/"/g, '""')}"`,
      `"${l.contactName.replace(/"/g, '""')}"`,
      l.workEmail,
      l.phone,
      l.serviceType,
      l.targetDepthMeters,
      `"${l.siteRegion.replace(/"/g, '""')}"`,
      `"${l.timeline.replace(/"/g, '""')}"`,
      l.locale,
      l.status,
      l.createdAt,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `corex-demo-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredLeads =
    filterStatus === 'all' ? leads : leads.filter((l) => l.status === filterStatus);

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
        <span>{dict.crm.sampleNotice}</span>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {(['all', 'new', 'qualified', 'proposal_sent', 'archived'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilterStatus(status)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filterStatus === status
                  ? 'bg-amber-500 text-slate-950'
                  : 'border border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {status === 'all' ? dict.crm.filterAll : dict.crm.statuses[status]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadLeads}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
          >
            <Download className="h-3.5 w-3.5" />
            {dict.crm.exportCsv}
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/40">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-800 bg-slate-900/80 font-mono text-[11px] uppercase text-slate-400">
            <tr>
              <th className="px-4 py-3">{dict.crm.columns.company}</th>
              <th className="px-4 py-3">{dict.crm.columns.service}</th>
              <th className="px-4 py-3">{dict.crm.columns.regionDepth}</th>
              <th className="px-4 py-3">{dict.crm.columns.locale}</th>
              <th className="px-4 py-3">{dict.crm.columns.status}</th>
              <th className="px-4 py-3">{dict.crm.columns.created}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {filteredLeads.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                  {dict.crm.emptyState}
                </td>
              </tr>
            ) : (
              filteredLeads.map((lead) => (
                <tr
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className="cursor-pointer transition hover:bg-slate-800/40"
                >
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                          lead.isDemoSample
                            ? 'bg-slate-800 text-slate-400'
                            : 'bg-emerald-500/20 text-emerald-300'
                        }`}
                      >
                        {lead.isDemoSample ? 'SAMPLE' : 'LIVE DEMO'}
                      </span>
                      <span className="font-semibold text-white">{lead.companyName}</span>
                    </div>
                    <div className="mt-0.5 text-xs text-slate-400">
                      {lead.contactName} · {lead.workEmail}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-slate-200">{lead.serviceType}</div>
                    <div className="text-xs text-slate-400">{lead.timeline}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="text-slate-200">{lead.siteRegion}</div>
                    <div className="font-mono text-xs text-amber-400">
                      {lead.targetDepthMeters.toLocaleString()} m
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs">
                    <span className="uppercase text-slate-200">{lead.locale}</span>
                    <div className="text-slate-500">{lead.utmSource}</div>
                  </td>
                  <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                      className="rounded border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs text-slate-200 focus:border-amber-500 focus:outline-none"
                    >
                      <option value="new">{dict.crm.statuses.new}</option>
                      <option value="qualified">{dict.crm.statuses.qualified}</option>
                      <option value="proposal_sent">{dict.crm.statuses.proposal_sent}</option>
                      <option value="archived">{dict.crm.statuses.archived}</option>
                    </select>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-slate-400">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Selected Lead Detail Card */}
      {selectedLead && (
        <div className="rounded-xl border border-amber-500/30 bg-slate-900/80 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white">{selectedLead.companyName}</h3>
              <p className="text-sm text-slate-400">
                {selectedLead.contactName} · {selectedLead.workEmail} · {selectedLead.phone}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedLead(null)}
              className="rounded border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
            >
              Close
            </button>
          </div>
          <div className="mt-4 rounded-lg border border-slate-800 bg-slate-950 p-4">
            <p className="font-mono text-xs uppercase text-slate-400">Technical Scope Notes</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
              {selectedLead.technicalNotes}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
