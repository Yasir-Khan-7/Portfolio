import Link from 'next/link'
import { ArrowUpRight } from '@/components/site/icons'
import { formatPostDate, publishedPosts } from '@/content/journal'
import { stats } from '@/content/site'
import { asset } from '@/lib/site'

function Ring({ value, children }: { value: number; children: React.ReactNode }) {
  return (
    <span className="ring__wrap">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle className="ring__bg" cx="50" cy="50" r="45" />
        <circle className="ring__fg" cx="50" cy="50" r="45" style={{ ['--v' as string]: value / 100 }} />
      </svg>
      <b>{children}</b>
    </span>
  )
}

/** "Results for teams.": the Sideline figures as rings. */
export function Stories() {
  return (
    <div className="stories">
      {stats.rings.map((r) => (
        <div key={r.label} className="ring card--lift" data-reveal>
          <Ring value={r.value}>
            {r.prefix}
            {r.value}
            {r.suffix}
          </Ring>
          <p>{r.label}</p>
          <small className="mono">{stats.source}</small>
        </div>
      ))}
      <div className="ring ring--wide card--lift" data-reveal>
        <span className="people" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i>+</i>
        </span>
        <p className="ring__big">
          <b>{stats.people.value}</b> {stats.people.label}
        </p>
        <small className="mono">
          {stats.source} · {stats.region}
        </small>
      </div>
    </div>
  )
}

/** The two newest journal posts, as cards that open the post. */
export function JournalCards() {
  return (
    <div className="jcards">
      {publishedPosts.slice(0, 2).map((p, i) => (
        <article key={p.slug} className="jcard" data-reveal>
          <img
            className="jcard__cover"
            src={asset(`/images/journal/${p.slug}.webp`)}
            alt=""
            width={p.cover.width}
            height={p.cover.height}
            loading="lazy"
          />
          <p className="tag-row">
            <span className="tag">{p.tag}</span>
            {i === 0 && <span className="tag tag--fill">New</span>}
            <span className="jcard__from mono">From the journal</span>
          </p>
          <h3 className="h-display jcard__title">
            <Link href={`/journal/${p.slug}`} className="jcard__link">
              {p.title}
            </Link>
          </h3>
          <p className="jcard__desc">{p.description}</p>
          <p className="jcard__foot" aria-hidden="true">
            <span className="jcard__btn">
              Read the post <ArrowUpRight />
            </span>
            <span className="mono jcard__meta">
              {formatPostDate(p.published!)} · {p.readTime}
            </span>
          </p>
        </article>
      ))}
    </div>
  )
}
