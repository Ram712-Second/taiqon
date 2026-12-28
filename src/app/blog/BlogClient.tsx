'use client'

import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import { ArrowRight, Calendar, User, Tag } from 'lucide-react'
import Link from 'next/link'
import { CATEGORIES } from '@/lib/posts'
import { getCategoryArt } from '@/lib/blog-art'

export type BlogPostSummary = {
  id: number
  slug: string
  title: string
  excerpt: string
  author: string
  date: string
  image: string
  category: string
  featured: boolean
  readTime: string
  gradient: string
  icon: string
}

const FILTERS = ['All', ...CATEGORIES] as const

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  })
}

function BlogImage({
  src, category, className = ''
}: {
  src: string; category: string; className?: string
}) {
  const art = getCategoryArt(category)
  return (
    <div className={`relative overflow-hidden bg-linear-to-br ${art.gradientClass} transition-transform duration-500 group-hover:scale-[1.04] ${className}`}>
      <img
        src={src}
        alt={category}
        className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300"
        onLoad={(e) => {
          const img = e.currentTarget
          if (img.naturalWidth > 0) img.style.opacity = '1'
        }}
        onError={(e) => { e.currentTarget.style.display = 'none' }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <span className="text-4xl drop-shadow-md">{art.icon}</span>
        <span className="text-white/70 text-xs font-semibold tracking-widest uppercase">{category}</span>
      </div>
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
      />
    </div>
  )
}

function PostCard({ post }: { post: BlogPostSummary }) {
  const art = getCategoryArt(post.category)
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <BlogImage src={post.image} category={post.category} className="h-40" />

      <div className="p-6 flex flex-col flex-1">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase mb-3" style={{ color: art.accent }}>
          <Tag className="w-3 h-3" /> {post.category}
        </span>

        <h3 className="font-heading text-xl font-bold text-[#1a6f8a] mb-3 group-hover:text-[#2c8cac] transition-colors leading-snug">
          {post.title}
        </h3>

        <p className="text-[#2c8cac]/75 text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between text-xs text-[#2c8cac] pt-4 border-t border-[#2c8cac]/10">
          <span className="flex items-center gap-1.5">
            <User className="w-3 h-3" /> {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3 h-3" /> {formatDate(post.date)}
          </span>
          <span className="text-[#4fcae4] font-bold">{post.readTime}</span>
        </div>

        <div className="mt-4 flex items-center gap-2 text-[#1a6f8a] font-bold text-sm group-hover:gap-3 transition-all">
          Read More <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </Link>
  )
}

export default function BlogClient({ posts }: { posts: BlogPostSummary[] }) {
  const [filter, setFilter] = useState<string>('All')

  const featured = posts.find(p => p.featured) ?? posts[0]
  const rest = posts.filter(p => p !== featured)
  const filtered = filter === 'All' ? rest : posts.filter(p => p.category === filter)

  return (
    <>
      <Navbar />

      <div style={{ paddingTop: '100px' }}>

        {/* ── HERO ── */}
        <section
          className="pt-16 pb-20"
          style={{ background: 'linear-gradient(135deg, #0a5f5f 0%, #1a6f8a 40%, #2c8cac 100%)' }}
        >
          <Container>
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-cyan text-xs font-bold tracking-widest uppercase mb-4">
                <span className="w-8 h-px bg-cyan" /> Blog & Insights
              </span>
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-white leading-tight mb-5">
                Ideas That <span className="text-cyan">Drive</span> the Future
              </h1>
              <p className="text-white/70 text-lg leading-relaxed">
                Stay updated with the latest trends, insights, and best practices in AI,
                software development, and technology training.
              </p>
            </div>
          </Container>
        </section>

        <main className="bg-light">

          {/* ── CATEGORY FILTER ── */}
          <div className="border-b border-[#2c8cac]/10 bg-white/70 backdrop-blur-sm">
            <Container>
              <div className="flex flex-wrap items-center gap-2 py-4">
                {FILTERS.map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-bold tracking-wide uppercase transition-all duration-200 ${
                      filter === f
                        ? 'border-teal bg-teal text-white shadow-sm'
                        : 'border-[#2c8cac]/25 bg-white text-teal-dark hover:border-teal hover:text-teal'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </Container>
          </div>

          {filter === 'All' && featured && (
            <>
              {/* ── FEATURED POST ── */}
              <section className="pt-12 pb-8">
                <Container>
                  <p className="text-xs font-bold tracking-widest uppercase text-teal mb-6">
                    Featured Article
                  </p>

                  <Link
                    href={`/blog/${featured.slug}`}
                    className="group grid md:grid-cols-2 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                  >
                    <BlogImage
                      src={featured.image}
                      category={featured.category}
                      className="h-44 md:h-auto md:min-h-56"
                    />

                    <div className="p-8 md:p-10 flex flex-col justify-center">
                      <span
                        className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4 w-fit text-white"
                        style={{ background: `linear-gradient(90deg, ${getCategoryArt(featured.category).from}, ${getCategoryArt(featured.category).to})` }}
                      >
                        {featured.category}
                      </span>

                      <h2 className="font-heading text-2xl md:text-3xl font-bold text-teal-dark mb-4 group-hover:text-[#2c8cac] transition-colors leading-snug">
                        {featured.title}
                      </h2>

                      <p className="text-[#2c8cac]/80 mb-6 leading-relaxed">
                        {featured.excerpt}
                      </p>

                      <div className="flex items-center gap-5 text-sm text-[#2c8cac] mb-6">
                        <span className="flex items-center gap-1.5">
                          <User className="w-4 h-4" /> {featured.author}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4" /> {formatDate(featured.date)}
                        </span>
                        <span className="text-[#4fcae4] font-semibold">{featured.readTime}</span>
                      </div>

                      <div className="flex items-center gap-2 text-[#1a6f8a] font-bold group-hover:gap-3 transition-all">
                        Read Article <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                </Container>
              </section>

              {/* ── DIVIDER ── */}
              <div className="mx-auto max-w-6xl px-1">
                <div className="h-px bg-linear-to-r from-transparent via-[#2c8cac]/25 to-transparent" />
              </div>
            </>
          )}

          {/* ── POSTS GRID ── */}
          <section className={filter === 'All' ? 'pt-10 pb-20' : 'pt-12 pb-20'}>
            <Container>
              <p className="text-xs font-bold tracking-widest uppercase text-[#2c8cac] mb-6">
                {filter === 'All' ? 'More Articles' : `${filter} — ${filtered.length} article${filtered.length === 1 ? '' : 's'}`}
              </p>

              {filtered.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-8">
                  {filtered.map(post => <PostCard key={post.id} post={post} />)}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[#2c8cac]/30 bg-white/60 py-16 text-center">
                  <p className="text-teal-dark font-semibold mb-1">No articles in this category yet.</p>
                  <button
                    onClick={() => setFilter('All')}
                    className="text-sm font-bold text-teal hover:text-teal-dark underline underline-offset-4"
                  >
                    View all articles
                  </button>
                </div>
              )}
            </Container>
          </section>

          <Footer />
        </main>
      </div>
    </>
  )
}
