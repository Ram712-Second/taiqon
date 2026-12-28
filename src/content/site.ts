export const site = {
  name: 'TAIQON',
  email: 'info@taiqontech.com',
  phone: '+971 56 761 7499',
  phoneHref: 'tel:+971567617499',
  whatsapp: 'https://wa.me/971567617499',
  location: 'Dubai, UAE',
  locations: ['Dubai, UAE', 'Kerala, India'],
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
  { label: 'Training', href: '/training' },
  { label: 'Company', href: '/about' },
  { label: 'Insights', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export const metrics = [
  { value: '50+', label: 'Projects delivered', note: 'Across UAE, KSA, UK and India' },
  { value: '30+', label: 'Enterprise clients', note: 'Long-term delivery partnerships' },
  { value: '98%', label: 'Client satisfaction', note: 'Based on post-project reviews' },
  { value: '1,000+', label: 'People trained', note: 'Individuals and corporate teams' },
]

export type Capability = {
  slug: string
  number: string
  title: string
  short: string
  description: string
  deliverables: string[]
  stack: string[]
  timeline: string
  href: string
}

export const capabilities: Capability[] = [
  {
    slug: 'ai-engineering',
    number: '01',
    title: 'AI Engineering',
    short: 'LLM applications, retrieval, agents and evaluation — built for production.',
    description:
      'We build AI systems where the output has to be right, traceable and affordable to run. That means retrieval over your own data, evaluation before launch, guardrails, observability and a clear fallback path when a model is unavailable.',
    deliverables: [
      'LLM applications and internal copilots',
      'Retrieval-augmented generation over private data',
      'Workflow automation and task-specific agents',
      'Evaluation harnesses, guardrails and monitoring',
      'Model routing, caching and cost controls',
    ],
    stack: ['Python', 'TypeScript', 'OpenAI', 'Anthropic', 'pgvector', 'LangChain'],
    timeline: '4–10 weeks to first production release',
    href: '/services#ai-engineering',
  },
  {
    slug: 'product-engineering',
    number: '02',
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
    timeline: '6–14 weeks to launch, then iterative releases',
    href: '/services#product-engineering',
  },
  {
    slug: 'cloud-data',
    number: '03',
    title: 'Cloud & Data Platforms',
    short: 'Infrastructure, pipelines and analytics foundations that scale without surprises.',
    description:
      'We design and run the platform underneath the product: reproducible cloud infrastructure, reliable data pipelines, sensible access controls and cost visibility. Built with infrastructure as code so environments can be recreated, audited and improved.',
    deliverables: [
      'Cloud architecture and landing zones',
      'Infrastructure as code and environment automation',
      'Data pipelines, warehouses and reporting layers',
      'Containerisation, orchestration and release pipelines',
      'Security reviews and cloud cost optimisation',
    ],
    stack: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'Terraform'],
    timeline: '3–8 weeks for foundation, ongoing managed improvement',
    href: '/services#cloud-data',
  },
  {
    slug: 'training',
    number: '04',
    title: 'Technology Training',
    short: 'Cohort programmes and corporate upskilling built around real projects.',
    description:
      'Our programmes are taught by engineers who ship. Every track combines live instruction, weekly code review and a capstone that resembles real production work. Corporate cohorts are scoped to your stack, data and delivery constraints.',
    deliverables: [
      'Live instructor-led cohort programmes',
      'Corporate upskilling scoped to your stack',
      'Hands-on labs, code reviews and capstone projects',
      'Career support and interview preparation',
      'Online and on-site delivery across UAE and India',
    ],
    stack: ['AI & ML', 'Full-Stack', 'Cloud & DevOps', 'Data Science'],
    timeline: '8–16 week cohorts, rolling intakes',
    href: '/training',
  },
  {
    slug: 'digital-growth',
    number: '05',
    title: 'Digital Growth',
    short: 'Technical SEO, performance marketing and conversion for software businesses.',
    description:
      'Growth work that connects to the product. We fix the technical foundation, build content that answers real buying questions, run measured acquisition experiments and report on pipeline rather than vanity metrics.',
    deliverables: [
      'Technical SEO audits and implementation',
      'Content strategy and editorial production',
      'Paid acquisition and landing page experiments',
      'Analytics, attribution and conversion tracking',
      'Brand positioning and launch campaigns',
    ],
    stack: ['Technical SEO', 'GA4', 'Search Console', 'Paid Social', 'CRO'],
    timeline: 'Monthly engagements, first results in 6–12 weeks',
    href: '/services#digital-growth',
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
    summary: 'Two-week sprints with working software at every review. No black-box development.',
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
    deliverables: ['SLOs and on-call runbooks', 'Monthly improvement plan', 'Team handover'],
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

export const stackGroups = [
  { label: 'Front end', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
  { label: 'Back end', items: ['Node.js', 'Python', 'PostgreSQL', 'Prisma', 'REST', 'GraphQL'] },
  { label: 'AI & data', items: ['OpenAI', 'Anthropic', 'LangChain', 'pgvector', 'Pandas'] },
  { label: 'Cloud & ops', items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'Vercel'] },
]

export type CaseStudy = {
  slug: string
  title: string
  sector: string
  year: string
  summary: string
  problem: string
  approach: string
  stack: string[]
  outcomes: { value: string; label: string }[]
  visual: 'copilot' | 'operations' | 'platform'
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'support-copilot',
    title: 'Support copilot for a regional service desk',
    sector: 'Customer operations · UAE',
    year: '2025',
    summary: 'A cited support copilot that cut average resolution time by 41% in six weeks.',
    problem:
      'Support agents were searching across policy PDFs, old tickets and three disconnected portals to answer routine questions. New joiners took months to reach full speed.',
    approach:
      'We built a permission-aware retrieval pipeline over the knowledge base, an evaluation set scored by team leads, and a lightweight assistant embedded in the ticketing tool with source citations on every answer.',
    stack: ['Next.js', 'Python', 'OpenAI', 'pgvector', 'PostgreSQL', 'Azure'],
    outcomes: [
      { value: '41%', label: 'Faster average resolution' },
      { value: '92%', label: 'Answer citation accuracy' },
      { value: '6 wks', label: 'Pilot to production' },
    ],
    visual: 'copilot',
  },
  {
    slug: 'field-operations-platform',
    title: 'Field operations platform for a logistics operator',
    sector: 'Logistics · UAE & KSA',
    year: '2025',
    summary: 'A real-time operations platform that removed 38% of manual dispatch data entry.',
    problem:
      'Dispatch ran on shared spreadsheets and WhatsApp. Managers had no live view of job status, and daily reporting was assembled by hand every evening.',
    approach:
      'We modelled the dispatch workflow, built a mobile-first operator app and a web control tower, and integrated directly with the existing ERP instead of replacing it.',
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Prisma', 'AWS', 'Docker'],
    outcomes: [
      { value: '38%', label: 'Less manual data entry' },
      { value: '2.4 hrs', label: 'Saved per dispatcher daily' },
      { value: '99.9%', label: 'Platform uptime since launch' },
    ],
    visual: 'operations',
  },
  {
    slug: 'cohort-learning-platform',
    title: 'Cohort learning platform for a training provider',
    sector: 'Education · India & GCC',
    year: '2024',
    summary: 'A single learning platform serving 1,000+ learners across four programmes.',
    problem:
      'Programme operations were split across forms, spreadsheets and messaging groups. Trainers had no single view of learner progress and completion data was unreliable.',
    approach:
      'We shipped an admissions pipeline, a cohort workspace with submissions and feedback, and a reporting layer for placement outcomes. Built to run on a small team with low maintenance overhead.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Vercel'],
    outcomes: [
      { value: '1,000+', label: 'Learners served' },
      { value: '4', label: 'Programmes unified' },
      { value: '70%', label: 'Less admin time per cohort' },
    ],
    visual: 'platform',
  },
]

export const engagements = [
  {
    number: 'A',
    title: 'Discovery sprint',
    duration: '2 weeks',
    body: 'A fixed-scope assessment: architecture, constraints, risks and a roadmap you can hand to any team.',
    includes: ['Technical audit', 'System blueprint', 'Costed delivery plan'],
  },
  {
    number: 'B',
    title: 'Product build',
    duration: '6–14 weeks',
    body: 'A dedicated squad takes the product from blueprint to production with two-week demos.',
    includes: ['Design and engineering', 'QA and release pipeline', 'Team handover'],
  },
  {
    number: 'C',
    title: 'Embedded team',
    duration: 'Monthly',
    body: 'Engineers join your existing team and take ownership of a workstream, backlog or platform area.',
    includes: ['Senior engineers', 'Shared sprint cadence', 'Knowledge transfer'],
  },
]

export type Programme = {
  slug: string
  title: string
  duration: string
  level: string
  mode: string
  summary: string
  modules: string[]
  outcomes: string[]
  tools: string[]
}

export const programmes: Programme[] = [
  {
    slug: 'ai-machine-learning',
    title: 'AI & Machine Learning',
    duration: '12 weeks',
    level: 'All levels',
    mode: 'Online & Dubai / Kerala',
    summary:
      'The full applied ML pipeline: data preparation, model training, evaluation and deploying production AI systems.',
    modules: [
      'Python for data science and AI',
      'Mathematics for ML: linear algebra and statistics',
      'Supervised and unsupervised learning',
      'Neural networks and deep learning',
      'Natural language processing and computer vision',
      'Model deployment, evaluation and MLOps',
      'Capstone: end-to-end AI system',
    ],
    outcomes: [
      'Build and deploy models with PyTorch and scikit-learn',
      'Design evaluation sets and measure real accuracy',
      'Ship an NLP or vision application to production',
      'Present a capstone with documented trade-offs',
    ],
    tools: ['Python', 'PyTorch', 'scikit-learn', 'Hugging Face', 'FastAPI'],
  },
  {
    slug: 'full-stack-development',
    title: 'Full-Stack Development',
    duration: '16 weeks',
    level: 'Intermediate',
    mode: 'Online & Dubai / Kerala',
    summary:
      'From modern JavaScript to a deployed SaaS application, with code review on every project.',
    modules: [
      'HTML, CSS and modern JavaScript',
      'React and Next.js App Router',
      'Node.js APIs and authentication',
      'PostgreSQL and data modelling',
      'REST APIs, validation and testing',
      'Cloud deployment and CI/CD',
      'Capstone: multi-tenant SaaS application',
    ],
    outcomes: [
      'Build and deploy full-stack web applications',
      'Work confidently with React, Next.js and TypeScript',
      'Design relational schemas and APIs',
      'Run a release pipeline with automated checks',
    ],
    tools: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Vercel'],
  },
  {
    slug: 'cloud-devops',
    title: 'Cloud Computing & DevOps',
    duration: '10 weeks',
    level: 'All levels',
    mode: 'Online & Dubai / Kerala',
    summary:
      'Cloud fundamentals, containers, infrastructure as code and the release practices used by platform teams.',
    modules: [
      'Cloud fundamentals across AWS, Azure and GCP',
      'Linux and shell scripting',
      'Docker and container delivery',
      'Kubernetes orchestration',
      'Infrastructure as code with Terraform',
      'CI/CD with GitHub Actions',
      'Security, monitoring and cost optimisation',
      'Capstone: cloud-native architecture',
    ],
    outcomes: [
      'Design and provision cloud infrastructure with Terraform',
      'Containerise and orchestrate services on Kubernetes',
      'Build reliable CI/CD pipelines',
      'Prepare for associate-level cloud certifications',
    ],
    tools: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
  },
  {
    slug: 'data-science-analytics',
    title: 'Data Science & Analytics',
    duration: '14 weeks',
    level: 'Beginner+',
    mode: 'Online & Dubai / Kerala',
    summary:
      'Analytics that holds up in a business: SQL, Python, statistics, visualisation and predictive modelling.',
    modules: [
      'Python and Pandas for data analysis',
      'SQL and database querying',
      'Statistics and probability for analysts',
      'Visualisation and dashboards',
      'Applied machine learning for analysts',
      'Business intelligence and reporting',
      'Capstone: end-to-end data project',
    ],
    outcomes: [
      'Clean, query and analyse real datasets with SQL and Python',
      'Build dashboards that answer business questions',
      'Explain model results to non-technical stakeholders',
      'Deliver a portfolio-ready capstone project',
    ],
    tools: ['Python', 'Pandas', 'SQL', 'Tableau', 'scikit-learn'],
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
      '4+ years building production software in Python or TypeScript',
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
      '3+ years with React and TypeScript',
      'Strong understanding of relational databases and API design',
      'Experience with automated testing and CI/CD',
      'Eye for detail in interface implementation',
    ],
    responsibilities: [
      'Own features end to end across front end and API',
      'Contribute to architecture and code review',
      'Work in two-week sprints with direct client demos',
      'Improve platform reliability and developer experience',
    ],
  },
  {
    slug: 'technology-training-specialist',
    title: 'Technology Training Specialist',
    location: 'Remote / Kerala',
    type: 'Full-time',
    description:
      'Teach and mentor cohort programmes in AI, cloud or full-stack development, and help shape the curriculum.',
    requirements: [
      '3+ years of hands-on industry experience',
      'Confidence running live technical sessions and code reviews',
      'Ability to break down complex topics for working professionals',
      'Experience designing labs or capstone projects',
    ],
    responsibilities: [
      'Deliver live sessions across assigned programmes',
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
        a: 'Most engagements begin with a two-week discovery sprint. You get a technical audit, system blueprint and costed delivery plan, whether or not you continue with us.',
      },
      {
        q: 'How are projects priced?',
        a: 'Discovery sprints are fixed-fee. Builds are estimated by validated scope with a fixed range and milestone billing. Embedded teams are billed monthly per engineer.',
      },
      {
        q: 'How quickly can you start?',
        a: 'Discovery typically starts within one to two weeks of a signed agreement. Product builds usually begin two weeks after discovery completes.',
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
        a: 'They are live, instructor-led cohorts with weekly code reviews. Recordings are available for revision but attendance and project delivery are expected.',
      },
      {
        q: 'Is there placement support?',
        a: 'Graduates receive portfolio review, interview preparation and introductions to our partner network. We do not guarantee employment.',
      },
      {
        q: 'Can you run a private cohort for our company?',
        a: 'Yes. Corporate cohorts are scoped around your stack, data and delivery constraints, and can be delivered on-site or online.',
      },
    ],
  },
]
