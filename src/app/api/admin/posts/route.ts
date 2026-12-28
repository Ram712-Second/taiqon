import { NextResponse } from 'next/server'
import { isAuthenticated } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { CATEGORIES, deriveExcerpt, deriveReadTime, slugify, uniqueSlug } from '@/lib/posts'

export async function GET() {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const posts = await prisma.post.findMany({ orderBy: [{ featured: 'desc' }, { id: 'asc' }] })
  return NextResponse.json({ posts })
}

export async function POST(req: Request) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json().catch(() => null)
  const title = typeof body?.title === 'string' ? body.title.trim() : ''
  const category = typeof body?.category === 'string' ? body.category : ''
  const content = typeof body?.content === 'string' ? body.content.trim() : ''
  if (!title || !content) {
    return NextResponse.json({ error: 'Title and content are required.' }, { status: 400 })
  }
  if (!CATEGORIES.includes(category)) {
    return NextResponse.json({ error: 'Invalid category.' }, { status: 400 })
  }

  const slug = await uniqueSlug(
    slugify(title),
    async s => (await prisma.post.findUnique({ where: { slug: s } })) !== null,
  )

  const post = await prisma.post.create({
    data: {
      slug,
      title,
      category,
      content,
      author: typeof body?.author === 'string' && body.author.trim() ? body.author.trim() : 'TAIQON Team',
      imageUrl: typeof body?.imageUrl === 'string' && body.imageUrl.trim() ? body.imageUrl.trim() : null,
      excerpt: deriveExcerpt(content),
      readTime: deriveReadTime(content),
      featured: body?.featured === true,
    },
  })
  return NextResponse.json({ post }, { status: 201 })
}
