# TAIQON website content review — draft

Date: January 1, 2027 · Branch: durga · Status: DRAFT — not applied to website files.

## What this is

Page-by-page review of the public site copy. For each section: the current text, then a suggested rewrite.

Rules followed:

- Simple, clear English for business owners. Short sentences. No jargon.
- Every suggestion says what TAIQON does, what problem it solves, or what to do next.
- Layout is untouched. Suggested text matches current text length (roughly ±20%), and lists keep the same number of items.
- Only facts already published on the site. Nothing invented — no numbers, clients, results, certifications or promises. Anything doubtful is marked **[CONFIRM]**.
- Privacy and Terms pages are excluded (lawyer review needed).

Shared strings live in `src/content/site.ts` and appear on several pages (noted per item) — changing them once updates every page that uses them.

---

## 1. Home

### 1.0 Meta — search result snippet (`src/app/page.tsx`)

**Current**
> Title: TAIQON — Software, Security & Digital Growth in Dubai
> Description: TAIQON is an engineering company in Dubai and Thiruvananthapuram, Kerala. We build AI-powered digital marketing, web and mobile apps, cybersecurity including VAPT, AI systems and cloud platforms, and train teams through Taiqon Academy.

**Suggested**
> Title: TAIQON — Software, Security & Growth in Dubai (keep)
> Description: TAIQON builds websites, apps and AI systems, tests security, runs digital marketing and trains teams. Offices in Dubai, UAE and Thiruvananthapuram, Kerala.

Note: current description is 236 characters; search engines cut around 155–160. Suggested is 158 and lists services in plain words.

### 1.1 Hero (`src/components/ui/parallax-scrolling.tsx`)

**Current — eyebrow**
> TAIQON — Engineering Studio · Dubai & Kerala

**Suggested**
> TAIQON — Technology Partner · Dubai & Kerala

Note: "Engineering Studio" sounds like a design agency. Other pages say "engineering company"; "Technology Partner" is plain and consistent.

**Current — H1**
> Software, security
> and growth
> built for your business.

**Suggested**
> No change. Already short, plain and business-focused.

**Current — paragraph**
> We design, build and run AI-powered digital marketing, websites, web and mobile apps, cybersecurity including VAPT, AI systems and cloud platforms — and train the teams who operate them through Taiqon Academy.

**Suggested**
> We build websites, web and mobile apps, AI systems and cloud platforms. We test your security, run your digital marketing, and train your team to run it all — through Taiqon Academy.

Note: one long list becomes four short sentences. "VAPT" is dropped here and explained where it matters (Services, section 2.3).

**Current — buttons**
> Start a project · Explore what we do

**Suggested**
> No change. Clear next steps.

**Current — facts rail**
> Software development · Cybersecurity · Digital marketing · Training · Taiqon Academy

**Suggested**
> No change.

### 1.2 Section 01 — What we do (`src/components/home/ServicesTabs.tsx`)

**Current — heading**
> We build software and AI systems that work in the real world.

**Suggested**
> No change. Says what we do and why it matters.

**Current — paragraph**
> TAIQON is an engineering company in Dubai and Thiruvananthapuram, Kerala. We design, build and run software, AI-powered digital marketing, cybersecurity including VAPT and cloud platforms — and train the teams who operate them through Taiqon Academy.

**Suggested**
> TAIQON is a technology company in Dubai and Thiruvananthapuram, Kerala. We build software and AI systems, test security, run digital marketing, manage cloud platforms — and train your team through Taiqon Academy.

**Current — location line**
> Dubai · Thiruvananthapuram · Remote

**Suggested**
> No change.

#### Tab: Digital Marketing

**Current — text**
> Growth that connects to the product. We fix the technical foundation, use AI to speed up content and campaign workflows, run measured acquisition experiments and report on pipeline rather than vanity metrics.

**Suggested**
> Marketing that reports on real business results. We fix the technical basics, use AI to speed up content and campaigns, and test what we do — so you see leads and sales, not vanity numbers.

**Current — points**
> Technical SEO audits and implementation · AI-assisted content and campaign workflows · Analytics, attribution and conversion tracking

**Suggested**
> Technical SEO audits and fixes · AI-assisted content and campaigns · Analytics that show what brings customers in

#### Tab: Software Development

**Current — text**
> Websites, web and mobile apps, SaaS platforms and internal tools. From a validated prototype to production, we own the full build: architecture, interface, APIs, testing, deployment and handover.

**Suggested**
> Websites, web and mobile apps, SaaS platforms and internal tools. We handle the whole build — planning, design, code, testing, launch and handover — so your team can run it without us.

**Current — points**
> Web applications, dashboards and customer portals · Mobile apps for iOS and Android · SaaS platforms, internal tools and integrations · Code you own, with documentation your team can use

**Suggested**
> Web applications, dashboards and customer portals · Mobile apps for iOS and Android · SaaS platforms, internal tools and integrations · Code you own, with documentation your team can use (keep — the ownership line is the strongest one on the page)

#### Tab: Cybersecurity

**Current — text**
> We test web applications and infrastructure the way attackers do: a scoped vulnerability assessment, hands-on penetration testing and a web application security review — with findings ranked by real risk and a remediation report your engineers can act on.

**Suggested**
> We test your website and systems the way real attackers do: a planned vulnerability assessment, hands-on penetration testing (VAPT) and a web application review. You get risks ranked by importance and a report your engineers can act on.

**Current — points**
> Vulnerability assessment · Penetration testing · Web application security

**Suggested**
> Vulnerability assessment — find the weak spots · Penetration testing — a controlled attack test · Web application security — websites and apps

#### Tab: AI Engineering

**Current — text**
> We build AI systems that give dependable answers: assistants that use your own data, automation of repetitive tasks, and accuracy testing before launch.

**Suggested**
> We build AI assistants and automation you can trust. They answer using your own data, take over repetitive tasks, and are tested for accuracy before launch.

**Current — points**
> LLM applications and internal copilots · Workflow automation and task-specific agents · Evaluation harnesses, guardrails and monitoring

**Suggested**
> AI assistants and internal copilots · Automation for repetitive work · Accuracy testing, guardrails and monitoring

