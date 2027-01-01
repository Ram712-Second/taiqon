# TAIQON Website Audit & Count Test

- **Site audited:** https://taiqon.vercel.app
- **Generated:** 2027-01-01T07:13:02.184Z
- **Result:** 59 PASS · 44 WARN · 5 FAIL

> Re-run with `node scripts/site-audit.mjs` or `npm run audit`. Set `AUDIT_URL` to test another environment.

## Page counts

| Route | Status | H1 | H2 | H3 | Sections | Words | Links (int/ext) | Images (no alt) | JSON-LD |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `/` | 200 | 1 | 9 | 5 | 11 | 836 | 51/9 | 11 (5) | Organization, LocalBusiness, WebSite |
| `/services` | 200 | 1 | 8 | 8 | 10 | 1224 | 61/9 | 2 (1) | ItemList, BreadcrumbList |
| `/training` | 200 | 1 | 3 | 4 | 5 | 677 | 48/16 | 2 (1) | EducationalOrganization, BreadcrumbList |
| `/about` | 200 | 1 | 7 | 23 | 8 | 1120 | 51/11 | 3 (2) | AboutPage, BreadcrumbList |
| `/blog` | 200 | 1 | 0 | 0 | 3 | 249 | 50/8 | 1 (0) | — |
| `/contact` | 200 | 1 | 1 | 0 | 2 | 384 | 45/12 | 1 (0) | ContactPage, BreadcrumbList |
| `/careers` | 200 | 1 | 3 | 7 | 4 | 645 | 46/12 | 2 (1) | — |
| `/faq` | 200 | 1 | 1 | 0 | 2 | 509 | 46/9 | 1 (0) | FAQPage |
| `/privacy` | 200 | 1 | 11 | 2 | 13 | 697 | 45/8 | 1 (0) | — |
| `/terms` | 200 | 1 | 8 | 0 | 10 | 462 | 45/8 | 1 (0) | — |

## Route / status checks

| Route | Expected | Actual | Redirect | Result |
|---|---:|---:|---|---|
| `/` | 200 | 200 | — | PASS |
| `/services` | 200 | 200 | — | PASS |
| `/training` | 200 | 200 | — | PASS |
| `/about` | 200 | 200 | — | PASS |
| `/blog` | 200 | 200 | — | PASS |
| `/contact` | 200 | 200 | — | PASS |
| `/careers` | 200 | 200 | — | PASS |
| `/faq` | 200 | 200 | — | PASS |
| `/privacy` | 200 | 200 | — | PASS |
| `/terms` | 200 | 200 | — | PASS |
| `/register` | 307 | 307 | /training | WARN (temporary redirect) |
| `/admin` | 307 | 307 | /admin/login | PASS |
| `/admin/login` | 200 | 200 | — | PASS |
| `/this-route-should-not-exist-audit` | 404 | 404 | — | PASS |
| `/blog/this-post-should-not-exist-audit` | 404 | 500 | — | FAIL |

## Findings by area

### Page /

All 1 check(s) passed.

### Page /services

All 1 check(s) passed.

### Page /training

All 1 check(s) passed.

### Page /about

All 1 check(s) passed.

### Page /blog

All 1 check(s) passed.

### Page /contact

All 1 check(s) passed.

### Page /careers

All 1 check(s) passed.

### Page /faq

All 1 check(s) passed.

### Page /privacy

All 1 check(s) passed.

### Page /terms

All 1 check(s) passed.

### Page /register

- **WARN** — Redirects to /training with HTTP 307: Use 308 for a permanent redirect

### Page /admin

All 1 check(s) passed.

### Page /admin/login

All 1 check(s) passed.

### Page /this-route-should-not-exist-audit

All 1 check(s) passed.

### Page /blog/this-post-should-not-exist-audit

- **FAIL** — Returns HTTP 500 instead of 404: Unknown route resolves to a server error

### SEO /

- **WARN** — Meta description is 235 chars (>160): Will be truncated in search results
- **WARN** — Canonical points to another host (taiqontech.com): https://taiqontech.com
- **WARN** — Heading levels skip a level: h2 → h4
- 2 check(s) passed.

### SEO /services

