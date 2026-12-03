'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Reading progress bar plus the story rail: fills as you scroll and lights each step number. */
export function StoryRail({ children }: { children: ReactNode }) {
  const story = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = story.current
    if (!el) return
    const steps = Array.from(el.querySelectorAll<HTMLElement>('.jp-ch'))
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
      const r = el.getBoundingClientRect()
      const mid = window.innerHeight * 0.5
      el.style.setProperty('--p', `${Math.max(0, Math.min(1, (mid - r.top) / r.height)) * 100}%`)
      steps.forEach((s) => {
        const h = s.querySelector('h2')
        if (h) s.classList.toggle('is-on', h.getBoundingClientRect().top < mid)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <>
      <div className="jp-prog" ref={bar} aria-hidden="true" />
      <div className="jp-story" ref={story}>
        <div className="jp-rail" aria-hidden="true">
          <i />
        </div>
        {children}
      </div>
    </>
  )
}

const USE_CASES = [
  { name: 'CRM server', tools: ['search_accounts', 'get_contact', 'log_activity'], source: 'CRM API' },
  { name: 'ERP server', tools: ['get_stock', 'list_orders', 'create_quote'], source: 'ERP database' },
  { name: 'Docs server', tools: ['search_docs', 'read_page', 'list_recent'], source: 'Document store' },
  { name: 'Data server', tools: ['run_query', 'describe_table'], source: 'Data warehouse' },
]

/** The use-case layer under the shared core, cycling through example servers. */
export function UseCaseSwap() {
  const [i, setI] = useState(0)
  const [out, setOut] = useState(false)

  useEffect(() => {
    if (reducedMotion()) return
    let swap: ReturnType<typeof setTimeout>
    const t = setInterval(() => {
      setOut(true)
      swap = setTimeout(() => {
        setI((n) => (n + 1) % USE_CASES.length)
        setOut(false)
      }, 350)
    }, 2800)
    return () => {
      clearInterval(t)
      clearTimeout(swap)
    }
  }, [])

  const u = USE_CASES[i]
  const fade = `jp-fade${out ? ' is-out' : ''}`
  return (
    <div className="jp-card jp-zone">
      <div className="jp-zh">
        <b className={fade}>{u.name}</b>
        <span>Changes per use case</span>
      </div>
      <p className="jp-lbl">Tools</p>
      <div className={`jp-chips ${fade}`}>
        {u.tools.map((t) => (
          <span key={t} className="jp-chip jp-chip--code">
            {t}
          </span>
        ))}
      </div>
      <p className="jp-lbl">Talks to</p>
      <div className={`jp-chips ${fade}`}>
        <span className="jp-chip jp-chip--src">{u.source}</span>
      </div>
    </div>
  )
}

const STEPS = [
  { n: 1, title: 'Pick up the structure', sub: 'core untouched' },
  { n: 2, title: 'Change tools and logic', sub: 'the real thinking' },
  { n: 3, title: "Test what's new", sub: 'new tools only' },
  { n: 4, title: 'Deploy', sub: 'same pipeline' },
]

/** The four-step loop, replayed for servers two to six. */
export function StepLoop() {
  const [tick, setTick] = useState<number | null>(null)

  useEffect(() => {
    if (reducedMotion()) return
    setTick(0)
    const t = setInterval(() => setTick((n) => ((n ?? 0) + 1) % 20), 1100)
    return () => clearInterval(t)
  }, [])

  const step = tick === null ? -1 : tick % 4
  const server = tick === null ? null : 2 + Math.floor(tick / 4)
  const node = (k: number) => (
    <div className={`jp-nd${step === k ? ' is-act' : ''}`}>
      <em>step {STEPS[k].n}</em>
      <b>{STEPS[k].title}</b>
      <small>{STEPS[k].sub}</small>
    </div>
  )
  return (
    <div className="jp-loop">
      {node(0)}
      <div className="jp-ar" aria-hidden="true">
        →
      </div>
      {node(1)}
      <div className="jp-ar" aria-hidden="true">
        ↑
      </div>
      <div className="jp-hub">
        <b>{server === null ? 'Servers 2 to 6' : `Server ${server}`}</b>
        {server !== null && <span>of 6</span>}
      </div>
      <div className="jp-ar" aria-hidden="true">
        ↓
      </div>
      {node(3)}
      <div className="jp-ar" aria-hidden="true">
        ←
      </div>
      {node(2)}
    </div>
  )
}

const BUILDS = [1, 2, 3, 4, 5, 6]
const SCRATCH = BUILDS.map((n) => n)
const TEMPLATE = BUILDS.map((n) => 1.4 + (n - 1) * 0.3)

/** Total effort across six builds. The shape is illustrative, not measured hours. */
export function PaybackChart() {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { w, h } = size
  const small = w < 520
  const L = 8
  const R = small ? 78 : 126
  const T = 22
  const B = 34
  const x = (i: number) => L + 12 + (i * (w - L - R - 24)) / 5
  const y = (v: number) => T + (h - T - B) * (1 - v / 6.3)
  const path = (a: number[]) => a.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ')

  return (
    <div className="jp-chart" ref={box}>
      {w > 0 && (
        <svg role="img" aria-label="Total effort across six builds: the template line falls below the from-scratch line from build 2 onward">
          {[0, 2, 4, 6].map((v) => (
            <line key={v} x1={L} x2={w - R + 20} y1={y(v)} y2={y(v)} stroke="var(--j-line)" />
          ))}
          {BUILDS.map((n, i) => (
            <text key={n} x={x(i)} y={h - 10} textAnchor="middle">
              {small ? n : `Build ${n}`}
            </text>
          ))}
          <path className="jp-draw" pathLength={1} d={path(SCRATCH)} fill="none" stroke="var(--j-mute)" strokeWidth={2.5} strokeLinecap="round" />
          <path className="jp-draw" pathLength={1} d={path(TEMPLATE)} fill="none" stroke="var(--j-blue)" strokeWidth={3.5} strokeLinecap="round" />
          {TEMPLATE.map((v, i) => (
            <circle key={i} cx={x(i)} cy={y(v)} r={4.5} fill="var(--j-card)" stroke="var(--j-blue)" strokeWidth={2.5} />
          ))}
          <text className="jp-chart__lab" x={x(5) + 10} y={y(SCRATCH[5]) + 5} style={{ fill: 'var(--j-mute)' }}>
            {small ? 'Scratch' : 'From scratch'}
          </text>
          <text className="jp-chart__lab" x={x(5) + 10} y={y(TEMPLATE[5]) + 5} style={{ fill: 'var(--j-blue)' }}>
            {small ? 'Template' : 'With template'}
          </text>
          <text x={x(1)} y={y(TEMPLATE[1]) + 40} textAnchor="middle" style={{ fill: 'var(--j-ink)' }}>
            Ahead from here
          </text>
          <line x1={x(1)} x2={x(1)} y1={y(TEMPLATE[1]) + 9} y2={y(TEMPLATE[1]) + 24} stroke="var(--j-ink)" strokeWidth={1} />
          <text x={L} y={T - 6}>
            Total effort
          </text>
        </svg>
      )}
    </div>
  )
}
