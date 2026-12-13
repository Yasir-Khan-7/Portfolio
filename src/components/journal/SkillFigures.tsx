'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Icons: Lucide (ISC licence), drawn inline so nothing is fetched. */
const ICONS = {
  notes: <><path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" /><path d="M2 6h4M2 10h4M2 14h4M2 18h4" /><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" /></>,
  contact: <><path d="M16 2v2M8 2v2" /><path d="M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" /><circle cx="12" cy="11" r="3" /><rect x="3" y="4" width="18" height="18" rx="2" /></>,
  calendar: <><path d="M8 2v4M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" /></>,
  mail: <><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>,
  puzzle: <path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />,
  sparkles: <><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /><path d="M20 3v4M22 5h-4M4 17v2M5 18H3" /></>,
  link: <><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></>,
  list: <><path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8" /></>,
  panel: <><rect width="18" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" /></>,
  blocks: <><rect width="7" height="7" x="14" y="3" rx="1" /><path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3" /></>,
  check: <path d="M20 6 9 17l-5-5" />,
  send: <><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" /><path d="m21.854 2.147-10.94 10.939" /></>,
  alert: <><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4M12 17h.01" /></>,
  ok: <><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></>,
  message: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  file: <><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8" /></>,
  braces: <><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" /><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" /></>,
  code: <><path d="M10 12.5 8 15l2 2.5M14 12.5l2 2.5-2 2.5" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" /></>,
  folder: <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />,
  play: <polygon points="6 3 20 12 6 21 6 3" />,
  server: <><rect width="20" height="8" x="2" y="2" rx="2" /><rect width="20" height="8" x="2" y="14" rx="2" /><path d="M6 6h.01M6 18h.01" /></>,
  pack: <><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /><path d="M12 22V12" /><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7M7.5 4.27l9 5.15" /></>,
} satisfies Record<string, ReactNode>

type IconName = keyof typeof ICONS

export function Ic({ n }: { n: IconName }) {
  return (
    <svg className="sk-i" viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[n]}
    </svg>
  )
}

function Seg<T extends string>({ label, value, onChange, options }: { label: string; value: T; onChange: (v: T) => void; options: [T, string][] }) {
  return (
    <div className="sk-seg" role="group" aria-label={label}>
      {options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)}>
          {text}
        </button>
      ))}
    </div>
  )
}

/* ---------- Hero: five tools wired into one skill, which produces two results ---------- */
const TOOLS: [IconName, string, string][] = [
  ['notes', 'Meeting notes', 'sky'],
  ['contact', 'CRM', 'sand'],
  ['calendar', 'Calendar', 'mint'],
  ['mail', 'Email', 'peach'],
  ['puzzle', 'Your own tool', 'lilac'],
]

