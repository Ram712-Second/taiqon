#!/usr/bin/env node
/**
 * TAIQON website audit + count test.
 *
 * Crawls the live site (default https://taiqon.vercel.app), counts every
 * page/section/element, checks status codes, SEO metadata, links, images,
 * structured data, sitemap/robots/RSS, security headers and the contact form
 * wiring. Writes audit/site-audit-report.md and audit/site-audit.json.
 *
 * Usage:
 *   node scripts/site-audit.mjs
 *   AUDIT_URL=http://localhost:3000 node scripts/site-audit.mjs
 *
 * Exits 1 when any FAIL check is found (use --no-fail to always exit 0).
 */

import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const BASE = (process.env.AUDIT_URL || 'https://taiqon.vercel.app').replace(/\/+$/, '')
const BASE_HOST = new URL(BASE).host
const OUT_DIR = path.join(ROOT, 'audit')
const UA = 'Mozilla/5.0 (compatible; TaiqonSiteAudit/1.0)'

const NO_FAIL = process.argv.includes('--no-fail')

// ---------------------------------------------------------------- config ----

const ROUTES = [
  { path: '/', label: 'Home', expect: 200, content: true },
  { path: '/services', label: 'Services', expect: 200, content: true },
  { path: '/training', label: 'Training', expect: 200, content: true },
  { path: '/about', label: 'About', expect: 200, content: true },
  { path: '/blog', label: 'Insights', expect: 200, content: true },
  { path: '/contact', label: 'Contact', expect: 200, content: true },
  { path: '/careers', label: 'Careers', expect: 200, content: true },
  { path: '/faq', label: 'FAQ', expect: 200, content: true },
  { path: '/privacy', label: 'Privacy Policy', expect: 200, content: true },
  { path: '/terms', label: 'Terms of Service', expect: 200, content: true },
  { path: '/register', label: 'Register (redirect)', expect: 307, content: false },
  { path: '/admin', label: 'Admin (protected)', expect: 307, content: false },
  { path: '/admin/login', label: 'Admin login', expect: 200, content: false },
  { path: '/this-route-should-not-exist-audit', label: '404 test', expect: 404, content: false },
  { path: '/blog/this-post-should-not-exist-audit', label: 'Missing blog post', expect: 404, content: false },
]

const HEADER_CHECKS = [
  'content-security-policy',
  'x-content-type-options',
  'x-frame-options',
  'referrer-policy',
  'permissions-policy',
  'strict-transport-security',
]

// --------------------------------------------------------------- helpers ----

function decodeEntities(input = '') {
  return input
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
}

