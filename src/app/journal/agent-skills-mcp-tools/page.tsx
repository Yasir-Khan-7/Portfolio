import Link from 'next/link'
import { Crumbs } from '@/components/seo/Crumbs'
import { StoryRail } from '@/components/journal/McpFigures'
import { CardDemo, RunSkill, ShipCompare, SkillAnatomy, SkillChecklist, SkillFlow, WithWithout } from '@/components/journal/SkillFigures'
import { ArrowUpRight } from '@/components/site/icons'
import { formatPostDate, publishedPosts } from '@/content/journal'
import { links } from '@/content/site'
import { pageMeta, SITE_URL } from '@/lib/site'
import '../post.css'
import './skills.css'

const post = publishedPosts.find((p) => p.slug === 'agent-skills-mcp-tools')!
const PATH = `/journal/${post.slug}`

export const metadata = {
  ...pageMeta({
    title: 'How to Write Agent Skills That Make MCP Tools Work Together',
    description: post.description!,
    keywords: [
      'agent skills',
      'how to write a skill',
      'SKILL.md',
      'skills vs MCP',
      'MCP skills',
      'skills over MCP',
      'MCP Apps',
      'Claude skills best practices',
      'Model Context Protocol',
    ],
    path: PATH,
  }),
  authors: [{ name: 'Muhammad Yasir Khan', url: `${SITE_URL}/about` }],
}

const FAQ = [
  {
    q: 'What is an agent skill?',
    a: 'A skill is a folder with a SKILL.md file inside. The file has a name, a description and the steps for one job. The folder can also hold reference files and scripts. The agent sees only the name and description at first, and reads the rest when a task matches.',
  },
  {
    q: 'What is the difference between a skill and an MCP server?',
    a: 'An MCP server gives an agent access to a system: it lists tools and runs them. A skill tells the agent how to use those tools for a job: which one goes first, which source to trust, and what done looks like. You usually want both.',
  },
  {
    q: 'How long should a SKILL.md be?',
    a: "Short. Anthropic's guidance is to keep the body under 500 lines and move detail into separate reference files, which the agent opens only when a step needs them.",
  },
  {
    q: 'Can a skill ship inside an MCP server?',
    a: 'Yes. The Skills extension for MCP (SEP-2640) lets a server list its skills with skills/list and serve SKILL.md as a resource. The spec is final, and support in apps and SDKs is still rolling out, so check what your client supports.',
  },
  {
    q: 'What are MCP Apps?',
    a: 'MCP Apps is the first official MCP extension, announced in January 2026. It lets a tool return an interactive interface, such as a form, a chart or an email draft, that shows up in the chat. Return plain text as well for apps that cannot show it yet.',
  },
  {
    q: 'Are skills safe to install?',
    a: 'Treat them like code. A skill can tell an agent to run scripts and call tools, so read it, review changes to it, and scan it before it goes live.',
  },
]

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      datePublished: post.published,
      dateModified: post.published,
      inLanguage: 'en',
      mainEntityOfPage: `${SITE_URL}${PATH}`,
      author: { '@id': `${SITE_URL}/#person` },
      publisher: { '@id': `${SITE_URL}/#person` },
      keywords: 'agent skills, SKILL.md, MCP server, skills over MCP, MCP Apps, AI engineering',
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
}

const TOC = [
  ['s1', "1. Tools aren't a workflow"],
  ['s2', '2. Anatomy of a skill'],
  ['s3', '3. Spell out the order'],
  ['s4', '4. Ship it with the server'],
  ['s5', '5. Cards, not paragraphs'],
  ['s6', '6. Check your skill'],
  ['faq', 'FAQ'],
]

const SOURCES = [
  ['https://claude.com/blog/extending-claude-capabilities-with-skills-mcp-servers', "Extending Claude's capabilities with skills and MCP servers", 'Claude blog'],
  ['https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices', 'Skill authoring best practices', 'Claude docs'],
  ['https://modelcontextprotocol.io/extensions/skills/overview', 'Skills extension for MCP, SEP-2640', 'modelcontextprotocol.io'],
  ['https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/', 'MCP Apps are live', 'MCP blog, 26 January 2026'],
  ['https://agentskills.io/specification', 'Agent Skills specification', 'agentskills.io'],
]

const css = (v: Record<string, string | number>) => v as React.CSSProperties
const ext = { target: '_blank', rel: 'noopener noreferrer' }

