import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import CtaBand from '@/components/CtaBand'
import { prisma } from '@/lib/prisma'

export const revalidate = 60

function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await prisma.post.findUnique({ where: { slug } })

  if (!post) return { title: 'Post Not Found' }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `https://taiqontech.com/blog/${slug}` },
    openGraph: {
      title: `${post.title} | TAIQON`,
      description: post.excerpt,
      type: 'article',
      url: `https://taiqontech.com/blog/${slug}`,
    },
  }
}

export async function generateStaticParams() {
  try {
    const posts = await prisma.post.findMany({ select: { slug: true } })
    return posts.map((p) => ({ slug: p.slug }))
  } catch {
    return []
  }
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await prisma.post.findUnique({ where: { slug } })

  // Related posts — same category first, then the most recent others
  type RelatedPost = {
    slug: string
    title: string
    excerpt: string
    category: string
    readTime: string
    createdAt: Date
  }
  let related: RelatedPost[] = []
  if (post) {
    try {
      const others = await prisma.post.findMany({
        where: { slug: { not: slug } },
        orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
        take: 6,
        select: {
          slug: true,
          title: true,
          excerpt: true,
          category: true,
          readTime: true,
          createdAt: true,
        },
      })
      related = [...others]
        .sort(
          (a, b) =>
            Number(b.category === post.category) - Number(a.category === post.category)
        )
        .slice(0, 3)
    } catch {
      related = []
    }
  }

  if (!post) {
    return (
      <main>
        <Navbar />
        <section className="paper-grid border-b border-line pt-[calc(var(--header-h)+6rem)] pb-24">
          <Container>
            <p className="mono-label text-teal-dark">404 · Not found</p>
            <h1 className="display-lg mt-5 text-ink">Post not found.</h1>
            <p className="mt-5 max-w-md text-[16px] leading-[1.7] text-ink-soft">
              This article may have been moved or unpublished.
            </p>
            <Link href="/blog" className="link-arrow mt-8">
              Back to all insights
              <ArrowLeft size={15} strokeWidth={1.75} />
            </Link>
          </Container>
        </section>
        <Footer />
      </main>
    )
  }

  const postJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.createdAt.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    articleSection: post.category,
    author: { '@type': 'Organization', name: post.author || 'TAIQON', url: 'https://taiqontech.com' },
    publisher: {
      '@type': 'Organization',
      name: 'TAIQON',
      logo: { '@type': 'ImageObject', url: 'https://taiqontech.com/logo.png' },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://taiqontech.com/blog/${post.slug}` },
    image: [`https://taiqontech.com/blog/${post.slug}/opengraph-image`],
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(postJsonLd) }}
      />
      <Navbar />

      <article>
        <header className="paper-grid border-b border-line pt-[calc(var(--header-h)+3.5rem)] pb-14 md:pt-[calc(var(--header-h)+5rem)] md:pb-20">
          <Container>
            <Link
              href="/blog"
              className="mono-label inline-flex items-center gap-2 text-ink-mute transition-colors hover:text-ink"
            >
              <ArrowLeft size={13} strokeWidth={1.75} />
              All insights
            </Link>

            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="mono-label text-teal-dark">{post.category}</span>
              <span className="h-px w-5 bg-ink/20" aria-hidden="true" />
              <span className="mono-label text-ink-mute">{formatDate(post.createdAt)}</span>
              <span className="mono-label text-ink-mute">{post.readTime}</span>
            </div>

            <h1 className="display-lg mt-6 max-w-5xl text-ink">{post.title}</h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-[1.75] text-ink-soft">
              {post.excerpt}
            </p>

            <div className="mt-9 flex items-center gap-3">
              <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
              <span className="mono-label text-ink-mute">{post.author}</span>
            </div>
          </Container>
        </header>

        {post.imageUrl && (
          <div className="border-b border-line bg-cream py-8">
            <Container>
              <img
                src={post.imageUrl}
                alt={post.title}
                className="max-h-[560px] w-full rounded-[6px] border border-line object-cover"
              />
            </Container>
          </div>
        )}

        <div className="bg-cream py-14 md:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <aside className="hidden lg:col-span-3 lg:block">
                <div className="sticky top-28 border-t border-line pt-4">
                  <p className="mono-label text-ink-mute">Published</p>
                  <p className="mt-1.5 text-[14px] text-ink">{formatDate(post.createdAt)}</p>
                  <p className="mono-label mt-6 text-ink-mute">Author</p>
                  <p className="mt-1.5 text-[14px] text-ink">{post.author}</p>
                  <p className="mono-label mt-6 text-ink-mute">Share</p>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                      `https://taiqontech.com/blog/${post.slug}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-[14px] text-ink transition-colors hover:text-teal-dark"
                  >
                    LinkedIn
                    <ArrowUpRight size={14} strokeWidth={1.75} />
                  </a>
                </div>
              </aside>

              <div className="lg:col-span-8 lg:col-start-4">
                <div
                  className="prose-editorial"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
              </div>
            </div>
          </Container>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-line bg-mist py-16 md:py-20">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mono-label text-teal-dark">Keep reading</p>
                <h2 className="display-md mt-3 text-ink">More from the engineering floor.</h2>
              </div>
              <Link href="/blog" className="link-arrow">
                All insights
                <ArrowRight size={15} strokeWidth={1.75} />
              </Link>
            </div>

            <div
              className={`mt-10 grid grid-cols-1 gap-6 ${
                related.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
              }`}
            >
              {related.map((r) => (
                <article
                  key={r.slug}
                  className="group flex h-full flex-col rounded-[20px] border border-ink/[0.06] bg-cream p-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="mono-label text-teal-dark">{r.category}</span>
                    <span className="mono-label text-ink-mute">{r.readTime}</span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.3rem] font-semibold leading-[1.2] tracking-[-0.025em] text-ink transition-colors group-hover:text-teal-dark">
                    <Link href={`/blog/${r.slug}`}>{r.title}</Link>
                  </h3>
                  <p className="mt-3 line-clamp-3 flex-1 text-[14px] leading-[1.7] text-ink-soft">
                    {r.excerpt}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <span className="mono-label text-ink-mute">{formatDate(r.createdAt)}</span>
                    <Link
                      href={`/blog/${r.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink transition-colors group-hover:text-teal-dark"
                    >
                      Read
                      <ArrowUpRight size={14} strokeWidth={1.75} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CtaBand />
      <Footer />
    </main>
  )
}
