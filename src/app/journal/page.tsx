import { CtaBand } from '@/components/site/CtaBand'
import Link from 'next/link'
import { ArrowUpRight } from '@/components/site/icons'
import { journalPosts, journalTopics, type JournalPost } from '@/content/journal'
import { pageMeta } from '@/lib/site'
import { Crumbs } from '@/components/seo/Crumbs'
import './post.css'

export const metadata = pageMeta({
  title: 'Journal: Notes on MCP, AI Agents and Forward Deployed Work',
  description:
    'Practical write-ups from real builds: MCP servers, AI agents and forward deployed engineering. Start with how one MCP server became the template for the next five.',
  keywords: ['MCP server blog', 'AI engineering blog', 'AI agents', 'forward deployed engineer', 'Model Context Protocol'],
  path: '/journal',
})

function Cover({ kind }: { kind: JournalPost['cover'] }) {
  if (kind === 'template')
    return (
      <div className="post-tpl" aria-hidden="true">
        <span className="post-tpl__top">The template</span>
        <i className="post-tpl__wire" />
        <div className="post-tpl__row">
          {[2, 3, 4, 5, 6].map((n) => (
            <span key={n}>MCP {n}</span>
          ))}
        </div>
      </div>
    )
  if (kind === 'code')
    return (
      <div className="post-code" aria-hidden="true">
        <p className="term__dots">
          <i />
          <i />
          <i />
        </p>
        <pre>
          <span className="t-dim"># agents.py</span>
          {'\n'}for agent in crew:{'\n'}
          {'    '}
          <span className="t-b">yield sse(&quot;progress&quot;, agent)</span>
        </pre>
      </div>
    )
  return (
    <p className="h-display post-word" aria-hidden="true">
      FDE
    </p>
  )
}

export default function JournalPage() {
  const [featured, ...rest] = journalPosts
  return (
    <>
      <section className="wrap page-hero" aria-labelledby="journal-title">
        <Crumbs trail={[{ name: 'Journal', path: '/journal' }]} />
        <p className="label rise">(Journal)</p>
        <h1 id="journal-title" className="h-display h-xl rise" style={{ ['--i' as string]: 1 }}>
          Notes from the
          <br />
          <em className="accent-serif">workbench.</em>
        </h1>
        <p className="lede rise" style={{ ['--i' as string]: 2 }}>
          Practical write-ups from real builds: MCP servers, AI agents and forward deployed work.
        </p>
      </section>

      <section className="wrap posts" aria-label="Posts">
        <article className="post post--featured post--live tone-ink" data-reveal>
          <Cover kind={featured.cover} />
          <div>
            <p className="tag-row">
              <span className="tag">{featured.tag}</span>
              <span className="tag tag--fill">New</span>
            </p>
            <h2 className="h-display post__title post__title--lg">
              <Link href={`/journal/${featured.slug}`} className="post__link">
                {featured.title}
              </Link>
            </h2>
            <p className="on-ink-2 post__read">
              Read the post · {featured.readTime} <ArrowUpRight />
            </p>
          </div>
        </article>
        {rest.map((p, i) => (
          <article key={p.title} className={`post ${i === 0 ? 'tone-white' : 'tone-green'}`} data-reveal>
            <p className="tag-row">
              <span className="tag">{p.tag}</span>
              <span className={`tag ${i === 0 ? 'tag--fill' : 'tag--ink'}`}>Coming soon</span>
            </p>
            <Cover kind={p.cover} />
            <h2 className="h-display post__title">{p.title}</h2>
          </article>
        ))}
      </section>

      <section className="wrap section-tight" aria-labelledby="topics-title">
        <div className="topics">
          <h2 id="topics-title" className="mono muted">
            Topics
          </h2>
          <ul>
            {journalTopics.map((t) => (
              <li key={t} className="h-display">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
