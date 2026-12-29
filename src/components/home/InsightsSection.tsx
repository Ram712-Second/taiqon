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
  if (category === 'AI & Technology') return { code: 'AI', ink: 'text-[#b84a2c]' }
  if (category === 'Development') return { code: 'DEV', ink: 'text-teal-dark' }
  if (category === 'Training') return { code: 'TRN', ink: 'text-[#8a6420]' }
  return { code: 'LOG', ink: 'text-ink' }
}

export default function InsightsSection({ posts }: { posts: InsightPost[] }) {
  return (
    <section className="border-b border-line bg-cream py-20 md:py-28">
      <Container>
        <Reveal>
          <div className="border-t border-ink/15 pt-5">
            <div className="flex items-center gap-3">
              <span className="mono-label text-ember">04</span>
              <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
              <span className="mono-label text-ink-mute">Insights</span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <h2 className="font-display font-semibold leading-[0.95] tracking-[-0.045em] text-ink text-[clamp(2.5rem,5.6vw,4.9rem)] lg:col-span-7">
                Notes from the
                <br />
                <span className="font-serif font-normal italic tracking-[-0.015em] text-teal-dark">
                  engineering floor.
                </span>
              </h2>

              <div className="flex flex-col justify-end gap-5 lg:col-span-5 lg:pb-1">
                <p className="max-w-md text-[16px] leading-[1.75] text-ink-soft">
                  Practical writing on AI systems, product engineering and technology training.
                  No trend reports, just what we learn building and operating software.
                </p>
                {posts.length > 0 && (
                  <Link href="/blog" className="link-arrow self-start">
                    All insights
                    <ArrowRight size={15} strokeWidth={1.75} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {posts.length === 0 ? (
          <div className="mt-14 max-w-xl border-t border-ink/15 pt-8">
            <p className="text-[15px] leading-[1.75] text-ink-soft">
              New articles are being prepared. In the meantime, explore our services or get in
              touch.
            </p>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 border-t border-ink/15 md:mt-20 md:grid-cols-3">
            {posts.map((post, i) => {
              const art = categoryStyle(post.category)
              return (
                <Reveal
                  key={post.slug}
                  delay={i * 0.06}
                  className={
                    i !== 0
                      ? 'border-t border-ink/12 md:border-l md:border-t-0 md:border-ink/12'
                      : ''
                  }
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className={`group flex h-full flex-col py-8 md:py-9 ${
                      i !== 0 ? 'md:pl-8' : ''
                    } ${i !== posts.length - 1 ? 'md:pr-8' : ''}`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span
                        className={`font-serif text-[2.4rem] italic leading-none ${art.ink}`}
                      >
                        {art.code}
                      </span>
                      <span className="mono-label text-[9px] text-ink-mute">{post.category}</span>
                    </div>

                    <h3 className="mt-8 max-w-[20ch] font-display text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.03em] text-ink transition-colors group-hover:text-teal-dark">
                      {post.title}
                    </h3>

                    <p className="mt-3 flex-1 text-[14.5px] leading-[1.7] text-ink-soft">
                      {post.excerpt}
                    </p>

                    <div className="mt-7 flex items-center justify-between border-t border-ink/12 pt-4">
                      <span className="mono-label text-[9px] text-ink-mute">
                        {formatDate(post.date)} · {post.readTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink transition-colors group-hover:text-teal-dark">
                        Read insight
                        <ArrowUpRight
                          size={14}
                          strokeWidth={1.75}
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        )}
      </Container>
    </section>
  )
}
