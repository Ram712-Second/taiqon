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
  if (category === 'AI & Technology') return { code: 'AI', cover: 'ai' as const }
  if (category === 'Development') return { code: 'DEV', cover: 'dev' as const }
  if (category === 'Training') return { code: 'TRN', cover: 'trn' as const }
  return { code: 'LOG', cover: 'ai' as const }
}

/* ── Hand-built editorial cover art (SVG, zero image payload) ───────── */

function CoverGrid({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={id} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(244,239,228,0.065)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="250" fill={`url(#${id})`} />
    </>
  )
}

function OrbitCover() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(72% 92% at 66% 42%, rgba(62,230,196,0.24) 0%, rgba(7,19,15,0) 68%), radial-gradient(42% 62% at 14% 90%, rgba(255,106,69,0.18) 0%, rgba(7,19,15,0) 70%), linear-gradient(160deg, #081712 0%, #06110d 100%)',
      }}
    >
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="cover-core" cx="38%" cy="32%" r="75%">
            <stop offset="0%" stopColor="#1f4239" />
            <stop offset="55%" stopColor="#0a1a15" />
            <stop offset="100%" stopColor="#040c09" />
          </radialGradient>
        </defs>
        <CoverGrid id="cover-grid-orbit" />
        <ellipse cx="258" cy="120" rx="128" ry="50" transform="rotate(-24 258 120)" fill="none" stroke="#3ee6c4" strokeOpacity="0.62" strokeWidth="1.2" />
        <ellipse cx="258" cy="120" rx="104" ry="36" transform="rotate(26 258 120)" fill="none" stroke="#e8dcc3" strokeOpacity="0.45" strokeWidth="1.1" />
        <ellipse cx="258" cy="120" rx="72" ry="24" transform="rotate(-58 258 120)" fill="none" stroke="#ff8a6b" strokeOpacity="0.55" strokeWidth="1.1" />
        <circle cx="258" cy="120" r="38" fill="url(#cover-core)" stroke="#3ee6c4" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="258" cy="120" r="19" fill="none" stroke="#3ee6c4" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="3 5" />
        <circle cx="143" cy="92" r="3.4" fill="#3ee6c4" />
        <circle cx="143" cy="92" r="8.5" fill="#3ee6c4" fillOpacity="0.18" />
        <circle cx="352" cy="70" r="3" fill="#f4c95d" />
        <circle cx="352" cy="70" r="7.5" fill="#f4c95d" fillOpacity="0.16" />
        <circle cx="302" cy="176" r="2.8" fill="#ff8a6b" />
        <circle cx="302" cy="176" r="7" fill="#ff8a6b" fillOpacity="0.18" />
        <circle cx="196" cy="160" r="2.2" fill="#e8dcc3" />
        <circle cx="88" cy="182" r="2" fill="#e8dcc3" fillOpacity="0.5" />
        <circle cx="330" cy="206" r="1.6" fill="#3ee6c4" fillOpacity="0.6" />
      </svg>
    </div>
  )
}

const SLABS = [
  { y: -78, stroke: '#f4c95d' },
  { y: -36, stroke: '#e8dcc3' },
  { y: 6, stroke: '#ff8a6b' },
  { y: 48, stroke: '#3ee6c4' },
]

function StackCover() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(66% 86% at 76% 22%, rgba(244,201,93,0.2) 0%, rgba(7,19,15,0) 66%), radial-gradient(48% 66% at 12% 94%, rgba(62,230,196,0.16) 0%, rgba(7,19,15,0) 70%), linear-gradient(160deg, #081712 0%, #06110d 100%)',
      }}
    >
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <CoverGrid id="cover-grid-stack" />
        <g transform="translate(206 124) rotate(-15) skewX(-24)">
          {SLABS.map((s) => (
            <g key={s.y}>
              <rect x="-128" y={s.y} width="256" height="30" rx="10" fill="rgba(8,24,19,0.8)" stroke={s.stroke} strokeOpacity="0.72" strokeWidth="1.2" />
              <rect x="-118" y={s.y + 11} width="52" height="8" rx="4" fill={s.stroke} fillOpacity="0.38" />
              <rect x="82" y={s.y + 11} width="30" height="8" rx="4" fill={s.stroke} fillOpacity="0.18" />
            </g>
          ))}
        </g>
        <circle cx="66" cy="58" r="2.4" fill="#3ee6c4" fillOpacity="0.8" />
        <circle cx="96" cy="86" r="1.6" fill="#e8dcc3" fillOpacity="0.5" />
        <circle cx="350" cy="196" r="2.6" fill="#f4c95d" />
        <circle cx="350" cy="196" r="7" fill="#f4c95d" fillOpacity="0.16" />
      </svg>
    </div>
  )
}

