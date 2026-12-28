import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Container from '@/components/Container'
import SectionHeader from '@/components/ui/SectionHeader'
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

export default function InsightsSection({ posts }: { posts: InsightPost[] }) {
  return (
    <section className="section-pad border-b border-line bg-white">
      <Container>
        <SectionHeader
          index="05"
          label="Insights"
          title={
            <>
              Notes from the
              <br />
              engineering floor.
            </>
          }
          intro={
            <p>
              Practical writing on AI systems, product engineering and technology training.
              No trend reports, just what we learn building and operating software.
            </p>
          }
        />

        {posts.length === 0 ? (
          <div className="mt-14 border-t border-line pt-8">
            <p className="text-[15px] text-ink-soft">
              New articles are being prepared. In the meantime, explore our services or get in
              touch.
            </p>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.06}>
                <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col border-t border-ink/20 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="mono-label text-teal-dark">{post.category}</span>
                    <span className="mono-label text-ink-mute">{post.readTime}</span>
                  </div>

                  <h3 className="mt-5 font-display text-[1.4rem] font-semibold leading-[1.2] tracking-[-0.025em] text-ink transition-colors group-hover:text-teal-dark">
                    {post.title}
                  </h3>

                  <p className="mt-3 flex-1 text-[14.5px] leading-[1.7] text-ink-soft">
                    {post.excerpt}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <span className="mono-label text-ink-mute">{formatDate(post.date)}</span>
                    <ArrowRight
                      size={16}
                      strokeWidth={1.5}
                      className="text-ink-mute transition-all group-hover:translate-x-1 group-hover:text-teal-dark"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}

        {posts.length > 0 && (
          <div className="mt-12">
            <Link href="/blog" className="link-arrow">
              All insights
              <ArrowRight size={15} strokeWidth={1.75} />
            </Link>
          </div>
        )}
      </Container>
    </section>
  )
}
