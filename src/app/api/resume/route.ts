import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { generateResumeId, generateSecureAccessKey } from '@/lib/resume/storage';
import { SAMPLE_RESUME_DATA } from '@/lib/data/sampleResume';
import { checkRateLimit, getClientIdentifier } from '@/lib/rate-limit/rateLimiter';

const createResumeSchema = z.object({
  title: z.string().trim().min(1).max(120).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const clientId = getClientIdentifier(req);
    const rateCheck = checkRateLimit(`resume-create:${clientId}`, 10, 60000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `Too many requests. Please wait ${rateCheck.retryAfterSeconds} seconds before trying again.`,
        },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    const body = await req.json().catch(() => ({}));
    const parsed = createResumeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, errors: parsed.error.format() },
        { status: 400 }
      );
    }

    const newId = generateResumeId();
    const accessKey = generateSecureAccessKey();

    const created = {
      ...SAMPLE_RESUME_DATA,
      id: newId,
      accessKey,
      title: parsed.data.title || 'New Resume',
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json(
      {
        success: true,
        resume: created,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: 'Failed to create resume' },
      { status: 500 }
    );
  }
}
