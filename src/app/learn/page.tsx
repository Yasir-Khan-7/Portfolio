import { Crumbs } from '@/components/seo/Crumbs'
import { TermTile } from '@/components/learn/TermTile'
import { ArrowUpRight } from '@/components/site/icons'
import { LEARN_NAME, LEARN_PATH, learnTerms, termPath } from '@/content/learn'
import { links } from '@/content/site'
import { pageMeta, SITE_URL } from '@/lib/site'
import './learn.css'

const DESCRIPTION =
  'Plain explanations of the AI words you keep hearing: AI agent, LLM, MCP, RAG, hallucination, embeddings, evals and more. Each one takes about a minute, with a small animation to show how it works.'

export const metadata = pageMeta({
  title: 'AI in a Minute: AI Terms Explained Simply',
  description: DESCRIPTION,
  keywords: ['AI terms explained', 'what is an AI agent', 'what is an LLM', 'what is MCP', 'what is RAG', 'agent skills', 'AI hallucination', 'context window', 'embeddings', 'fine-tuning', 'AI evals', 'AI glossary'],
  path: LEARN_PATH,
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: LEARN_NAME,
  description: DESCRIPTION,
  url: `${SITE_URL}${LEARN_PATH}`,
  inLanguage: 'en',
  author: { '@id': `${SITE_URL}/#person` },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: learnTerms.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.title,
      url: `${SITE_URL}${termPath(t)}`,
    })),
  },
}

export default function LearnPage() {
  return (
    <div className="learn">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="wrap page-hero" aria-labelledby="learn-title">
        <Crumbs trail={[{ name: LEARN_NAME, path: LEARN_PATH }]} />
        <p className="label rise">(Learn)</p>
        <h1 id="learn-title" className="h-display h-xl rise" style={{ ['--i' as string]: 1 }}>
          AI in a
          <br />
          <em className="accent-serif">minute.</em>
        </h1>
        <p className="lede rise" style={{ ['--i' as string]: 2 }}>
          Plain explanations of the AI words you keep hearing. Each one takes about a minute, with a small animation to show how it works.
        </p>
      </section>

      <section className="wrap lh-list" aria-label="Terms">
        <div className="l-tiles">
          {learnTerms.map((t, i) => (
            <TermTile key={t.slug} term={t} num={String(i + 1).padStart(2, '0')} />
          ))}
        </div>
      </section>

      <section className="wrap section-tight" aria-labelledby="learn-cta-title" data-reveal>
        <div className="cta-band">
          <div>
            <p className="label label--on-ink">Learn with me</p>
            <h2 id="learn-cta-title" className="h-display cta-band__title">
              Want to learn AI <em className="accent-serif accent-serif--blue">with me?</em>
            </h2>
            <p className="lh-cta-note">Message me on LinkedIn and tell me which term you want explained next.</p>
          </div>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn--blue">
            Message me on LinkedIn <ArrowUpRight />
          </a>
        </div>
      </section>
    </div>
  )
}
