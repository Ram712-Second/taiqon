import type { Metadata } from 'next'
import { ogImage } from '@/app/layout'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import PageHero from '@/components/ui/PageHero'
import Reveal from '@/components/ui/Reveal'
import { CATEGORIES } from '@/lib/posts'
import { prisma } from '@/lib/prisma'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Practical writing on AI systems, product engineering, cloud platforms and technology training from the TAIQON team.',
  alternates: { canonical: 'https://taiqontech.com/blog' },
  openGraph: {
    title: 'Insights | TAIQON',
    description: 'Notes from the engineering floor: AI, product engineering and training.',
    url: 'https://taiqontech.com/blog',
    images: [ogImage],
  },
}

function formatPostDate(date: Date | string) {
  return new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function categoryCode(category: string) {
  if (category === 'AI & Technology') return { code: 'AI', tint: 'bg-teal' }
  if (category === 'Development') return { code: 'DEV', tint: 'bg-signal' }
  if (category === 'Training') return { code: 'TRN', tint: 'bg-white/70' }
  return { code: 'LOG', tint: 'bg-signal' }
}

function CategoryPanel({ category, index }: { category: string; index?: string }) {
  const { code, tint } = categoryCode(category)
  return (
    <div className="relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-[6px] bg-ink p-6 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      <div className="relative flex items-center justify-between">
        <span className="mono-label text-white/55">{category}</span>
        {index && <span className="mono-label text-white/35">{index}</span>}
      </div>
      <div className="relative flex items-end justify-between gap-4">
        <span className="font-display text-[5.5rem] font-semibold leading-[0.8] tracking-[-0.06em] md:text-[7rem]">
          {code}
        </span>
        <span className={`mb-2 h-2 w-2 ${tint}`} aria-hidden="true" />
      </div>
    </div>
  )
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const activeCategory =
    category && (CATEGORIES as readonly string[]).includes(category) ? category : null

  type BlogPost = {
    id: number
    slug: string
    title: string
    excerpt: string
    category: string
    readTime: string
    createdAt: Date
  }
  let posts: BlogPost[] = []
  try {
    posts = await prisma.post.findMany({
      where: activeCategory ? { category: activeCategory } : undefined,
      orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
      select: {
        id: true,
        slug: true,
        title: true,
        excerpt: true,
        category: true,
        readTime: true,
        createdAt: true,
      },
    })
  } catch {
    posts = []
  }

  const featured = posts[0]
  const rest = posts.slice(1)

  return (
    <main>
      <Navbar />
      <PageHero
        index="09"
        label="Insights"
        title={
          <>
            Notes from the
            <br />
            engineering <span className="text-teal-dark">floor.</span>
          </>
        }
        intro={
          <p>
            Practical writing on AI systems, product engineering, cloud platforms and
            training. Written by the people doing the work.
          </p>
        }
      />

      <section className="border-b border-line bg-cream">
        <Container>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-4">
            <Link
              href="/blog"
              className={`mono-label border-b pb-0.5 transition-colors ${
                !activeCategory
                  ? 'border-ink text-ink'
                  : 'border-transparent text-ink-mute hover:text-ink'
              }`}
            >
              All
            </Link>
            {CATEGORIES.map((c) => (
              <Link
                key={c}
                href={`/blog?category=${encodeURIComponent(c)}`}
                className={`mono-label border-b pb-0.5 transition-colors ${
                  activeCategory === c
                    ? 'border-ink text-ink'
                    : 'border-transparent text-ink-mute hover:text-ink'
                }`}
              >
                {c}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad border-b border-line bg-cream">
        <Container>
          {!featured ? (
            <div className="border-t border-line pt-10">
              <p className="display-md text-ink">No articles published yet.</p>
              <p className="mt-4 max-w-lg text-[15px] leading-[1.7] text-ink-soft">
                We are preparing the first set of engineering notes. Check back soon, or
                explore our services in the meantime.
              </p>
              <Link href="/services" className="link-arrow mt-7">
                Explore services
                <ArrowRight size={15} strokeWidth={1.75} />
              </Link>
            </div>
          ) : (
            <>
              {/* Featured article */}
              <Reveal>
                <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="mono-label text-teal-dark">{featured.category}</span>
                      <span className="mono-label text-ink-mute">
                        {formatPostDate(featured.createdAt)}
                      </span>
                      <span className="mono-label text-ink-mute">{featured.readTime}</span>
                    </div>
                    <h2 className="display-lg mt-6 text-ink">
                      <Link href={`/blog/${featured.slug}`} className="transition-colors hover:text-teal-dark">
                        {featured.title}
                      </Link>
                    </h2>
                    <p className="mt-5 max-w-2xl text-[17px] leading-[1.75] text-ink-soft">
                      {featured.excerpt}
                    </p>
                    <div className="mt-8">
                      <Link href={`/blog/${featured.slug}`} className="link-arrow">
                        Read article
                        <ArrowRight size={15} strokeWidth={1.75} />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <Link href={`/blog/${featured.slug}`} className="group block h-full">
                      <div className="h-full min-h-[260px] transition-transform duration-500 group-hover:-translate-y-1">
                        <CategoryPanel category={featured.category} index="Featured" />
                      </div>
                    </Link>
                  </div>
                </article>
              </Reveal>

              {rest.length > 0 && (
                <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 border-t border-line pt-12 md:grid-cols-2 lg:mt-20">
                  {rest.map((post, i) => (
                    <Reveal key={post.id} delay={i * 0.05}>
                      <article className="group">
                        <div className="flex items-center justify-between gap-4">
                          <span className="mono-label text-teal-dark">{post.category}</span>
                          <span className="mono-label text-ink-mute">
                            {formatPostDate(post.createdAt)}
                          </span>
                        </div>
                        <h3 className="mt-4 font-display text-[1.65rem] font-semibold leading-[1.18] tracking-[-0.025em] text-ink">
                          <Link href={`/blog/${post.slug}`} className="transition-colors group-hover:text-teal-dark">
                            {post.title}
                          </Link>
                        </h3>
                        <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft">
                          {post.excerpt}
                        </p>
                        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                          <span className="mono-label text-ink-mute">{post.readTime}</span>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink transition-colors hover:text-teal-dark"
                          >
                            Read
                            <ArrowUpRight size={15} strokeWidth={1.75} />
                          </Link>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              )}
            </>
          )}
        </Container>
      </section>

      <Footer />
    </main>
  )
}