#### Tab: Cloud & Data

**Current — text**
> We set up and run the technology behind your product: a secure cloud setup, automated infrastructure, data pipelines that feed your reports, and release pipelines that ship updates safely.

**Suggested**
> We set up and run the technology behind your product: secure cloud hosting, automated systems, data that feeds your reports, and safe, regular updates.

**Current — points**
> Cloud architecture and secure starting environments · Infrastructure as code and environment automation · Security reviews and cloud cost optimisation

**Suggested**
> Cloud setup, secure from day one · Automated infrastructure and environments · Security reviews and cloud cost control

#### Tab: Training

**Current — text**
> Through Taiqon Academy: practical, portfolio-focused programmes in software, digital marketing, artificial intelligence and entrepreneurship — online and offline, plus private cohorts for teams and institutions.

**Suggested**
> Through Taiqon Academy: hands-on programmes in software, digital marketing, AI and entrepreneurship. Learn online or on-site, build a portfolio, or book a private cohort for your team.

**Current — points**
> Software — Vibe Coding and Software Development · Digital Marketing · AI for Everyone · Practical AI · AI for Engineers · Entrepreneurship · private cohorts for teams and institutions

**Suggested**
> No change — programme names are proper nouns; keep as is.

### 1.3 Section 02 — How we work (`src/components/home/StoryProcess.tsx`, strings in `site.ts` → `processSteps`)

**Current — big headlines (5 steps)**
> Start with the problem. · Design the whole system. · Ship working software. · Launch with confidence. · Keep it running.

**Suggested**
> No change. Short and plain already.

**Current — step summaries**
> 01 Discovery: We map the problem, constraints and what success actually looks like.
> 02 Architecture: We choose the stack, draw the system and agree the delivery plan before writing code.
> 03 Build: Short sprints with working software at every review. No black-box development.
> 04 Launch: We ship with monitoring, runbooks and a rollback path already in place.
> 05 Operate: After go-live we stay accountable for reliability, improvements and handover.

**Suggested**
> 01 Discovery: We listen first, then agree the problem, the limits and what success looks like.
> 02 Architecture: We pick the tools, design the system and agree the plan before writing code.
> 03 Build: Short sprints, working software at every review. Nothing hidden.
> 04 Launch: We launch with monitoring in place and a safe way back if anything goes wrong.
> 05 Operate: After launch we stay responsible for reliability, improvements and handover.

**Current — step deliverables**
> 01: Stakeholder interviews · Technical audit · Scope and risk register
> 02: System blueprint · Data model · Delivery roadmap
> 03: Sprint demos · Automated tests · Staging environment
> 04: CI/CD pipeline · Observability dashboards · Launch checklist
> 05: Reliability targets and incident response guides · Monthly improvement plan · Team handover

**Suggested**
> 01: Conversations with your team · Technical audit · Clear scope and risks
> 02: System design · Data plan · Delivery roadmap
> 03: Sprint demos · Automated tests · Test environment
> 04: Release pipeline · Monitoring dashboards · Launch checklist
> 05: Reliability targets and response guides · Monthly improvement plan · Team handover

Note: `processSteps` is shared — the same text also appears in Services section 2.7 and About section 3.4. One change updates all three.

### 1.4 Section 03 — Operating principles (`src/components/home/Principles.tsx`, strings in `site.ts` → `principles`)

**Current — heading**
> How we hold ourselves to the work.

**Suggested**
> No change.

**Current — intro**
> These are not values on a wall. They are the commitments we make at kickoff and are held to at every review.

**Suggested**
> These are not words on a wall. They are promises we make at the start and keep at every review.

**Current — items**
> 01 Senior engineers on the work — The people in your kickoff call are the people writing the code. No handover to a junior bench after signing.
> 02 Production-grade from day one — Environments, tests, access control and monitoring are part of the build, not a phase bolted on before launch.
> 03 You own everything — Repositories, infrastructure, documentation and credentials sit in your accounts from the start of the engagement.
> 04 Evidence over opinion — Architecture decisions are written down. Experiments have a metric. AI features have an evaluation set before release.

**Suggested**
> 01 Senior engineers on the work — The people you meet at the start are the people who do the work. Nothing is passed to juniors after you sign.
> 02 Built properly from day one — Testing, security and monitoring are part of the build from the start — not bolted on before launch.
> 03 You own everything — Your code, systems, documents and logins sit in your accounts from day one. Nothing locks you to us.
> 04 Proof, not opinions — Decisions are written down. Marketing tests have a number to beat. AI features are tested before release.

Note: "Nothing locks you to us" is already used on the About page, so the claim is consistent. `principles` is shared with the About page (section 3.3).

### 1.5 Section 04 — Insights (`src/components/home/InsightsSection.tsx`)

**Current — heading**
> Notes from the engineering floor.

**Suggested**
> No change.

**Current — intro**
> Practical writing on AI systems, product engineering and technology training. No trend reports, just what we learn building and operating software.

**Suggested**
> Practical articles on AI, software and training. No trend reports — just what we learn building and running software.

**Current — empty state (no posts yet)**
> New articles are being prepared. In the meantime, explore our services or get in touch.

**Suggested**
> No change.

### 1.6 CTA band (`src/components/CtaBand.tsx`)

**Current — labels**
> Next step · From blueprint to production

**Suggested**
> Next step · From first call to launch

**Current — heading**
> Let's build something that runs.

**Suggested**
> No change.

**Current — paragraph**
> Tell us what you are trying to build or fix. We reply within 8 working hours with clear next steps.

**Suggested**
> No change. Already plain, and states the next step.

**Current — buttons and footer line**
> Start a project · info@taiqontech.com · Dubai · Thiruvananthapuram, Kerala · Remote

**Suggested**
> No change.

---

## 2. Services

### 2.0 Meta (`src/app/services/page.tsx`)

**Current**
> Title: Services
> Description: AI-powered digital marketing, software development, cybersecurity including VAPT, AI engineering, cloud and data platforms from TAIQON in Dubai and Thiruvananthapuram, Kerala.

