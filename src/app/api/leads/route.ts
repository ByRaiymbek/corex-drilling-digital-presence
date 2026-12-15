import { NextRequest, NextResponse } from 'next/server';
import {
  addLead,
  checkRateLimit,
  incrementSpamBlocked,
  listLeads,
  recordEvent,
  updateLeadStatus,
} from '@/lib/demo-store';
import { LeadStatusUpdateSchema, LeadSubmissionSchema } from '@/lib/validation';

export async function GET() {
  return NextResponse.json({
    leads: listLeads(),
    notice: 'Contains [SAMPLE] pre-seeded records and [LIVE DEMO] submissions.',
  });
}

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'demo-client';

    if (!checkRateLimit(clientIp)) {
      incrementSpamBlocked();
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please wait a minute before submitting again.' },
        { status: 429 }
      );
    }

    const body = await request.json();

    // 1. Honeypot check
    if (body.website_url && String(body.website_url).trim().length > 0) {
      incrementSpamBlocked();
      recordEvent({
        eventName: 'lead_submit_spam_blocked',
        locale: body.locale || 'en',
        pagePath: `/${body.locale || 'en'}/contact`,
        source: body.utmSource || 'direct',
        sessionId: 'server-guard',
        metadata: { reason: 'honeypot_triggered' },
      });
      return NextResponse.json(
        { error: 'Submission rejected by anti-spam filter.' },
        { status: 400 }
      );
    }

    // 2. Minimum dwell time check (< 1.5s indicates automated bot)
    if (typeof body.formOpenedAt === 'number' && Date.now() - body.formOpenedAt < 1500) {
      incrementSpamBlocked();
      recordEvent({
        eventName: 'lead_submit_spam_blocked',
        locale: body.locale || 'en',
        pagePath: `/${body.locale || 'en'}/contact`,
        source: body.utmSource || 'direct',
        sessionId: 'server-guard',
        metadata: { reason: 'too_fast_submission' },
      });
      return NextResponse.json(
        { error: 'Submission too fast. Please review the form and try again.' },
        { status: 400 }
      );
    }

    // 3. Zod validation
    const parsed = LeadSubmissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 422 }
      );
    }

    const data = parsed.data;
    const saved = addLead({
      companyName: data.companyName,
      contactName: data.contactName,
      workEmail: data.workEmail,
      phone: data.phone,
      serviceType: data.serviceType,
      targetDepthMeters: data.targetDepthMeters,
      siteRegion: data.siteRegion,
      timeline: data.timeline,
      technicalNotes: data.technicalNotes,
      locale: data.locale,
      utmSource: data.utmSource,
    });

    recordEvent({
      eventName: 'lead_submit_success',
      locale: data.locale,
      pagePath: `/${data.locale}/contact`,
      source: data.utmSource || 'direct',
      sessionId: 'server-verified',
      metadata: { serviceType: data.serviceType, leadId: saved.id },
    });

    return NextResponse.json({ lead: saved }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = LeadStatusUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid status update' }, { status: 422 });
    }
    const updated = updateLeadStatus(parsed.data.id, parsed.data.status);
    if (!updated) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    }
    return NextResponse.json({ lead: updated });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
  }
}
