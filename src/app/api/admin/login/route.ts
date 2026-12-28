import { NextResponse } from 'next/server'
import crypto from 'node:crypto'
import { SESSION_COOKIE, sessionToken } from '@/lib/auth'

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const password = typeof body?.password === 'string' ? body.password : ''
  const expected = process.env.ADMIN_PASSWORD ?? ''

  const a = Buffer.from(password.padEnd(256, '\0').slice(0, 256))
  const b = Buffer.from(expected.padEnd(256, '\0').slice(0, 256))
  if (!expected || !crypto.timingSafeEqual(a, b)) {
    return NextResponse.json({ error: 'Invalid password' }, { status: 401 })
  }

  const res = NextResponse.json({ ok: true })
  res.cookies.set(SESSION_COOKIE, sessionToken(), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })
  return res
}
