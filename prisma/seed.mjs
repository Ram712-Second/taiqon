// Seeds the initial TAIQON insights.
// Usage: npm run seed (requires DATABASE_URL in .env)
import pg from 'pg'

const posts = [
  {
    slug: 'ai-transformation-guide',
    title: 'What production-ready AI actually requires',
    category: 'AI & Technology',
    excerpt:
      'A demo answers a question once. A production AI system answers it reliably, cites its sources and fails safely. Here is what that takes.',
    readTime: '6 min read',
    featured: true,
    icon: 'AI',
    gradient: 'from-[#0d5470] to-[#2c8cac]',
    date: '2026-03-01',
    content: `<p>Most AI pilots stop at the demo. The model answers a few questions impressively, the room nods, and then someone asks what happens when it is wrong. That question is where real AI engineering begins.</p>
<h2>Start with the decision, not the model</h2>
<p>Before choosing a provider or writing a prompt, define the decision the system supports and the cost of getting it wrong. A support assistant that drafts a reply for a human is a different risk profile from an agent that issues refunds. That difference determines your evaluation criteria, approval flow and logging requirements.</p>
<h2>Retrieval is a data problem first</h2>
<p>Retrieval-augmented generation works when the underlying knowledge is clean, current and access-controlled. In practice, most of the effort goes into chunking documents sensibly, keeping permissions aligned with the source system and storing enough metadata to show where an answer came from.</p>
<ul>
<li>Index only documents the requesting user is allowed to read.</li>
<li>Return citations with every generated answer.</li>
<li>Version your knowledge sources so answers can be traced over time.</li>
</ul>
<h2>Build the evaluation set before launch</h2>
<p>An evaluation set is a list of real questions with agreed answers or grading criteria, reviewed by the people who do the job. It does not need to be large to be useful: fifty carefully chosen cases will expose more problems than a thousand generic ones. Run it on every prompt, model or retrieval change and treat the score as a release gate.</p>
<h2>Design for failure</h2>
<p>Models time out, providers rate-limit and confidence is sometimes low. Production systems set thresholds, fall back to a smaller model or a deterministic path, and tell the user what happened. Instrument latency, cost per request and refusal rate from day one.</p>
<h2>What good looks like</h2>
<p>Teams that get value from AI are not the ones with the most ambitious demo. They are the ones that scoped a narrow workflow, measured accuracy against a baseline and put a human in the loop where it matters. That is unglamorous work, and it is what makes the system dependable.</p>`,
  },
  {
    slug: 'software-development-trends',
    title: 'Choosing boring technology for software that lasts',
    category: 'Development',
    excerpt:
      'New frameworks are tempting. Long-lived products tend to rely on tools that are well understood, easy to hire for and hard to surprise you.',
    readTime: '5 min read',
    featured: false,
    icon: 'DEV',
    gradient: 'from-[#1a6f8a] to-[#2c8cac]',
    date: '2026-02-25',
    content: `<p>Every few months a new framework promises to simplify everything. Sometimes it does. More often it trades one set of problems for another and asks your team to learn a new vocabulary while your customers wait for features.</p>
<h2>The real cost of a new tool</h2>
<p>The licence is rarely the expensive part. The cost shows up later: onboarding new engineers, debugging less-documented edge cases, waiting for security patches and explaining the architecture to your team. A technology choice is a multi-year commitment, not a weekend decision.</p>
<h2>Where novelty pays off</h2>
<p>Boring is not the same as outdated. Adopt new tools where they change the economics of the product:</p>
<ul>
<li>Frameworks that remove work from every screen and every deployment.</li>
<li>Databases or indexing strategies that match the access patterns you actually have.</li>
<li>Infrastructure tools that make environments reproducible and recoverable.</li>
</ul>
<p>Outside those zones, default to what your team already operates well.</p>
<h2>How we choose a stack</h2>
<p>We score options against four questions: can we hire for it in the client's market, does it have a clear upgrade path, does it run comfortably on the team's existing cloud, and can we hand it over without an expert dependency. The answers usually point to widely used, well-documented tools.</p>
<h2>Write down the decision</h2>
<p>An architecture decision record takes ten minutes and saves hours of re-debate. Note the options considered, the constraints, the choice and what would make you revisit it. Six months later, new engineers will thank you.</p>`,
  },
  {
    slug: 'technology-training-importance',
    title: 'Why most corporate AI training fails to change how teams work',
    category: 'Training',
    excerpt:
      'A two-hour workshop can introduce ideas. It rarely changes habits. Effective upskilling looks more like engineering practice than a seminar.',
    readTime: '5 min read',
    featured: false,
    icon: 'TRN',
    gradient: 'from-[#2c8cac] to-[#4fcae4]',
    date: '2026-02-18',
    content: `<p>Leadership teams often respond to AI pressure by booking a workshop. Attendance is high, feedback is positive, and three months later almost nobody uses the tools differently. The gap is not motivation. It is practice.</p>
<h2>Knowledge is not the bottleneck</h2>
<p>Most professionals already understand at a high level what AI tools can do. The difficulty is applying them to their own workflows: knowing which tasks are suitable, how to verify output, what data is safe to use and where to automate versus where to keep a human review step.</p>
<h2>Design for the real job</h2>
<p>Effective programmes start with a task inventory. Participants bring a recurring task from their week, use approved tools to improve it, and measure the result. Over several sessions they build a small portfolio of working improvements rather than a certificate.</p>
<ul>
<li>Use the company's actual tools and data policies.</li>
<li>Keep groups small enough for review and feedback.</li>
<li>Include managers so expectations and review processes change too.</li>
<li>End with an internal showcase, not a quiz.</li>
</ul>
<h2>Why engineers should teach</h2>
<p>Practitioners know where systems break. An engineer-trainer can explain not just how to prompt a model but why an answer is unreliable, what happened to the data and how to check it. That credibility turns scepticism into informed adoption.</p>
<h2>Measure behaviour, not attendance</h2>
<p>Track how many participants shipped a workflow improvement, how much time it saves and whether it is still in use after a month. Those numbers tell you whether the training worked far better than satisfaction scores.</p>`,
  },
]

const client = new pg.Client({ connectionString: process.env.DATABASE_URL })
await client.connect()

for (const p of posts) {
  const res = await client.query(
    `INSERT INTO "Post" (slug, title, category, author, content, "imageUrl", excerpt, "readTime", featured, icon, gradient, "createdAt", "updatedAt")
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$12)
     ON CONFLICT (slug) DO NOTHING`,
    [
      p.slug,
      p.title,
      p.category,
      'TAIQON Team',
      p.content,
      null,
      p.excerpt,
      p.readTime,
      p.featured,
      p.icon,
      p.gradient,
      new Date(p.date),
    ],
  )
  console.log(`${p.slug}: ${res.rowCount} row(s) inserted`)
}

const { rows } = await client.query('SELECT slug, title FROM "Post" ORDER BY "createdAt" DESC')
console.log('DB now contains:', rows)
await client.end()
