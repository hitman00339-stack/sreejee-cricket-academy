import type { NextRequest } from 'next/server';

const bucket = new Map<string, { count: number; resetAt: number }>();

/**
 * Simple sliding-window in-memory rate limiter for public forms & login endpoints.
 * For multi-region high traffic, swap backing store to Upstash Redis / Vercel KV.
 */
export function checkRateLimit(
  req: NextRequest,
  keyPrefix: string,
  maxRequests = 12,
  windowMs = 10 * 60 * 1000
): { ok: boolean; remaining: number; resetAt: number } {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';
  const key = `${keyPrefix}:${ip}`;
  const now = Date.now();

  const existing = bucket.get(key);
  if (!existing || existing.resetAt <= now) {
    const entry = { count: 1, resetAt: now + windowMs };
    bucket.set(key, entry);
    return { ok: true, remaining: maxRequests - 1, resetAt: entry.resetAt };
  }

  if (existing.count >= maxRequests) {
    return { ok: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  bucket.set(key, existing);
  return { ok: true, remaining: maxRequests - existing.count, resetAt: existing.resetAt };
}

/**
 * Verifies optional Cloudflare Turnstile CAPTCHA token when TURNSTILE_SECRET_KEY is configured.
 * Passes cleanly in local/dev mode when secret is unset.
 */
export async function verifyTurnstileToken(token?: string | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  try {
    const resp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
    });
    const data = (await resp.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export function sanitizeCsvCell(val: unknown): string {
  const s = String(val ?? '');
  if (/^[=+\-@\t\r]/.test(s)) return `'${s}`;
  return s;
}

export function normalizeIndianPhone(raw: string): string {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return digits;
  return digits;
}

export function buildWhatsAppLink(phone: string, text: string): string {
  const clean = normalizeIndianPhone(phone);
  const encoded = encodeURIComponent(text.trim());
  return clean ? `https://wa.me/${clean}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}

export function isWithinQuietHoursIST(startHour = 9, endHour = 20, now = new Date()): boolean {
  const hourStr = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    hour12: false,
  }).format(now);
  const hour = Number.parseInt(hourStr, 10);
  return hour >= startHour && hour < endHour;
}