export default function AgentSkillsPost() {
  return (
    <article className="jp">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />

      <header className="wrap page-hero jp-hero">
        <Crumbs
          trail={[
            { name: 'Journal', path: '/journal' },
            { name: 'Agent skills and MCP tools', path: PATH },
          ]}
        />
        <p className="label rise">
          <Link href="/journal">(Journal)</Link> Agent Skills · MCP
        </p>
        <h1 className="h-display jp-title rise" style={css({ '--i': 1 })}>
          How to write skills that make your <em className="accent-serif">tools work together.</em>
        </h1>
        <p className="lede jp-dek rise" style={css({ '--i': 2 })}>
          Your meeting notes, your CRM and your custom tools each do one job. A good skill turns them into one workflow. Here&rsquo;s how I
          write them, how they ship with an MCP server, and how they show results as cards you can act on.
        </p>
        <p className="jp-meta rise" style={css({ '--i': 3 })}>
          <b>Yasir Khan</b>
          <time dateTime={post.published}>{formatPostDate(post.published!)}</time>
          <span>{post.readTime}</span>
        </p>

        <div className="jp-canvas rise" style={css({ '--i': 4 })}>
          <SkillFlow />
          <p className="jp-note">Example workflow used through this post: following up after a call.</p>
        </div>
      </header>

      <section className="wrap jp-intro">
        <div className="jp-lede">
          <p className="jp-hook">
            Connecting an agent to ten tools is easy now. Getting it to use them in the right order, every time, is the actual work.
          </p>
          <div>
            <p>
              MCP gives an agent access to your tools. A skill tells it how your team uses them: which one to check first, what to do next,
              and what &ldquo;done&rdquo; looks like.
            </p>
            <p>Six steps follow. Each one has something you can click.</p>
          </div>
        </div>

        <aside className="jp-take" aria-labelledby="take-title">
          <h2 id="take-title" className="mono">
            The short version
          </h2>
          <ul>
            <li>
              <b>Write the order down.</b> Number the steps and say which source answers which question, so the agent stops guessing.
            </li>
            <li>
              <b>Ship the skill with its server.</b> One install, one version, so a renamed tool can&rsquo;t break a stale copy.
            </li>
            <li>
              <b>Show a card before anything is sent.</b> The person checks, picks and approves. Then the agent acts.
            </li>
          </ul>
        </aside>

        <nav className="jp-toc" aria-label="Steps in this guide">
          {TOC.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
      </section>

      <div className="wrap">
        <StoryRail>
          <section className="jp-ch" id="s1">
            <div className="jp-txt">
              <h2 className="h-display" data-n="1">
                Tools aren&rsquo;t a workflow.
              </h2>
              <p>
                An MCP server tells the agent what each tool does. It doesn&rsquo;t say which tool goes first, which source to trust, or when
                the job is finished.
              </p>
              <p>Without that, the agent guesses. Flip the switch and compare.</p>
              <p className="sk-key">MCP gives access. The skill gives it your way of working.</p>
            </div>
            <div className="jp-fig">
              <div className="jp-canvas">
                <WithWithout />
              </div>
            </div>
          </section>

          <section className="jp-ch" id="s2">
            <div className="jp-txt">
              <h2 className="h-display" data-n="2">
                A skill is a folder, loaded in layers.
              </h2>
              <p>
                A skill is a folder with a <code>SKILL.md</code> inside. The agent first sees only its name and description. It reads the rest
                when the task matches, and opens references and scripts only when a step needs them.
              </p>
              <p>
                So the description does the most work. Write it for matching: what the skill does, and the words people use when they need
                it.
              </p>
              <p>
                Keep <code>SKILL.md</code> short and point to detail. Anthropic&rsquo;s guidance is to keep the body under 500 lines.
              </p>
            </div>
            <div className="jp-fig">
              <div className="jp-canvas">
                <SkillAnatomy />
              </div>
            </div>
          </section>

          <section className="jp-ch" id="s3">
            <div className="jp-txt">
              <h2 className="h-display" data-n="3">
                Spell out the order, and which source wins.
              </h2>
              <p>This is where a skill connects tools. Write the sequence down so the agent runs it the same way every time.</p>
              <p>
                Say which tool answers which question. The notes decide what was said. The CRM decides who the person is and where the deal
                stands. The calendar decides when you&rsquo;re free.
              </p>
              <p>
                Keep tool details in the MCP server and the process in the skill. And don&rsquo;t contradict the server: if it returns JSON
                and the skill asks for a table, the agent has to guess.
              </p>
            </div>
            <div className="jp-fig">
              <div className="jp-canvas">
                <RunSkill />
              </div>
            </div>
          </section>

          <section className="jp-ch" id="s4">
            <div className="jp-txt">
              <h2 className="h-display" data-n="4">
                Ship the skill with the MCP server.
              </h2>
              <p>
                For a long time skills travelled separately: a zip here, a server there. Rename one tool and every copy of the skill breaks
                quietly.
              </p>
              <p>
                Skills over MCP fixes that. The server lists its skills with <code>skills/list</code>, and the agent reads{' '}
                <code>SKILL.md</code> as a resource only when it needs it. The spec (SEP-2640) is final; support in apps is still rolling
                out.
              </p>
              <p className="sk-key">One install gives you the tools and the know-how to use them. Update the server and both move together.</p>
            </div>
            <div className="jp-fig">
              <div className="jp-canvas">
                <ShipCompare />
              </div>
            </div>
          </section>

          <section className="jp-ch" id="s5">
            <div className="jp-txt">
              <h2 className="h-display" data-n="5">
                Show results as cards, not paragraphs.
              </h2>
              <p>
                MCP Apps became the first official MCP extension in January 2026. A tool can now return a real interface, like a form, chart
                or email draft, that shows up right in the chat.
              </p>
              <p>
                The server holds the card. The skill decides when to show it and what happens next: show the draft, let the person choose,
                then send.
              </p>
              <p>Always return plain text as well, for apps that can&rsquo;t show the card yet.</p>
            </div>
            <div className="jp-fig">
              <div className="jp-canvas">
                <CardDemo />
              </div>
            </div>
          </section>

          <section className="jp-ch" id="s6">
            <div className="jp-txt">
              <h2 className="h-display" data-n="6">
                Check your skill before you ship it.
              </h2>
              <p>This is the list I run through before a skill goes live. Tick what yours already does.</p>
              <p>
                The last point matters more every month. A skill can tell an agent to run scripts and call tools, so review it like code. I
                built{' '}
                <a href="https://github.com/Yasir-Khan-7/skillguard" {...ext}>
                  SkillGuard
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                , an open-source scanner for skill packages, for exactly this.
              </p>
              <p className="sk-key">Tools give the agent reach. A good skill makes it predictable.</p>
            </div>
            <div className="jp-fig">
              <div className="jp-canvas">
                <SkillChecklist />
              </div>
            </div>
          </section>
        </StoryRail>
      </div>

      <section className="wrap jp-faq" id="faq" aria-labelledby="faq-title">
        <p className="label">FAQ</p>
        <h2 id="faq-title" className="h-display h-lg">
          Questions people ask about <em className="accent-serif">agent skills.</em>
        </h2>
        <div className="jp-faq__list">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap sk-src" aria-labelledby="src-title">
        <h2 id="src-title" className="mono">
          Sources
        </h2>
        <ul>
          {SOURCES.map(([href, title, where]) => (
            <li key={href}>
              <a href={href} {...ext}>
                {title}
              </a>{' '}
              ({where})
            </li>
          ))}
        </ul>
        <p className="jp-note">Icons: Lucide, open-source (ISC licence).</p>
      </section>

      <section className="wrap section-tight" aria-labelledby="jp-cta-title">
        <div className="cta-band jp-cta">
          <div>
            <p className="label label--on-ink">Work with me</p>
            <h2 id="jp-cta-title" className="h-display cta-band__title">
              Want your tools to work as <em className="accent-serif accent-serif--blue">one workflow?</em>
            </h2>
            <p className="jp-cta__p">
              If your team uses meeting notes, a CRM and a few custom tools that never talk to each other, I can build the MCP servers, the
              skills that connect them, and the cards your team checks before anything is sent or saved.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn--blue">
                Start a project <ArrowUpRight />
              </Link>
              <a href={links.linkedin} className="btn jp-cta__ghost" {...ext}>
                Message me on LinkedIn <ArrowUpRight />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <ul className="jp-get">
            {[
              'MCP servers for the tools you already use',
              'Skills that run your workflow the same way every time',
              'Cards to check before anything is sent',
              'Skills reviewed and scanned like code',
            ].map((g, i) => (
              <li key={g}>
                <span>{i + 1}</span>
                {g}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  )
}