export function SkillFlow() {
  const flow = useRef<HTMLDivElement>(null)
  const [wires, setWires] = useState<{ d: string; out: boolean }[]>([])

  useEffect(() => {
    const el = flow.current
    if (!el) return
    const draw = () => {
      const F = el.getBoundingClientRect()
      const rel = (n: Element) => {
        const r = n.getBoundingClientRect()
        return { l: r.left - F.left, r: r.right - F.left, t: r.top - F.top, b: r.bottom - F.top, cx: r.left - F.left + r.width / 2, cy: r.top - F.top + r.height / 2 }
      }
      const all = (s: string) => Array.from(el.querySelectorAll(s))
      const toolsEl = el.querySelector('.sk-tools')
      const skillEl = el.querySelector('.sk-skill')
      if (!toolsEl || !skillEl) return
      const T = rel(toolsEl)
      const s = rel(skillEl)
      const stacked = s.t > T.b - 2
      const curve = (x1: number, y1: number, x2: number, y2: number) => {
        const f = (n: number) => n.toFixed(1)
        if (stacked) {
          const k = (y2 - y1) / 2
          return `M${f(x1)},${f(y1)} C${f(x1)},${f(y1 + k)} ${f(x2)},${f(y2 - k)} ${f(x2)},${f(y2)}`
        }
        const k = (x2 - x1) / 2
        return `M${f(x1)},${f(y1)} C${f(x1 + k)},${f(y1)} ${f(x2 - k)},${f(y2)} ${f(x2)},${f(y2)}`
      }
      const next: { d: string; out: boolean }[] = []
      if (stacked) {
        next.push({ d: curve(T.cx, T.b, s.cx, s.t), out: false })
        const first = all('.sk-out')[0]
        if (first) {
          const O = rel(first)
          next.push({ d: curve(s.cx, s.b, O.cx, O.t), out: true })
        }
      } else {
        all('.sk-tool').forEach((t) => {
          const r = rel(t)
          next.push({ d: curve(r.r, r.cy, s.l, s.cy), out: false })
        })
        all('.sk-out').forEach((o) => {
          const O = rel(o)
          next.push({ d: curve(s.r, s.cy, O.l, O.cy), out: true })
        })
      }
      setWires(next)
    }
    const ro = new ResizeObserver(draw)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="sk-flow" ref={flow} role="img" aria-label="Five tools wired into one skill, which updates your tools and prepares an email card">
      <svg className="sk-wires" aria-hidden="true">
        {wires.map((w, i) => (
          <path key={i} className={`sk-wire${w.out ? ' sk-wire--out' : ''}`} d={w.d} />
        ))}
      </svg>
      <div className="sk-tools">
        {TOOLS.map(([icon, name, tone]) => (
          <div key={name} className="jp-card sk-tool">
            <span className={`sk-ico jp-tone-${tone}`}>
              <Ic n={icon} />
            </span>
            {name}
          </div>
        ))}
      </div>
      <div className="jp-card sk-skill">
        <div className="sk-skill__head">
          <span className="sk-orb">
            <Ic n="sparkles" />
          </span>
          <div>
            <b>meeting-follow-up</b>
            <small>One skill, five tools, one result</small>
          </div>
        </div>
        <div className="sk-does">
          <span>
            <Ic n="link" />
            Which tools to use
          </span>
          <span>
            <Ic n="list" />
            In what order
          </span>
          <span>
            <Ic n="panel" />
            How to show the result
          </span>
        </div>
      </div>
      <div className="sk-outs">
        <div className="jp-card sk-out">
          <h3>
            <Ic n="blocks" />
            Updated in your tools
          </h3>
          <ul className="sk-act">
            {['Call logged on the contact', 'Deal moved to the next stage', 'Next call held in the calendar'].map((a) => (
              <li key={a}>
                <Ic n="check" />
                {a}
              </li>
            ))}
          </ul>
        </div>
        <div className="jp-card sk-out sk-out--mail">
          <h3>
            <Ic n="mail" />
            Follow-up email, ready
          </h3>
          <div className="sk-slots">
            <span className="is-on">Tue 10:00</span>
            <span>Wed 14:30</span>
            <span>Thu 11:00</span>
          </div>
          <span className="sk-sendb">
            <Ic n="send" />
            Pick a time and send
          </span>
        </div>
      </div>
    </div>
  )
}

/* ---------- Step 1: the same request, without and with a skill ---------- */
const LOG = {
  without: {
    rows: [
      ['contact', 'CRM: searches "today\'s call"', 'No match'],
      ['message', 'Asks: "Who is Mira?"', 'You explain'],
      ['mail', 'Writes a generic email', 'No times, no attachments'],
      ['calendar', 'Nothing booked, nothing logged', 'The deal stage stays old'],
    ] as [IconName, string, string][],
    tones: ['peach', 'peach', 'peach', 'peach'],
    verdict: 'Four calls, half a job. You finish the rest yourself.',
    good: false,
  },
  with: {
    rows: [
      ['notes', "Reads today's call notes", 'What was promised, what was asked'],
      ['contact', 'Finds Mira and her open deal', 'CRM is the source for who and which stage'],
      ['calendar', 'Finds three free slots', "Calendar decides when you're free"],
      ['panel', 'Shows an email card to check and send', 'Nothing goes out before you click Send'],
    ] as [IconName, string, string][],
    tones: ['sky', 'sand', 'mint', 'peach'],
    verdict: 'Same steps, same order, every time.',
    good: true,
  },
}

export function WithWithout() {
  const [k, setK] = useState<'without' | 'with'>('without')
  const d = LOG[k]
  return (
    <>
      <Seg
        label="Compare"
        value={k}
        onChange={setK}
        options={[
          ['without', 'Without a skill'],
          ['with', 'With a skill'],
        ]}
      />
      <div className="jp-card sk-logbox">
        <p className="sk-ask">&ldquo;Follow up on today&rsquo;s call with Mira.&rdquo;</p>
        <ul className="sk-log" key={k}>
          {d.rows.map(([icon, text, sub], i) => (
            <li key={text} style={{ ['--i' as string]: i }}>
              <span className={`sk-ico sk-ico--sm jp-tone-${d.tones[i]}`}>
                <Ic n={icon} />
              </span>
              <span>
                {text}
                <small>{sub}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className={`sk-verdict ${d.good ? 'is-good' : 'is-bad'}`} aria-live="polite">
        <Ic n={d.good ? 'ok' : 'alert'} />
        <span>{d.verdict}</span>
      </p>
    </>
  )
}

/* ---------- Step 2: what is in the folder, and when each file loads ---------- */
const FILES: { p: string; w: string; icon: IconName; sub: boolean; body: string }[] = [
  {
    p: 'SKILL.md',
    w: 'name always, body when the task matches',
    icon: 'file',
    sub: false,
    body: `---
name: meeting-follow-up
description: Write and send the follow-up after
  a call: email draft, next meeting, CRM update.
  Use when the user says "follow up on my call",
  "send the recap" or "book the next meeting".
---
# Meeting follow-up
1. Read the latest call notes with this person.
   Notes decide what was promised.
2. Find the contact and open deal in the CRM.
   If two contacts match, ask.
3. Find three free slots in the next 5 days.
4. Draft the email with references/email-style.md.
5. Show the email card. Send only after the
   user picks a time and clicks Send.
6. Log the call and move the deal stage.`,
  },
  {
    p: 'references/email-style.md',
    w: 'only at step 4',
    icon: 'file',
    sub: true,
    body: `# Email style
- Under 120 words
- First line: thank them, name one detail
- List what was promised, then attach it
- End with the three time options
No "just checking in". No exclamation marks.`,
  },
  {
    p: 'references/deal-stages.md',
    w: 'only at step 6',
    icon: 'braces',
    sub: true,
    body: `# Deal stages
intro call done      -> "Discovery"
pricing sent         -> "Proposal"
next call booked     -> keep stage, add task
Never move a deal backwards without asking.`,
  },
  {
    p: 'scripts/free_slots.py',
    w: 'runs at step 3, never read in full',
    icon: 'code',
    sub: true,
    body: `# Runs, isn't read into context.
# Takes busy blocks from the calendar tool,
# returns three 30-minute slots in working
# hours, spread over different days.`,
  },
]

const LEVELS = [
  ['Level 1', 'Name and description', 'Always, for every skill'],
  ['Level 2', 'The SKILL.md body', 'When the task matches'],
  ['Level 3', 'References and scripts', 'When a step needs them'],
]

export function SkillAnatomy() {
  const [i, setI] = useState(0)
  const f = FILES[i]
  const fileBtn = (n: number) => (
    <button key={FILES[n].p} type="button" className={FILES[n].sub ? 'is-sub' : undefined} aria-pressed={i === n} onClick={() => setI(n)}>
      <Ic n={FILES[n].icon} />
      {FILES[n].p.split('/').pop()}
    </button>
  )
  const dir = (name: string, sub = false) => (
    <div className={`sk-dir${sub ? ' is-sub' : ''}`}>
      <Ic n="folder" />
      {name}
    </div>
  )
  return (
    <div className="sk-cq">
      <div className="sk-anat">
        <div className="jp-card sk-tree">
          {dir('meeting-follow-up/')}
          {fileBtn(0)}
          {dir('references/', true)}
          {fileBtn(1)}
          {fileBtn(2)}
          {dir('scripts/', true)}
          {fileBtn(3)}
        </div>
        <div className="sk-peek">
          <div className="sk-peek__head">
            <span>{f.p}</span>
            <span>
              Loads: <b>{f.w}</b>
            </span>
          </div>
          <pre>{f.body}</pre>
        </div>
      </div>
      <div className="sk-levels">
        {LEVELS.map(([lvl, what, when], n) => (
          <div key={lvl} className={`sk-lvl${(i === 0 ? n < 2 : n === 2) ? ' is-on' : ''}`}>
            <b>{lvl}</b>
            {what}
            <small>{when}</small>
          </div>
        ))}
      </div>
      <p className="jp-note">Click a file to see what&rsquo;s inside and when it loads.</p>
    </div>
  )
}

/* ---------- Step 3: run the skill, one tool at a time ---------- */
const RUN: [IconName, string, string, string, string][] = [
  ['notes', 'Meeting notes', "Read today's call", 'sky', '2 promises found'],
  ['contact', 'CRM', 'Find contact and deal stage', 'sand', 'Proposal stage'],
  ['calendar', 'Calendar', 'Find three free slots', 'mint', '3 slots'],
  ['panel', 'Email card', 'You pick a time, then send', 'peach', 'Sent'],
]

export function RunSkill() {
  // -1 idle, 0..3 the step in progress, 4 finished
  const [at, setAt] = useState(-1)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), [])

  const busy = at >= 0 && at < RUN.length
  const run = () => {
    if (busy) return
    if (reducedMotion()) return setAt(RUN.length)
    const go = (n: number) => {
      setAt(n)
      if (n < RUN.length) timer.current = setTimeout(() => go(n + 1), 900)
    }
    go(0)
  }
  const msg = at < 0 ? 'Four tools, one order' : busy ? 'Running…' : 'Done. Same order every run.'
  const fill = at < 0 ? 0 : Math.min(1, (at + 0.5) / RUN.length)

  return (
    <>
      <div className="sk-runbar">
        <button type="button" className="sk-run" onClick={run} disabled={busy}>
          <Ic n="play" />
          {at === RUN.length ? 'Run it again' : 'Run the skill'}
        </button>
        <span aria-live="polite">{msg}</span>
      </div>
      <div className="sk-track">
        <i className="sk-track__fill" style={{ height: `calc((100% - 40px) * ${fill})` }} />
        {RUN.map(([icon, tool, what, tone, result], n) => {
          const state = at > n ? 'is-done' : at === n ? 'is-doing' : ''
          return (
            <div key={tool} className={`sk-stp ${state}`}>
              <span className={`sk-ico jp-tone-${tone}`}>
                <Ic n={icon} />
              </span>
              <span>
                <b>
                  {n + 1}. {what}
                </b>
                <small>{tool}</small>
              </span>
              <span className="sk-stp__st">{at > n ? result : at === n ? 'working' : 'waiting'}</span>
            </div>
          )
        })}
      </div>
    </>
  )
}

/* ---------- Step 4: skill shipped apart from the server, or with it ---------- */
export function ShipCompare() {
  const [k, setK] = useState<'sep' | 'tog'>('sep')
  return (
    <div className="sk-cq">
      <Seg
        label="Compare shipping"
        value={k}
        onChange={setK}
        options={[
          ['sep', 'Shipped separately'],
          ['tog', 'Shipped together'],
        ]}
      />
      {k === 'sep' ? (
        <div className="sk-ship">
          <div className="sk-twin">
            <div className="jp-card sk-box">
              <h3>
                <Ic n="server" />
                CRM MCP server<span className="sk-ver">v2.0</span>
              </h3>
              <div className="sk-rows">
                <code>find_contact</code>
                <code>update_stage</code>
                <code>log_call</code>
              </div>
            </div>
            <div className="jp-card sk-box">
              <h3>
                <Ic n="pack" />
                follow-up.zip<span className="sk-ver">v1.3</span>
              </h3>
              <div className="sk-rows">
                <code>calls find_contact</code>
                <code className="is-old">calls log_activity</code>
                <small>Shared in a chat months ago. Who has the latest copy?</small>
              </div>
            </div>
          </div>
          <p className="sk-verdict is-bad">
            <Ic n="alert" />
            <span>The server renamed a tool. The skill still calls the old name.</span>
          </p>
        </div>
      ) : (
        <div className="sk-ship">
          <div className="jp-card sk-box">
            <h3>
              <Ic n="server" />
              CRM MCP server<span className="sk-ver">v2.1</span>
            </h3>
            <div className="sk-twin">
              <div className="sk-rows">
                <small>Tools</small>
                <code>find_contact</code>
                <code>update_stage</code>
                <code>log_call</code>
              </div>
              <div className="sk-rows">
                <small>Skills</small>
                <code className="is-skill">skill://meeting-follow-up/SKILL.md</code>
                <code className="is-skill">skill://meeting-follow-up/references/…</code>
              </div>
            </div>
          </div>
          <p className="sk-verdict is-good">
            <Ic n="ok" />
            <span>One install, one version. Fix a tool and its skill in the same release.</span>
          </p>
        </div>
      )}
    </div>
  )
}

/* ---------- Step 5: the same result as a paragraph, or as a card you can act on ---------- */
const DRAFT = {
  to: 'Mira Santos',
  subject: 'Thanks for today, next steps',
  body: 'Hi Mira, thanks for the call. As promised, the pricing sheet and setup checklist are attached. Could we pick a time for the next call?',
}
const SLOTS = ['Tue 10:00', 'Wed 14:30', 'Thu 11:00']

export function CardDemo() {
  const [view, setView] = useState<'txt' | 'card'>('card')
  const [draft, setDraft] = useState(DRAFT)
  const [slot, setSlot] = useState(SLOTS[0])
  const [sent, setSent] = useState('')
  const set = (k: keyof typeof DRAFT) => (e: { target: { value: string } }) => setDraft((d) => ({ ...d, [k]: e.target.value }))

  return (
    <>
      <Seg
        label="Output style"
        value={view}
        onChange={setView}
        options={[
          ['txt', 'Plain text'],
          ['card', 'Rich card'],
        ]}
      />
      {view === 'txt' ? (
        <p className="jp-card sk-plain">
          I&rsquo;ve drafted a follow-up email for Mira. It thanks her for the call, mentions the pricing sheet and setup checklist you
          promised, and suggests a next call. You seem to be free on Tuesday at 10:00, Wednesday at 14:30 or Thursday at 11:00. Should I send
          it, and which time should I offer? I can also log the call in the CRM and move the deal to the next stage if you want, just let me
          know which stage.
        </p>
      ) : (
        <div className="jp-card sk-mail">
          <div className="sk-mail__head">
            <div>
              <span>Follow-up email</span>
              <span>Draft</span>
            </div>
            <div>
              <label htmlFor="sk-to">To</label>
              <input id="sk-to" value={draft.to} onChange={set('to')} />
            </div>
            <div>
              <label htmlFor="sk-subj">Subject</label>
              <input id="sk-subj" value={draft.subject} onChange={set('subject')} />
            </div>
          </div>
          <div className="sk-mail__body">
            <textarea aria-label="Email body" value={draft.body} onChange={set('body')} />
            <div className="sk-pick" role="radiogroup" aria-label="Offer a time">
              {SLOTS.map((s) => (
                <label key={s}>
                  <input type="radio" name="sk-slot" value={s} checked={slot === s} onChange={() => setSlot(s)} />
                  {s}
                </label>
              ))}
            </div>
            <div className="sk-acts">
              <button type="button" className="is-ok" onClick={() => setSent(`Sent, offering ${slot}. Call logged (demo)`)}>
                Send
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraft(DRAFT)
                  setSlot(SLOTS[0])
                  setSent('')
                }}
              >
                Reset
              </button>
              <span aria-live="polite">{sent}</span>
            </div>
          </div>
        </div>
      )}
      <p className="jp-note">Demo card with made-up names. Nothing is sent anywhere.</p>
    </>
  )
}

