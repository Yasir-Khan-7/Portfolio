import { CtaBand } from '@/components/site/CtaBand'
import Link from 'next/link'
import { ArrowUpRight } from '@/components/site/icons'
import { formatPostDate, journalTopics, publishedPosts, upcomingPosts } from '@/content/journal'
import { asset, pageMeta } from '@/lib/site'
import { Crumbs } from '@/components/seo/Crumbs'
import './post.css'

export const metadata = pageMeta({
  title: 'Journal: Notes on MCP, Agent Skills and Forward Deployed Work',
  description:
    'Practical write-ups from real builds: MCP servers, agent skills, AI agents and forward deployed engineering. Guides you can read in a few minutes and use the same day.',
  keywords: ['MCP server blog', 'agent skills', 'AI engineering blog', 'AI agents', 'forward deployed engineer', 'Model Context Protocol'],
  path: '/journal',
})

export default function JournalPage() {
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
          Practical write-ups from real builds: MCP servers, agent skills and forward deployed work.
        </p>
      </section>

      <section className="wrap posts" aria-label="Posts">
        {publishedPosts.map((p, i) => (
          <article key={p.slug} className={`post post--featured post--live ${i === 0 ? 'tone-ink' : 'tone-white'}`} data-reveal>
            <img
              className="post__cover"
              src={asset(`/images/journal/${p.slug}.webp`)}
              alt=""
              width={p.cover.width}
              height={p.cover.height}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
            <div>
              <p className="tag-row">
                <span className="tag">{p.tag}</span>
                {i === 0 && <span className="tag tag--fill">New</span>}
              </p>
              <h2 className="h-display post__title post__title--lg">
                <Link href={`/journal/${p.slug}`} className="post__link">
                  {p.title}
                </Link>
              </h2>
              <p className="post__desc">{p.description}</p>
              <p className="post__foot" aria-hidden="true">
                <span className="post__btn">
                  Read the post <ArrowUpRight />
                </span>
                <span className="post__meta">
                  {formatPostDate(p.published!)} · {p.readTime}
                </span>
              </p>
            </div>
          </article>
        ))}
      </section>

      {upcomingPosts.length > 0 && (
        <section className="wrap section-tight" aria-labelledby="next-title">
          <h2 id="next-title" className="mono muted post-next__title">
            Coming up
          </h2>
          <ul className="post-next">
            {upcomingPosts.map((p) => (
              <li key={p.title}>
                <span className="tag">{p.tag}</span>
                <span className="post-next__name">{p.title}</span>
                <span className="post-next__soon">Not published yet</span>
              </li>
            ))}
          </ul>
        </section>
      )}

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