function stripTags(html = '') {
  return decodeEntities(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
}

function attr(tag = '', name) {
  const m = tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'))
  return m ? decodeEntities(m[1] ?? m[2] ?? m[3] ?? '') : null
}

function parseHtml(html, url) {
  const title = stripTags(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '')
  const meta = (key, value) =>
    attr(
      html.match(new RegExp(`<meta[^>]+${key}\\s*=\\s*["']${value}["'][^>]*>`, 'i'))?.[0] ?? '',
      'content',
    ) ?? ''
  const description = meta('name', 'description')
  const robots = meta('name', 'robots')
  const ogTitle = meta('property', 'og:title')
  const ogImage = meta('property', 'og:image')
  const twitterImage = meta('name', 'twitter:image')
  const canonical = attr(html.match(/<link[^>]+rel\s*=\s*["']canonical["'][^>]*>/i)?.[0] ?? '', 'href')
  const lang = attr(html.match(/<html[^>]*>/i)?.[0] ?? '', 'lang')

  const headings = {}
  for (let level = 1; level <= 6; level++) {
    const re = new RegExp(`<h${level}\\b[^>]*>([\\s\\S]*?)<\\/h${level}>`, 'gi')
    headings[`h${level}`] = [...html.matchAll(re)]
      .map((m) => stripTags(m[1]))
      .filter(Boolean)
  }

  const sections = (html.match(/<section\b/gi) || []).length

  const anchors = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map((m) => {
    const tag = `<a ${m[1]}>`
    const href = attr(tag, 'href')
    return {
      href,
      text: stripTags(m[2]).slice(0, 80),
      target: attr(tag, 'target'),
      rel: attr(tag, 'rel'),
      ariaLabel: attr(tag, 'aria-label'),
    }
  })
  const links = anchors.filter((a) => a.href)
  for (const a of links) {
    try {
      a.absolute = new URL(a.href, url).href
      a.internal = a.absolute.startsWith(BASE) || new URL(a.absolute).host === BASE_HOST
    } catch {
      a.absolute = a.href
      a.internal = false
    }
  }

  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => {
    const tag = m[0]
    return {
      src: attr(tag, 'src') || attr(tag, 'data-src') || '',
      alt: attr(tag, 'alt'),
      hasAltAttr: /\balt\s*=/i.test(tag),
      emptyAlt: attr(tag, 'alt') === '',
      loading: attr(tag, 'loading'),
    }
  })

  const forms = [...html.matchAll(/<form\b([^>]*)>([\s\S]*?)<\/form>/gi)].map((m) => {
    const tag = `<form ${m[1]}>`
    const inner = m[2]
    const controls = [...inner.matchAll(/<(input|select|textarea)\b[^>]*>/gi)].map((c) => {
      const ct = c[0]
      return {
        tag: c[1].toLowerCase(),
        name: attr(ct, 'name') || '',
        type: attr(ct, 'type') || c[1].toLowerCase(),
        required: /\brequired\b/i.test(ct),
        id: attr(ct, 'id') || '',
        placeholder: attr(ct, 'placeholder') || '',
      }
    })
    return {
      action: attr(tag, 'action'),
      method: attr(tag, 'method'),
      noValidate: /\bnovalidate\b/i.test(tag),
      controls: controls.filter((c) => c.type !== 'hidden' && c.name !== 'botcheck'),
    }
  })

  const scripts = [...html.matchAll(/<script\b([^>]*)>/gi)]
    .map((m) => attr(m[0], 'src'))
    .filter(Boolean)
  const headers = [...html.matchAll(/<h([1-6])\b[^>]*>/gi)].map((m) => Number(m[1]))

  const jsonLdBlocks = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(
    (m) => m[1],
  )
  const jsonLdTypes = []
  let jsonLdInvalid = 0
  for (const block of jsonLdBlocks) {
    try {
      const data = JSON.parse(block)
      const collect = (node) => {
        if (!node || typeof node !== 'object') return
        if (Array.isArray(node)) return node.forEach(collect)
        if (node['@type']) jsonLdTypes.push([].concat(node['@type']).join(','))
        if (node['@graph']) collect(node['@graph'])
      }
      collect(data)
    } catch {
      jsonLdInvalid++
    }
  }

  const textOnly = stripTags(
    html
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
      .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, ' '),
  )
  const words = textOnly.split(/\s+/).filter(Boolean).length

  return {
    title,
    titleLength: title.length,
    description,
    descriptionLength: description.length,
    robots,
    lang,
    canonical,
    ogTitle,
    ogImage,
    twitterImage,
    headings,
    headingSequence: headers,
    sections,
    links,
    imgs,
    forms,
    scripts,
    jsonLd: { blocks: jsonLdBlocks.length, invalid: jsonLdInvalid, types: jsonLdTypes },
    words,
    textOnly,
  }
}

const formatKB = (bytes) => `${(bytes / 1024).toFixed(bytes > 102400 ? 0 : 1)} KB`

async function fetchUrl(url, opts = {}) {
  const started = Date.now()
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), opts.timeout ?? 20000)
  try {
    const res = await fetch(url, {
      redirect: opts.redirect ?? 'follow',
      signal: controller.signal,
      headers: { 'user-agent': UA, ...(opts.headers || {}) },
    })
    const body = opts.body === false ? '' : await res.text()
    return {
      ok: res.ok,
      status: res.status,
      url,
      finalUrl: res.url,
      headers: Object.fromEntries(res.headers.entries()),
      body,
      bytes: Buffer.byteLength(body || ''),
      timeMs: Date.now() - started,
      error: null,
    }
  } catch (err) {
    return {
      ok: false,
      status: 0,
      url,
      finalUrl: url,
      headers: {},
      body: '',
      bytes: 0,
      timeMs: Date.now() - started,
      error: String(err?.message || err),
    }
  } finally {
    clearTimeout(timer)
  }
}

const checks = []
function record(area, status, name, detail) {
  checks.push({ area, status, name, detail })
}
const pass = (area, name, detail) => record(area, 'PASS', name, detail)
const warn = (area, name, detail) => record(area, 'WARN', name, detail)
const fail = (area, name, detail) => record(area, 'FAIL', name, detail)

