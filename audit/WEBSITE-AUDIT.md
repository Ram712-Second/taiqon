# TAIQON Website — Full Audit & Count Test Report

**Site audited:** https://taiqon.vercel.app/
**Date:** 1 January 2027
**Scope:** All public routes, navigation, forms, blog/admin, SEO, accessibility, performance, security headers, deployment state and source review (`ram` branch, HEAD `96ca0e4`).
**Methods:** Live HTTP crawl, Chromium browser walkthrough (800px/tablet viewport + desktop), axe-core 4.10.2 accessibility scan on 10 pages, performance resource/timing capture, source inspection.

**Raw audit output:** `audit/site-audit-report.md` and `audit/site-audit.json`
**Repeatable audit test:** `npm run audit` (`node scripts/site-audit.mjs`) — 59 PASS · 44 WARN · 5 FAIL

---

## 1. Executive summary

The site is a well-designed, content-rich Next.js 16 marketing site with 10 public pages, 6 service tabs, 3 open roles, 10 FAQs and a working admin/blog backend in the codebase. Design, copy and internal navigation are strong.

The main risks are **not visual** — they are **deployment and technical**:

| Area | Grade | Verdict |
|---|---|---|
| Design & UX | A- | Cohesive, distinctive, responsive; minor a11y polish needed |
| Content | B+ | Strong copy and structure; blog empty in production; About page says "four service lines" vs six on home |
| SEO | D | Canonical/OG/sitemap all point to a **different, old site** on `taiqontech.com`; OG image 404; blog empty; missing schema |
| Accessibility | C | 4 axe rule types failing on every page; hidden mobile menu keeps 12 focusable links; low-contrast footer label |
| Performance | B- | ~784–1,183 KB per page; 466 KB favicon loaded on every page; 5 unobfuscated service photos load per tab |
| Security | C | No CSP/XFO/Referrer-Policy etc.; admin login unthrottled; blog HTML rendered unsanitised |
| Deployment hygiene | D | Live site is **behind repo** (`ram` branch has 3 newer commits incl. Web3Forms contact form); blog DB appears unavailable in production |

### Top 5 things to fix first

