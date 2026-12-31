export const site = {
  name: 'TAIQON',
  email: 'info@taiqontech.com',
  phone: '+971 56 761 7499',
  phoneHref: 'tel:+971567617499',
  whatsapp: 'https://wa.me/971567617499',
  location: 'Dubai, UAE',
  locations: ['Dubai, UAE', 'Trivandrum, Kerala, India'],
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
    slug: 'ai-machine-learning',
    title: 'AI & Machine Learning',
    level: 'All levels',
    mode: 'Online & Dubai / Trivandrum, Kerala',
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
    level: 'Intermediate',
    mode: 'Online & Dubai / Trivandrum, Kerala',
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
    level: 'All levels',
    mode: 'Online & Dubai / Trivandrum, Kerala',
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
    level: 'Beginner-friendly',
    mode: 'Online & Dubai / Trivandrum, Kerala',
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
      'Teach and mentor cohort programmes in AI, cloud or full-stack development, and help shape the curriculum.',
    requirements: [
      'Hands-on industry experience building or shipping software',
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
