import { z } from 'zod';

export const LeadSubmissionSchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(2, 'Company name must be at least 2 characters')
    .max(160, 'Company name is too long'),
  contactName: z
    .string()
    .trim()
    .min(2, 'Contact name must be at least 2 characters')
    .max(120, 'Contact name is too long'),
  workEmail: z
    .string()
    .trim()
    .email('Please enter a valid work email address')
    .max(160),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number')
    .max(60),
  serviceType: z.enum([
    'exploration-drilling',
    'core-recovery',
    'equipment',
    'safety',
    'workflow',
  ]),
  targetDepthMeters: z.coerce
    .number()
    .int()
    .min(50, 'Target meterage must be at least 50 m')
    .max(100000, 'Please enter a realistic meterage under 100,000 m'),
  siteRegion: z
    .string()
    .trim()
    .min(2, 'Please specify the site region or oblast')
    .max(140),
  timeline: z.string().trim().min(2).max(80),
  technicalNotes: z
    .string()
    .trim()
    .min(10, 'Please provide at least 10 characters of technical scope')
    .max(2000),
  locale: z.enum(['en', 'ru', 'kk']),
  utmSource: z.string().max(100).optional().default('direct'),
  // Anti-spam fields
  website_url: z.string().optional().default(''), // Honeypot: must remain empty
  formOpenedAt: z.number().optional(), // Dwell time check (>= 1500ms)
});

export type LeadSubmissionInput = z.infer<typeof LeadSubmissionSchema>;

export type LeadStatus = 'new' | 'qualified' | 'proposal_sent' | 'archived';

export const LeadStatusUpdateSchema = z.object({
  id: z.string().min(1),
  status: z.enum(['new', 'qualified', 'proposal_sent', 'archived']),
});

export const AnalyticsEventSchema = z.object({
  eventName: z.enum([
    'page_view',
    'language_switch',
    'service_view',
    'cta_click',
    'form_start',
    'form_validation_error',
    'lead_submit_success',
    'lead_submit_spam_blocked',
  ]),
  locale: z.enum(['en', 'ru', 'kk']),
  pagePath: z.string().max(255),
  source: z.string().max(100).optional().default('direct'),
  sessionId: z.string().max(120).optional().default('anon-session'),
  metadata: z.record(z.unknown()).optional().default({}),
});