**Suggested**
> Title: Services (keep)
> Description: Software development, cybersecurity (VAPT), digital marketing, AI engineering and cloud platforms from TAIQON — Dubai and Thiruvananthapuram, Kerala.

### 2.1 Page hero

**Current — title**
> Engineering that holds up in production.

**Suggested**
> Engineering that holds up after launch.

Note: "production" is developer jargon; "after launch" means the same to a business owner.

**Current — intro**
> We work with organisations that need their marketing and software to actually run: AI-powered growth, web and mobile apps that ship, security tested like a real attack, and platforms their own teams can operate.

**Suggested**
> We work with businesses that need marketing and software that actually work: apps that ship, security tested like a real attack, and platforms your own team can run.

**Current — meta strip**
> Disciplines: Marketing · Web · Security · AI · Cloud · Delivery: Dubai · Thiruvananthapuram · Remote · First step: Discovery sprint · Engagement: Fixed-scope or embedded

**Suggested**
> No change. "Discovery sprint" is explained in section 2.6 below; keep the term here so the two match.

### 2.2 Service index strip

**Current**
> 01 Software Development · 02 Cybersecurity (VAPT) · 03 AI-Powered Digital Marketing · 04 AI Engineering · 05 Cloud & Data Platforms

**Suggested**
> No change (titles are links; see 2.3–2.7 for the words under them).

### 2.3 Section: Cybersecurity (VAPT) (`site.ts` → `capabilities`)

**Current — short**
> Vulnerability assessment, penetration testing and web application security.

**Suggested**
> Vulnerability assessment, penetration testing and web application security (known together as VAPT).

**Current — description**
> We test web applications and infrastructure the way attackers do: a scoped vulnerability assessment, hands-on penetration testing and a web application security review. You get findings ranked by real risk and a remediation report your engineers can act on.

**Suggested**
> We test your website and systems the way real attackers do: a planned vulnerability assessment, hands-on penetration testing and a web application security review. You get findings ranked by real risk, and a report your engineers can act on.

**Current — "How it starts" (same line is used for all services)**
> A fixed-scope discovery sprint, then iterative delivery with review checkpoints

**Suggested — cybersecurity variant**
> A scoped, fixed-price test — then a findings report ranked by risk, with clear fix steps

**[CONFIRM]**: the uniform "discovery sprint first" line may not match how VAPT engagements actually run. If every engagement really does start with a discovery sprint, keep the uniform line and drop this variant.

**Current — "What is included"**
> Vulnerability assessment · Penetration testing · Web application security

**Suggested**
> No change.

### 2.4 Section: Software Development

**Current — short**
> Websites, web and mobile apps, SaaS platforms and internal tools — from architecture to production.

**Suggested**
> Websites, web and mobile apps, SaaS platforms and internal tools — from first plan to launch.

**Current — description**
> From a validated prototype to a multi-tenant platform, we own the full build: architecture, interface, APIs, testing, deployment and handover. You get code you own, documentation your team can use and a release process that does not depend on us.

**Suggested**
> From a first prototype to a full platform, we handle the whole build: planning, design, code, testing, launch and handover. You own the code, get documentation your team can use, and a way to release updates without us.

**Current — "What is included"**
> Websites, web applications and customer portals · Mobile apps for iOS and Android · Product discovery and technical architecture · APIs, integrations and backend services · Design systems and accessible front ends · CI/CD, automated testing and observability

**Suggested**
> Websites, web applications and customer portals · Mobile apps for iOS and Android · Product planning and system design · APIs and integrations with your other tools · Clear, accessible design · Automated testing, safe releases and monitoring

### 2.5 Section: AI-Powered Digital Marketing

**Current — short**
> AI-assisted technical SEO, content and performance marketing that reports on pipeline.

**Suggested**
> SEO, content and paid marketing that reports on real business results.

**Current — description**
> Growth work that connects to the product. We fix the technical foundation, use AI to speed up content and campaign workflows, run measured acquisition experiments and report on pipeline rather than vanity metrics.

**Suggested**
> Marketing tied to real results, not activity. We fix the technical foundation, use AI to speed up content and campaigns, and test what we do. Reports show leads and sales — not vanity numbers.

**Current — "What is included"**
> Technical SEO audits and implementation · AI-assisted content strategy and editorial production · Paid acquisition and landing page experiments · Analytics, attribution and conversion tracking · Brand positioning and launch campaigns

**Suggested**
> Technical SEO audits and fixes · AI-assisted content strategy and production · Paid ads and landing page testing · Analytics that show what brings customers in · Brand positioning and launch campaigns (keep)

### 2.6 Section: AI Engineering

**Current — short**
> AI assistants and task automation, built on your own data and tested before launch.

**Suggested**
> No change. Already plain.

**Current — description**
> We build AI systems that give dependable answers: assistants that use your own data, automation of repetitive tasks, and accuracy testing before launch. Each system is monitored for quality and running cost, with a safe fallback when the AI model is unavailable.

**Suggested**
> We build AI systems you can rely on: assistants that use your own data, automation of repetitive tasks, and accuracy testing before launch. Each system is monitored for quality and running cost, with a safe fallback if the AI is unavailable.

**Current — "What is included"**
> LLM applications and internal copilots · Retrieval-augmented generation over private data · Workflow automation and task-specific agents · Evaluation harnesses, guardrails and monitoring · Model routing, caching and cost controls

**Suggested**
> AI assistants and internal copilots · AI that answers from your own documents · Automation for repetitive workflows · Accuracy testing, guardrails and monitoring · Cost controls for predictable running costs

### 2.7 Section: Cloud & Data Platforms

**Current — short**
> Cloud setup, data pipelines and reporting that scale without surprises.

**Suggested**
> Cloud setup, data pipelines and reporting that grow with you — without surprise costs.

**Current — description**
> We set up and run the technology behind your product: a secure cloud setup, automated infrastructure, data pipelines that feed your reports, and release pipelines that ship updates safely. Because the setup is automated, it can be recreated, audited and improved — with security reviews and clear cloud costs.

