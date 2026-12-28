import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'

export type InsightPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readTime: string
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function categoryStyle(category: string) {
  if (category === 'AI & Technology') return { bg: '#f4e4da', code: 'AI', ink: '#b84a2c' }
  if (category === 'Development') return { bg: '#e3eee8', code: 'DEV', ink: '#0a6b61' }
  if (category === 'Training') return { bg: '#f5ecd7', code: 'TRN', ink: '#8a6420' }
  return { bg: '#efe6d8', code: 'LOG', ink: '#1b211b' }
}

export default function InsightsSection({ posts }: { posts: InsightPost[] }) {
  return (
    <section className="border-b border-line bg-cream py-24 md:py-32">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="mono-label text-ember">05</span>
              <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
              <span className="mono-label text-ink-mute">Insights</span>
            </div>
            <h2 className="mt-7 font-display font-semibold leading-[1.02] tracking-[-0.045em] text-ink text-[clamp(2.3rem,5vw,4rem)]">
              Notes from the engineering floor.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[16px] leading-[1.75] text-ink-soft">
              Practical writing on AI systems, product engineering and technology training.
              No trend reports, just what we learn building and operating software.
            </p>
          </div>
        </Reveal>

        {posts.length === 0 ? (
          <div className="mx-auto mt-14 max-w-xl border-t border-line pt-8 text-center">
            <p className="text-[15px] text-ink-soft">
              New articles are being prepared. In the meantime, explore our services or get in
              touch.
            </p>
          </div>
        ) : (
          <div className="mt-16 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-3">
            {posts.map((post, i) => {
              const art = categoryStyle(post.category)
              return (
                <Reveal key={post.slug} delay={i * 0.06}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-ink/[0.06] bg-paper transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div
                      className="relative flex h-44 flex-col justify-between overflow-hidden p-6"
                      style={{ backgroundColor: art.bg }}
                    >
                      <span
                        className="mono-label text-[10px]"
                        style={{ color: art.ink }}
                      >
                        {post.category}
                      </span>
                      <span
                        className="self-end font-display text-[5.4rem] font-semibold leading-[0.8] tracking-[-0.06em] opacity-25"
                        style={{ color: art.ink }}
                      >
                        {art.code}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute -right-10 -top-10 h-36 w-36 rounded-full border opacity-20"
                        style={{ borderColor: art.ink }}
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="mono-label text-[9px] text-ink-mute">
                          {formatDate(post.date)}
                        </span>
                        <span className="mono-label text-[9px] text-ink-mute">
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-[1.5rem] font-semibold leading-[1.18] tracking-[-0.03em] text-ink transition-colors group-hover:text-teal-dark">
                        {post.title}
                      </h3>

                      <p className="mt-3 flex-1 text-[14.5px] leading-[1.7] text-ink-soft">
                        {post.excerpt}
                      </p>

                      <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
                        <span className="text-[12.5px] font-medium text-ink">Read insight</span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
                          <ArrowUpRight size={14} strokeWidth={1.75} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        )}

        {posts.length > 0 && (
          <div className="mt-12 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-[13px] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
            >
              All insights
              <ArrowRight size={15} strokeWidth={1.75} />
            </Link>
          </div>
        )}
      </Container>
    </section>
  )
}