- **WARN** — Meta description is 175 chars (>160): Will be truncated in search results
- **WARN** — Canonical points to another host (taiqontech.com): https://taiqontech.com/services
- **WARN** — Heading levels skip a level: h2 → h4
- 2 check(s) passed.

### SEO /training

- **WARN** — Meta description is 189 chars (>160): Will be truncated in search results
- **WARN** — Canonical points to another host (taiqontech.com): https://taiqontech.com/training
- **WARN** — Heading levels skip a level: h2 → h4
- 2 check(s) passed.

### SEO /about

- **WARN** — Meta description is 226 chars (>160): Will be truncated in search results
- **WARN** — Canonical points to another host (taiqontech.com): https://taiqontech.com/about
- **WARN** — Heading levels skip a level: h2 → h4
- 2 check(s) passed.

### SEO /blog

- **WARN** — Canonical points to another host (taiqontech.com): https://taiqontech.com/blog
- **WARN** — Heading levels skip a level: h1 → h4
- 3 check(s) passed.

### SEO /contact

- **WARN** — Canonical points to another host (taiqontech.com): https://taiqontech.com/contact
- **WARN** — Heading levels skip a level: h2 → h4
- 3 check(s) passed.

### SEO /careers

- **WARN** — Canonical points to another host (taiqontech.com): https://taiqontech.com/careers
- **WARN** — Heading levels skip a level: h2 → h4
- 3 check(s) passed.

### SEO /faq

- **WARN** — Canonical points to another host (taiqontech.com): https://taiqontech.com/faq
- **WARN** — Heading levels skip a level: h2 → h4
- 3 check(s) passed.

### SEO /privacy

- **WARN** — Canonical points to another host (taiqontech.com): https://taiqontech.com/privacy
- **WARN** — Heading levels skip a level: h2 → h4
- 3 check(s) passed.

### SEO /terms

- **WARN** — Canonical points to another host (taiqontech.com): https://taiqontech.com/terms
- **WARN** — Heading levels skip a level: h2 → h4
- 3 check(s) passed.

### Images /

- **WARN** — 5 of 11 images have empty/missing alt: /_next/image?url=%2Fdubai-skyline.webp&w=3840&q=75, /hero-stack-poster-2.webp, /hero-stack-poster-2.webp, /_next/image?url=%2Fdubai-skyline.webp&w=3840&q=75, /_

### Images /services

- **WARN** — 1 of 2 images have empty/missing alt: /_next/image?url=%2Fdubai-skyline.webp&w=3840&q=75

### Images /training

- **WARN** — 1 of 2 images have empty/missing alt: /_next/image?url=%2Fdubai-skyline.webp&w=3840&q=75

### Images /about

- **WARN** — 2 of 3 images have empty/missing alt: /_next/image?url=%2Fdubai-skyline.webp&w=3840&q=75, /_next/image?url=%2Fdubai-skyline.webp&w=3840&q=75

### Images /blog

All 1 check(s) passed.

### Images /contact

All 1 check(s) passed.

### Images /careers

- **WARN** — 1 of 2 images have empty/missing alt: /_next/image?url=%2Fdubai-skyline.webp&w=3840&q=75

### Images /faq

All 1 check(s) passed.

### Images /privacy

All 1 check(s) passed.

### Images /terms

All 1 check(s) passed.

### Links

All 8 check(s) passed.

### Robots

- **FAIL** — Sitemap host does not match site host: declares https://taiqontech.com/sitemap.xml
- **WARN** — Disallow: /_next/ blocks CSS/JS needed for rendering: Googlebot needs /_next/static to render pages

### Sitemap

- **FAIL** — All 8 URLs point to another host: https://taiqontech.com
- **WARN** — /privacy is not in the sitemap: Minor — legal pages are still indexable
- **WARN** — /terms is not in the sitemap: Minor — legal pages are still indexable
- 1 check(s) passed.

### RSS

- **WARN** — RSS feed is valid but has 0 items: Blog appears empty in production
- **WARN** — RSS channel link points to another host: https://taiqontech.com/blog

### Content

- **WARN** — Blog has no published articles: Empty state shown — check DATABASE_URL / seed in the deployment

### Contact form

- **WARN** — Submission uses a mailto: link (opens visitor’s email client): No server-side delivery — fails for webmail-only visitors; newer Web3Forms version exists on branch but is not deployed
- 2 check(s) passed.

