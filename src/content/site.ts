export const site = {
  name: 'TAIQON',
  email: 'info@taiqontech.com',
  phone: '+971 56 761 7499',
  phoneHref: 'tel:+971567617499',
  whatsapp: 'https://wa.me/971567617499',
  location: 'Dubai, UAE',
  locations: ['Dubai, UAE', 'Thiruvananthapuram, Kerala, India'],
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
      addressLines: ['2nd Floor, Ambalamukku', 'Thiruvananthapuram, Kerala 695003'],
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
    slug: 'software-development',
    number: '01',
    title: 'Software Development',
    short:
      'Websites, web and mobile apps, SaaS platforms and internal tools — from architecture to production.',
    description:
      'From a validated prototype to a multi-tenant platform, we own the full build: architecture, interface, APIs, testing, deployment and handover. You get code you own, documentation your team can use and a release process that does not depend on us.',
    deliverables: [
      'Websites, web applications and customer portals',
      'Mobile apps for iOS and Android',
      'Product discovery and technical architecture',
      'APIs, integrations and backend services',
      'Design systems and accessible front ends',
      'CI/CD, automated testing and observability',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'React Native', 'Node.js', 'PostgreSQL', 'Prisma'],
    href: '/services#software-development',
  },
  {
    slug: 'cybersecurity',
    number: '02',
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
    slug: 'digital-growth',
    number: '03',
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
    slug: 'cloud-data',
    number: '05',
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
    number: '06',
    title: 'Taiqon Academy — Training',
    short:
      'Practical programmes in software, digital marketing, artificial intelligence and entrepreneurship through Taiqon Academy.',
    description:
      'Taiqon Academy is the training arm of TAIQON. Its programme areas cover Software (Vibe Coding), Digital Marketing, Artificial Intelligence (AI for Everyone, Practical AI, AI for Engineers) and Entrepreneurship — practical, portfolio-focused and delivered online or on-site. Private cohorts for businesses, schools and colleges are scoped with TAIQON.',
    deliverables: [
      'Software — Vibe Coding, Software Development',
      'Marketing — AI-Powered Digital Marketing',
      'Artificial Intelligence — AI for Everyone, Practical AI, AI for Engineers',
      'Entrepreneurship — AI-first venture building',
      'Private cohorts for businesses, schools and colleges',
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

export type TrainingProgramme = {
  name: string
  audience: string
  blurb: string
}

export type TrainingArea = {
  id: string
  name: string
  tagline: string
  programmes: TrainingProgramme[]
}

export const TAIQON_ACADEMY_URL = 'https://taiqonacademy.com'

export const trainingAreas: TrainingArea[] = [
  {
    id: 'software',
    name: 'Software',
    tagline: 'Build working products with AI-assisted development.',
    programmes: [
      {
        name: 'Vibe Coding — Software Development',
        audience: 'Beginners, career-switchers and founders',
        blurb:
          'Go from idea to a working web app using AI-assisted coding, modern development workflows and real project practice.',
      },
    ],
  },
  {
    id: 'marketing',
    name: 'Marketing',
    tagline: 'Growth that connects to the product.',
    programmes: [
      {
        name: 'AI-Powered Digital Marketing',
        audience: 'Marketers, career-changers and business owners',
        blurb:
          'Strategy, SEO and AI-search visibility, paid media, analytics, conversion and AI-powered marketing workflows — with a portfolio.',
      },
    ],
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    tagline: 'From everyday AI literacy to building production systems.',
    programmes: [
      {
        name: 'AI for Everyone',
        audience: 'Non-technical professionals, educators and teams',
        blurb:
          'Confident, safe daily use of AI — prompting, research, content and practical workflows for any role.',
      },
      {
        name: 'Practical AI',
        audience: 'Working professionals and teams',
        blurb:
          'Apply AI to real work: assistants, automation, repeatable workflows and measurable outcomes.',
      },
      {
        name: 'AI for Engineers',
        audience: 'Developers and technical leads',
        blurb:
          'Build dependable AI systems — retrieval, evaluation, agents, monitoring and deployment.',
      },
    ],
  },
  {
    id: 'entrepreneurship',
    name: 'Entrepreneurship',
    tagline: 'Turn an idea into a venture, AI-first.',
    programmes: [
      {
        name: 'Entrepreneurship',
        audience: 'Aspiring founders and small-business owners',
        blurb:
          'Shape an offer, validate demand, launch an AI-built presence and bring in your first customers.',
      },
    ],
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
    location: 'Remote / Thiruvananthapuram, Kerala',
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
        q: 'Are the programmes live or recorded?',
        a: 'Programmes are live and practical — mostly hands-on, delivered across online and classroom environments, with portfolio deliverables throughout.',
      },
      {
        q: 'Is there placement support?',
        a: 'Programmes build a portfolio of practical work to prepare you for employment, freelancing or further study. We do not guarantee employment.',
      },
      {
        q: 'Can you run a private cohort for our company?',
        a: 'Yes. Private cohorts for businesses, schools and colleges — scoped to your objectives and delivered online or on-site.',
      },
    ],
  },
]
