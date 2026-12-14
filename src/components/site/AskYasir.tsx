'use client'

import { useEffect, useRef, useState } from 'react'
import { asset } from '@/lib/site'
import './ask.css'

type Msg = { role: 'user' | 'assistant'; content: string }

const STARTERS = ['What does Yasir do?', 'Which AI projects has he built?', 'What services does he offer?', 'How can I work with him?']

const STILL = asset('/images/assistant/robot.webp')
const LOOP = asset('/images/assistant/robot-loop.webp')

const URL = /(https?:\/\/[^\s<>()]+[^\s<>().,;:!?'"])/g

/** A link's visible text: no scheme, and long addresses cut short. */
const label = (url: string) => {
  const t = url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
  return t.length > 42 ? `${t.slice(0, 40)}…` : t
}

/** Plain text with links made clickable. Internal links stay in this tab. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(URL).map((part, i) => {
        if (i % 2 === 0) return part
        const internal = part.startsWith('https://developwithyasir.com')
        const href = internal ? part.replace('https://developwithyasir.com', '') || '/' : part
        return (
          <a key={i} href={href} {...(internal ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
            {label(part)}
          </a>
        )
      })}
    </>
  )
}

export default function AskYasir() {
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const logRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  // True when little height is left, for example while a phone keyboard is open.
  const [short, setShort] = useState(false)
  const abort = useRef<AbortController | null>(null)
  // The robot moves on hover and while the empty panel is open, unless the visitor asked for less motion.
  const [hover, setHover] = useState(false)
  const [calm, setCalm] = useState(true)

  // The button only appears where the assistant is actually set up.
  useEffect(() => {
    fetch('/api/ask')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setReady(Boolean(d?.ready)))
      .catch(() => setReady(false))
    setCalm(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    return () => abort.current?.abort()
  }, [])

  useEffect(() => {
    if (!open) return
    // On touch screens focusing would open the keyboard over the greeting, so wait for a tap.
    if (!window.matchMedia('(pointer: coarse)').matches) inputRef.current?.focus()
    // Escape closes the panel wherever focus happens to be.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        launcherRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Keep the panel inside the part of the screen that is really visible. A phone
  // keyboard covers the bottom of the page without resizing it, so the panel is
  // lifted above the keyboard and sized to the space that is left.
  useEffect(() => {
    const vv = window.visualViewport
    const root = rootRef.current
    if (!open || !vv || !root) return
    const fit = () => {
      const lift = Math.max(0, window.innerHeight - vv.height - vv.offsetTop)
      root.style.setProperty('--ask-h', `${Math.round(vv.height)}px`)
      root.style.setProperty('--ask-lift', `${Math.round(lift)}px`)
      setShort(vv.height < 560)
    }
    fit()
    vv.addEventListener('resize', fit)
    vv.addEventListener('scroll', fit)
    return () => {
      vv.removeEventListener('resize', fit)
      vv.removeEventListener('scroll', fit)
      root.style.removeProperty('--ask-h')
      root.style.removeProperty('--ask-lift')
      setShort(false)
    }
  }, [open])

  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, busy, error])

  const close = () => {
    setOpen(false)
    launcherRef.current?.focus()
  }

  const ask = async (question: string) => {
    const q = question.trim()
    if (!q || busy) return
    const history: Msg[] = [...messages, { role: 'user', content: q }]
    setMessages([...history, { role: 'assistant', content: '' }])
    setInput('')
    setError(null)
    setBusy(true)
    const mine = new AbortController()
    abort.current = mine
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
        signal: mine.signal,
      })
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error ?? 'Something went wrong. Try again.')
      }
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let answer = ''
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        answer += decoder.decode(value, { stream: true })
        setMessages([...history, { role: 'assistant', content: answer }])
      }
      if (!answer.trim()) throw new Error('No answer came back. Try again.')
    } catch (e) {
      if (mine.signal.aborted) return
      setMessages(history)
      setError(e instanceof Error ? e.message : 'Something went wrong. Try again.')
    } finally {
      if (abort.current === mine) setBusy(false)
    }
  }

  if (!ready) return null

  const last = messages[messages.length - 1]
  const thinking = busy && last?.role === 'assistant' && !last.content

  return (
    <div className="ask" ref={rootRef} data-open={open} data-short={short}>
      {open && (
        <section className="ask__panel" role="dialog" aria-label="Ask about Yasir">
          <header className="ask__head">
            <span className="ask__dot" aria-hidden />
            <div>
              <h2>Ask about Yasir</h2>
              <p>Answers come from this site only.</p>
            </div>
            <button type="button" className="ask__close" onClick={close} aria-label="Close">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </header>

          <div className="ask__log" ref={logRef} aria-live="polite">
            {messages.length === 0 && (
              <div className="ask__intro">
                <img className="ask__robot" src={calm ? STILL : LOOP} alt="" width={calm ? 120 : 200} height={calm ? 149 : 160} />
                <p>Hi. Ask me about Yasir&apos;s work, skills, projects or how to reach him.</p>
                <ul>
                  {STARTERS.map((s) => (
                    <li key={s}>
                      <button type="button" onClick={() => ask(s)}>
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {messages.map((m, i) =>
              m.content ? (
                <p key={i} className={`ask__msg ask__msg--${m.role}`}>
                  {m.role === 'assistant' ? <Rich text={m.content} /> : m.content}
                </p>
              ) : null,
            )}
            {thinking && (
              <p className="ask__msg ask__msg--assistant ask__typing" aria-label="Writing an answer">
                <i />
                <i />
                <i />
              </p>
            )}
            {error && (
              <p className="ask__error" role="alert">
                {error}
              </p>
            )}
          </div>

          <form
            className="ask__form"
            onSubmit={(e) => {
              e.preventDefault()
              ask(input)
            }}
          >
            <label className="sr-only" htmlFor="ask-input">
              Your question
            </label>
            <textarea
              id="ask-input"
              ref={inputRef}
              rows={1}
              maxLength={600}
              placeholder="Ask a question"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  ask(input)
                }
              }}
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
          <p className="ask__note">AI answers can be wrong. For anything important, use the contact page. Robot model: Fixer Robot by Lagst.</p>
        </section>
      )}

      {!open && (
        <img className="ask__mascot" src={hover && !calm ? LOOP : STILL} alt="" width={hover && !calm ? 130 : 84} height={104} loading="lazy" aria-hidden />
      )}
      <button
        ref={launcherRef}
        type="button"
        className="ask__launcher"
        onClick={() => (open ? close() : setOpen(true))}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        aria-expanded={open}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
        </svg>
        <span>{open ? 'Close' : 'Ask about Yasir'}</span>
      </button>
    </div>
  )
}
