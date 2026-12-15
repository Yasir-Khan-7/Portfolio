import Link from 'next/link'
import { ArrowRight } from '@/components/site/icons'
import { termPath, type LearnTerm } from '@/content/learn'

/** A link to one term. `row` is the compact version used under "Explore other terms". */
export function TermTile({ term, num, row }: { term: LearnTerm; num?: string; row?: boolean }) {
  if (row) {
    return (
      <Link href={termPath(term)} className={`l-tile tone-l-${term.tone}`}>
        <span className="l-sym" aria-hidden="true">
          {term.sym}
        </span>
        <span>
          <strong className="l-tile__name">{term.name}</strong>
          <span className="l-tile__line">{term.line}</span>
        </span>
      </Link>
    )
  }
  return (
    <Link href={termPath(term)} className={`l-tile tone-l-${term.tone}`}>
      <span className="l-tile__top">
        <span className="l-sym" aria-hidden="true">
          {term.sym}
        </span>
        {num && (
          <span className="l-tile__num" aria-hidden="true">
            {num}
          </span>
        )}
      </span>
      <strong className="l-tile__name">{term.name}</strong>
      <span className="l-tile__line">{term.line}</span>
      <span className="l-tile__go">
        1 minute read <ArrowRight size={14} />
      </span>
    </Link>
  )
}
