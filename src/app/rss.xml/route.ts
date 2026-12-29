import { prisma } from '@/lib/prisma'

export const revalidate = 3600

const BASE_URL = 'https://taiqontech.com'

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  type FeedPost = {
    slug: string
    title: string
    excerpt: string
    category: string
    author: string
    createdAt: Date
  }
  let posts: FeedPost[] = []
  try {
    posts = await prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
      select: {
        slug: true,
        title: true,
        excerpt: true,
        category: true,
        author: true,
        createdAt: true,
      },
    })
  } catch {
    posts = []
  }

  const items = posts
    .map((post) => {
      const url = `${BASE_URL}/blog/${post.slug}`
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(post.excerpt)}</description>
      <category>${escapeXml(post.category)}</category>
      <dc:creator>${escapeXml(post.author)}</dc:creator>
      <pubDate>${post.createdAt.toUTCString()}</pubDate>
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>TAIQON — Insights</title>
    <link>${BASE_URL}/blog</link>
    <atom:link href="${BASE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Practical writing on AI systems, product engineering, cloud platforms and technology training from the TAIQON team.</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
