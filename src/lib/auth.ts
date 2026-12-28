import crypto from 'node:crypto'
import { cookies } from 'next/headers'

export const SESSION_COOKIE = 'taiqon_admin'
const ISSUER = 'taiqon-admin-session-v1'

/** Deterministic token derived from ADMIN_PASSWORD — no server-side session store needed. */
export function sessionToken(): string {
  return crypto.createHmac('sha256', process.env.ADMIN_PASSWORD ?? '').update(ISSUER).digest('hex')
}

export function isValidToken(token: string | undefined): boolean {
  if (!token || !process.env.ADMIN_PASSWORD) return false
  const expected = sessionToken()
  const a = Buffer.from(token)
  const b = Buffer.from(expected)
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

export async function isAuthenticated(): Promise<boolean> {
  const jar = await cookies()
  return isValidToken(jar.get(SESSION_COOKIE)?.value)
}
