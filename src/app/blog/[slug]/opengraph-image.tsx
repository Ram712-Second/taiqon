import { ImageResponse } from 'next/og'
import { prisma } from '@/lib/prisma'

export const alt = 'TAIQON Insights'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  let title = 'Notes from the engineering floor.'
  let category = 'Insights'
  try {
    const post = await prisma.post.findUnique({
      where: { slug },
      select: { title: true, category: true },
    })
    if (post) {
      title = post.title
      category = post.category
    }
  } catch {
    // Fall back to generic card if the database is unreachable
  }

  const fontSize = title.length > 78 ? 48 : title.length > 52 ? 56 : 64

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #07130f 0%, #0b211b 55%, #06120f 100%)',
          color: '#f4efe4',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 22,
            letterSpacing: 5,
            fontWeight: 700,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ width: 34, height: 3, background: '#f4c95d' }} />
            TAIQON
          </div>
          <div style={{ display: 'flex', color: 'rgba(244,239,228,0.5)', fontSize: 17 }}>
            INSIGHTS
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 1000 }}>
          <div
            style={{
              display: 'flex',
              fontSize: 20,
              letterSpacing: 4,
              color: '#3ee6c4',
              fontWeight: 600,
              marginBottom: 26,
            }}
          >
            {category.toUpperCase()}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize,
              lineHeight: 1.12,
              fontWeight: 700,
              letterSpacing: -1.5,
              color: '#f8f3e8',
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(244,239,228,0.16)',
            paddingTop: 26,
            fontSize: 20,
            color: 'rgba(244,239,228,0.6)',
          }}
        >
          <div style={{ display: 'flex' }}>Engineering notes from Dubai &amp; Kerala</div>
          <div style={{ display: 'flex', letterSpacing: 3, fontWeight: 600 }}>
            TAIQONTECH.COM/BLOG
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
