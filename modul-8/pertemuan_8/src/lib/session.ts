import { cookies } from 'next/headers';
import { createHmac } from 'crypto';

export const AUTH_COOKIE_NAME = 'praktikum_session';

const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

export type SessionUser = {
  id: number;
  email: string;
  name: string | null;
  nim: string | null;
  role: string;
};

export type SessionPayload = SessionUser & {
  expiresAt: number;
};

function signValue(value: string, secret: string): string {
  return createHmac('sha256', secret).update(value).digest('base64url');
}

export function encodeSessionPayload(payload: SessionUser): string {
  const secret = process.env.SESSION_SECRET ?? 'session-secret';
  const payloadPart = Buffer.from(
    JSON.stringify({
      id: payload.id,
      email: payload.email,
      name: payload.name ?? null,
      nim: payload.nim ?? null,
      role: payload.role,
      expiresAt: Date.now() + SESSION_MAX_AGE_MS,
    })
  ).toString('base64url');
  const signature = signValue(payloadPart, secret);
  return `${payloadPart}.${signature}`;
}

export function decodeSessionPayload(
  token: string
): SessionPayload | null {
  const [payloadPart, signature] = token.split('.');
  const secret = process.env.SESSION_SECRET ?? 'session-secret';
  if (!payloadPart || !signature) return null;

  const expected = signValue(payloadPart, secret);
  if (expected !== signature) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(payloadPart, 'base64url').toString()
    ) as SessionPayload;
    if (!payload || typeof payload.id !== 'number') return null;
    if (!payload.expiresAt || payload.expiresAt < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function setSessionCookie(value: string) {
  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE_NAME, value, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE_MS / 1000,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
}