**Suggested**
> We set up and run the technology behind your product: secure cloud hosting, automated systems, data pipelines that feed your reports, and updates that ship safely. Because it is automated, it can be rebuilt, audited and improved — with security reviews and clear costs.

**Current — "What is included"**
> Cloud architecture and secure starting environments · Infrastructure as code and environment automation · Data pipelines, warehouses and reporting layers · Containerisation, orchestration and release pipelines · Security reviews and cloud cost optimisation

**Suggested**
> Cloud architecture, set up securely · Automated infrastructure and environments · Data pipelines, storage and reporting · Automated release pipelines for safe updates · Security reviews and cloud cost control

### 2.8 "How it runs in practice" (footer line of each service section)

**Current**
> {short text} Every engagement is led by a senior engineer, runs on regular review checkpoints and ends with documentation and a handover session for your team.

**Suggested**
> {short text} Every engagement is led by a senior engineer, reviewed with you at regular checkpoints, and ends with documentation and a handover session for your team.

Note: the first part of this line reuses each service's `short` string — apply the `short` changes above and this line updates itself.

### 2.9 Engagement models (`site.ts` → `engagements`)

**Current — heading and intro**
> Three ways to work with us.
> Start with a bounded assessment, a full build, or add senior engineers to your existing team. Scope and pricing are agreed before work begins.

**Suggested**
> Three ways to work with us. (keep)
> Start with a short assessment, a full build, or extra senior engineers for your existing team. We agree scope and price before any work begins.

**Current — items**
> A · Discovery sprint · Fixed scope — A fixed-scope assessment: architecture, constraints, risks and a roadmap you can hand to any team. (Technical audit · System blueprint · Costed delivery plan)
> B · Product build · Project-based — A dedicated squad takes the product from blueprint to production with regular demos. (Design and engineering · QA and release pipeline · Team handover)
> C · Embedded team · Ongoing retainer — Engineers join your existing team and take ownership of a workstream, backlog or platform area. (Senior engineers · Shared sprint cadence · Knowledge transfer)

**Suggested**
> A · Discovery sprint · Fixed scope — A fixed-price assessment: the design, the constraints, the risks, and a costed plan you can hand to any team. (keep includes)
> B · Product build · Project-based — A dedicated team takes your product from plan to launch, with regular demos. (keep includes)
> C · Embedded team · Ongoing retainer — Our engineers join your team and take ownership of a workstream or platform area. (keep includes)

### 2.10 Delivery strip

**Current — heading**
> A predictable path to launch.

**Suggested**
> No change.

Step titles and summaries come from `processSteps` — see Home section 1.3 for suggested text. One change updates both pages.

---

## 3. About

### 3.0 Meta (`src/app/about/page.tsx`)

**Current**
> Title: About
> Description: TAIQON is an engineering company in Dubai and Thiruvananthapuram, Kerala. We build software, AI systems and cloud platforms, run AI-powered digital marketing, test security through VAPT, and train teams through Taiqon Academy.

**Suggested**
> Title: About (keep)
> Description: TAIQON is a technology company in Dubai and Thiruvananthapuram, Kerala. We build software, AI systems and cloud platforms, run digital marketing, test security, and train teams through Taiqon Academy.

### 3.1 Page hero

**Current — title**
> Build it. Grow it. Secure it. Teach it.

**Suggested**
> No change.

**Current — intro**
> TAIQON was founded in 2023 to give organisations in the UAE and beyond a delivery partner that writes production code and stays accountable for it. Today we build web and mobile apps, run AI-powered digital marketing, test security through VAPT, and train your team through Taiqon Academy — from hubs in Dubai, UAE and Thiruvananthapuram, Kerala.

**Suggested**
> TAIQON was founded in 2023 to be a technology partner that ships working software and stands behind it. Today we build web and mobile apps, run digital marketing, test security, and train teams through Taiqon Academy — from Dubai, UAE and Thiruvananthapuram, Kerala.

**Current — meta strip**
> Model: Senior engineers, direct · Headquarters: Dubai, UAE · Branch: Thiruvananthapuram, Kerala, India · Focus: Build · Market · Secure · Train

**Suggested**
> No change.

### 3.2 Our story

**Current — heading**
> Built by people who ship software.

**Suggested**
> No change.

**Current — paragraphs**
> We started TAIQON because too many technology projects in the region were long on slide decks and short on working software. Our model is simple: senior engineers, clear scope, visible progress and handover you can verify.
> Today we work across software and AI engineering, cloud and data platforms, technology training and digital growth — with a team spanning Dubai and Thiruvananthapuram, Kerala.

**Suggested**
> We started TAIQON because too many technology projects promised much and delivered little. Our model is simple: senior engineers, clear scope, visible progress, and a handover you can check.
> Today we work across software, AI, cloud, training and marketing — with teams in Dubai and Thiruvananthapuram, Kerala.

**Current — link**
> See open roles

**Suggested**
> No change.

**Current — timeline**
> 2023 — Founded in Dubai: Started as a small product engineering team working with UAE businesses on custom software and early AI adoption.
> 2024 — Training practice launched: Added live cohort programmes and corporate upskilling after repeated requests from clients to train their internal teams.
> 2025 — Production AI systems: Shipped retrieval and evaluation-first AI systems for customer operations teams, alongside multi-region cloud platforms.
> Today — Two delivery hubs: Dubai headquarters with a delivery and training branch in Kerala, serving clients across the UAE.

**Suggested**
> 2023 — Founded in Dubai: Started as a small engineering team building custom software and early AI systems for UAE businesses. **[CONFIRM]**
> 2024 — Training practice launched: We set up Taiqon Academy after clients kept asking us to train their teams. **[CONFIRM]**
> 2025 — Production AI systems: We shipped tested AI systems for customer teams, and cloud platforms serving more than one region. **[CONFIRM]**
> Today — Two delivery hubs: Dubai headquarters, with an engineering and training branch in Kerala, serving clients across the UAE.

Note: years and milestones are already published; [CONFIRM] tags mean "verify these happened this way before republishing" — they are the site's own history claims and cannot be checked from the code.

### 3.3 What we do — flag before copy

