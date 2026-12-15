export type ServiceSlug =
  | 'exploration-drilling'
  | 'core-recovery'
  | 'equipment'
  | 'safety'
  | 'workflow';

export interface ServiceDetail {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  specs: { label: string; value: string }[];
  highlights: string[];
  deliverables: string[];
  faq: { q: string; a: string }[];
}

export interface Dictionary {
  meta: {
    siteName: string;
    defaultTitle: string;
    defaultDescription: string;
  };
  demoBanner: {
    badge: string;
    text: string;
    evidenceLink: string;
  };
  nav: {
    home: string;
    services: string;
    analytics: string;
    crm: string;
    contentPlan: string;
    evidence: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: { label: string; value: string; note: string }[];
  };
  servicesOverview: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAll: string;
    learnMore: string;
    requestQuote: string;
  };
  services: Record<ServiceSlug, ServiceDetail>;
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    formTitle: string;
    companyName: string;
    companyPlaceholder: string;
    contactName: string;
    contactPlaceholder: string;
    workEmail: string;
    emailPlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    serviceType: string;
    targetDepth: string;
    depthPlaceholder: string;
    siteRegion: string;
    regionPlaceholder: string;
    timeline: string;
    timelineOptions: string[];
    technicalNotes: string;
    notesPlaceholder: string;
    submitButton: string;
    submitting: string;
    spamNotice: string;
    successTitle: string;
    successBody: string;
    viewInCrm: string;
    submitAnother: string;
    validationError: string;
  };
  analytics: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sampleNoticeTitle: string;
    sampleNoticeBody: string;
    liveStreamTitle: string;
    liveStreamSubtitle: string;
    kpis: {
      visits: string;
      formStarts: string;
      submittedLeads: string;
      conversionRate: string;
      spamBlocked: string;
    };
    charts: {
      bySource: string;
      byLocale: string;
      funnel: string;
    };
  };
  crm: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sampleNotice: string;
    exportCsv: string;
    filterAll: string;
    statuses: {
      new: string;
      qualified: string;
      proposal_sent: string;
      archived: string;
    };
    columns: {
      company: string;
      service: string;
      regionDepth: string;
      locale: string;
      status: string;
      created: string;
    };
    emptyState: string;
  };
  footer: {
    disclaimer: string;
    stackLabel: string;
    quickLinks: string;
    servicesLinks: string;
    copyright: string;
  };
}

