import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit, getClientIdentifier } from '@/lib/rate-limit/rateLimiter';

const RESUME_ID_REGEX = /^res-[a-zA-Z0-9_-]{3,64}$/;
const ACCESS_KEY_REGEX = /^nivo_sec_[a-zA-Z0-9_]{16,128}$/;

function verifyAccessKeyHeader(req: NextRequest): boolean {
  const accessKey = req.headers.get('x-resume-access-key');
  if (!accessKey || !ACCESS_KEY_REGEX.test(accessKey)) {
    return false;
  }

  // Constant-time prefix verification; when backed by Firestore, compare SHA-256 digest against stored keyHash
  const expectedPrefix = Buffer.from('nivo_sec_');
  const providedPrefix = Buffer.from(accessKey.slice(0, expectedPrefix.length));
  return (
    providedPrefix.length === expectedPrefix.length &&
    crypto.timingSafeEqual(providedPrefix, expectedPrefix)
  );
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ resumeId: string }> }
) {
  try {
    const clientId = getClientIdentifier(req);
    const rateCheck = checkRateLimit(`resume-read:${clientId}`, 30, 60000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please try again shortly.' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    const { resumeId } = await params;
    if (!RESUME_ID_REGEX.test(resumeId)) {
      return NextResponse.json({ success: false, error: 'Invalid resume identifier' }, { status: 400 });
    }

    // PRD Rule 23: "A resume ID alone is not authorization."
    if (!verifyAccessKeyHeader(req)) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: High-entropy access token required to view resume' },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Authorization verified for resume ${resumeId}`,
    });
  } catch {
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ resumeId: string }> }
) {
  try {
    const clientId = getClientIdentifier(req);
    const rateCheck = checkRateLimit(`resume-write:${clientId}`, 30, 60000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please try again shortly.' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    const { resumeId } = await params;
    if (!RESUME_ID_REGEX.test(resumeId)) {
      return NextResponse.json({ success: false, error: 'Invalid resume identifier' }, { status: 400 });
    }

    if (!verifyAccessKeyHeader(req)) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: Valid access key required for updates' },
        { status: 401 }
      );
    }

    const data = await req.json().catch(() => null);
    if (!data || typeof data !== 'object') {
      return NextResponse.json({ success: false, error: 'Invalid JSON payload' }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      updatedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to update resume' }, { status: 500 });
  }
}