// ------------------------------------------------------------------ crawl ---

console.log(`\nTAIQON site audit — ${BASE}\n${'='.repeat(60)}`)

const pages = []

for (const route of ROUTES) {
  const url = BASE + route.path
  const res = await fetchUrl(url, { redirect: 'manual' })
  const isHtml = (res.headers['content-type'] || '').includes('text/html')
  const parsed = isHtml && res.body ? parseHtml(res.body, url) : null
  pages.push({
    ...route,
    url,
    status: res.status,
    contentType: res.headers['content-type'] || '',
    location: res.headers.location || null,
    headers: res.headers,
    bytes: res.bytes,
    timeMs: res.timeMs,
    error: res.error,
    parsed,
  })
}

for (const p of pages) {
  console.log(`${String(p.status).padEnd(4)} ${p.path.padEnd(42)} ${p.label}`)
}

// ------------------------------------------------------------- page checks --

const contentPages = pages.filter((p) => p.content && p.parsed)
const publicPages = contentPages

for (const p of pages) {
  const a = `Page ${p.path}`
  if (p.expectedStatus) continue // reserved
  const expected = p.expect
  const got = p.status
  if (expected === 200) {
    if (got === 200) pass(a, 'Returns HTTP 200', p.label)
    else fail(a, `Returns HTTP 200 (got ${got})`, p.error || p.location || '')
  } else if (p.path === '/register') {
    if (got === 307 || got === 308) warn(a, `Redirects to ${p.location} with HTTP ${got}`, 'Use 308 for a permanent redirect')
    else fail(a, `Expected redirect (307/308), got ${got}`, p.location || '')
  } else if (p.path === '/admin') {
    if (got === 307 || got === 308) pass(a, 'Admin is protected and redirects to login', `${got} → ${p.location}`)
    else fail(a, 'Admin should redirect to login when signed out', `got ${got}`)
  } else if (expected === 404) {
    if (got === 404) pass(a, 'Returns HTTP 404', p.label)
    else if (got >= 500) fail(a, `Returns HTTP ${got} instead of 404`, 'Unknown route resolves to a server error')
    else fail(a, `Expected HTTP 404, got ${got}`, p.label)
  }
}

// Metadata checks on content pages
for (const p of publicPages) {
  const a = `SEO ${p.path}`
  const d = p.parsed
  if (!d.title) fail(a, 'Missing <title>', p.path)
  else if (d.titleLength > 60) warn(a, `Title is ${d.titleLength} chars (>60)`, d.title)
  else pass(a, `Title present (${d.titleLength} chars)`, d.title)

  if (!d.description) fail(a, 'Missing meta description', p.path)
  else if (d.descriptionLength > 160) warn(a, `Meta description is ${d.descriptionLength} chars (>160)`, 'Will be truncated in search results')
  else pass(a, `Meta description present (${d.descriptionLength} chars)`, '')

  if (!d.canonical) fail(a, 'Missing canonical link', p.path)
  else if (new URL(d.canonical).host !== BASE_HOST)
    warn(a, `Canonical points to another host (${new URL(d.canonical).host})`, d.canonical)
  else pass(a, 'Canonical matches site host', d.canonical)

  const h1 = d.headings.h1
  if (h1.length === 1) pass(a, 'Exactly one H1', h1[0].slice(0, 70))
  else fail(a, `Expected one H1, found ${h1.length}`, h1.join(' | '))

  if (!d.ogImage) warn(a, 'Missing og:image', p.path)
  if (d.jsonLd.invalid > 0) fail(a, 'Invalid JSON-LD', `${d.jsonLd.invalid} block(s) failed to parse`)

  for (let i = 1; i < d.headingSequence.length; i++) {
    if (d.headingSequence[i] - d.headingSequence[i - 1] > 1) {
      warn(a, 'Heading levels skip a level', `h${d.headingSequence[i - 1]} → h${d.headingSequence[i]}`)
      break
    }
  }
}

// Image alt checks
const pagesMissingAlt = []
for (const p of publicPages) {
  const missing = p.parsed.imgs.filter((i) => !i.hasAltAttr || !i.alt)
  const empty = p.parsed.imgs.filter((i) => i.hasAltAttr && i.emptyAlt)
  if (missing.length) {
    pagesMissingAlt.push({ path: p.path, count: missing.length, imgs: missing.map((i) => i.src) })
    warn(`Images ${p.path}`, `${missing.length} of ${p.parsed.imgs.length} images have empty/missing alt`, missing.map((i) => i.src).join(', ').slice(0, 160))
  } else {
    pass(`Images ${p.path}`, `All ${p.parsed.imgs.length} images have alt text`, empty.length ? `${empty.length} decorative (alt="")` : '')
  }
}