1. **Domain/canonical mismatch (critical).** `https://taiqontech.com` currently serves a completely different, older site (placeholder phone `+971 4 123 4567`, "0+ projects / 0% satisfaction", fake testimonials), yet every page's canonical, OG URL, JSON-LD, sitemap and robots.txt point there. `https://taiqontech.com/og-image.jpg` returns **404**, so social previews are broken. Either launch this site on `taiqontech.com` and retire the old one, or change `metadataBase`/URLs to the real production host.
2. **`/blog/<any-slug>` returns HTTP 500 instead of 404 (critical).** Database errors are unhandled in `generateMetadata` and the post page. The blog index hides the same failure by showing "No articles published yet." Production has **0 posts** and an empty RSS feed.
3. **Deploy the contact-form commits.** Live `/contact` still uses a `mailto:` link (opens the visitor's mail client). Branch `ram` already has the Web3Forms version + phone field + updated privacy policy, but `NEXT_PUBLIC_WEB3FORMS_KEY` is missing from local `.env` — add it in Vercel before deploying.
4. **Accessibility blockers** — mobile menu is `aria-hidden` while 12 links stay tabbable (focus disappears into an invisible overlay); footer location text is 3.07:1 contrast at 11px; `<h4>` skips `<h3>`; `/about` has invalid `<ol><div><li>` markup.
5. **Favicon is 466 KB** (476,936 bytes) and is requested on every page. Replace with a ~2–5 KB 32×32 icon and a separate 180×180 apple icon.

---

## 2. Site inventory & counts

### Pages / routes
- **16 `page.tsx` routes** in repo: `/`, `/services`, `/training`, `/about`, `/blog`, `/blog/[slug]`, `/contact`, `/careers`, `/faq`, `/privacy`, `/terms`, `/register` (redirect), `/admin`, `/admin/login`, `/admin/new`, `/admin/edit/[id]`.
- **5 API routes:** admin login, logout, posts list/create, post update/delete, image upload.
- **4 generated metadata endpoints:** `/robots.txt`, `/sitemap.xml`, `/rss.xml`, `/blog/[slug]/opengraph-image`.
- **Public indexable pages live:** 10 (plus blog posts when present; currently 0).
- **Sitemap:** 8 URLs (all on `taiqontech.com`), missing `/privacy` and `/terms`.
- **External links:** 7 unique — all resolve 200 (LinkedIn, X, Instagram, Facebook, taiqonacademy.com ×2, WhatsApp).
- **Internal links checked:** 21 unique — 0 broken.

### Content inventory (from `src/content/site.ts`)
| Item | Count |
|---|---:|
| Capabilities / service tabs | 6 (5 services + Training) |
| Process stages | 5 × 3 deliverables |
| Operating principles | 4 |
| Engagement models | 3 |
| Training areas | 4 |
| Training programmes | 6 |
| Open jobs | 3 (+4 hiring steps) |
| FAQ categories / questions | 3 / 10 |
| Offices | 2 (Dubai HQ, Thiruvananthapuram) |
| Social profiles | 4 |
| Service photography | 35 JPGs (1.87 MB) + 6 other images (2.4 MB public total) |

### Live page counts (server HTML)
| Route | Status | H1 | H2 | H3 | Sections | Words* | Links | Imgs (empty alt) | JSON-LD |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `/` | 200 | 1 | 9 | 5 | 11 | 836 | 60 | 11 (5) | Organization, LocalBusiness, WebSite |
| `/services` | 200 | 1 | 8 | 8 | 10 | 1,224 | 70 | 2 (1) | ItemList, BreadcrumbList |
| `/training` | 200 | 1 | 3 | 4 | 5 | 677 | 64 | 2 (1) | EducationalOrganization, BreadcrumbList |
| `/about` | 200 | 1 | 7 | 23 | 8 | 1,120 | 62 | 3 (2) | AboutPage, BreadcrumbList |
| `/blog` | 200 | 1 | 0 | 0 | 3 | 249 | 58 | 1 (0) | — (empty) |
| `/contact` | 200 | 1 | 1 | 0 | 2 | 384 | 57 | 1 (0) | ContactPage, BreadcrumbList |
| `/careers` | 200 | 1 | 3 | 7 | 4 | 645 | 58 | 2 (1) | — (missing JobPosting) |
| `/faq` | 200 | 1 | 1 | 0 | 2 | 509 | 55 | 1 (0) | FAQPage |
| `/privacy` | 200 | 1 | 11 | 2 | 13 | 697 | 53 | 1 (0) | — |
| `/terms` | 200 | 1 | 8 | 0 | 10 | 462 | 53 | 1 (0) | — |

\* Word counts include hidden mobile-nav/footer text; browser-visible text is slightly lower (home ≈ 769 words).
Empty-alt images are decorative skyline/poster images inside `aria-hidden` wrappers — acceptable, though the audit script flags them for review.

### Route / status checks
| Route | Result |
|---|---|
| All 10 public pages | 200 ✅ |
| `/admin` (signed out) | 307 → `/admin/login` ✅ (meta `noindex, nofollow` ✅) |
| `/api/admin/posts` (signed out) | 401 ✅ |
| `/register` | 307 → `/training` ⚠️ temporary redirect (use 308) |
| Random unknown URL | 404 ✅ (but generic Next.js 404 — no navbar/footer/branding) |
| `/blog/this-post-should-not-exist-audit` | **500 ❌** (should be 404) |

---

## 3. Findings by severity

### P0 — Critical

1. **Canonical/domain mismatch (`taiqon.vercel.app` vs `taiqontech.com`)**
   - Every page's `<link rel="canonical">`, `og:url`, JSON-LD `@id`/`url`, `robots.txt` sitemap line and all 8 sitemap URLs use `https://taiqontech.com`.
   - `taiqontech.com` serves an **older, different website** with placeholder data: phone `+971 4 123 4567`, `0+` projects, `0%` satisfaction, `0+` years, generic testimonials, `© 2026` and its own sitemap/robots.
   - Result: search engines are told the `vercel.app` content is a duplicate of the old site; social shares point at `taiqontech.com/og-image.jpg`, which returns **404**; JSON-LD entity URLs resolve to another site.
   - Fix: make `metadataBase`, canonicals, OG URLs, JSON-LD, sitemap and robots use the single live production origin (env var), then move the new site to `taiqontech.com` and redirect/retire the old one. Add `X-Robots-Tag: noindex` to preview deployments.

2. **Blog detail routes 500 when DB is unavailable / post missing**
   - `/blog/anything` → 500. `generateMetadata` and `BlogPost` call `prisma.post.findUnique` without `try/catch`; errors bubble to the error page instead of `notFound()`.
   - Blog index swallows the same DB error and displays the "No articles published yet" empty state, masking a production outage.
   - Production shows **0 posts**, RSS has **0 items**, sitemap has **0 blog URLs**, home "Insights" section says "New articles are being prepared".
   - Fix: wrap DB calls, call `notFound()` when post is null, verify `DATABASE_URL`/migrations/seed in Vercel, show distinct "temporarily unavailable" state on `/blog`.

3. **Live contact form uses `mailto:` (older build deployed)**
   - Live form submits by setting `window.location.href = mailto:...`, then shows "Your email client should now be open." Fails for webmail-only/mobile users, leaves no server-side record, and no analytics/attribution.
   - Branch `ram` (commits `e5806cf`, `ec8ebfd`, `96ca0e4`, ahead of `origin/main` `86d010b`) already implements Web3Forms, proper client-side validation, error/success states, honeypot and phone field — **not live**.
   - `NEXT_PUBLIC_WEB3FORMS_KEY` is **not set** in local `.env`; without it, the new form deliberately shows "Your enquiry wasn't sent". Add the key to Vercel and redeploy.

### P1 — High

4. **Accessibility — axe-core violations on every page**
   | Rule | Impact | Pages | Detail |
   |---|---|---|---|
   | `aria-hidden-focus` | Serious | All pages (9/10 detected directly; source is global) | Mobile nav overlay has `aria-hidden="true"` while closed, but its **12 links remain tabbable** (opacity 0 / pointer-events none, still in tab order). Keyboard users tab into an invisible menu. Also no focus trap / Escape-close for the mobile menu. Fix: `inert` on the overlay when closed, or conditional render; move focus in on open, trap, restore on close. |
   | `color-contrast` | Serious | All 10 pages | Footer location label `.text-ink-mute/70` at 11px on cream = **3.07:1** (needs 4.5:1). Remove the `/70` opacity. |
   | `heading-order` | Moderate | All 10 pages | Footer column headings are `<h4>` after `<h2>` (skips h3). Use `<h3>` or `<p>`. |
   | `list` / `listitem` | Serious | `/about` | `<Reveal>` renders a `<div>` wrapping `<li>` inside `<ol>` (timeline 4 items + services 4 items) → 2 invalid lists, 8 orphaned list items. Make `Reveal` render `<li>` or place it inside the `<li>`. |

   Manual a11y notes:
   - FAQ collapsed answers remain in the accessibility tree (CSS `grid-rows-[0fr]`, no `hidden`/`aria-hidden`), and buttons have no `aria-controls`/`aria-expanded` target association.
   - No "skip to content" link; keyboard users traverse nav + CTA on every page.
   - Image alt coverage is otherwise good (all content images have descriptive alt; decorative ones sit inside `aria-hidden`).
   - Carousel: correct `role="tablist"/tab/tabpanel`, pauses on hover/focus, respects `prefers-reduced-motion` — good.
   - Forms: labels properly associated; errors use `role="alert"` + `aria-invalid` in the new (undeployed) form — good.

5. **SEO metadata issues**
   - Meta descriptions too long: `/` 235 chars, `/about` 226, `/training` 189, `/services` 175 (target ≤ 160).
   - `robots.txt` contains `Disallow: /_next/` — blocks CSS/JS chunks needed for Google rendering. Remove that line (keep `/api/`).
   - Sitemap missing `/privacy`, `/terms`; `lastmod` uses build time (`new Date()`), not real content modification.
   - Missing structured data: `/careers` has 3 jobs but no `JobPosting`; `/blog` has no `Blog`/`CollectionPage`; blog template has `BlogPosting` once posts exist. Home `LocalBusiness` `areaServed` only `['AE']` though the site targets UAE + India; `About` schema `areaServed` lists AE/IN/SA/GB — inconsistent.
   - Twitter `creator: '@taiqon'` may not match the actual handle (`@Taiqon2970401` on X).
   - Generic Next.js 404 page (no site chrome, no links back, default title). Add `src/app/not-found.tsx`.
   - Titles are all concise (12–57 chars) and unique ✅; one H1 per page ✅; canonicals present ✅.

6. **Security headers & hardening**
   - Response headers on HTML: HSTS ✅ present; **missing** `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`; `X-Powered-By: Next.js` exposed. Configure in `next.config.ts` (`poweredByHeader: false`, `headers()`).
   - Admin login (`/api/admin/login`) has **no rate limiting/lockout** — brute-forceable. Add rate limiting (Vercel WAF/Upstash) and a minimum password strength requirement.
   - Session cookie sets `httpOnly`, `sameSite=lax`, `secure` in prod ✅ — but the token is a deterministic HMAC of `ADMIN_PASSWORD` with no per-session nonce/expiry, so individual sessions cannot be revoked without rotating the password. Prefer signed JWT with `exp`/`jti`.
   - Blog post HTML is stored raw and rendered with `dangerouslySetInnerHTML` (`src/app/blog/[slug]/page.tsx:213`). Sanitise on save or render to prevent stored XSS if admin content/account is ever compromised.
   - Upload route validates MIME + 5 MB limit + auth ✅; uses public Vercel Blob ⚠️ (ensure no sensitive material uploaded).
   - Contact form: Web3Forms key is client-side by design; honeypot included; consider Turnstile if spam appears.

### P2 — Medium / polish

7. **Performance**
   - Measured first load (cache-bypassed): home **1,183 KB** transfer / 1,992 KB decoded / 52 requests / DCL 640 ms / load 919 ms / FCP 500 ms. Other pages ~784–825 KB / 45–51 requests / load 357–955 ms.
   - **466 KB `/icon.png`** (476,936 bytes) is fetched on every page as the app icon — single biggest waste. Resize to a real favicon + 180px apple icon.
   - Service tab images are plain `<img>` JPGs (900×675, no `srcset`, no lazy loading); the first tab downloads 5 images (~244 KB) immediately, and each tab switch loads 5 more. Use `next/image` with `sizes`/`loading="lazy"` for non-front cards, and WebP/AVIF.
   - JS payload ~234–250 KB compressed across 14 chunks; trimmed if unused animation/3D dependencies are code-split.
   - Fonts: 5 preloaded WOFF2 (~105 KB) — acceptable.
   - 35 service images total 1.87 MB; several (`saas-*`, `web-*`) overlap in purpose — consider consolidating.
   - No analytics/tracking scripts at all (matches privacy policy ✅) — but means no traffic/conversion measurement; decide if Vercel Analytics (cookieless) should be added.

8. **Content / consistency**
   - `/about` says "**Four service lines. One team.**" and lists only Software, Cyber, Digital Marketing, Training — omits AI Engineering and Cloud & Data, while home shows 6 capabilities. Update heading/list or clarify grouping.
   - `/about` training description mentions only "AI-powered Digital Marketing programme" while `/training` lists 6 programmes across 4 areas.
   - Privacy policy (local branch) correctly discloses Web3Forms and updated cookie language — **live version is stale** (says contact form opens email app, no Web3Forms disclosure). Redeploy fixes this.
   - `© 2027` is correct for today's date (dynamic year in code).
   - Phone/email/addresses consistent across nav/footer/contact ✓.

9. **Admin / functional**
   - `/admin` → login works, noindex, API returns 401 unauthenticated ✅.
   - Upload returns 503 with clear message when `BLOB_READ_WRITE_TOKEN` is missing ✅ (documented).
   - Admin blog requires DB; if production DB is down, admin likely errors (not tested with credentials).
   - No custom 404, no loading/error boundaries (except blog Suspense skeleton).

---

## 4. Section-by-section exploration notes

**Home `/`** — 10 hydrated sections: dark hero with skyline image and dual CTAs → "What we do" with 6 interactive tabs (Digital Marketing default, each with 5-image deck, dots, arrows, auto-advance every 6 s) → "How we work" 5 stages × 3 deliverables → 4 operating principles → Insights (empty state) → CTA band → footer. Tabs, carousel, scroll progress and mobile menu all function. Issues: icon weight, 5 undeferred images, footer contrast/heading, mobile menu focusability.

**Services `/services`** — Hero + 5 deep-dive service sections with anchors (`#software-development`, `#cybersecurity`, `#digital-growth`, `#ai-engineering`, `#cloud-data`), each with deliverables, stack and CTA; "Three ways to work with us" (3 engagement models); 5-step process; CTA. 5/5 anchor links resolve. JSON-LD ItemList + BreadcrumbList. Meta description 175 chars.

**Training `/training`** — Hero, audience segments (4), programme area tabs/list (4 areas / 6 programmes) linking to Taiqon Academy with UTM, private-cohort section, CTA. All academy links 200. No Course schema.

**About `/about`** — Hero, story timeline (4), service lines (4 — inconsistent with 6), principles (4), process (5), why-us (4), two hubs, CTA. axe list/listitem violations. Description 226 chars.

**Insights `/blog`** — Hero, category filter (All + 3 categories), empty state "No articles published yet", CTA. 0 posts in prod. Filters work but all show empty state. No JSON-LD.

**Contact `/contact`** — Direct channels (email, 2 phones, WhatsApp), offices, "what happens next" (3 steps), enquiry form with 6 fields (name*, email*, company, service, budget, message*) and native validation; live handler uses `mailto:`. All contact links correct. New branch version adds phone, custom validation, Web3Forms, error/success states, honeypot.

**Careers `/careers`** — 3 roles with requirements/responsibilities and `mailto:` apply links, 4-step hiring process, CTA. No JobPosting schema.

**FAQ `/faq`** — 10 questions in 3 categories, first open by default, accordion toggles with `aria-expanded`. Collapsed answers still exposed to AT; no `aria-controls`.

**Privacy / Terms** — Static legal pages with consistent legal layout, last updated 4 Mar 2026. Live privacy text is stale vs repo; not in sitemap.

**Admin** — `/admin` redirects to `/admin/login`; login page noindex; API protected. No rate limiting.

**Redirects / 404** — `/register` 307 → `/training`; `/admin` 307 → `/admin/login`; trailing slash 308; HTTP→HTTPS 308; random 404 generic; blog missing slug 500.

---

## 5. Recommended fix order

1. Point all site URLs at the actual production domain (or launch on `taiqontech.com` + retire old site); fix `og-image.jpg` at that host; noindex preview.
2. Fix blog error handling (`notFound()` + try/catch), restore production DB/seed, populate content or replace empty state.
3. Merge/redeploy `ram` with `NEXT_PUBLIC_WEB3FORMS_KEY` configured; confirm contact form delivery end-to-end.
4. Accessibility: `inert`/conditional mobile menu + focus trap/Esc, footer contrast, footer h3, Reveal `<li>`, FAQ hidden answers/aria-controls.
5. Add security headers + disable `x-powered-by`; rate-limit admin login; sanitise blog HTML.
6. Shrink favicon from 466 KB; lazy-load/optimise service photos; consider `next/image`.
7. SEO polish: trim 4 meta descriptions, remove `Disallow: /_next/`, add privacy/terms to sitemap, real lastmod, JobPosting schema, custom 404, 308 for `/register`, fix About service count.
