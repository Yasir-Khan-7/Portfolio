import Link from 'next/link'
import { Crumbs } from '@/components/seo/Crumbs'
import { PaybackChart, StepLoop, StoryRail, UseCaseSwap } from '@/components/journal/McpFigures'
import { ArrowUpRight } from '@/components/site/icons'
import { publishedPosts } from '@/content/journal'
import { links } from '@/content/site'
import { pageMeta, SITE_URL } from '@/lib/site'
import '../post.css'

const post = publishedPosts.find((p) => p.slug === 'mcp-server-template')!
const PATH = `/journal/${post.slug}`

export const metadata = {
  ...pageMeta({
    title: 'MCP Server Template: How One Build Made the Next Five Quick',
    description: post.description!,
    keywords: [
      'MCP server template',
      'how to build an MCP server',
      'MCP server best practices',
      'MCP server architecture',
      'Model Context Protocol',
      'MCP server structure',
      'production MCP server',
      'reusable MCP server',
    ],
    path: PATH,
  }),
  authors: [{ name: 'Muhammad Yasir Khan', url: `${SITE_URL}/about` }],
}

const FAQ = [
  {
    q: 'What is an MCP server?',
    a: 'MCP, the Model Context Protocol, is an open standard introduced by Anthropic in late 2024 that lets an AI assistant use tools and read data from your systems. An MCP server sits between the assistant and one of those systems. It tells the assistant which tools exist, runs them when asked, and returns the result in a shape the assistant understands.',
  },
  {
    q: 'What should an MCP server template include?',
    a: 'Everything a server needs whatever it is for: server setup, checking who is calling, config and secrets, logging, error handling, a consistent response format, a test harness and a deploy pipeline. The tools, the business logic and the connection to the system behind them stay outside the template, because those change per use case.',
  },
  {
    q: 'Is an MCP server the same as an API?',
    a: 'No. An API is how one piece of software talks to a system. An MCP server describes tools to an AI assistant in a standard way, and usually calls your existing APIs underneath. You keep the API. The MCP server is the layer that makes it usable by an assistant.',
  },
  {
    q: 'Do I need a framework to build an MCP server?',
    a: 'No. The official MCP SDKs are enough to build one. The template in this post is a folder structure and a set of tested files, not a package you install. That keeps it easy to read, review and change.',
  },
  {
    q: 'What should I test in an MCP server?',
    a: 'Test how it behaves when things go wrong, not only when they go right: bad input, an expired token, a slow system behind it, and whether the error the assistant receives is clear enough to act on. Then check that the logs alone tell you what happened.',
  },
  {
    q: 'How do I keep several MCP servers maintainable?',
    a: 'Give them one structure. When the core is the same in every server and only the tools folder differs, a fix made once applies everywhere in the same place, and a review can go straight to the part that is new.',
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
      keywords: 'MCP server template, Model Context Protocol, MCP server best practices, software architecture',
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
}

const SERVERS = [
  { name: 'CRM', tone: 'sky', icon: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c1-4 4-6 7-6s6 2 7 6" /></> },
  { name: 'ERP', tone: 'lilac', icon: <><path d="M3 20V10l5 3V10l5 3V6h8v14Z" /><path d="M7 17h2M12 17h2M17 17h1" /></> },
  { name: 'Data', tone: 'mint', icon: <><ellipse cx="12" cy="6" rx="7" ry="2.8" /><path d="M5 6v12c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6" /><path d="M5 12c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8" /></> },
  { name: 'Docs', tone: 'peach', icon: <><path d="M7 3h7l4 4v14H7Z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></> },
  { name: 'Research', tone: 'sand', icon: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5" /></> },
]

const TOC = [
  ['s1', '1. It worked'],
  ['s2', '2. Draw the line'],
  ['s3', '3. Test until you trust it'],
  ['s4', '4. Four steps'],
  ['s5', '5. Know where to look'],
  ['s6', '6. The payback'],
  ['s7', '7. Think like an architect'],
  ['faq', 'FAQ'],
]

const CORE = ['Server setup', 'Auth', 'Config and secrets', 'Logging', 'Error handling', 'Response format', 'Test harness', 'Deploy pipeline']

const CHECKS = [
  'A valid call returns the right data',
  'Bad input gets a clear error back',
  'An expired token fails safely',
  'A slow upstream times out cleanly',
  'Errors read well to the assistant',
  'The logs alone explain what happened',
]

const css = (v: Record<string, string | number>) => v as React.CSSProperties

export default function McpTemplatePost() {
  return (
    <article className="jp">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />

      <header className="wrap page-hero jp-hero">
        <Crumbs
          trail={[
            { name: 'Journal', path: '/journal' },
            { name: 'MCP server template', path: PATH },
          ]}
        />
        <p className="label rise">
          <Link href="/journal">(Journal)</Link> MCP · Software architecture
        </p>
        <h1 className="h-display jp-title rise" style={css({ '--i': 1 })}>
          How I built one MCP server that became the <em className="accent-serif">template for the next five.</em>
        </h1>
        <p className="lede jp-dek rise" style={css({ '--i': 2 })}>
          The first one took the longest. I wanted it that way. This is the structure that made servers two to six quick, and why I&rsquo;d
          build it the same way again.
        </p>
        <p className="jp-meta rise" style={css({ '--i': 3 })}>
          <b>Yasir Khan</b>
          <time dateTime={post.published}>3 December 2026</time>
          <span>{post.readTime}</span>
        </p>

        <div className="jp-canvas jp-herofig rise" style={css({ '--i': 4 })} role="img" aria-label="One tested template feeding five MCP servers">
          <div className="jp-card jp-tpl">
            <div className="jp-tpl__head">
              <span className="jp-badge">
                <svg className="jp-i" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3 3 8l9 5 9-5-9-5Z" />
                  <path d="m3 13 9 5 9-5" />
                  <path d="m3 17.5 9 4.5 9-4.5" opacity=".5" />
                </svg>
              </span>
              <div>
                <b>The template</b>
                <span>Built once. Tested once. Kept.</span>
              </div>
            </div>
            <div className="jp-tpl__foot">
              {['Server setup', 'Auth', 'Config', 'Logging', 'Errors', 'Tests'].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          <div className="jp-fan" aria-hidden="true">
            <div className="jp-stem">
              <i className="jp-pkt" />
            </div>
            <div className="jp-bar">
              <i className="jp-pkt" />
              <i className="jp-pkt jp-pkt--r" />
            </div>
            <div className="jp-drops">
              {SERVERS.map((s, i) => (
                <div key={s.name} className="jp-drop" style={css({ '--i': i })}>
                  <i className="jp-pkt" />
                </div>
              ))}
            </div>
          </div>
          <div className="jp-row5">
            {SERVERS.map((s, i) => (
              <div key={s.name} className="jp-tile">
                <div className="jp-ic" style={css({ '--i': i })}>
                  <i className={`jp-tone-${s.tone}`}>
                    <svg className="jp-i" viewBox="0 0 24 24" aria-hidden="true">
                      {s.icon}
                    </svg>
                  </i>
                </div>
                <b>{s.name}</b>
                <small>MCP {i + 2}</small>
              </div>
            ))}
          </div>
          <p className="jp-note">Five servers, one foundation. Use-case names are examples.</p>
        </div>
      </header>

      <section className="wrap jp-intro">
        <div className="jp-lede">
          <p className="jp-hook">Most engineers judge a build by whether it works. I judge it by what the next one will cost.</p>
          <div>
            <p>
              If you haven&rsquo;t met MCP yet: the Model Context Protocol is an open standard that lets an AI assistant use tools and read data
              from your systems. An MCP server sits in the middle. It tells the assistant what it can do, and then does it safely.
            </p>
            <p>
              I&rsquo;ve now built six of them. The first one took longer than any of the others. That wasn&rsquo;t a mistake. It&rsquo;s the
              reason the other five were easy. Here&rsquo;s how it happened, step by step.
            </p>
          </div>
        </div>

        <aside className="jp-take" aria-labelledby="take-title">
          <h2 id="take-title" className="mono">
            The short version
          </h2>
          <ul>
            <li>
              <b>Split the code in two.</b> A shared core every MCP server needs, and the tools that change per use case.
            </li>
            <li>
              <b>Test the core where it breaks.</b> Bad input, expired tokens, slow systems. Then stop touching it.
            </li>
            <li>
              <b>Reuse it.</b> Each new server is four steps: copy the structure, change the tools, test what&rsquo;s new, deploy.
            </li>
          </ul>
        </aside>

        <nav className="jp-toc" aria-label="Steps in this story">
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
                It worked. That&rsquo;s where most builds stop.
              </h2>
              <p>The first server did what it needed to. The assistant could call the tools, pull the data and answer the question. Demo done.</p>
              <p>That&rsquo;s the moment it&rsquo;s tempting to move on. It works, the client is happy, and the next thing is waiting.</p>
              <p>
                I didn&rsquo;t stop there. I asked a different question: if I had to build another one next month, which parts would I write
                again from scratch?
              </p>
              <p>
                The honest answer was most of it. Sign-in, config, logging, error handling, how responses are shaped, how it&rsquo;s tested and
                deployed. None of that had anything to do with this particular use case.
              </p>
            </div>
            <div className="jp-fig">
              <div className="jp-canvas" role="img" aria-label="Three stops: it works, it's structured, I trust it">
                <div className="jp-track">
                  <div className="jp-tline" aria-hidden="true">
                    <i className="jp-pkt" />
                  </div>
                  <div className="jp-st">
                    <span>✓</span>
                    <b>It works</b>
                    <small>The demo passes</small>
                  </div>
                  <div className="jp-st">
                    <span>✓</span>
                    <b>It&rsquo;s structured</b>
                    <small>Core split from tools</small>
                  </div>
                  <div className="jp-st">
                    <span>✓</span>
                    <b>I trust it</b>
                    <small>Tested where it breaks</small>
                  </div>
                </div>
                <div className="jp-card jp-stop">
                  <svg className="jp-i" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  <span>Most builds stop at the first stop. The first server earns its time at the other two.</span>
                </div>
              </div>
            </div>
          </section>

          <section className="jp-ch" id="s2">
            <div className="jp-txt">
              <h2 className="h-display" data-n="2">
                Split what every MCP server needs from what changes.
              </h2>
              <p>So I drew a line through the code.</p>
              <p>
                <b>Above the line</b> sit the parts every MCP server needs, whatever it&rsquo;s for: starting the server, checking who&rsquo;s
                calling, reading config and secrets, logging what happened, turning failures into errors the assistant can understand, and the
                tests around all of it.
              </p>
              <p>
                <b>Below the line</b> sit the parts that change per use case: the tools themselves, the business logic behind them, and the
                connection to the system they talk to.
              </p>
              <p>One rule kept it clean. Nothing below the line reaches into the core. Tools plug in. They don&rsquo;t patch.</p>
            </div>
            <div className="jp-fig">
              <div className="jp-canvas" role="img" aria-label="Shared core on top, a swappable use-case layer below">
                <div className="jp-card jp-zone">
                  <div className="jp-zh">
                    <b>Shared core</b>
                    <span>Same in every server</span>
                  </div>
                  <div className="jp-chips">
                    {CORE.map((c) => (
                      <span key={c} className="jp-chip">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="jp-seam" aria-hidden="true">
                  <i className="jp-pkt" />
                  tools plug in here
                </div>
                <UseCaseSwap />
              </div>
            </div>
          </section>

          <section className="jp-ch" id="s3">
            <div className="jp-txt">
              <h2 className="h-display" data-n="3">
                Test it until you trust it.
              </h2>
              <p>
                Working once isn&rsquo;t the same as trusting it. Before I called the core done, I tested how it behaves when things go wrong,
                because that&rsquo;s what production looks like.
              </p>
              <p>
                What does the assistant see when the input is bad? When a token expires? When the system behind it is slow? Can I tell what
                happened from the logs alone?
              </p>
              <p>
                Once the core had a good answer to all of those, I stopped touching it. That&rsquo;s the point where a structure becomes a
                template: you trust it enough that you don&rsquo;t rethink it every time.
              </p>
            </div>
            <div className="jp-fig">
              <div className="jp-canvas">
                <div className="jp-card jp-suite">
                  <div className="jp-zh">
                    <b>Core test suite</b>
                    <span className="jp-pill">6 of 6 passing</span>
                  </div>
                  <ul className="jp-checks">
                    {CHECKS.map((c, i) => (
                      <li key={c}>
                        <span className="jp-ck" style={css({ '--i': i })} aria-hidden="true">
                          ✓
                        </span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="jp-ch" id="s4">
            <div className="jp-txt">
              <h2 className="h-display" data-n="4">
                Every new server follows the same four steps.
              </h2>
              <p>After that, a new MCP server wasn&rsquo;t a new project any more. It was the same loop every time:</p>
              <ol>
                <li>
                  <b>Pick up the structure.</b> Copy the template, core untouched.
                </li>
                <li>
                  <b>Change the tools and logic for the use case.</b> This is where the real thinking goes.
                </li>
                <li>
                  <b>Test what&rsquo;s new.</b> The core is already tested, so the tests focus on the new tools.
                </li>
                <li>
                  <b>Deploy.</b> Same pipeline as every other server.
                </li>
              </ol>
              <p>That&rsquo;s it. Five servers later, the foundation is still the same.</p>
            </div>
            <div className="jp-fig">
              <div className="jp-canvas" role="img" aria-label="A loop of four steps repeated for servers two to six">
                <StepLoop />
              </div>
            </div>
          </section>

          <section className="jp-ch" id="s5">
            <div className="jp-txt">
              <h2 className="h-display" data-n="5">
                One structure means you always know where to look.
              </h2>
              <p>This is the part I care about most.</p>
              <p>
                When every server shares one structure, fixes get easier. Improve the error handling in the core once, and every server can
                take the same change in the same place.
              </p>
              <p>
                Reviews get easier too. Open any of the six and you&rsquo;ll find the same folders in the same places. The only folder that
                really differs is <code>tools/</code>, and that&rsquo;s exactly where a review should spend its time.
              </p>
            </div>
            <div className="jp-fig">
              <div className="jp-canvas">
                <div className="jp-card jp-ship">
                  <p>
                    One fix in <code>core/errors.py</code>, the same change for all six
                  </p>
                  <div className="jp-six" aria-hidden="true">
                    {[1, 2, 3, 4, 5, 6].map((n, i) => (
                      <span key={n} style={css({ '--i': i })}>
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
                <pre className="jp-card jp-tree" aria-label="Folder layout of one MCP server">
                  {'mcp-crm/\n├── core/                '}
                  <span className="jp-c">same in all six</span>
                  {'\n│   ├── server.py\n│   ├── auth.py\n│   ├── config.py\n│   ├── logging.py\n│   └── errors.py\n├── '}
                  <span className="jp-t">tools/</span>
                  {'               '}
                  <span className="jp-c">the part that changes</span>
                  {'\n│   ├── '}
                  <span className="jp-t">search_accounts.py</span>
                  {'\n│   └── '}
                  <span className="jp-t">get_contact.py</span>
                  {'\n├── tests/\n└── deploy/'}
                </pre>
                <p className="jp-note">Example layout; file names depend on the use case.</p>
              </div>
            </div>
          </section>

          <section className="jp-ch" id="s6">
            <div className="jp-txt">
              <h2 className="h-display" data-n="6">
                The extra time paid for itself by the second build.
              </h2>
              <p>
                The first build was slower than it needed to be just to work. Splitting it properly and testing it properly took real time.
              </p>
              <p>
                But building from scratch costs about the same every time. A template costs more once, then much less after that. By the
                second server I was already ahead, and the gap grew with every build after it.
              </p>
            </div>
            <div className="jp-fig">
              <div className="jp-canvas">
                <div className="jp-legend">
                  <span>With the template</span>
                  <span className="jp-legend__s">From scratch each time</span>
                </div>
                <PaybackChart />
                <p className="jp-note">Illustrative shape, not measured hours.</p>
              </div>
            </div>
          </section>

          <section className="jp-ch" id="s7">
            <div className="jp-txt">
              <h2 className="h-display" data-n="7">
                Think like an architect, not only a problem solver.
              </h2>
              <p>
                It&rsquo;s not a framework. There&rsquo;s no package to install and no clever abstraction. It&rsquo;s a structure that was built
                once, tested once, and kept.
              </p>
              <p>
                A problem solver asks: does this work? An architect asks that too, and then one more question: what will the next one cost?
              </p>
              <p>That second question is the whole story. It&rsquo;s why one server became the template for the next five.</p>
            </div>
            <div className="jp-fig">
              <div className="jp-canvas jp-quote">
                <blockquote className="h-display">
                  Good design isn&rsquo;t measured by the first build. It&rsquo;s measured by how easy the next five are.
                </blockquote>
                <cite>Yasir Khan</cite>
              </div>
            </div>
          </section>
        </StoryRail>
      </div>

      <section className="wrap jp-faq" id="faq" aria-labelledby="faq-title">
        <p className="label">(FAQ)</p>
        <h2 id="faq-title" className="h-display h-md">
          Questions people ask about <em className="accent-serif">MCP servers.</em>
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

      <section className="wrap section-tight" aria-labelledby="jp-cta-title">
        <div className="cta-band jp-cta">
          <div>
            <p className="label label--on-ink">Work with me</p>
            <h2 id="jp-cta-title" className="h-display cta-band__title">
              Want this set up for <em className="accent-serif accent-serif--blue">your company?</em>
            </h2>
            <p className="jp-cta__p">
              If you want AI assistants that work with your own systems, like your CRM, ERP, data warehouse or documents, I can build your
              first MCP server and the template behind it, so every server after it is quick to add.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn--blue">
                Start a project <ArrowUpRight />
              </Link>
              <a href={links.linkedin} className="btn jp-cta__ghost" target="_blank" rel="noopener noreferrer">
                Message me on LinkedIn <ArrowUpRight />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <ul className="jp-get">
            {[
              'A working MCP server for your first use case',
              'The tested template behind it',
              'A repeatable path for the next ones',
              'Deployed where your team already runs things',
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