// ------------------------------------------------------------------ links ---

const internalLinks = new Map()
const externalLinks = new Map()
for (const p of publicPages) {
  for (const l of p.parsed.links) {
    if (!l.absolute) continue
    if (l.internal) {
      if (!internalLinks.has(l.absolute)) internalLinks.set(l.absolute, new Set())
      internalLinks.get(l.absolute).add(p.path)
    } else if (/^https?:/i.test(l.absolute)) {
      if (!externalLinks.has(l.absolute)) externalLinks.set(l.absolute, new Set())
      externalLinks.get(l.absolute).add(p.path)
    }
  }
}

const internalResults = await Promise.all(
  [...internalLinks.keys()].map(async (url) => {
    const res = await fetchUrl(url, { body: false, redirect: 'manual' })
    return { url, status: res.status, location: res.headers.location || null, error: res.error }
  }),
)
const brokenInternal = internalResults.filter((r) => r.error || (r.status >= 400 && r.status !== 404))
const notFoundInternal = internalResults.filter((r) => r.status === 404)

for (const r of brokenInternal) fail('Links', `Internal link failed (${r.status})`, `${r.url} ← on ${[...internalLinks.get(r.url)].join(', ')}`)
if (!brokenInternal.length) pass('Links', `All ${internalResults.length} unique internal links resolve`, '')
for (const r of notFoundInternal) warn('Links', `Internal link returns 404 (${r.url})`, `linked from ${[...internalLinks.get(r.url)].join(', ')}`)

// External links — do not fail on bot-blocked social networks.
const externalResults = await Promise.all(
  [...externalLinks.keys()].map(async (url) => {
    const res = await fetchUrl(url, { body: false, redirect: 'follow', timeout: 15000 })
    return { url, status: res.status, finalUrl: res.finalUrl, error: res.error }
  }),
)
for (const r of externalResults) {
  if (r.error) warn('Links', `External link unreachable (${r.url})`, r.error)
  else if (r.status >= 400)
    warn('Links', `External link returned ${r.status} (${r.url})`, 'May be bot protection — verify manually')
  else if (r.finalUrl && r.finalUrl !== r.url)
    pass('Links', `External link redirects (${r.status})`, `${r.url} → ${r.finalUrl}`)
  else pass('Links', `External link OK (${r.status})`, r.url)
}

// ------------------------------------------------------- sitemap / robots ---