### Domain

- **FAIL** — Canonical/OG/sitemap host is taiqontech.com, but site is served from taiqon.vercel.app: Search engines and social previews resolve to the other host

### Social

- **FAIL** — og:image is broken (404): https://taiqontech.com/og-image.jpg

### Headers

- **WARN** — Missing content-security-policy: Add via next.config headers()
- **WARN** — Missing x-content-type-options: Add via next.config headers()
- **WARN** — Missing x-frame-options: Add via next.config headers()
- **WARN** — Missing referrer-policy: Add via next.config headers()
- **WARN** — Missing permissions-policy: Add via next.config headers()
- **WARN** — x-powered-by exposes Next.js: Disable poweredByHeader
- 1 check(s) passed.

### Privacy

All 1 check(s) passed.

### Performance

- **WARN** — Favicon/app icon is 466 KB (loaded on every page): /icon.png should be a small favicon + a separate touch icon

### Admin

All 2 check(s) passed.

## All checks

| Status | Area | Check | Detail |
|---|---|---|---|
| PASS | Page / | Returns HTTP 200 | Home |
| PASS | Page /services | Returns HTTP 200 | Services |
| PASS | Page /training | Returns HTTP 200 | Training |
| PASS | Page /about | Returns HTTP 200 | About |
| PASS | Page /blog | Returns HTTP 200 | Insights |
| PASS | Page /contact | Returns HTTP 200 | Contact |
| PASS | Page /careers | Returns HTTP 200 | Careers |
| PASS | Page /faq | Returns HTTP 200 | FAQ |
| PASS | Page /privacy | Returns HTTP 200 | Privacy Policy |
| PASS | Page /terms | Returns HTTP 200 | Terms of Service |
| WARN | Page /register | Redirects to /training with HTTP 307 | Use 308 for a permanent redirect |
| PASS | Page /admin | Admin is protected and redirects to login | 307 → /admin/login |
| PASS | Page /admin/login | Returns HTTP 200 | Admin login |
| PASS | Page /this-route-should-not-exist-audit | Returns HTTP 404 | 404 test |
| FAIL | Page /blog/this-post-should-not-exist-audit | Returns HTTP 500 instead of 404 | Unknown route resolves to a server error |
| PASS | SEO / | Title present (53 chars) | TAIQON — Software, Security & Digital Growth in Dubai |
| WARN | SEO / | Meta description is 235 chars (>160) | Will be truncated in search results |
| WARN | SEO / | Canonical points to another host (taiqontech.com) | https://taiqontech.com |
| PASS | SEO / | Exactly one H1 | Software, security and growth built for your business. |
| WARN | SEO / | Heading levels skip a level | h2 → h4 |
| PASS | SEO /services | Title present (17 chars) | Services \| TAIQON |
| WARN | SEO /services | Meta description is 175 chars (>160) | Will be truncated in search results |
| WARN | SEO /services | Canonical points to another host (taiqontech.com) | https://taiqontech.com/services |
| PASS | SEO /services | Exactly one H1 | Engineering that holds up in production. |
| WARN | SEO /services | Heading levels skip a level | h2 → h4 |
| PASS | SEO /training | Title present (34 chars) | Taiqon Academy — Training \| TAIQON |
| WARN | SEO /training | Meta description is 189 chars (>160) | Will be truncated in search results |
| WARN | SEO /training | Canonical points to another host (taiqontech.com) | https://taiqontech.com/training |
| PASS | SEO /training | Exactly one H1 | Practical skills. Built for the AI era. |
| WARN | SEO /training | Heading levels skip a level | h2 → h4 |
| PASS | SEO /about | Title present (14 chars) | About \| TAIQON |
| WARN | SEO /about | Meta description is 226 chars (>160) | Will be truncated in search results |
| WARN | SEO /about | Canonical points to another host (taiqontech.com) | https://taiqontech.com/about |
| PASS | SEO /about | Exactly one H1 | Build it. Grow it. Secure it. Teach it. |
| WARN | SEO /about | Heading levels skip a level | h2 → h4 |
| PASS | SEO /blog | Title present (17 chars) | Insights \| TAIQON |
| PASS | SEO /blog | Meta description present (115 chars) |  |
| WARN | SEO /blog | Canonical points to another host (taiqontech.com) | https://taiqontech.com/blog |
| PASS | SEO /blog | Exactly one H1 | Notes from the engineering floor. |
| WARN | SEO /blog | Heading levels skip a level | h1 → h4 |
| PASS | SEO /contact | Title present (16 chars) | Contact \| TAIQON |
| PASS | SEO /contact | Meta description present (146 chars) |  |
| WARN | SEO /contact | Canonical points to another host (taiqontech.com) | https://taiqontech.com/contact |
| PASS | SEO /contact | Exactly one H1 | Tell us what you are building. |
| WARN | SEO /contact | Heading levels skip a level | h2 → h4 |
| PASS | SEO /careers | Title present (16 chars) | Careers \| TAIQON |
| PASS | SEO /careers | Meta description present (100 chars) |  |
| WARN | SEO /careers | Canonical points to another host (taiqontech.com) | https://taiqontech.com/careers |
| PASS | SEO /careers | Exactly one H1 | Build software that ships. |
| WARN | SEO /careers | Heading levels skip a level | h2 → h4 |
| PASS | SEO /faq | Title present (12 chars) | FAQ \| TAIQON |
| PASS | SEO /faq | Meta description present (113 chars) |  |
| WARN | SEO /faq | Canonical points to another host (taiqontech.com) | https://taiqontech.com/faq |
| PASS | SEO /faq | Exactly one H1 | Questions, answered plainly. |
| WARN | SEO /faq | Heading levels skip a level | h2 → h4 |
| PASS | SEO /privacy | Title present (23 chars) | Privacy Policy \| TAIQON |
| PASS | SEO /privacy | Meta description present (123 chars) |  |
| WARN | SEO /privacy | Canonical points to another host (taiqontech.com) | https://taiqontech.com/privacy |
| PASS | SEO /privacy | Exactly one H1 | Privacy Policy |
| WARN | SEO /privacy | Heading levels skip a level | h2 → h4 |
| PASS | SEO /terms | Title present (25 chars) | Terms of Service \| TAIQON |
| PASS | SEO /terms | Meta description present (145 chars) |  |
| WARN | SEO /terms | Canonical points to another host (taiqontech.com) | https://taiqontech.com/terms |
| PASS | SEO /terms | Exactly one H1 | Terms of Service |
| WARN | SEO /terms | Heading levels skip a level | h2 → h4 |
| WARN | Images / | 5 of 11 images have empty/missing alt | /_next/image?url=%2Fdubai-skyline.webp&w=3840&q=75, /hero-stack-poster-2.webp, /hero-stack-poster-2.webp, /_next/image?url=%2Fdubai-skyline.webp&w=3840&q=75, /_ |
| WARN | Images /services | 1 of 2 images have empty/missing alt | /_next/image?url=%2Fdubai-skyline.webp&w=3840&q=75 |
| WARN | Images /training | 1 of 2 images have empty/missing alt | /_next/image?url=%2Fdubai-skyline.webp&w=3840&q=75 |
| WARN | Images /about | 2 of 3 images have empty/missing alt | /_next/image?url=%2Fdubai-skyline.webp&w=3840&q=75, /_next/image?url=%2Fdubai-skyline.webp&w=3840&q=75 |
| PASS | Images /blog | All 1 images have alt text |  |
| PASS | Images /contact | All 1 images have alt text |  |
| WARN | Images /careers | 1 of 2 images have empty/missing alt | /_next/image?url=%2Fdubai-skyline.webp&w=3840&q=75 |
| PASS | Images /faq | All 1 images have alt text |  |
| PASS | Images /privacy | All 1 images have alt text |  |
| PASS | Images /terms | All 1 images have alt text |  |
| PASS | Links | All 21 unique internal links resolve |  |
| PASS | Links | External link OK (200) | https://taiqonacademy.com/ |
| PASS | Links | External link OK (200) | https://www.linkedin.com/company/taiqon-technologies-pvt-ltd/ |
| PASS | Links | External link redirects (200) | https://twitter.com/Taiqon2970401 → https://x.com/Taiqon2970401 |
| PASS | Links | External link OK (200) | https://www.instagram.com/taiqontech/ |
| PASS | Links | External link redirects (200) | https://www.facebook.com/profile.php?id=61589397355865 → https://www.facebook.com/people/Taiqon/61589397355865/ |
| PASS | Links | External link OK (200) | https://taiqonacademy.com/?utm_source=taiqontech&utm_medium=training |
| PASS | Links | External link redirects (200) | https://wa.me/971567617499 → https://api.whatsapp.com/send/?phone=971567617499&text&type=phone_number&app_absent=0 |
| FAIL | Robots | Sitemap host does not match site host | declares https://taiqontech.com/sitemap.xml |
| WARN | Robots | Disallow: /_next/ blocks CSS/JS needed for rendering | Googlebot needs /_next/static to render pages |
| PASS | Sitemap | Sitemap reachable with 8 URLs |  |
| FAIL | Sitemap | All 8 URLs point to another host | https://taiqontech.com |
| WARN | Sitemap | /privacy is not in the sitemap | Minor — legal pages are still indexable |
| WARN | Sitemap | /terms is not in the sitemap | Minor — legal pages are still indexable |
| WARN | RSS | RSS feed is valid but has 0 items | Blog appears empty in production |
| WARN | RSS | RSS channel link points to another host | https://taiqontech.com/blog |
| WARN | Content | Blog has no published articles | Empty state shown — check DATABASE_URL / seed in the deployment |
| PASS | Contact form | Form rendered with 6 fields | name, email, company, service, budget, message |
| PASS | Contact form | 3 required field(s) use native validation | name, email, message |
| WARN | Contact form | Submission uses a mailto: link (opens visitor’s email client) | No server-side delivery — fails for webmail-only visitors; newer Web3Forms version exists on branch but is not deployed |
| FAIL | Domain | Canonical/OG/sitemap host is taiqontech.com, but site is served from taiqon.vercel.app | Search engines and social previews resolve to the other host |
| FAIL | Social | og:image is broken (404) | https://taiqontech.com/og-image.jpg |
| WARN | Headers | Missing content-security-policy | Add via next.config headers() |
| WARN | Headers | Missing x-content-type-options | Add via next.config headers() |
| WARN | Headers | Missing x-frame-options | Add via next.config headers() |
| WARN | Headers | Missing referrer-policy | Add via next.config headers() |
| WARN | Headers | Missing permissions-policy | Add via next.config headers() |
| PASS | Headers | strict-transport-security present | max-age=63072000; includeSubDomains; preload |
| WARN | Headers | x-powered-by exposes Next.js | Disable poweredByHeader |
| PASS | Privacy | No third-party scripts on the home page (matches privacy policy) |  |
| WARN | Performance | Favicon/app icon is 466 KB (loaded on every page) | /icon.png should be a small favicon + a separate touch icon |
| PASS | Admin | Admin login is noindex, nofollow |  |
| PASS | Admin | Admin posts API rejects unauthenticated requests (401) |  |

