import Link from 'next/link'
import { hero } from '@/content/site'
import { ArrowUpRight } from '@/components/site/icons'
import { HeroLaptop } from './HeroLaptop'

export function Hero() {
  return (
    <section className="wrap hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="label label--rule rise" style={{ ['--i' as string]: 0 }}>
          {hero.label}
        </p>
        <h1 id="hero-title" className="h-display h-xl hero__title rise" style={{ ['--i' as string]: 1 }}>
          {hero.headline[0]}
          <br />
          {hero.headline[1]}
          <br />
          {hero.headline[2]}
          <em className="accent-serif">{hero.accent}</em>
        </h1>
        <p className="lede rise" style={{ ['--i' as string]: 2 }}>
          {hero.lede}
        </p>
        <div className="btn-row hero__ctas rise" style={{ ['--i' as string]: 3 }}>
          <Link href="/work" className="btn btn--ink">
            View selected work <ArrowUpRight />
          </Link>
          <Link href="/contact" className="btn btn--ghost">
            Book an intro call <ArrowUpRight />
          </Link>
        </div>
        <dl className="hero__facts rise" style={{ ['--i' as string]: 4 }}>
          {hero.facts.map((f) => (
            <div key={f.k}>
              <dt className="mono">{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="hero__art">
        <HeroLaptop />
        <p className="hero-medal rise" style={{ ['--i' as string]: 6 }}>
          ★ {hero.medal}
        </p>
      </div>
    </section>
  )
}
