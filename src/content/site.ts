export const site = {
  name: 'TAIQON',
  email: 'info@taiqontech.com',
  phone: '+971 56 761 7499',
  phoneHref: 'tel:+971567617499',
  whatsapp: 'https://wa.me/971567617499',
  location: 'Dubai, UAE',
  locations: ['Dubai, UAE', 'Trivandrum, Kerala, India'],
  offices: [
    {
      label: 'Dubai, UAE (Headquarters)',
      org: '',
      addressLines: [] as string[],
      phone: '+971 56 761 7499',
      phoneHref: 'tel:+971567617499',
    },
    {
      label: 'India (Branch)',
      org: 'Taiqon Technologies Pvt Ltd',
      addressLines: ['2nd Floor, Ambalamukku', 'Thiruvananthapuram, Keralam 695003'],
      phone: '+91 97469 12881',
      phoneHref: 'tel:+919746912881',
    },
  ],
  founded: 2023,
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/taiqon-technologies-pvt-ltd/' },
    { label: 'X / Twitter', href: 'https://twitter.com/Taiqon2970401' },
    { label: 'Instagram', href: 'https://www.instagram.com/taiqontech/' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61589397355865' },
  ],
}

export const nav = [
  { label: 'Services', href: '/services' },
  { label: 'Cybersecurity', href: '/services#cybersecurity' },
  { label: 'Training', href: '/training' },
  { label: 'Company', href: '/about' },
  { label: 'Insights', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export type Capability = {
  slug: string
  number: string
  title: string
  short: string
  description: string
  deliverables: string[]
  stack: string[]
  href: string
}

export const capabilities: Capability[] = [
  {
    slug: 'digital-growth',
    number: '01',
    title: 'AI-Powered Digital Marketing',
    short:
      'AI-assisted technical SEO, content and performance marketing that reports on pipeline.',
    description:
      'Growth work that connects to the product. We fix the technical foundation, use AI to speed up content and campaign workflows, run measured acquisition experiments and report on pipeline rather than vanity metrics.',
    deliverables: [
      'Technical SEO audits and implementation',
      'AI-assisted content strategy and editorial production',
      'Paid acquisition and landing page experiments',
      'Analytics, attribution and conversion tracking',
      'Brand positioning and launch campaigns',
    ],
    stack: ['Technical SEO', 'GA4', 'Search Console', 'Paid Social', 'CRO'],
    href: '/services#digital-growth',
  },
  {
    slug: 'web-mobile',
    number: '02',
    title: 'Web & Mobile Development',
    short: 'Websites, web applications and mobile apps from prototype to production.',
    description:
      'From a validated prototype to a live product, we own the full build: architecture, interface, APIs, testing, deployment and handover. You get code you own, documentation your team can use and a release process that does not depend on us.',
    deliverables: [
      'Websites, web applications and customer portals',
      'Mobile apps for iOS and Android',
      'APIs, integrations and backend services',
      'Design systems and accessible front ends',
      'CI/CD, automated testing and observability',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'React Native', 'Node.js', 'PostgreSQL'],
    href: '/services#web-mobile',
  },
  {
    slug: 'cybersecurity',
    number: '03',
    title: 'Cybersecurity (VAPT)',
    short: 'Vulnerability assessment, penetration testing and web application security.',
    description:
      'We test web applications and infrastructure the way attackers do: a scoped vulnerability assessment, hands-on penetration testing and a web application security review. You get findings ranked by real risk and a remediation report your engineers can act on.',
    deliverables: [
      'Vulnerability assessment',
      'Penetration testing',
      'Web application security',
    ],
    stack: ['VAPT', 'OWASP', 'Burp Suite', 'Nmap'],
    href: '/services#cybersecurity',
  },
  {
    slug: 'ai-engineering',
    number: '04',
    title: 'AI Engineering',
    short: 'AI assistants and task automation, built on your own data and tested before launch.',
    description:
      'We build AI systems that give dependable answers: assistants that use your own data, automation of repetitive tasks, and accuracy testing before launch. Each system is monitored for quality and running cost, with a safe fallback when the AI model is unavailable.',
    deliverables: [
      'LLM applications and internal copilots',
      'Retrieval-augmented generation over private data',
      'Workflow automation and task-specific agents',
      'Evaluation harnesses, guardrails and monitoring',
      'Model routing, caching and cost controls',
    ],
    stack: ['Python', 'TypeScript', 'OpenAI', 'Anthropic', 'pgvector', 'LangChain'],
    href: '/services#ai-engineering',
  },
  {
    slug: 'product-engineering',
    number: '05',
    title: 'Product & Software Engineering',
    short: 'Web platforms, SaaS products and internal tools from architecture to operations.',
    description:
      'From a validated prototype to a multi-tenant platform, we own the full build: architecture, interface, APIs, testing, deployment and handover. You get code you own, documentation your team can use and a release process that does not depend on us.',
    deliverables: [
      'Product discovery and technical architecture',
      'Web applications, dashboards and customer portals',
      'APIs, integrations and backend services',
      'Design systems and accessible front ends',
      'CI/CD, automated testing and observability',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma'],
    href: '/services#product-engineering',
  },
  {
    slug: 'cloud-data',
    number: '06',
    title: 'Cloud & Data Platforms',
    short: 'Cloud setup, data pipelines and reporting that scale without surprises.',
    description:
      'We set up and run the technology behind your product: a secure cloud setup, automated infrastructure, data pipelines that feed your reports, and release pipelines that ship updates safely. Because the setup is automated, it can be recreated, audited and improved — with security reviews and clear cloud costs.',
    deliverables: [
      'Cloud architecture and secure starting environments',
      'Infrastructure as code and environment automation',
      'Data pipelines, warehouses and reporting layers',
      'Containerisation, orchestration and release pipelines',
      'Security reviews and cloud cost optimisation',
    ],
    stack: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'Terraform'],
    href: '/services#cloud-data',
  },
  {
    slug: 'training',
    number: '07',
    title: 'Technology Training',
    short:
      'A 16-week AI-powered Digital Marketing programme through Taiqon Academy, plus private cohorts for teams.',
    description:
      'Through Taiqon Academy: a 16-week AI-powered Digital Marketing programme — 70% practical, from foundations to campaigns, search visibility, paid media, analytics and automation, ending with a connected marketing system and a professional portfolio. Private cohorts for businesses, schools and colleges.',
    deliverables: [
      '16-week AI-Powered Digital Marketing programme',
      'Seven phases from foundations to automation',
      'Practical deliverables and a final capstone portfolio',
      'Private cohorts for businesses, schools and colleges',
      'Online + offline delivery',
    ],
    stack: ['SEO', 'Google Ads', 'Meta Ads', 'Canva', 'Analytics', 'AI Workflows'],
    href: '/training',
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Discovery',
    summary: 'We map the problem, constraints and what success actually looks like.',
    deliverables: ['Stakeholder interviews', 'Technical audit', 'Scope and risk register'],
  },
  {
    number: '02',
    title: 'Architecture',
    summary: 'We choose the stack, draw the system and agree the delivery plan before writing code.',
    deliverables: ['System blueprint', 'Data model', 'Delivery roadmap'],
  },
  {
    number: '03',
    title: 'Build',
    summary: 'Short sprints with working software at every review. No black-box development.',
    deliverables: ['Sprint demos', 'Automated tests', 'Staging environment'],
  },
  {
    number: '04',
    title: 'Launch',
    summary: 'We ship with monitoring, runbooks and a rollback path already in place.',
    deliverables: ['CI/CD pipeline', 'Observability dashboards', 'Launch checklist'],
  },
  {
    number: '05',
    title: 'Operate',
    summary: 'After go-live we stay accountable for reliability, improvements and handover.',
    deliverables: ['Reliability targets and incident response guides', 'Monthly improvement plan', 'Team handover'],
  },
]

export const principles = [
  {
    number: '01',
    title: 'Senior engineers on the work',
    body: 'The people in your kickoff call are the people writing the code. No handover to a junior bench after signing.',
  },
  {
    number: '02',
    title: 'Production-grade from day one',
    body: 'Environments, tests, access control and monitoring are part of the build, not a phase bolted on before launch.',
  },
  {
    number: '03',
    title: 'You own everything',
    body: 'Repositories, infrastructure, documentation and credentials sit in your accounts from the start of the engagement.',
  },
  {
    number: '04',
    title: 'Evidence over opinion',
    body: 'Architecture decisions are written down. Experiments have a metric. AI features have an evaluation set before release.',
  },
]

export const engagements = [
  {
    number: 'A',
    title: 'Discovery sprint',
    duration: 'Fixed scope',
    body: 'A fixed-scope assessment: architecture, constraints, risks and a roadmap you can hand to any team.',
    includes: ['Technical audit', 'System blueprint', 'Costed delivery plan'],
  },
  {
    number: 'B',
    title: 'Product build',
    duration: 'Project-based',
    body: 'A dedicated squad takes the product from blueprint to production with regular demos.',
    includes: ['Design and engineering', 'QA and release pipeline', 'Team handover'],
  },
  {
    number: 'C',
    title: 'Embedded team',
    duration: 'Ongoing retainer',
    body: 'Engineers join your existing team and take ownership of a workstream, backlog or platform area.',
    includes: ['Senior engineers', 'Shared sprint cadence', 'Knowledge transfer'],
  },
]

export type Programme = {
  slug: string
  title: string
  level: string
  mode: string
  summary: string
  modules: string[]
  outcomes: string[]
  tools: string[]
}

export const programmes: Programme[] = [
  {
    slug: 'digital-marketing',
    title: 'AI-Powered Digital Marketing',
    level: 'Beginner → Intermediate',
    mode: 'Online + Offline',
    summary:
      'A 16-week practical programme delivered through Taiqon Academy, inside the environment of a real technology company — from marketing fundamentals to campaigns, search visibility, paid media, conversion systems, analytics and AI-powered workflows, ending with a connected marketing system and a professional portfolio.',
    modules: [
      'Weeks 1–2 — Digital Marketing Foundations',
      'Weeks 3–4 — AI for Digital Marketers',
      'Weeks 5–6 — AI-Powered Content & Creative Marketing',
      'Weeks 7–8 — Social Media Marketing',
      'Weeks 9–11 — SEO & AI-Search Visibility',
      'Weeks 12–14 — Performance Marketing',
      'Weeks 15–16 — Website, Conversion, Analytics & Automation',
    ],
    outcomes: [
      'Digital Marketing Strategy — research, audience insights and campaign planning',
      'Performance Campaigns — SEO, Google Ads, Meta Ads and conversion-focused marketing',
      'Professional Portfolio — practical projects and a complete final capstone',
    ],
    tools: ['SEO', 'Google Ads', 'Meta Ads', 'Analytics', 'Canva', 'AI Workflows'],
  },
]

export const jobs = [
  {
    slug: 'senior-ai-engineer',
    title: 'Senior AI Engineer',
    location: 'Remote / Dubai',
    type: 'Full-time',
    description:
      'Design and ship production LLM applications: retrieval pipelines, evaluation harnesses and reliable agent workflows.',
    requirements: [
      'Proven experience building production software in Python or TypeScript',
      'Hands-on experience with LLM APIs, embeddings and vector search',
      'Comfort designing evaluation and monitoring for non-deterministic systems',
      'Clear written communication and ownership of delivery',
    ],
    responsibilities: [
      'Lead technical delivery on AI engagements',
      'Build retrieval, evaluation and observability tooling',
      'Review code and mentor engineers on the team',
      'Work directly with clients on scoping and trade-offs',
    ],
  },
  {
    slug: 'full-stack-developer',
    title: 'Full-Stack Developer',
    location: 'Hybrid / Dubai',
    type: 'Full-time',
    description:
      'Build customer-facing products with Next.js, TypeScript, Node.js and PostgreSQL from design to production.',
    requirements: [
      'Strong experience with React and TypeScript',
      'Strong understanding of relational databases and API design',
      'Experience with automated testing and CI/CD',
      'Eye for detail in interface implementation',
    ],
    responsibilities: [
      'Own features end to end across front end and API',
      'Contribute to architecture and code review',
      'Work in short delivery sprints with direct client demos',
      'Improve platform reliability and developer experience',
    ],
  },
  {
    slug: 'technology-training-specialist',
    title: 'Technology Training Specialist',
    location: 'Remote / Trivandrum, Kerala',
    type: 'Full-time',
    description:
      'Teach and mentor the Taiqon Academy digital marketing programme, and help shape the curriculum.',
    requirements: [
      'Hands-on industry experience in digital marketing',
      'Confidence running live sessions and practical reviews',
      'Ability to break down complex topics for students and working professionals',
      'Experience designing practical projects or capstones',
    ],
    responsibilities: [
      'Deliver live sessions for the digital marketing programme',
      'Review learner projects and give actionable feedback',
      'Maintain curriculum in line with industry practice',
      'Support corporate training engagements',
    ],
  },
]

export const faqs = [
  {
    category: 'Engagements',
    items: [
      {
        q: 'How do projects usually start?',
        a: 'Most engagements begin with a short discovery sprint. You get a technical audit, system blueprint and costed delivery plan, whether or not you continue with us.',
      },
      {
        q: 'How are projects priced?',
        a: 'Discovery sprints are fixed-fee. Builds are estimated by validated scope with a fixed range and milestone billing. Embedded teams are billed monthly per engineer.',
      },
      {
        q: 'How quickly can you start?',
        a: 'Discovery typically starts soon after a signed agreement. Product builds begin once discovery completes.',
      },
      {
        q: 'Do we own the code and infrastructure?',
        a: 'Yes. Repositories, cloud accounts, documentation and credentials are set up in your organisation from day one.',
      },
    ],
  },
  {
    category: 'AI & security',
    items: [
      {
        q: 'Do you train models on our data?',
        a: 'No. We use enterprise API terms or deploy open-weight models in your environment. Your data is never used to train third-party foundation models.',
      },
      {
        q: 'How do you control AI hallucination?',
        a: 'Retrieval from approved sources, answer citations, evaluation sets scored before launch, confidence thresholds and human review where the risk is material.',
      },
      {
        q: 'Can you work within our compliance requirements?',
        a: 'We work with your security and compliance owners on access control, data residency, retention and vendor approvals during discovery.',
      },
    ],
  },
  {
    category: 'Training',
    items: [
      {
        q: 'Is the programme live or recorded?',
        a: 'The programme is live and practical — 70% hands-on, delivered across online and classroom environments, with portfolio deliverables throughout.',
      },
      {
        q: 'Is there placement support?',
        a: 'The programme builds a portfolio of practical campaign work to prepare you for employment, freelancing or further study. We do not guarantee employment.',
      },
      {
        q: 'Can you run a private cohort for our company?',
        a: 'Yes. Private cohorts for businesses, schools and colleges — scoped to your objectives and delivered online or on-site.',
      },
    ],
  },
]
