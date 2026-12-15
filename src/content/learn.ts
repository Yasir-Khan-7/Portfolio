/**
 * "AI in a Minute": one short page per AI term, each with a small animation.
 * Every word on /learn and /learn/<slug> lives here. Only terms listed here exist;
 * there are no placeholders for terms that are not written yet.
 */

export type LearnTone = 'lilac' | 'blue' | 'green' | 'yellow' | 'peach'

export type LearnTerm = {
  slug: string
  /** Two letters on the coloured tile. */
  sym: string
  /** Short name used on tiles and in breadcrumbs. */
  name: string
  cat: string
  tone: LearnTone
  /** The H1, written as the question people search for. */
  title: string
  /** One-line answer. */
  line: string
  /** Three plain bullets. */
  simple: [string, string, string]
  example: string
  /** Sits under the animation. */
  caption: string
  faq: { q: string; a: string }[]
  metaTitle: string
  description: string
  keywords: string[]
  /** Where to go next: a journal post when one exists, otherwise the contact page. */
  next: { lead: string; label: string; href: string }
  published: string // ISO date
}

export const LEARN_NAME = 'AI in a Minute'
export const LEARN_PATH = '/learn'

const CONTACT = { label: 'Start a project', href: '/contact' }

export const learnTerms: LearnTerm[] = [
  {
    slug: 'ai-agent',
    sym: 'Ag',
    name: 'AI agent',
    cat: 'Agents',
    tone: 'lilac',
    title: 'What is an AI agent?',
    line: 'A model that takes actions, not just answers.',
    simple: [
      'A chatbot answers your question and stops.',
      'An agent gets a goal, picks a tool, uses it and checks the result.',
      'It repeats that until the job is done, or until it needs you.',
    ],
    example: 'Follow up on a call: read the notes, check the CRM, draft the email.',
    caption: 'The loop: goal, tool, check. That loop is what makes it an agent.',
    faq: [
      {
        q: 'What is the difference between an AI agent and a chatbot?',
        a: 'A chatbot answers your message and stops. An agent is given a goal and a set of tools. It picks a tool, uses it, checks the result and keeps going until the job is done or it needs you.',
      },
      {
        q: 'Does an AI agent need an LLM?',
        a: 'Almost always, yes. The LLM is the part that reads the goal and decides the next step. The tools around it are what let it act.',
      },
      {
        q: 'What can an AI agent do?',
        a: 'Whatever its tools allow: search a CRM, read a file, draft an email, book a meeting. Without tools it can only write text.',
      },
    ],
    metaTitle: 'What Is an AI Agent? A One Minute Explanation',
    description:
      'An AI agent is a model that takes actions, not just answers. It gets a goal, picks a tool, uses it and checks the result, in a loop. Explained in one minute with a small animation.',
    keywords: ['what is an AI agent', 'AI agent', 'AI agent explained', 'AI agent vs chatbot', 'agent loop', 'how AI agents work'],
    next: { lead: 'Need an agent built for your team?', ...CONTACT },
    published: '2026-12-16',
  },
  {
    slug: 'llm',
    sym: 'Ll',
    name: 'LLM',
    cat: 'AI basics',
    tone: 'blue',
    title: 'What is an LLM?',
    line: 'A model trained on text that predicts the next word.',
    simple: [
      'LLM stands for large language model.',
      'It has read a huge amount of text and learned which words tend to follow which.',
      'It writes an answer one small piece at a time, each time picking a likely next piece.',
    ],
    example: 'Type "The capital of France is" and the most likely next word is "Paris".',
    caption: 'One word at a time: score the options, pick one, repeat.',
    faq: [
      {
        q: 'What does LLM stand for?',
        a: 'Large language model. "Large" refers to the amount of text it was trained on and to the size of the model itself.',
      },
      {
        q: 'Is ChatGPT an LLM?',
        a: 'ChatGPT is an app. The LLM is the model behind it, such as GPT. Claude, Gemini and Llama are other LLM families.',
      },
      {
        q: 'Does an LLM know facts?',
        a: 'It learned patterns from its training text, so it often gets facts right, but it does not look anything up by itself. That is why it can sound sure and still be wrong.',
      },
    ],
    metaTitle: 'What Is an LLM? Large Language Models in One Minute',
    description:
      'An LLM (large language model) is a model trained on text that predicts the next word. See how it writes an answer one word at a time, explained in one minute with a small animation.',
    keywords: ['what is an LLM', 'LLM meaning', 'large language model', 'LLM explained', 'how does an LLM work', 'next word prediction'],
    next: { lead: 'Want an LLM working inside your product?', ...CONTACT },
    published: '2026-12-16',
  },
  {
    slug: 'mcp',
    sym: 'Mc',
    name: 'MCP',
    cat: 'MCP',
    tone: 'green',
    title: 'What is MCP?',
    line: 'One standard way to plug AI agents into your tools.',
    simple: [
      'MCP stands for Model Context Protocol.',
      'Each system gets one MCP server: one for the CRM, one for email, one for the calendar.',
      'Any agent that speaks MCP can then use them, with no custom glue code.',
    ],
    example: 'Connect the CRM once, and every MCP-ready agent can search your accounts.',
    caption: 'Requests go from the agent, through MCP, to the right tool.',
    faq: [
      {
        q: 'What does MCP stand for?',
        a: 'Model Context Protocol. It is an open standard, first released by Anthropic, for connecting AI apps to tools and data.',
      },
      {
        q: 'What is an MCP server?',
        a: 'The adapter for one system. It lists the tools that system offers, such as "search accounts", and runs them when an agent asks.',
      },
      {
        q: 'Do I need MCP to build an agent?',
        a: 'No. You can wire tools in by hand. MCP saves you from doing that again for every agent and every app.',
      },
    ],
    metaTitle: 'What Is MCP? Model Context Protocol in One Minute',
    description:
      'MCP (Model Context Protocol) is one standard way to plug AI agents into your tools. One server per system, usable by any MCP-ready agent. Explained in one minute with a small animation.',
    keywords: ['what is MCP', 'Model Context Protocol', 'MCP explained', 'MCP server', 'MCP meaning', 'MCP for AI agents'],
    next: {
      lead: 'Go deeper: how I built one MCP server that became the template for the next five.',
      label: 'Read the post',
      href: '/journal/mcp-server-template',
    },
    published: '2026-12-16',
  },
  {
    slug: 'rag',
    sym: 'Rg',
    name: 'RAG',
    cat: 'AI basics',
    tone: 'yellow',
    title: 'What is RAG?',
    line: 'Look up the right documents first, then answer.',
    simple: [
      'RAG stands for retrieval-augmented generation.',
      'Before the model answers, the system searches your documents for the parts that match the question.',
      'The model then writes its answer from those parts, so it can use facts it was never trained on.',
    ],
    example: 'Ask "What is our refund policy?" and it finds the policy page first, then answers from it.',
    caption: 'Search first, answer second. The answer comes from the document that matched.',
    faq: [
      {
        q: 'What does RAG stand for?',
        a: 'Retrieval-augmented generation. Retrieval is the search step. Generation is the model writing the answer.',
      },
      {
        q: 'Why use RAG instead of just asking the model?',
        a: 'A model only knows what was in its training text. RAG hands it your own, current documents at the moment of the question, so the answer can be based on them and can point to the source.',
      },
      {
        q: 'Does RAG stop a model from making things up?',
        a: 'It helps, because the model has the right text in front of it. It does not remove the risk. If the search finds the wrong document, the answer will be wrong too.',
      },
    ],
    metaTitle: 'What Is RAG? Retrieval-Augmented Generation in One Minute',
    description:
      'RAG (retrieval-augmented generation) means the system looks up the right documents first, then the model answers from them. Explained in one minute with a small animation.',
    keywords: ['what is RAG', 'retrieval-augmented generation', 'RAG explained', 'RAG meaning', 'RAG in AI', 'how does RAG work'],
    next: { lead: 'Want answers from your own documents?', ...CONTACT },
    published: '2026-12-16',
  },
  {
    slug: 'agent-skills',
    sym: 'Sk',
    name: 'Agent skill',
    cat: 'Skills',
    tone: 'peach',
    title: 'What is an agent skill?',
    line: 'Written know-how an agent loads only when it needs it.',
    simple: [
      'A skill is a folder with a SKILL.md file inside.',
      'The agent sees only its name and description until a task matches.',
      'Then it reads the steps: which tools, in what order, and how to show the result.',
    ],
    example: 'A follow-up skill: notes first, then the CRM, then the calendar, then an email card.',
    caption: 'The name is always visible. The steps load when they are needed.',
    faq: [
      {
        q: 'What is the difference between a skill and an MCP server?',
        a: 'An MCP server gives an agent access to a system: it lists tools and runs them. A skill tells the agent how to use those tools for a job: which one goes first, which source to trust, and what done looks like. You usually want both.',
      },
      {
        q: 'What is inside a SKILL.md file?',
        a: 'A name, a description and the steps for one job. The folder can also hold reference files and scripts, which the agent opens only when a step needs them.',
      },
    ],
    metaTitle: 'What Is an Agent Skill? SKILL.md in One Minute',
    description:
      'An agent skill is written know-how an AI agent loads only when it needs it: a folder with a SKILL.md file that lists the steps for one job. Explained in one minute with a small animation.',
    keywords: ['what is an agent skill', 'agent skills', 'SKILL.md', 'Claude skills', 'skills vs MCP', 'agent skills explained'],
    next: {
      lead: 'Go deeper: how to write skills that make your tools work together.',
      label: 'Read the post',
      href: '/journal/agent-skills-mcp-tools',
    },
    published: '2026-12-16',
  },
]

export const getTerm = (slug: string) => learnTerms.find((t) => t.slug === slug)!
export const termPath = (t: Pick<LearnTerm, 'slug'>) => `${LEARN_PATH}/${t.slug}`
