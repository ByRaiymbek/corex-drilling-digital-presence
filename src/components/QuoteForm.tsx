'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, AlertTriangle, ShieldCheck, Send } from 'lucide-react';
import type { Dictionary, ServiceSlug } from '@/dictionaries';
import type { Locale } from '@/lib/i18n';
import { trackEvent } from '@/lib/analytics';

interface QuoteFormProps {
  locale: Locale;
  dict: Dictionary;
  defaultService?: ServiceSlug;
}

export function QuoteForm({ locale, dict, defaultService = 'exploration-drilling' }: QuoteFormProps) {
  const formOpenedAt = useRef<number>(Date.now());
  const [hasStarted, setHasStarted] = useState(false);

  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState<ServiceSlug>(defaultService);
  const [targetDepthMeters, setTargetDepthMeters] = useState('2500');
  const [siteRegion, setSiteRegion] = useState('');
  const [timeline, setTimeline] = useState(dict.contact.timelineOptions[0]);
  const [technicalNotes, setTechnicalNotes] = useState('');
  // Honeypot field
  const [websiteUrl, setWebsiteUrl] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleFirstInteraction = () => {
    if (!hasStarted) {
      setHasStarted(true);
      trackEvent('form_start', locale, `/${locale}/contact`, { serviceType });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setFieldErrors({});

    try {
      const params = new URLSearchParams(window.location.search);
      const utmSource = params.get('utm_source') || 'direct';

      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          contactName,
          workEmail,
          phone,
          serviceType,
          targetDepthMeters: Number(targetDepthMeters),
          siteRegion,
          timeline,
          technicalNotes,
          locale,
          utmSource,
          website_url: websiteUrl,
          formOpenedAt: formOpenedAt.current,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || dict.contact.validationError);
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        trackEvent('form_validation_error', locale, `/${locale}/contact`, {
          status: res.status,
        });
        return;
      }

      setSubmittedId(data.lead?.id || 'created');
    } catch {
      setErrorMsg('Network error while submitting lead.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-8">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-emerald-400" />
          <div>
            <h2 className="text-xl font-bold text-white">{dict.contact.successTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {dict.contact.successBody}
            </p>
            <p className="mt-2 font-mono text-xs text-emerald-300">
              Record ID: {submittedId}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/crm`}
                className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                {dict.contact.viewInCrm}
              </Link>
              <button
                type="button"
                onClick={() => {
                  setSubmittedId(null);
                  setCompanyName('');
                  setContactName('');
                  setWorkEmail('');
                  setPhone('');
                  setSiteRegion('');
                  setTechnicalNotes('');
                  formOpenedAt.current = Date.now();
                }}
                className="rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
              >
                {dict.contact.submitAnother}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={handleFirstInteraction}
      className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8"
      noValidate
    >
      <h2 className="text-xl font-bold text-white">{dict.contact.formTitle}</h2>

      {errorMsg && (
        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-rose-500/40 bg-rose-500/10 p-3.5 text-sm text-rose-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url">Website URL</label>
        <input
          id="website_url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-slate-200">
            {dict.contact.companyName} *
          </label>
          <input
            id="companyName"
            type="text"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder={dict.contact.companyPlaceholder}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
          />
          {fieldErrors.companyName && (
            <p className="mt-1 text-xs text-rose-400">{fieldErrors.companyName[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="contactName" className="block text-sm font-medium text-slate-200">
            {dict.contact.contactName} *
          </label>
          <input
            id="contactName"
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder={dict.contact.contactPlaceholder}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
          />
          {fieldErrors.contactName && (
            <p className="mt-1 text-xs text-rose-400">{fieldErrors.contactName[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="workEmail" className="block text-sm font-medium text-slate-200">
            {dict.contact.workEmail} *
          </label>
          <input
            id="workEmail"
            type="email"
            required
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            placeholder={dict.contact.emailPlaceholder}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
          />
          {fieldErrors.workEmail && (
            <p className="mt-1 text-xs text-rose-400">{fieldErrors.workEmail[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-200">
            {dict.contact.phone} *
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={dict.contact.phonePlaceholder}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-rose-400">{fieldErrors.phone[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="serviceType" className="block text-sm font-medium text-slate-200">
            {dict.contact.serviceType}
          </label>
          <select
            id="serviceType"
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value as ServiceSlug)}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
          >
            {(Object.keys(dict.services) as ServiceSlug[]).map((slug) => (
              <option key={slug} value={slug}>
                {dict.services[slug].shortTitle}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="targetDepthMeters" className="block text-sm font-medium text-slate-200">
            {dict.contact.targetDepth} *
          </label>
          <input
            id="targetDepthMeters"
            type="number"
            min={50}
            max={100000}
            required
            value={targetDepthMeters}
            onChange={(e) => setTargetDepthMeters(e.target.value)}
            placeholder={dict.contact.depthPlaceholder}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
          />
          {fieldErrors.targetDepthMeters && (
            <p className="mt-1 text-xs text-rose-400">{fieldErrors.targetDepthMeters[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="siteRegion" className="block text-sm font-medium text-slate-200">
            {dict.contact.siteRegion} *
          </label>
          <input
            id="siteRegion"
            type="text"
            required
            value={siteRegion}
            onChange={(e) => setSiteRegion(e.target.value)}
            placeholder={dict.contact.regionPlaceholder}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
          />
          {fieldErrors.siteRegion && (
            <p className="mt-1 text-xs text-rose-400">{fieldErrors.siteRegion[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="timeline" className="block text-sm font-medium text-slate-200">
            {dict.contact.timeline}
          </label>
          <select
            id="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
          >
            {dict.contact.timelineOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="technicalNotes" className="block text-sm font-medium text-slate-200">
          {dict.contact.technicalNotes} *
        </label>
        <textarea
          id="technicalNotes"
          rows={4}
          required
          value={technicalNotes}
          onChange={(e) => setTechnicalNotes(e.target.value)}
          placeholder={dict.contact.notesPlaceholder}
          className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
        />
        {fieldErrors.technicalNotes && (
          <p className="mt-1 text-xs text-rose-400">{fieldErrors.technicalNotes[0]}</p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{dict.contact.spamNotice}</span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {submitting ? dict.contact.submitting : dict.contact.submitButton}
        </button>
      </div>
    </form>
  );
}
