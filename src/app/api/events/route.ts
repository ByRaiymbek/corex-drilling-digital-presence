import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsSummary, recordEvent } from '@/lib/demo-store';
import { AnalyticsEventSchema } from '@/lib/validation';

export async function GET() {
  return NextResponse.json(getAnalyticsSummary());
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = AnalyticsEventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid event payload' }, { status: 422 });
    }
    const saved = recordEvent(parsed.data);
    return NextResponse.json({ event: saved }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }
}