const robotsRes = await fetchUrl(`${BASE}/robots.txt`)
const robotsTxt = robotsRes.body
if (robotsRes.status !== 200) fail('Robots', `robots.txt returned ${robotsRes.status}`, '')
else {
  const sitemapLine = robotsTxt.match(/^sitemap:\s*(.+)$/im)?.[1]?.trim()
  if (!sitemapLine) warn('Robots', 'No sitemap declared in robots.txt', '')
  else if (new URL(sitemapLine).host !== BASE_HOST) fail('Robots', 'Sitemap host does not match site host', `declares ${sitemapLine}`)
  else pass('Robots', 'Sitemap declared with matching host', sitemapLine)

  if (/disallow:\s*\/_next\//i.test(robotsTxt))
    warn('Robots', 'Disallow: /_next/ blocks CSS/JS needed for rendering', 'Googlebot needs /_next/static to render pages')
  else pass('Robots', 'Static assets are crawlable', '')
}

const sitemapRes = await fetchUrl(`${BASE}/sitemap.xml`)
const sitemapLocs = [...sitemapRes.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decodeEntities(m[1].trim()))
if (sitemapRes.status !== 200) fail('Sitemap', `sitemap.xml returned ${sitemapRes.status}`, '')
else {
  pass('Sitemap', `Sitemap reachable with ${sitemapLocs.length} URLs`, '')
  const wrongHost = sitemapLocs.filter((u) => {
    try {
      return new URL(u).host !== BASE_HOST
    } catch {
      return true
    }
  })
  if (wrongHost.length === sitemapLocs.length && sitemapLocs.length)
    fail('Sitemap', `All ${sitemapLocs.length} URLs point to another host`, wrongHost[0])
  else if (wrongHost.length) warn('Sitemap', `${wrongHost.length} URLs point to another host`, wrongHost[0])
  const sitemapPaths = sitemapLocs.map((u) => {
    try {
      return new URL(u).pathname
    } catch {
      return u
    }
  })
  for (const required of ['/', '/services', '/training', '/about', '/blog', '/contact', '/careers', '/faq']) {
    if (!sitemapPaths.includes(required) && !(required === '/' && sitemapPaths.includes('')))
      warn('Sitemap', `Missing key route ${required}`, '')
  }
  for (const optional of ['/privacy', '/terms']) {
    if (!sitemapPaths.includes(optional)) warn('Sitemap', `${optional} is not in the sitemap`, 'Minor — legal pages are still indexable')
  }
}

// RSS
const rssRes = await fetchUrl(`${BASE}/rss.xml`)
if (rssRes.status !== 200) fail('RSS', `rss.xml returned ${rssRes.status}`, '')
else {
  const items = (rssRes.body.match(/<item>/g) || []).length
  const channelLink = rssRes.body.match(/<channel>[\s\S]*?<link>([^<]+)<\/link>/)?.[1] || ''
  if (items === 0) warn('RSS', 'RSS feed is valid but has 0 items', 'Blog appears empty in production')
  else pass('RSS', `RSS feed has ${items} item(s)`, '')
  if (channelLink && new URL(channelLink).host !== BASE_HOST)
    warn('RSS', 'RSS channel link points to another host', channelLink)
}

// ---------------------------------------------------------- blog / content --

const blogPage = pages.find((p) => p.path === '/blog')?.parsed
if (blogPage) {
  if (/No articles published yet/i.test(blogPage.textOnly))
    warn('Content', 'Blog has no published articles', 'Empty state shown — check DATABASE_URL / seed in the deployment')
  else {
    const cards = (blogPage.textOnly.match(/\bmin read\b/g) || []).length
    pass('Content', `Blog lists content (${cards} read-time markers)`, '')
  }
}

// Contact form wiring — inspect client chunks for mailto vs Web3Forms
const contactPage = pages.find((p) => p.path === '/contact')
if (contactPage?.parsed) {
  const form = contactPage.parsed.forms[0]
  if (!form) fail('Contact form', 'No form found on /contact', '')
  else {
    pass('Contact form', `Form rendered with ${form.controls.length} fields`, form.controls.map((c) => c.name || c.id).join(', '))
    const required = form.controls.filter((c) => c.required).map((c) => c.name || c.id)
    if (required.length) pass('Contact form', `${required.length} required field(s) use native validation`, required.join(', '))
    else warn('Contact form', 'No required fields found', '')

    const chunks = [...new Set(contactPage.parsed.scripts)].map((s) => new URL(s, BASE + '/').href)
    const bodies = await Promise.all(chunks.map((c) => fetchUrl(c).then((r) => r.body || '')))
    const allJs = bodies.join('\n')
    const usesWeb3Forms = /web3forms\.com|access_key/.test(allJs)
    const usesMailto = /mailto:\$\{|window\.location\.href\s*=\s*`?mailto:/i.test(allJs) || /mailto:%/.test(allJs) || /window\.location\.href=`mailto:/.test(allJs)
    if (usesWeb3Forms) {
      pass('Contact form', 'Submission handled via Web3Forms API', '')
      if (!/access_key/.test(allJs)) warn('Contact form', 'Web3Forms present but no access_key detected in client bundle', '')
    } else if (usesMailto) {
      warn('Contact form', 'Submission uses a mailto: link (opens visitor’s email client)', 'No server-side delivery — fails for webmail-only visitors; newer Web3Forms version exists on branch but is not deployed')
    } else {
      warn('Contact form', 'Could not determine submission method from client bundle', 'Verify manually')
    }
    if (/botcheck/.test(contactPage.body)) pass('Contact form', 'Honeypot field present', '')
  }
}

// -------------------------------------------------- assets / performance ----

const home = pages.find((p) => p.path === '/')
if (home) {
  const homeParsed = home.parsed
  const canonicalHost = homeParsed.canonical ? new URL(homeParsed.canonical).host : null
  if (canonicalHost && canonicalHost !== BASE_HOST)
    fail('Domain', `Canonical/OG/sitemap host is ${canonicalHost}, but site is served from ${BASE_HOST}`, 'Search engines and social previews resolve to the other host')

  const ogImage = homeParsed.ogImage
  if (ogImage) {
    const ogRes = await fetchUrl(ogImage, { body: false, redirect: 'follow', timeout: 15000 })
    if (ogRes.error || ogRes.status >= 400)
      fail('Social', `og:image is broken (${ogRes.status || 'error'})`, ogImage)
    else pass('Social', `og:image resolves (${ogRes.status}, ${formatKB(ogRes.bytes || 0)})`, ogImage)
  } else warn('Social', 'No og:image on home page', '')

  // Security headers
  for (const h of HEADER_CHECKS) {
    if (home.headers[h]) pass('Headers', `${h} present`, home.headers[h].slice(0, 90))
    else warn('Headers', `Missing ${h}`, 'Add via next.config headers()')
  }
  if (home.headers['x-powered-by']) warn('Headers', `x-powered-by exposes ${home.headers['x-powered-by']}`, 'Disable poweredByHeader')

  // Analytics / third-party scripts
  const thirdParty = homeParsed.scripts.filter((s) => {
    try {
      return new URL(s, BASE + '/').host !== BASE_HOST
    } catch {
      return false
    }
  })
  if (thirdParty.length === 0) pass('Privacy', 'No third-party scripts on the home page (matches privacy policy)', '')
  else warn('Privacy', `${thirdParty.length} third-party script(s) loaded`, thirdParty.join(', '))

  // Icon weight
  const iconRes = await fetchUrl(`${BASE}/icon.png`, { body: false, timeout: 15000 })
  if (iconRes.status === 200) {
    const size = Number(iconRes.headers['content-length'] || 0)
    if (size > 100 * 1024) warn('Performance', `Favicon/app icon is ${formatKB(size)} (loaded on every page)`, '/icon.png should be a small favicon + a separate touch icon')
    else pass('Performance', `Favicon is ${formatKB(size)}`, '')
  }
}

// Admin noindex
const adminLogin = pages.find((p) => p.path === '/admin/login')
if (adminLogin?.parsed) {
  if (/noindex/i.test(adminLogin.parsed.robots)) pass('Admin', 'Admin login is noindex, nofollow', '')
  else warn('Admin', 'Admin login is not marked noindex', '')
}

// Unauthenticated API check
const apiPosts = await fetchUrl(`${BASE}/api/admin/posts`, { body: false, redirect: 'manual' })
if (apiPosts.status === 401) pass('Admin', 'Admin posts API rejects unauthenticated requests (401)', '')
else fail('Admin', `Admin posts API returned ${apiPosts.status} without auth`, 'Expected 401')

// ---------------------------------------------------------------- summary ---

const count = (status) => checks.filter((c) => c.status === status).length
const totals = { pass: count('PASS'), warn: count('WARN'), fail: count('FAIL') }

console.log('\nCHECKS')
console.log('-'.repeat(60))
for (const c of checks) {
  if (c.status === 'PASS' && !process.argv.includes('--verbose')) continue
  console.log(`[${c.status}] ${c.area}: ${c.name}${c.detail ? ` — ${c.detail}` : ''}`)
}
console.log(`\nResult: ${totals.pass} PASS · ${totals.warn} WARN · ${totals.fail} FAIL`)

// ------------------------------------------------------------ write report --

await fs.mkdir(OUT_DIR, { recursive: true })

const pageRows = contentPages.map((p) => {
  const d = p.parsed
  const int = d.links.filter((l) => l.internal).length
  const ext = d.links.filter((l) => !l.internal).length
  const noAlt = d.imgs.filter((i) => !i.hasAltAttr || !i.alt).length
  return {
    path: p.path,
    status: p.status,
    titleLength: d.titleLength,
    descriptionLength: d.descriptionLength,
    h1: d.headings.h1.length,
    h2: d.headings.h2.length,
    h3: d.headings.h3.length,
    sections: d.sections,
    words: d.words,
    linksInternal: int,
    linksExternal: ext,
    images: d.imgs.length,
    imagesNoAlt: noAlt,
    jsonLd: d.jsonLd.types.join(', ') || '—',
    bytes: p.bytes,
  }
})

const jsonReport = {
  generatedAt: new Date().toISOString(),
  baseUrl: BASE,
  summary: { ...totals, pagesTested: pages.length, internalLinksChecked: internalResults.length },
  pages: pages.map((p) => ({
    path: p.path,
    label: p.label,
    status: p.status,
    expected: p.expect,
    location: p.location,
    error: p.error,
    counts: p.parsed
      ? {
          words: p.parsed.words,
          sections: p.parsed.sections,
          headings: Object.fromEntries(Object.entries(p.parsed.headings).map(([k, v]) => [k, v.length])),
          links: p.parsed.links.length,
          images: p.parsed.imgs.length,
          imagesNoAlt: p.parsed.imgs.filter((i) => !i.hasAltAttr || !i.alt).length,
          forms: p.parsed.forms.length,
          jsonLdTypes: p.parsed.jsonLd.types,
        }
      : null,
  })),
  internalLinks: internalResults,
  externalLinks: externalResults,
  sitemapUrls: sitemapLocs,
  checks,
}
await fs.writeFile(path.join(OUT_DIR, 'site-audit.json'), JSON.stringify(jsonReport, null, 2))

const md = []
md.push(`# TAIQON Website Audit & Count Test`)
md.push('')
md.push(`- **Site audited:** ${BASE}`)
md.push(`- **Generated:** ${new Date().toISOString()}`)
md.push(`- **Result:** ${totals.pass} PASS · ${totals.warn} WARN · ${totals.fail} FAIL`)
md.push('')
md.push(`> Re-run with \`node scripts/site-audit.mjs\` or \`npm run audit\`. Set \`AUDIT_URL\` to test another environment.`)
md.push('')

md.push('## Page counts')
md.push('')
md.push('| Route | Status | H1 | H2 | H3 | Sections | Words | Links (int/ext) | Images (no alt) | JSON-LD |')
md.push('|---|---:|---:|---:|---:|---:|---:|---:|---:|---|')
for (const r of pageRows) {
  md.push(
    `| \`${r.path}\` | ${r.status} | ${r.h1} | ${r.h2} | ${r.h3} | ${r.sections} | ${r.words} | ${r.linksInternal}/${r.linksExternal} | ${r.images} (${r.imagesNoAlt}) | ${r.jsonLd} |`,
  )
}
md.push('')
md.push('## Route / status checks')
md.push('')
md.push('| Route | Expected | Actual | Redirect | Result |')
md.push('|---|---:|---:|---|---|')
for (const p of pages) {
  const ok = p.expect === 200 ? p.status === 200 : p.path === '/register' || p.path === '/admin' ? [307, 308].includes(p.status) : p.status === p.expect
  md.push(`| \`${p.path}\` | ${p.expect} | ${p.status} | ${p.location || '—'} | ${ok ? (p.path === '/register' ? 'WARN (temporary redirect)' : 'PASS') : 'FAIL'} |`)
}
md.push('')

md.push('## Findings by area')
md.push('')
const areas = [...new Set(checks.map((c) => c.area))]
for (const area of areas) {
  const list = checks.filter((c) => c.area === area && c.status !== 'PASS')
  const passed = checks.filter((c) => c.area === area && c.status === 'PASS')
  md.push(`### ${area}`)
  md.push('')
  if (!list.length) {
    md.push(`All ${passed.length} check(s) passed.`)
  } else {
    for (const c of list) md.push(`- **${c.status}** — ${c.name}${c.detail ? `: ${c.detail}` : ''}`)
    if (passed.length) md.push(`- ${passed.length} check(s) passed.`)
  }
  md.push('')
}

md.push('## All checks')
md.push('')
md.push('| Status | Area | Check | Detail |')
md.push('|---|---|---|---|')
for (const c of checks) {
  md.push(`| ${c.status} | ${c.area} | ${c.name.replace(/\|/g, '\\|')} | ${(c.detail || '').replace(/\|/g, '\\|')} |`)
}
md.push('')

md.push('## External links')
md.push('')
md.push('| URL | Status | Final URL |')
md.push('|---|---:|---|')
for (const r of externalResults) {
  md.push(`| ${r.url} | ${r.status || 'ERR'} | ${r.finalUrl || ''} |`)
}
md.push('')

md.push('## Sitemap URLs')
md.push('')
for (const u of sitemapLocs) md.push(`- ${u}`)
md.push('')

await fs.writeFile(path.join(OUT_DIR, 'site-audit-report.md'), md.join('\n'))

console.log(`\nReports written to:
  audit/site-audit-report.md
  audit/site-audit.json`)

if (!NO_FAIL && totals.fail > 0) process.exitCode = 1