The page says "Four service lines. One team." but the list below it names only four of the six capabilities: AI Engineering and Cloud & Data are missing, while the story paragraph above mentions both. Also, item 04 describes Taiqon Academy as only a Digital Marketing programme, but the Training page lists four areas (software, marketing, AI, entrepreneurship).

**Current — heading and intro**
> Four service lines. One team.
> All four are run by the same senior engineers, working to one standard — so nothing is lost between the people who build, market, secure and teach.

**Suggested**
> Four service lines. One team. (keep)
> The same senior engineers run all four — so nothing is lost between the people who build, market, secure and teach.

**Current — items**
> 01 Software Development — Websites, web and mobile apps, SaaS platforms, AI systems and cloud platforms — from architecture to production. You get code you own, documentation your team can use and a release process that does not depend on us.
> 02 Cybersecurity (VAPT) — Vulnerability assessment and penetration testing, done the way attackers work. Findings are ranked by real risk and handed over as a remediation report your engineers can act on.
> 03 AI-Powered Digital Marketing — We fix the technical foundation first, then use AI to speed up content, SEO and campaigns. Reporting is on pipeline and sales, never vanity metrics.
> 04 Taiqon Academy — Training — A practical, portfolio-focused AI-powered Digital Marketing programme — online and offline, with private cohorts for teams, schools and colleges.

