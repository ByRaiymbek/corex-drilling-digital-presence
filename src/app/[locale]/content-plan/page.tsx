import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Linkedin, Instagram, Send, ExternalLink } from 'lucide-react';
import { getDictionary } from '@/dictionaries';
import { buildLocalizedAlternates, isValidLocale } from '@/lib/i18n';
import { PageViewTracker } from '@/components/PageViewTracker';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isValidLocale(params.locale) ? params.locale : 'en';
  const dict = getDictionary(locale);
  return {
    title: dict.nav.contentPlan,
    description:
      'B2B technical content plan with monthly calendar and two example posts adapted for LinkedIn (English), Instagram, and Telegram.',
    alternates: buildLocalizedAlternates('/content-plan'),
  };
}

const MONTHLY_CALENDAR = [
  {
    week: 'Week 1',
    topic: 'Core Recovery Engineering (HQ3 Triple-Tube)',
    channels: 'LinkedIn (EN), Instagram Carousel, Telegram',
    funnelStage: 'Technical Authority / BOFU',
    utm: 'utm_campaign=hq3_core_recovery',
  },
  {
    week: 'Week 2',
    topic: 'Winterized Rig Telemetry & -35°C Operations',
    channels: 'LinkedIn (EN), Industry Portal (RU)',
    funnelStage: 'Consideration / Capability Proof',
    utm: 'utm_campaign=winter_rig_readiness',
  },
  {
    week: 'Week 3',
    topic: 'Pre-Shift JSA & Stop-Work Authority in Remote Camps',
    channels: 'LinkedIn (EN), Instagram Reel/Stories, Telegram',
    funnelStage: 'HSE Compliance / Procurement Trust',
    utm: 'utm_campaign=hse_zero_harm',
  },
  {
    week: 'Week 4',
    topic: '5-Stage Mobilization Checklist for Exploration Tenders',
    channels: 'LinkedIn (EN), Email Digest (RU/EN/KK)',
    funnelStage: 'Lead Generation (RFQ CTA)',
    utm: 'utm_campaign=tender_mobilization_guide',
  },
];