export const en: Dictionary = {
  meta: {
    siteName: 'CoreX Drilling (Demo)',
    defaultTitle: 'CoreX Drilling — B2B Exploration Drilling & Core Recovery Demo',
    defaultDescription:
      'Technical B2B web & lead analytics demo for a fictional exploration-drilling contractor. Multilingual (EN/RU/KK), technical SEO, lead funnel, and event telemetry.',
  },
  demoBanner: {
    badge: 'PORTFOLIO DEMO',
    text: 'Fictional B2B exploration-drilling company built to demonstrate multilingual web delivery, technical SEO, lead funnel & analytics. Not commissioned work.',
    evidenceLink: 'View Portfolio Evidence & Disclaimers',
  },
  nav: {
    home: 'Overview',
    services: 'Services',
    analytics: 'Analytics',
    crm: 'CRM Inbox',
    contentPlan: 'Content Plan',
    evidence: 'Portfolio Evidence',
    contact: 'Request Quote',
  },
  hero: {
    eyebrow: 'B2B MINERAL EXPLORATION & GEOTECHNICAL DRILLING',
    title: 'Precision Core Recovery & Deep Exploration Drilling Across Central Asia',
    subtitle:
      'High-recovery wireline diamond coring (NQ/HQ/PQ), reverse circulation (RC), and ISO 45001-aligned field operations engineered for mining operators and geological surveys.',
    primaryCta: 'Request Technical Quote',
    secondaryCta: 'Explore Drilling Services',
    metrics: [
      { label: 'Target Core Recovery', value: '95%+', note: 'Technical benchmark (Demo spec)' },
      { label: 'Max Borehole Depth', value: '1,800 m', note: 'Wireline NQ3 / HQ3 capacity' },
      { label: 'Languages Supported', value: 'EN / RU / KK', note: 'Hreflang + localized SEO' },
      { label: 'Safety Protocol', value: 'ISO 45001', note: 'Pre-shift JSA & LOTO standards' },
    ],
  },
  servicesOverview: {
    eyebrow: 'OPERATIONAL CAPABILITIES',
    title: 'End-to-End Exploration & Core Drilling Services',
    subtitle:
      'Structured technical documentation for procurement teams, project geologists, and HSE leads evaluating drilling contractors.',
    viewAll: 'View All Services',
    learnMore: 'Technical Specifications',
    requestQuote: 'Request Scope Quote',
  },
  services: {
    'exploration-drilling': {
      slug: 'exploration-drilling',
      title: 'Exploration Drilling (Diamond Core & RC)',
      shortTitle: 'Exploration Drilling',
      tagline: 'Surface & deep-hole mineral exploration engineered for complex lithologies.',
      summary:
        'Multi-purpose diamond core (DDH) and reverse circulation (RC) drilling programs for greenfield and brownfield mineral deposits. Designed to maintain borehole trajectory accuracy and clean sample integrity.',
      specs: [
        { label: 'Drilling Methods', value: 'Wireline Diamond Core (DDH), Reverse Circulation (RC)' },
        { label: 'Depth Capacity', value: 'Up to 1,800 m (NQ) / 1,200 m (HQ)' },
        { label: 'Hole Inclination', value: '45° to 90° vertical & directional wedging' },
        { label: 'Operating Climate', value: '-35°C to +45°C steppe & alpine conditions' },
      ],
      highlights: [
        'Directional survey logging with gyroscopic and magnetic downhole tools',
        'Controlled mud-program formulation for fractured and swelling zones',
        'Daily digital shift logs (drilled meters, bit wear, fluid loss, ROP)',
      ],
      deliverables: [
        'Daily Drilling & Shift Telemetry Report (CSV / PDF)',
        'Downhole Deviation Survey Logs',
        'As-Built Borehole Collar & Trajectory Coordinates',
      ],
      faq: [
        {
          q: 'Can you mobilize winterized rigs for year-round Kazakhstan campaigns?',
          a: 'In this demo specification, rigs are equipped with enclosed heated cabins, insulated mud tanks, and cold-weather hydraulic packages rated down to -35°C.',
        },
        {
          q: 'How is borehole deviation controlled on deep holes?',
          a: 'Periodic multi-shot gyroscopic surveys paired with stabilized core barrels and controlled bit weight.',
        },
      ],
    },
    'core-recovery': {
      slug: 'core-recovery',
      title: 'High-Integrity Core Recovery & QA/QC',
      shortTitle: 'Core Recovery',
      tagline: 'Wireline NQ, HQ, and PQ coring with oriented core and strict chain-of-custody.',
      summary:
        'Resource estimation depends on uncontaminated, intact core. Our core recovery workflow uses triple-tube wireline barrels, calibrated core orientation tools, and standardized box labeling at the rig.',
      specs: [
        { label: 'Core Diameters', value: 'PQ3 (83.0 mm), HQ3 (61.1 mm), NQ3 (45.0 mm)' },
        { label: 'Barrel Configuration', value: 'Triple-tube wireline for friable & faulted zones' },
        { label: 'Core Orientation', value: 'Digital reflex/electronic orientation markers' },
        { label: 'Target Recovery', value: '>95% in competent & semi-fractured rock' },
      ],
      highlights: [
        'Split inner-tube handling to preserve clay gouge and fault breccia',
        'Waterproof barcoded core box tagging and RQD run-by-run measurement',
        'Zero-contamination core-wash and supervised transport to logging facility',
      ],
      deliverables: [
        'Run-by-Run Recovery & RQD Spreadsheet',
        'Oriented Core Structural Reference Logs',
        'Chain-of-Custody Handover Manifests',
      ],
      faq: [
        {
          q: 'When do you recommend HQ3 triple-tube over standard HQ?',
          a: 'Whenever shear zones, oxidized overburden, or friable mineralization risk core washout in conventional double-tube barrels.',
        },
      ],
    },
    equipment: {
      slug: 'equipment',
      title: 'Drilling Equipment & Rig Fleet',
      shortTitle: 'Equipment & Fleet',
      tagline: 'Track-mounted and modular heli-portable rigs with closed-loop mud systems.',
      summary:
        'Standardized hydraulic drill rigs supported by redundant power packs, high-pressure triplex mud pumps, and closed-loop solids-control tanks to minimize water consumption in arid regions.',
      specs: [
        { label: 'Primary Surface Rigs', value: 'Track-mounted hydraulic wireline (1,800 m NQ class)' },
        { label: 'Portable / Alpine Rigs', value: 'Modular fly-in / skid-mounted units (800 m NQ)' },
        { label: 'Mud Circulation', value: 'Closed-loop centrifuge & shale-shaker tanks' },
        { label: 'Telemetry', value: 'Digital ROP, torque, WOB & pump pressure logging' },
      ],
      highlights: [
        'Preventive maintenance schedule logged every 250 engine hours',
        'On-site critical spares container (seals, hoses, wireline, diamond bits)',
        'Closed-loop water recirculation reducing freshwater haulage up to 60%',
      ],
      deliverables: [
        'Rig Inspection & Certification Dossier',
        'Mobilization Weight & Footprint Plan',
        'Preventive Maintenance & Spares Readiness Sheet',
      ],
      faq: [
        {
          q: 'What pad footprint is required for a standard track-mounted rig?',
          a: 'A typical exploration drill pad requires approximately 20 m × 25 m including sumps or closed-loop mud tanks and pipe racks.',
        },
      ],
    },
    safety: {
      slug: 'safety',
      title: 'HSE & Operational Safety Standards',
      shortTitle: 'Safety & HSE',
      tagline: 'Zero-harm field culture aligned with ISO 45001 and mining operator audits.',
      summary:
        'Exploration drilling takes place in remote, high-energy environments. Every shift begins with documented Job Safety Analysis (JSA), rod-handling interlock checks, and environmental spill containment.',
      specs: [
        { label: 'Management System', value: 'ISO 45001 & ISO 14001 aligned procedures' },
        { label: 'Pre-Shift Protocol', value: 'Mandatory JSA, toolbox talk & alcohol/fatigue screening' },
        { label: 'Machine Guarding', value: 'Interlocked chuck guards & hands-free rod handling' },
        { label: 'Spill Prevention', value: 'Double-walled fuel bunds & drip trays under every rig' },
      ],
      highlights: [
        'Stop-Work Authority (SWA) empowered for every crew member',
        'Remote medical evacuation (MEDEVAC) plan and satellite comms per rig',
        'Full environmental pad restoration upon borehole completion',
      ],
      deliverables: [
        'Site-Specific HSE Plan & Risk Register',
        'Weekly HSE Inspection & Near-Miss Summary',
        'Equipment Operator Competency Certificates',
      ],
      faq: [
        {
          q: 'How do you handle contractor HSE onboarding with Tier-1 mining clients?',
          a: 'All crew certifications, medical clearances, and rig inspection checklists are compiled into a pre-mobilization compliance package.',
        },
      ],
    },
    workflow: {
      slug: 'workflow',
      title: '5-Stage Exploration Project Workflow',
      shortTitle: 'Project Workflow',
      tagline: 'Transparent engineering execution from tender review to pad rehabilitation.',
      summary:
        'Predictable mobilization and transparent daily reporting keep geological campaigns on schedule and within budget. Our 5-stage workflow integrates directly with client geology teams.',
      specs: [
        { label: 'Stage 1', value: 'Tender & Geological Desk Review (Days 1–5)' },
        { label: 'Stage 2', value: 'HSE Audit & Rig Mobilization (Days 6–14)' },
        { label: 'Stage 3', value: 'Drilling, Coring & Daily Telemetry (Active Campaign)' },
        { label: 'Stage 4–5', value: 'QA/QC Sign-Off & Pad Rehabilitation (Closeout)' },
      ],
      highlights: [
        'Single point of contact: Project Manager + Senior Drilling Supervisor',
        'Daily 07:00 digital shift report delivered to client geologist',
        'Formal borehole grouting, casing collar marking, and topsoil restoration',
      ],
      deliverables: [
        'Mobilization Gantt & Logistics Plan',
        'Daily Progress & Cost-per-Meter Tracker',
        'Final Borehole Completion & Rehab Sign-off',
      ],
      faq: [
        {
          q: 'What information is needed to prepare a commercial drilling quote?',
          a: 'Target meterage, hole count and max depth, core diameter (NQ/HQ/PQ), expected lithology, site coordinates/access, and target mobilization window.',
        },
      ],
    },
  },
  contact: {
    eyebrow: 'TECHNICAL RFQ & MOBILIZATION INQUIRY',
    title: 'Request an Exploration Drilling Quote',
    subtitle:
      'Submit your borehole scope, target depth, and mobilization window. Submissions are validated server-side, screened for spam, and routed into the live CRM Lead Inbox with conversion event tracking.',
    formTitle: 'Project Scope & Contact Details',
    companyName: 'Company / Operator Name',
    companyPlaceholder: 'e.g. Steppe Minerals LLP',
    contactName: 'Contact Person',
    contactPlaceholder: 'e.g. Timur Akhmetov',
    workEmail: 'Work Email',
    emailPlaceholder: 'name@company.com',
    phone: 'Phone / WhatsApp',
    phonePlaceholder: '+7 (701) 000-00-00',
    serviceType: 'Primary Service Required',
    targetDepth: 'Planned Total Meterage / Max Depth (m)',
    depthPlaceholder: 'e.g. 3500',
    siteRegion: 'Site Region / Oblast',
    regionPlaceholder: 'e.g. Karaganda Region, Kazakhstan',
    timeline: 'Target Mobilization Window',
    timelineOptions: ['Immediate (< 30 days)', 'Q1 2027 (1–3 months)', 'Q2 2027 (3–6 months)', 'Budgetary / Tender Prep'],
    technicalNotes: 'Geological & Technical Notes',
    notesPlaceholder: 'Core diameter (NQ/HQ/PQ), expected lithology, terrain access, camp requirements...',
    submitButton: 'Submit Technical Inquiry',
    submitting: 'Validating & Submitting...',
    spamNotice: 'Protected by server-side Zod validation, honeypot trap, minimum dwell check & rate limiting.',
    successTitle: 'Technical Inquiry Logged in Demo CRM',
    successBody:
      'Your lead submission passed validation and anti-spam checks, fired a `lead_submit_success` conversion event, and was saved to the CRM Lead Inbox.',
    viewInCrm: 'Open CRM Lead Inbox',
    submitAnother: 'Submit Another Inquiry',
    validationError: 'Please review the highlighted fields before submitting.',
  },
  analytics: {
    eyebrow: 'TELEMETRY & CONVERSION ANALYTICS',
    title: 'B2B Lead Funnel & Event Analytics',
    subtitle:
      'Tracks real session events fired in your browser alongside clearly labeled sample benchmark data.',
    sampleNoticeTitle: 'DEMO DATA SEPARATION NOTICE',
    sampleNoticeBody:
      'Historical traffic figures below are [SAMPLE DEMO DATA] for interface demonstration only. Live events you trigger right now (page views, language switches, form starts, lead submissions) appear in the Real-Time Session Stream below. SEO rankings, ad ROI, and real lead volumes cannot be claimed from a demo.',
    liveStreamTitle: 'Live Session Conversion Events',
    liveStreamSubtitle: 'Real events captured by /api/events during this demo session',
    kpis: {
      visits: 'Total Visits (Sample)',
      formStarts: 'Form Starts (Sample + Live)',
      submittedLeads: 'Submitted Leads (Sample + Live)',
      conversionRate: 'Form-to-Lead Rate',
      spamBlocked: 'Spam Attempts Blocked',
    },
    charts: {
      bySource: 'Traffic & Leads by Acquisition Source (Sample)',
      byLocale: 'Sessions & Leads by Language (EN / RU / KK)',
      funnel: 'B2B Conversion Funnel Stages',
    },
  },
  crm: {
    eyebrow: 'LEAD MANAGEMENT PIPELINE',
    title: 'CRM-Style Lead Inbox',
    subtitle:
      'Incoming RFQ submissions from the multilingual quote form, combined with clearly labeled sample B2B leads.',
    sampleNotice: 'Rows marked [SAMPLE] are pre-seeded demo records. Newly submitted leads from the Quote Form appear at the top with a [LIVE DEMO] badge.',
    exportCsv: 'Export CSV',
    filterAll: 'All Statuses',
    statuses: {
      new: 'New Inquiry',
      qualified: 'Technical Qualified',
      proposal_sent: 'Proposal Sent',
      archived: 'Archived',
    },
    columns: {
      company: 'Company & Contact',
      service: 'Service & Timeline',
      regionDepth: 'Region & Scope',
      locale: 'Lang / Source',
      status: 'Pipeline Status',
      created: 'Submitted',
    },
    emptyState: 'No leads match the selected filter.',
  },
  footer: {
    disclaimer:
      'CoreX Drilling is a fictional company created exclusively as a technical B2B web, SEO, and lead analytics portfolio demo. Not commissioned work.',
    stackLabel: 'Stack: Next.js 14 (App Router), TypeScript, Tailwind CSS, Zod, PostgreSQL Schema + Local Demo Store',
    quickLinks: 'Platform & Evidence',
    servicesLinks: 'Drilling Services',
    copyright: '© 2026 CoreX Drilling Digital Presence Demo',
  },
};
