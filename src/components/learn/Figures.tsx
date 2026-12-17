import type { CSSProperties } from 'react'

/**
 * The small looping pictures on the /learn pages. Markup only: all motion is CSS
 * (src/app/learn/learn.css) and stops for people who ask for reduced motion, who
 * then see each picture in its finished state.
 */

const v = (n: number) => ({ '--v': n }) as CSSProperties

/** Goal, tool, check, and round again. */
function AgentFigure() {
  return (
    <div className="lf lf-agent">
      <div className="lf-agent__row">
        <span className="lf-node lf-agent__n1">Goal</span>
        <span className="lf-node lf-agent__n2">Use a tool</span>
        <span className="lf-node lf-agent__n3">Check</span>
      </div>
      <div className="lf-agent__track">
        <span className="lf-agent__dot" />
      </div>
      <div className="lf-agent__back" />
      <p className="lf-note">repeats until the job is done</p>
    </div>
  )
}

/** One word at a time: three options are scored, the likeliest joins the sentence. */
function LlmFigure() {
  return (
    <div className="lf lf-llm">
      <p className="lf-step">The sentence so far</p>
      <p className="lf-llm__sent">
        <span>The</span> <span>sky</span> <span>is</span> <span className="lf-llm__w lf-llm__w1">blue</span>{' '}
        <span className="lf-llm__w lf-llm__w2">today</span>
      </p>
      <p className="lf-step">Likely next words</p>
      <div className="lf-llm__sets">
        <ul className="lf-llm__set lf-llm__set1">
          <li className="is-win">
            <span>blue</span>
            <i style={v(0.9)} />
          </li>
          <li>
            <span>clear</span>
            <i style={v(0.48)} />
          </li>
          <li>
            <span>falling</span>
            <i style={v(0.2)} />
          </li>
        </ul>
        <ul className="lf-llm__set lf-llm__set2">
          <li className="is-win">
            <span>today</span>
            <i style={v(0.82)} />
          </li>
          <li>
            <span>and</span>
            <i style={v(0.55)} />
          </li>
          <li>
            <span>above</span>
            <i style={v(0.24)} />
          </li>
        </ul>
      </div>
      <p className="lf-note">the likeliest word joins the sentence, then it starts again</p>
    </div>
  )
}

/** Agent, through MCP, to whichever tool is needed. */
function McpFigure() {
  return (
    <div className="lf lf-mcp">
      <div className="lf-mcp__row">
        <span className="lf-node lf-mcp__agent">Agent</span>
        <span className="lf-mcp__wire">
          <i />
        </span>
        <span className="lf-node lf-mcp__hub">MCP</span>
        <span className="lf-mcp__wire lf-mcp__wire--2">
          <i />
        </span>
        <span className="lf-mcp__tools">
          <span>CRM</span>
          <span>Email</span>
          <span>Calendar</span>
        </span>
      </div>
      <p className="lf-note">one plug, many tools</p>
    </div>
  )
}

/** Question, search three documents, one matches, the answer is written from it. */
function RagFigure() {
  return (
    <div className="lf lf-rag">
      <p className="lf-step">1. Question</p>
      <p className="lf-rag__q">What is our refund policy?</p>
      <p className="lf-step">2. Search the documents</p>
      <div className="lf-rag__docs">
        <span className="lf-rag__doc lf-rag__d1">
          <b>Pricing</b>
          <i />
          <i />
        </span>
        <span className="lf-rag__doc lf-rag__d2">
          <b>Refund policy</b>
          <i />
          <i />
        </span>
        <span className="lf-rag__doc lf-rag__d3">
          <b>Team handbook</b>
          <i />
          <i />
        </span>
      </div>
      <p className="lf-step">3. Answer</p>
      <p className="lf-rag__a">
        Written from <mark>Refund policy</mark>
      </p>
    </div>
  )
}

/** The name is always in view; the steps arrive when a task matches. */
function SkillFigure() {
  return (
    <div className="lf lf-skill">
      <div className="lf-skill__card">
        <p className="lf-skill__file">follow-up/SKILL.md</p>
        <p className="lf-skill__head">
          <b>name + description</b> <span>· always visible</span>
        </p>
        <ol className="lf-skill__steps">
          <li>1. Read the call notes</li>
          <li>2. Find the contact in the CRM</li>
          <li>3. Find free times</li>
          <li>4. Show the email card</li>
        </ol>
      </div>
      <p className="lf-note">steps load only when the task matches</p>
    </div>
  )
}