export default function ContentPlanPage({ params }: { params: { locale: string } }) {
  const locale = isValidLocale(params.locale) ? params.locale : 'en';

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <PageViewTracker locale={locale} pagePath={`/${locale}/content-plan`} />

      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
          B2B TECHNICAL COMMUNICATION & CONTENT PLAN
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
          Monthly Content Calendar & Multi-Channel Post Samples
        </h1>
        <p className="mt-3 text-base text-slate-300">
          Sample B2B editorial plan designed for exploration managers, chief geologists, and HSE
          procurement leads. LinkedIn samples are written in English; adapted variants cover
          Instagram and Telegram/industry channels with UTM attribution.
        </p>
      </div>

      {/* Monthly Content Calendar Table */}
      <section className="mt-10">
        <div className="flex items-center gap-2 text-white">
          <Calendar className="h-5 w-5 text-amber-400" />
          <h2 className="text-xl font-bold">Sample Monthly Editorial Calendar</h2>
        </div>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/50">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 bg-slate-900 font-mono text-xs uppercase text-slate-400">
              <tr>
                <th className="px-4 py-3">Cadence</th>
                <th className="px-4 py-3">Technical Topic</th>
                <th className="px-4 py-3">Channels</th>
                <th className="px-4 py-3">Funnel Role</th>
                <th className="px-4 py-3">UTM Tag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {MONTHLY_CALENDAR.map((row) => (
                <tr key={row.week}>
                  <td className="px-4 py-3 font-mono font-semibold text-amber-400">{row.week}</td>
                  <td className="px-4 py-3 font-medium text-white">{row.topic}</td>
                  <td className="px-4 py-3 text-slate-300">{row.channels}</td>
                  <td className="px-4 py-3 text-slate-400">{row.funnelStage}</td>
                  <td className="px-4 py-3 font-mono text-xs text-emerald-400">{row.utm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Post 1 */}
      <section className="mt-12 rounded-xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <span className="font-mono text-xs uppercase text-amber-400">
              MONTHLY POST SAMPLE #1 · TECHNICAL AUTHORITY
            </span>
            <h2 className="mt-1 text-xl font-bold text-white">
              Maximizing Core Recovery (&gt;95%) in Fractured Formations Using Wireline HQ3
            </h2>
          </div>
          <Link
            href={`/${locale}/contact?utm_source=linkedin_b2b&utm_campaign=hq3_core_recovery`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-3 py-1.5 font-mono text-xs font-semibold text-amber-300 hover:bg-amber-500/25"
          >
            Test UTM Funnel Link <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* LinkedIn (English) */}
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-5">
            <div className="flex items-center gap-2 text-sky-400">
              <Linkedin className="h-4 w-4" />
              <h3 className="text-sm font-bold">LinkedIn (English — B2B)</h3>
            </div>
            <p className="mt-3 whitespace-pre-line text-xs leading-relaxed text-slate-300">
              {`In mineral exploration, a 5% drop in core recovery inside a shear zone can distort resource modeling far more than a 5% shift in drilling cost per meter.

When drilling through oxidized overburden or faulted lithologies, conventional double-tube barrels often wash out clay gouge and friable mineralization.

Our standard protocol for fractured targets:
1. Transition early to HQ3 / NQ3 triple-tube wireline assemblies with split inner tubes.
2. Pair polymer-stabilized mud programs with controlled bit weight (WOB) and pump pressure telemetry.
3. Log run-by-run recovery and RQD directly at the rig before core-box sealing.

Planning a greenfield or brownfield core campaign? Review our core recovery specifications and request a technical mobilization quote via the link in comments.

#MineralExploration #CoreDrilling #Geology #MiningEngineering #QAQC`}
            </p>
          </div>

          {/* Instagram */}
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-5">
            <div className="flex items-center gap-2 text-pink-400">
              <Instagram className="h-4 w-4" />
              <h3 className="text-sm font-bold">Instagram (Visual Carousel)</h3>
            </div>
            <p className="mt-3 text-xs font-semibold text-slate-200">
              Visual Brief: 4-slide diagram comparing double-tube vs. HQ3 triple-tube split liner
              with intact core box photo.
            </p>
            <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-300">
              {`Intact core = reliable assay data. Swipe to see how triple-tube HQ3 coring protects friable ore zones from washout during extraction.

• Split inner tube reduces mechanical disturbance
• Barcoded core boxes at the rig
• Real-time RQD & recovery tracking

Link in bio to explore our Core Recovery specs (EN / RU / KK).`}
            </p>
          </div>

          {/* Telegram / Industry Portal */}
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-5">
            <div className="flex items-center gap-2 text-cyan-400">
              <Send className="h-4 w-4" />
              <h3 className="text-sm font-bold">Telegram / Industry Channel (RU)</h3>
            </div>
            <p className="mt-3 whitespace-pre-line text-xs leading-relaxed text-slate-300">
              {`Как сохранить выход керна >95% в зонах тектонических разломов?

В трещиноватых породах стандартная двойная труба часто приводит к размыву глинки трения и потере рудного интервала. Переход на тройную трубу ССК (HQ3/NQ3) со съемными полутрубками и полимерным раствором позволяет зафиксировать структуру без разрушения образца.

Подробные параметры и чек-лист QA/QC — на странице услуги (RU/KK/EN).`}
            </p>
          </div>
        </div>
      </section>

      {/* Post 2 */}
      <section className="mt-8 rounded-xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <span className="font-mono text-xs uppercase text-amber-400">
              MONTHLY POST SAMPLE #2 · HSE & OPERATIONAL EXCELLENCE
            </span>
            <h2 className="mt-1 text-xl font-bold text-white">
              Zero-Harm Mobilization: How Pre-Shift JSA and Digital Telemetry Cut Rig Downtime
            </h2>
          </div>
          <Link
            href={`/${locale}/contact?utm_source=linkedin_b2b&utm_campaign=hse_zero_harm`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-3 py-1.5 font-mono text-xs font-semibold text-amber-300 hover:bg-amber-500/25"
          >
            Test UTM Funnel Link <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* LinkedIn (English) */}
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-5">
            <div className="flex items-center gap-2 text-sky-400">
              <Linkedin className="h-4 w-4" />
              <h3 className="text-sm font-bold">LinkedIn (English — B2B)</h3>
            </div>
            <p className="mt-3 whitespace-pre-line text-xs leading-relaxed text-slate-300">
              {`Safety compliance and mechanical availability are not competing priorities—they are driven by the same operational discipline.

Before every shift on remote exploration pads, our crews complete:
• Documented Job Safety Analysis (JSA) & Stop-Work Authority briefing
• Interlocked chuck-guard and hands-free rod-handling checks
• 250-hour preventive maintenance telemetry review (hydraulic pressure, pump seals, winch cables)

Result: predictable meterage, cleaner HSE audits for Tier-1 mining operators, and zero unscheduled mobilization delays.

See our ISO 45001-aligned HSE framework and 5-stage project workflow on our site.

#MiningSafety #ISO45001 #ExplorationDrilling #HSE #OperationalExcellence`}
            </p>
          </div>

          {/* Instagram */}
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-5">
            <div className="flex items-center gap-2 text-pink-400">
              <Instagram className="h-4 w-4" />
              <h3 className="text-sm font-bold">Instagram (Field Briefing)</h3>
            </div>
            <p className="mt-3 text-xs font-semibold text-slate-200">
              Visual Brief: Pre-shift toolbox talk at sunrise + double-walled fuel bund inspection.
            </p>
            <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-300">
              {`Every shift starts before the drill string turns.

1. JSA & hazard walkthrough
2. Chuck-guard interlock check
3. Spill-containment & MEDEVAC comms check

Zero shortcuts in remote steppe and alpine campaigns.`}
            </p>
          </div>

          {/* Telegram / Industry Portal */}
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-5">
            <div className="flex items-center gap-2 text-cyan-400">
              <Send className="h-4 w-4" />
              <h3 className="text-sm font-bold">Telegram / Industry Channel (KK/RU)</h3>
            </div>
            <p className="mt-3 whitespace-pre-line text-xs leading-relaxed text-slate-300">
              {`Қауіпсіздік және техникалық дайындық — бір процестің екі жағы.

Әр ауысым алдындағы JSA талдауы, патрон бұғаттауларын тексеру және 250 сағаттық регламенттік ТО жоспардан тыс тоқтап қалуды азайтады.

Толық HSE стандарты мен 5 кезеңдік жоба графигі сайтта қолжетімді.`}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
