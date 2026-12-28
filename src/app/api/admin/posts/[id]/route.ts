import { NextResponse } from 'next/server'
import { isAuthenticated } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { CATEGORIES, deriveExcerpt, deriveReadTime } from '@/lib/posts'

type Ctx = { params: Promise<{ id: string }> }

async function guard(): Promise<NextResponse | null> {
  return (await isAuthenticated()) ? null : NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
}

export async function PATCH(req: Request, ctx: Ctx) {
  const denied = await guard()
  if (denied) return denied

  const id = Number.parseInt((await ctx.params).id, 10)
  if (!Number.isInteger(id)) return NextResponse.json({ error: 'Invalid id' }, { status: 400 })

  const body = await req.json().catch(() => null)
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 })
  }

  const data: Record<string, unknown> = {}
  if (typeof body.title === 'string' && body.title.trim()) data.title = body.title.trim()
  if (typeof body.category === 'string') {
    if (!CATEGORIES.includes(body.category)) {
      return NextResponse.json({ error: 'Invalid category.' }, { status: 400 })
    }
    data.category = body.category
  }
  if (typeof body.author === 'string' && body.author.trim()) data.author = body.author.trim()
  if (typeof body.imageUrl === 'string') data.imageUrl = body.imageUrl.trim() || null
  if (typeof body.featured === 'boolean') data.featured = body.featured
  if (typeof body.content === 'string' && body.content.trim()) {
    data.content = body.content.trim()
    data.excerpt = deriveExcerpt(body.content)
    data.readTime = deriveReadTime(body.content)
  }

  try {
    const post = await prisma.post.update({ where: { id }, data })
    return NextResponse.json({ post })
  } catch {
    return NextResponse.json({ error: 'Post not found' }, { status: 404 })
  }
}

export async function DELETE(_req: Request, ctx: Ctx) {
  const denied = await guard()
  if (denied) return denied

  const id = Number.parseInt((await ctx.params).id, 10)
  if (!Number.isInteger(id)) return NextResponse.json({ error: 'Invalid id' }, { status: 400 })

  try {
    await prisma.post.delete({ where: { id } })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Post not found' }, { status: 404 })
  }
}
