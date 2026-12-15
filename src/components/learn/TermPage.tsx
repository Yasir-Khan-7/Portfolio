import Link from 'next/link'
import type { Metadata } from 'next'
import { Crumbs } from '@/components/seo/Crumbs'
import { ArrowUpRight } from '@/components/site/icons'
import { getTerm, LEARN_NAME, LEARN_PATH, learnTerms, termPath } from '@/content/learn'
import { pageMeta, SITE_URL } from '@/lib/site'
import { TermFigure } from './Figures'
import { TermTile } from './TermTile'

const css = (v: Record<string, string | number>) => v as React.CSSProperties

export function termMeta(slug: string): Metadata {
  const t = getTerm(slug)
  return {
    ...pageMeta({ title: t.metaTitle, description: t.description, keywords: t.keywords, path: termPath(t) }),
    authors: [{ name: 'Muhammad Yasir Khan', url: `${SITE_URL}/about` }],
  }
}

/** One term: the question, a one-line answer, three bullets, an example and a small animation. */
export function TermPage({ slug }: { slug: string }) {
  const t = getTerm(slug)
  const path = termPath(t)
  const others = learnTerms.filter((o) => o.slug !== slug)
  const cut = t.title.lastIndexOf(' ')
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: t.title,
        description: t.description,
        datePublished: t.published,
        dateModified: t.published,
        inLanguage: 'en',
        mainEntityOfPage: `${SITE_URL}${path}`,
        author: { '@id': `${SITE_URL}/#person` },
        publisher: { '@id': `${SITE_URL}/#person` },
        keywords: t.keywords.join(', '),
      },
      {
        '@type': 'FAQPage',
        mainEntity: t.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  }

  return (
    <article className={`learn tone-l-${t.tone}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="wrap page-hero lt-hero">
        <Crumbs
          trail={[
            { name: LEARN_NAME, path: LEARN_PATH },
            { name: t.name, path },
          ]}
        />
        <nav aria-label="Breadcrumb" className="lt-crumbs rise">
          <Link href={LEARN_PATH}>Learn</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{t.name}</span>
        </nav>

        <div className="lt-grid">
          <div>
            <div className="lt-id rise" style={css({ '--i': 1 })}>
              <span className="l-sym l-sym--lg" aria-hidden="true">
                {t.sym}
              </span>
              <p className="mono">
                {t.cat}
                <br />1 minute read
              </p>
            </div>
            <h1 className="h-display lt-title rise" style={css({ '--i': 2 })}>
              {t.title.slice(0, cut)} <em className="accent-serif">{t.title.slice(cut + 1)}</em>
            </h1>
            <p className="lt-line rise" style={css({ '--i': 3 })}>
              {t.line}
            </p>
            <ul className="lt-points rise" style={css({ '--i': 4 })}>
              {t.simple.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="lt-example rise" style={css({ '--i': 5 })}>
              <b className="mono">Example</b>
              <p>{t.example}</p>
            </div>
          </div>

          <figure className="lt-fig rise" style={css({ '--i': 3 })}>
            <div className="lt-stage" aria-hidden="true">
              <TermFigure slug={slug} />
            </div>
            <figcaption>{t.caption}</figcaption>
          </figure>
        </div>
      </header>

      <section className="wrap lt-block" aria-labelledby="faq-title">
        <h2 id="faq-title" className="h-display lt-h2">
          Quick <em className="accent-serif">questions.</em>
        </h2>
        <div className="lt-faq">
          {t.faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap lt-block" aria-labelledby="more-title">
        <div className="lt-head">
          <h2 id="more-title" className="h-display lt-h2">
            Explore other <em className="accent-serif">terms.</em>
          </h2>
          <Link href={LEARN_PATH}>All {learnTerms.length} terms</Link>
        </div>
        <div className="l-tiles l-tiles--row">
          {others.map((o) => (
            <TermTile key={o.slug} term={o} row />
          ))}
        </div>
      </section>

      <section className="wrap lt-block" aria-label="Where next">
        <div className="lt-next">
          <p>{t.next.lead}</p>
          <Link href={t.next.href} className="btn btn--ink">
            {t.next.label} <ArrowUpRight />
          </Link>
        </div>
      </section>
    </article>
  )
}