/* ---------- Step 6: the pre-ship checklist, remembered on this device ---------- */
const RULES = [
  'The description says what it does and when to use it, in the words people actually say',
  'The steps are numbered, in the order the tools should run',
  'It says which source wins for which question',
  'Tool details stay in the MCP server; the skill holds the process',
  "It doesn't ask for a format the server can't give",
  'SKILL.md is short; detail lives in references/',
  'The person sees a card and approves before anything is sent or saved',
  'It ships with its MCP server and is reviewed and scanned like code',
]
const STORE = 'skillrules'

export function SkillChecklist() {
  const [on, setOn] = useState<number[]>([])

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || '[]')
      if (Array.isArray(saved)) setOn(saved.filter((n) => Number.isInteger(n) && n >= 0 && n < RULES.length))
    } catch {
      /* nothing saved, or storage is blocked */
    }
  }, [])

  const toggle = (n: number) => {
    const next = on.includes(n) ? on.filter((x) => x !== n) : [...on, n]
    setOn(next)
    try {
      localStorage.setItem(STORE, JSON.stringify(next))
    } catch {
      /* storage is blocked: the ticks still work for this visit */
    }
  }
  const hint = on.length === RULES.length ? 'Ready to ship' : on.length >= 5 ? 'Close. Fix the gaps first' : 'Tick the rules your skill follows'

  return (
    <>
      <div className="sk-score">
        <b>
          {on.length} of {RULES.length}
        </b>
        <div className="sk-meter" aria-hidden="true">
          {RULES.map((_, n) => (
            <i key={n} className={n < on.length ? 'is-on' : undefined} />
          ))}
        </div>
        <span aria-live="polite">{hint}</span>
      </div>
      <ul className="sk-rules">
        {RULES.map((r, n) => (
          <li key={r}>
            <label>
              <input type="checkbox" checked={on.includes(n)} onChange={() => toggle(n)} />
              <span>{r}</span>
            </label>
          </li>
        ))}
      </ul>
    </>
  )
}