**Suggested**
> 01 Software, AI & Cloud — Websites, web and mobile apps, SaaS platforms, AI systems and cloud platforms — from plan to launch. You own the code, get documentation your team can use, and a way to release updates without us. (link stays /services#software-development)
> 02 Cybersecurity (VAPT) — Vulnerability assessment and penetration testing, done the way attackers work. Findings are ranked by real risk, with clear fix steps for your engineers. (link stays /services#cybersecurity)
> 03 AI-Powered Digital Marketing — We fix the technical foundation first, then use AI to speed up content, SEO and campaigns. Reports show leads and sales — never vanity numbers. (link stays /services#digital-growth)
> 04 Taiqon Academy — Training — Practical programmes in software, digital marketing, AI and entrepreneurship — online and on-site, with private cohorts for teams, schools and colleges. (link stays /training)

Note: item 04's new text matches the Training page exactly — it fixes the inconsistency, invents nothing. Retitling item 01 keeps the "four lines" layout while covering the two missing services; alternative is to add two more list items (layout allows it, list rows are self-sizing).

### 3.4 How it works

**Current — heading and intro**
> A predictable path from kickoff to handover.
> Builds run in five steps — agree the problem and the plan, ship in short sprints with working software at every review, launch with monitoring in place, then stay accountable once live. Marketing, security and training engagements follow the same principle: define success first, show work as it happens, hand over something you can verify.

**Suggested**
> A predictable path from kickoff to handover. (keep)
> Builds run in five steps: agree the problem and the plan, ship in short sprints with working software at every review, launch with monitoring in place, then stay responsible once live. Marketing, security and training follow the same rule: define success first, show the work as it happens, and hand over something you can check.

Steps come from `processSteps` — see Home 1.3.

### 3.5 Why TAIQON

**Current — heading and intro**
> Why teams choose us.
> The same commitments whether we are building your product, running your growth, testing your security or training your people.

**Suggested**
> Why teams choose us. (keep)
> The same commitments whether we build your product, run your marketing, test your security or train your people.

**Current — items**
> 01 One team, whole stack — Your product, marketing, security and training come from one accountable partner that sees the full picture — not four vendors who each know a slice of it.
> 02 Senior engineers, direct — The people in your kickoff call are the people doing the work. Nothing is handed to a junior bench after signing.
> 03 You own everything — Code, infrastructure, documentation and credentials sit in your accounts from the start. Nothing locks you to us.
> 04 Evidence you can check — Working software at every sprint review, security findings ranked by real risk, AI features tested against an evaluation set before release.

**Suggested**
> 01 One team for everything — Product, marketing, security and training from one partner who sees the whole picture — not four suppliers who each see a slice.
> 02 Senior engineers, direct — The people you meet at the start do the work. Nothing is passed to juniors after you sign.
> 03 You own everything — Your code, systems, documents and logins sit in your accounts from the start. Nothing locks you to us. (keep)
> 04 Evidence you can check — Working software at every review. Security findings ranked by real risk. AI features tested before release.

### 3.6 Where we work

**Current — heading and intro**
> Two hubs, one delivery standard.
> Client-facing work is led from Dubai. Engineering and training delivery is supported by our Thiruvananthapuram, Kerala branch, giving coverage across UAE and India time zones.

**Suggested**
> Two hubs, one delivery standard. (keep)
> Client work is led from Dubai. Engineering and training are supported by our Kerala branch — so we cover UAE and India time zones.

**Current — Dubai card**
> Headquarters · Dubai, UAE · Client engagement, product discovery and partner delivery for the UAE. · +971 56 761 7499 · GST · GMT+4

**Suggested**
> Headquarters · Dubai, UAE · Client meetings, project planning and delivery for the UAE. · +971 56 761 7499 · Gulf Standard Time · GMT+4

**Current — Kerala card**
> Branch · Thiruvananthapuram, Kerala, India · Engineering, cloud operations and training delivery for clients in the UAE. · Taiqon Technologies Pvt Ltd · 2nd Floor, Ambalamukku · Thiruvananthapuram, Kerala 695003 · +91 97469 12881 · IST · GMT+5:30

**Suggested**
> Branch · Thiruvananthapuram, Kerala, India · Engineering, cloud operations and training delivery. · (address and phone keep) · India Standard Time · GMT+5:30

Note: spelling out GST/IST costs a few characters; both lines grow equally, so the two cards stay the same height.

---

## 4. Training

### 4.0 Meta (`src/app/training/page.tsx`)

**Current**
> Title: Taiqon Academy — Training
> Description: Taiqon Academy is the training arm of TAIQON. Practical programmes in software, digital marketing, artificial intelligence and entrepreneurship — details and enrolment at taiqonacademy.com.

**Suggested**
> Title: Taiqon Academy — Training (keep)
> Description: Taiqon Academy is the training arm of TAIQON. Practical programmes in software, digital marketing, AI and entrepreneurship — enrol at taiqonacademy.com.

### 4.1 Page hero

**Current — title**
> Practical skills. Built for the AI era.

**Suggested**
> No change.

**Current — intro**
> Taiqon Academy is the training arm of TAIQON. Practical programmes in software, digital marketing, artificial intelligence and entrepreneurship — for everyone, whether you're starting out, switching careers, leading a team or building a business. Taught by engineers and practitioners who ship, online and on-site.

**Suggested**
> Taiqon Academy is the training arm of TAIQON. Practical programmes in software, digital marketing, AI and entrepreneurship — whether you are starting out, switching careers, leading a team or building a business. Taught by people who do this work for a living. Online and on-site.

**Current — buttons**
> Visit Taiqon Academy · Discuss a cohort

**Suggested**
> No change. Both are clear next steps — one for individuals, one for companies.

**Current — meta strip**
> Programmes: Software · Marketing · AI · Entrepreneurship · Delivery: Online + Offline · Approach: Practical · portfolio-based · Enrolment: taiqonacademy.com

**Suggested**
> No change.

### 4.2 Who it's for (strip)

**Current**
> 01 Everyone — Start with AI for Everyone or Digital Marketing — no technical background needed.
> 02 Working professionals — Apply AI to daily work with Practical AI and Digital Marketing.
> 03 Engineers & builders — Build and ship with Vibe Coding and AI for Engineers.
> 04 Founders & teams — Launch with Entrepreneurship, or scope a private cohort for your organisation.

**Suggested**
> 01–03 keep.
> 04 Founders & teams — Launch with Entrepreneurship, or book a private cohort for your organisation.

### 4.3 Programme areas

**Current — heading and intro**
> Practical programmes. Built for everyone.
> Programme details, dates and enrolment are handled on Taiqon Academy's website. Explore the programme areas below, then continue there to apply.

**Suggested**
> Practical programmes. Built for everyone. (keep)
> Programme details, dates and enrolment are on the Taiqon Academy website. Explore the areas below, then continue there to apply.

**Current — area taglines (`site.ts` → `trainingAreas`)**
> Software: Build working products with AI-assisted development.
> Marketing: Growth that connects to the product.
> Artificial Intelligence: From everyday AI literacy to building production systems.
> Entrepreneurship: Turn an idea into a venture, AI-first.

**Suggested**
> Software: Build working products with AI-assisted development. (keep)
> Marketing: Marketing tied to real results.
> Artificial Intelligence: From everyday AI skills to building real systems.
> Entrepreneurship: Turn an idea into a business, AI-first.

**Current — programme blurbs**
> Vibe Coding — Software Development (Beginners, career-switchers and founders): Go from idea to a working web app using AI-assisted coding, modern development workflows and real project practice.
> AI-Powered Digital Marketing (Marketers, career-changers and business owners): Strategy, SEO and AI-search visibility, paid media, analytics, conversion and AI-powered marketing workflows — with a portfolio.
> AI for Everyone (Non-technical professionals, educators and teams): Confident, safe daily use of AI — prompting, research, content and practical workflows for any role.
> Practical AI (Working professionals and teams): Apply AI to real work: assistants, automation, repeatable workflows and measurable outcomes.
> AI for Engineers (Developers and technical leads): Build dependable AI systems — retrieval, evaluation, agents, monitoring and deployment.
> Entrepreneurship (Aspiring founders and small-business owners): Shape an offer, validate demand, launch an AI-built presence and bring in your first customers.

**Suggested**
> Vibe Coding: Go from idea to a working web app with AI-assisted coding and real project practice. (audiences keep)
> AI-Powered Digital Marketing: Strategy, SEO and AI search visibility, paid media, analytics and AI-powered workflows — with a portfolio to show. (audiences keep)
> AI for Everyone: Confident, safe daily use of AI — prompting, research, content and practical workflows for any role. (keep)
> Practical AI: Apply AI to real work: assistants, automation, repeatable workflows and measurable outcomes. (keep)
> AI for Engineers: Build AI systems you can trust — retrieval, testing, monitoring and deployment. (audience keep)
> Entrepreneurship: Shape your offer, check demand, launch with AI and win your first customers. (audience keep)

### 4.4 Corporate cohorts

**Current — heading and paragraph**
> Upskill a team, not just an individual.
> Private cohorts for businesses, schools and colleges — scoped to your team, tools and objectives. Delivered online or on-site, with practical projects and deliverables built on your real workflows.

**Suggested**
> Upskill a team, not just an individual. (keep)
> Private cohorts for businesses, schools and colleges — built around your team, your tools and your goals. Delivered online or on-site, with projects based on your real work.

**Current — bullets**
> For businesses, schools and colleges · Built around practical projects and deliverables · AI literacy and AI-powered workflows for teams · Online or on-site delivery

**Suggested**
> No change.

**Current — closing note**
> Individual enrolment and programme details are handled at taiqonacademy.com.

**Suggested**
> Individual enrolment and programme details are at taiqonacademy.com.

---

## 5. Careers

### 5.0 Meta (`src/app/careers/page.tsx`)

**Current**
> Title: Careers
> Description: Join TAIQON. Open roles for AI engineers, full-stack developers and technology training specialists.

**Suggested**
> No change. Already short and role-specific.

### 5.1 Page hero

**Current — title**
> Build software that ships.

**Suggested**
> No change.

**Current — intro**
> We are a small, senior team. Engineers here talk to clients, own their work and see what they build used in production — not parked in a backlog.

**Suggested**
> We are a small, senior team. Engineers here talk to clients, own their work, and see what they build used in the real world — not parked in a backlog.

**Current — meta strip**
> Open roles: 3 positions · Teams: Engineering · Training · Locations: Remote · Dubai · Thiruvananthapuram, Kerala · Type: Full-time

**Suggested**
> No change ("3 positions" is counted automatically from the jobs list — no maintenance needed).

### 5.2 Open roles

**Current — heading and intro**
> Current openings.
> No long forms. Apply by email with your CV and a short note about relevant work. We reply to every application.

**Suggested**
> Current openings. (keep)
> No long forms. Email your CV and a short note about your work. We reply to every application.

**Current — role descriptions (`site.ts` → `jobs`)**
> Senior AI Engineer (Remote / Dubai, Full-time): Design and ship production LLM applications: retrieval pipelines, evaluation harnesses and reliable agent workflows.
> Full-Stack Developer (Hybrid / Dubai, Full-time): Build customer-facing products with Next.js, TypeScript, Node.js and PostgreSQL from design to production.
> Technology Training Specialist (Remote / Thiruvananthapuram, Kerala, Full-time): Teach and mentor the Taiqon Academy digital marketing programme, and help shape the curriculum.

**Suggested**
> Senior AI Engineer: Design and ship AI applications that run in the real world: retrieval pipelines, accuracy testing and reliable agent workflows.
> Full-Stack Developer: Build customer-facing products with Next.js, TypeScript, Node.js and PostgreSQL, from design to launch.
> Technology Training Specialist: Teach and mentor the Taiqon Academy digital marketing programme, and help shape the curriculum. (keep)

Note: job requirements and responsibilities stay as they are — they speak to engineers and trainers, where the technical terms are the point.

### 5.3 Hiring process

**Current — heading**
> Four conversations, no take-home marathons.

**Suggested**
> Four short conversations. No take-home marathons.

**Current — steps**
> 01 Intro call — 30 minutes on your experience and what you want next.
> 02 Technical conversation — Walk through a system you built and the trade-offs you made.
> 03 Practical session — A focused, time-boxed exercise based on real work.
> 04 Offer — Meet the team and receive a written offer with clear terms.

**Suggested**
> No change. Already short, honest and specific.

---

## 6. Contact

### 6.0 Meta (`src/app/contact/page.tsx`)

**Current**
> Title: Contact
> Description: Talk to TAIQON about software, security, AI systems, cloud platforms or training. Based in Dubai, UAE with a branch in Thiruvananthapuram, Kerala.

**Suggested**
> No change.

### 6.1 Page hero

**Current — title**
> Tell us what you are building.

**Suggested**
> No change.

**Current — intro**
> Share the problem, the constraints and any deadlines. A senior engineer reads every enquiry and replies within 8 working hours.

**Suggested**
> Tell us the problem, the constraints and any deadline. A senior engineer reads every enquiry and replies within 8 working hours.

### 6.2 Direct channels

**Current**
> Email — info@taiqontech.com — Best for project briefs and documents
> Dubai, UAE (Headquarters) — +971 56 761 7499 — Mon–Sat, 09:00–18:00 (Dubai time)
> India (Branch) — +91 97469 12881 — Taiqon Academy enquiries
> WhatsApp — Message the team — Quick questions and introductions

**Suggested**
> No change. Labels, numbers and notes are already short and factual.

### 6.3 Offices block

**Current**
> Dubai, UAE (Headquarters) · India (Branch): Taiqon Technologies Pvt Ltd, 2nd Floor, Ambalamukku, Thiruvananthapuram, Kerala 695003 · Meetings by appointment

**Suggested**
> No change.

### 6.4 What happens next

**Current**
> 1. We reply within 8 working hours to clarify scope.
> 2. A short call to align on goals and constraints.
> 3. A written proposal with scope, timeline and cost.

**Suggested**
> 1. keep.
> 2. A short call to agree on goals and constraints.
> 3. keep.

### 6.5 Project enquiry form (`src/app/contact/ContactForm.tsx`)

**Current — field labels and placeholders**
> Name * (Your full name) · Work email * (you@company.com) · Company (Organisation name) · What do you need? (Select a service, then the six capability titles, then Something else) · Indicative budget (Select a range: Not sure yet · Under $10k · $10k – $30k · $30k – $75k · $75k+) · Project details * (What are you trying to build or fix? Include any deadlines or constraints.)

**Suggested**
> No change. Labels and placeholders are already plain. Keep "Something else" — it invites enquiries that do not fit a box.

**Current — submit note**
> We reply within 8 working hours. Your details are only used to respond to this enquiry.

**Suggested**
> No change. Reassurance plus response time in two short sentences.

**Current — button**
> Send enquiry / Sending…

**Suggested**
> No change.

**Current — success panel**
> Thank you — your enquiry has been sent.
> A senior engineer reads every enquiry and replies within 8 working hours.
> [Write another message]

**Suggested**
> No change.

**Current — failure banner**
> Your enquiry wasn't sent
> Something went wrong on our side. Your details are kept below — please email us directly at info@taiqontech.com.

**Suggested**
> No change. Keeps the typed data, offers a working alternative, no blame on the visitor.

---

## 7. FAQ

### 7.0 Meta (`src/app/faq/page.tsx`)

**Current**
> Title: FAQ
> Description: Answers to common questions about TAIQON engagements, AI and security practices, pricing and training programmes.

**Suggested**
> No change.

### 7.1 Page hero

**Current — title and intro**
> Questions, answered plainly.
> How we scope work, handle data and run cohorts. If your question is not here, ask us directly.

**Suggested**
> Questions, answered plainly. (keep)
> How we scope work, handle data and run training cohorts. If your question is not here, ask us directly.

### 7.2 Sidebar

**Current**
> Still unsure?
> Ask a senior engineer, not a sales team.
> Send your question and we will give you a direct answer within 8 working hours.
> [Contact us] [info@taiqontech.com]

**Suggested**
> No change.

### 7.3 FAQ items (`site.ts` → `faqs`; also feeds the FAQ structured data)

**Current — Engagements**
> How do projects usually start? — Most engagements begin with a short discovery sprint. You get a technical audit, system blueprint and costed delivery plan, whether or not you continue with us.
> How are projects priced? — Discovery sprints are fixed-fee. Builds are estimated by validated scope with a fixed range and milestone billing. Embedded teams are billed monthly per engineer.
> How quickly can you start? — Discovery typically starts soon after a signed agreement. Product builds begin once discovery completes.
> Do we own the code and infrastructure? — Yes. Repositories, cloud accounts, documentation and credentials are set up in your organisation from day one.

**Suggested**
> How do projects usually start? — Most projects start with a short discovery sprint. You get a technical audit, a system design and a costed plan — yours to keep, even if you do not continue with us.
> How are projects priced? — Discovery sprints have a fixed fee. Builds are priced by agreed scope, in a fixed range, billed by milestone. Embedded teams are billed monthly per engineer.
> How quickly can you start? — Discovery usually starts soon after the agreement is signed. Product builds start once discovery finishes.
> Do we own the code and infrastructure? — Yes. Your code, cloud accounts, documents and logins are set up in your organisation's name from day one.

**Current — AI & security**
> Do you train models on our data? — No. We use enterprise API terms or deploy open-weight models in your environment. Your data is never used to train third-party foundation models.
> How do you control AI hallucination? — Retrieval from approved sources, answer citations, evaluation sets scored before launch, confidence thresholds and human review where the risk is material.
> Can you work within our compliance requirements? — We work with your security and compliance owners on access control, data residency, retention and vendor approvals during discovery.

**Suggested**
> Do you train models on our data? — No. We use enterprise API terms, or run open models inside your own environment. Your data is never used to train third-party AI models.
> How do you control AI hallucination? — We point the AI at approved sources only, show where each answer comes from, and test accuracy before launch. Where the risk is high, a person checks the output.
> Can you work within our compliance requirements? — Yes. During discovery we work with your security and compliance owners on access control, where your data lives, how long it is kept, and vendor approvals.

**Current — Training**
> Are the programmes live or recorded? — Programmes are live and practical — mostly hands-on, delivered across online and classroom environments, with portfolio deliverables throughout.
> Is there placement support? — Programmes build a portfolio of practical work to prepare you for employment, freelancing or further study. We do not guarantee employment.
> Can you run a private cohort for our company? — Yes. Private cohorts for businesses, schools and colleges — scoped to your objectives and delivered online or on-site.

**Suggested**
> Are the programmes live or recorded? — Programmes are live and practical — mostly hands-on, online or in a classroom, with portfolio work throughout.
> Is there placement support? — Programmes build a portfolio of practical work to prepare you for employment, freelancing or further study. We do not guarantee employment. (keep — this honest line should stay exactly as it is)
> Can you run a private cohort for our company? — Yes. Private cohorts for businesses, schools and colleges — scoped to your objectives, delivered online or on-site.

Note: `faqs` changes also update the FAQPage structured data that search engines read — one edit covers both.

---

## 8. Footer (`src/components/layout/Footer.tsx`)

**Current — tagline**
> From blueprint to production. We build, market and secure the technology — and train the teams who run it.

**Suggested**
> We build, market and secure the technology your business runs on — and train the teams who use it.

Note: drops "blueprint to production" (developer jargon) and states all four offers in one plain line.

**Current — column headings**
> Services · Company · Taiqon Academy · Follow

**Suggested**
> No change.

**Current — service links**
> Software Development · Cybersecurity (VAPT) · AI-Powered Digital Marketing · AI Engineering · Cloud & Data Platforms · Taiqon Academy — Training

**Suggested**
> No change — these are link labels and match the page headings they point to.

**Current — Academy column**
> taiqonacademy.com (external link) · Vibe Coding — Software Development · AI-Powered Digital Marketing · AI for Everyone · Practical AI · AI for Engineers · Entrepreneurship

**Suggested**
> No change. Programme names are pulled automatically from the training list.

**Current — bottom line**
> © 2027 TAIQON. All rights reserved. · Privacy Policy · Terms of Service · Dubai · Thiruvananthapuram, Kerala

**Suggested**
> No change. (Year updates itself.)

---

## 9. Cross-page checks and flags

1. **About "What we do" is incomplete** — it lists four services but omits AI Engineering and Cloud & Data, which the same page mentions in its story text. Section 3.3 suggests covering them by retitling item 01. Also, its item 04 calls the Academy a "Digital Marketing programme" only — the Training page says four areas. Fix included in 3.3.
2. **"8 working hours" appears on five pages** (CTA band, Contact hero, Contact form, Contact "what happens next", FAQ sidebar, form success). It is consistent everywhere. Keep it, but it is a public promise — make sure the team can keep it. **[CONFIRM]**
3. **Cybersecurity "How it starts"** — the Services page shows the same "discovery sprint first" line for every service. If a VAPT engagement actually starts with the test itself, use the variant in 2.3. **[CONFIRM]**
4. **Company history (About timeline)** — the 2023/2024/2025 entries are the site's own claims and cannot be verified from code. Flagged **[CONFIRM]** in 3.2; verify before republishing.
5. **Hero eyebrow vs. rest of site** — hero says "Engineering Studio", every other page says "engineering company". Suggested "Technology Partner" in 1.1 resolves the mismatch.
6. **Excluded pages** — Privacy Policy and Terms of Service are legal pages; both need a lawyer's review, so no suggestions are made here. (Note: the Privacy page currently says enquiries go through Web3Forms and are stored in Google Sheets — keep that wording in sync with however the form is finally wired.)
7. **Invisible SEO data** (not visitor-facing, for the backlog): the Home structured data says `areaServed: AE` only, while the site advertises work "in the UAE and beyond" plus an India branch; and the LocalBusiness block hardcodes opening hours Mon–Sat 09:00–18:00, which matches the Contact page. Fine to leave, but worth knowing.

## 10. Sources read

- `src/app/page.tsx`, `src/components/ui/parallax-scrolling.tsx`, `src/components/home/ServicesTabs.tsx`, `src/components/home/StoryProcess.tsx`, `src/components/home/Principles.tsx`, `src/components/home/InsightsSection.tsx`, `src/components/CtaBand.tsx`
- `src/app/services/page.tsx`, `src/app/about/page.tsx`, `src/app/training/page.tsx`, `src/app/careers/page.tsx`, `src/app/contact/page.tsx`, `src/app/contact/ContactForm.tsx`, `src/app/faq/page.tsx`, `src/app/faq/FaqAccordion.tsx`
- `src/components/layout/Footer.tsx`, `src/components/layout/Navbar.tsx`
- `src/content/site.ts` (capabilities, processSteps, principles, engagements, trainingAreas, jobs, faqs)