## External links

| URL | Status | Final URL |
|---|---:|---|
| https://taiqonacademy.com/ | 200 | https://taiqonacademy.com/ |
| https://www.linkedin.com/company/taiqon-technologies-pvt-ltd/ | 200 | https://www.linkedin.com/company/taiqon-technologies-pvt-ltd/ |
| https://twitter.com/Taiqon2970401 | 200 | https://x.com/Taiqon2970401 |
| https://www.instagram.com/taiqontech/ | 200 | https://www.instagram.com/taiqontech/ |
| https://www.facebook.com/profile.php?id=61589397355865 | 200 | https://www.facebook.com/people/Taiqon/61589397355865/ |
| https://taiqonacademy.com/?utm_source=taiqontech&utm_medium=training | 200 | https://taiqonacademy.com/?utm_source=taiqontech&utm_medium=training |
| https://wa.me/971567617499 | 200 | https://api.whatsapp.com/send/?phone=971567617499&text&type=phone_number&app_absent=0 |

## Sitemap URLs

- https://taiqontech.com
- https://taiqontech.com/services
- https://taiqontech.com/training
- https://taiqontech.com/about
- https://taiqontech.com/contact
- https://taiqontech.com/blog
- https://taiqontech.com/careers
- https://taiqontech.com/faq