function TerraceCover() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(68% 84% at 60% 102%, rgba(244,201,93,0.26) 0%, rgba(7,19,15,0) 68%), radial-gradient(42% 60% at 86% 6%, rgba(255,106,69,0.16) 0%, rgba(7,19,15,0) 70%), linear-gradient(160deg, #081712 0%, #06110d 100%)',
      }}
    >
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <CoverGrid id="cover-grid-terrace" />
        <g fill="none">
          <circle cx="250" cy="250" r="168" stroke="#f4c95d" strokeOpacity="0.36" strokeWidth="1.1" />
          <circle cx="250" cy="250" r="132" stroke="#e8dcc3" strokeOpacity="0.32" strokeWidth="1.1" />
          <circle cx="250" cy="250" r="98" stroke="#ff8a6b" strokeOpacity="0.42" strokeWidth="1.1" />
          <circle cx="250" cy="250" r="64" stroke="#3ee6c4" strokeOpacity="0.44" strokeWidth="1.1" />
        </g>
        <circle cx="113" cy="154" r="3.2" fill="#3ee6c4" />
        <circle cx="113" cy="154" r="8" fill="#3ee6c4" fillOpacity="0.16" />
        <circle cx="204" cy="126" r="2.6" fill="#f4c95d" />
        <circle cx="204" cy="126" r="6.5" fill="#f4c95d" fillOpacity="0.18" />
        <circle cx="299" cy="165" r="2.8" fill="#ff8a6b" />
        <circle cx="299" cy="165" r="7" fill="#ff8a6b" fillOpacity="0.18" />
        <circle cx="213" cy="198" r="2.2" fill="#e8dcc3" />
        <circle cx="70" cy="64" r="1.8" fill="#f4c95d" fillOpacity="0.55" />
        <circle cx="98" cy="108" r="1.4" fill="#e8dcc3" fillOpacity="0.45" />
      </svg>
    </div>
  )
}

function InsightCover({ category, code }: { category: string; code: string }) {
  const { cover } = categoryStyle(category)
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-ink/10 bg-[#07130f]">
      <div className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-[1.045]">
        {cover === 'ai' && <OrbitCover />}
        {cover === 'dev' && <StackCover />}
        {cover === 'trn' && <TerraceCover />}
      </div>
      {/* Vignette keeps the serif code legible */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(4,12,9,0) 52%, rgba(4,12,9,0.74) 100%)',
        }}
      />
      <span className="absolute bottom-3 left-4 font-serif text-[2rem] italic leading-none text-[#f4efe4]/92">
        {code}
      </span>
      <span className="mono-label absolute right-4 top-3 text-[8px] tracking-[0.16em] text-[#f4efe4]/50">
        {category}
      </span>
    </div>
  )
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
          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:mt-20 md:grid-cols-3">
            {posts.map((post, i) => {
              const { code } = categoryStyle(post.category)
              return (
                <Reveal key={post.slug} delay={i * 0.06}>
                  <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col">
                    <InsightCover category={post.category} code={code} />

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span className="mono-label text-[9px] text-ink-mute">
                        {formatDate(post.date)}
                      </span>
                      <span className="mono-label text-[9px] text-ink-mute">
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-[1.45rem] font-semibold leading-[1.16] tracking-[-0.03em] text-ink transition-colors group-hover:text-teal-dark">
                      {post.title}
                    </h3>

                    <p className="mt-3 flex-1 text-[14.5px] leading-[1.7] text-ink-soft">
                      {post.excerpt}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-ink/12 pt-4">
                      <span className="mono-label text-[9px] text-teal-dark">
                        {post.category}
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