/** A confident answer, then a check that finds nothing behind it. */
function HallucinationFigure() {
  return (
    <div className="lf lf-ha">
      <p className="lf-step">1. Question</p>
      <p className="lf-ha__q">Where did you read that?</p>
      <p className="lf-step">2. The AI answers</p>
      <div className="lf-ha__a">
        <p>The Big Sleep Report, 2019, page 42.</p>
        <p className="lf-ha__sure">
          <span>Sounds sure</span>
          <b>
            <i />
          </b>
        </p>
      </div>
      <p className="lf-step">3. Check it</p>
      <p className="lf-ha__check">
        <span>✕</span> No such report exists
      </p>
    </div>
  )
}

/** Four messages fit. The fifth pushes the first, the one with the name, out of view. */
function ContextFigure() {
  return (
    <div className="lf lf-cw">
      <div className="lf-cw__view">
        <ul className="lf-cw__list">
          <li>My name is Sara</li>
          <li>Plan a trip to Hunza</li>
          <li>Make it three days</li>
          <li>Add a boat ride</li>
          <li>What is my name?</li>
        </ul>
        <div className="lf-cw__frame">
          <span>Context window</span>
        </div>
      </div>
      <p className="lf-cw__a">I can&apos;t see your name in this chat.</p>
      <p className="lf-note">the first message no longer fits</p>
    </div>
  )
}

/** Six words start mixed up and settle into two groups. --x and --y are where each one starts from. */
function EmbeddingsFigure() {
  const words: [string, string, number, number][] = [
    ['car', 'v1', 150, 96],
    ['vehicle', 'v2', 60, 150],
    ['truck', 'v3', 24, 100],
    ['banana', 'f1', -110, -92],
    ['mango', 'f2', -20, -110],
    ['apple', 'f3', -128, -66],
  ]
  return (
    <div className="lf lf-em">
      <p className="lf-em__num">
        <b>car</b> <span>becomes</span> <code>0.82, 0.11, 0.47 ...</code>
      </p>
      <div className="lf-em__map">
        <span className="lf-em__ring lf-em__ring--v" />
        <span className="lf-em__ring lf-em__ring--f" />
        {words.map(([word, pos, x, y]) => (
          <span key={word} className={`lf-em__w lf-em__${pos}`} style={{ '--x': `${x}px`, '--y': `${y}px` } as CSSProperties}>
            {word}
          </span>
        ))}
      </div>
      <p className="lf-note">close together means similar in meaning</p>
    </div>
  )
}

/** Examples go into the model; the same request then gets a different answer. */
function FineTuningFigure() {
  return (
    <div className="lf lf-ft">
      <div className="lf-ft__row">
        <div className="lf-ft__ex">
          <span>Example 1</span>
          <span>Example 2</span>
          <span>Example 3</span>
        </div>
        <span className="lf-ft__wire">
          <i />
        </span>
        <div className="lf-ft__model">
          <i />
          <b>Model</b>
        </div>
      </div>
      <p className="lf-step">Tell them the order is late</p>
      <p className="lf-ft__out lf-ft__out--before">
        <b>Before</b> <span>Your order is delayed.</span>
      </p>
      <p className="lf-ft__out lf-ft__out--after">
        <b>After</b> <span>Hi Sara, sorry! Your order is running late.</span>
      </p>
    </div>
  )
}

/** Four answers pass under the checker one by one, then the score. */
function EvalsFigure() {
  const tests: [string, boolean][] = [
    ['Refund', true],
    ['Price', true],
    ['Hours', false],
    ['Stock', true],
  ]
  return (
    <div className="lf lf-ev">
      <p className="lf-step">Test answers</p>
      <div className="lf-ev__belt">
        <ul className="lf-ev__track">
          {tests.map(([name, ok]) => (
            <li key={name} className={ok ? 'is-ok' : 'is-bad'}>
              <span>{name}</span>
              <b>{ok ? '✓' : '✕'}</b>
            </li>
          ))}
        </ul>
        <span className="lf-ev__check" />
      </div>
      <div className="lf-ev__score">
        <span>Score</span>
        <b>3 of 4 passed</b>
      </div>
      <p className="lf-note">fix what failed, then run the same tests again</p>
    </div>
  )
}

const FIGURES: Record<string, () => React.JSX.Element> = {
  'ai-agent': AgentFigure,
  llm: LlmFigure,
  mcp: McpFigure,
  rag: RagFigure,
  'agent-skills': SkillFigure,
  hallucination: HallucinationFigure,
  'context-window': ContextFigure,
  embeddings: EmbeddingsFigure,
  'fine-tuning': FineTuningFigure,
  evals: EvalsFigure,
}

export function TermFigure({ slug }: { slug: string }) {
  const Figure = FIGURES[slug]
  return <Figure />
}
