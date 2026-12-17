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
  {
    slug: 'hallucination',
    sym: 'Ha',
    name: 'Hallucination',
    cat: 'AI basics',
    tone: 'green',
    title: 'What is an AI hallucination?',
    line: 'When AI gives a wrong answer and sounds sure of it.',
    simple: [
      'A model writes what sounds likely. It does not check whether it is true.',
      'So it can invent a name, a number or a source that does not exist.',
      'The tone is the same either way, so you cannot spot it by how confident it sounds.',
    ],
    example: 'Ask for a source and it may give you a title, a year and a page number for a report nobody wrote.',
    caption: 'It sounds certain. Only a check against a real source shows that it is wrong.',
    faq: [
      {
        q: 'Why do AI models hallucinate?',
        a: 'They are trained to write text that is likely to come next, not to look facts up. When a model does not know something, a made-up answer can look just as likely to it as a true one.',
      },
      {
        q: 'How do you reduce hallucinations?',
        a: 'Give the model the right documents to answer from, ask it to show its source, allow it to say "I do not know", and test it on questions where you already know the answer.',
      },
      {
        q: 'Can hallucinations be removed completely?',
        a: 'Not with the models we have today. You can make them rarer and easier to catch, so for anything important a person should still check the answer.',
      },
    ],
    metaTitle: 'What Is an AI Hallucination? A One Minute Explanation',
    description:
      'An AI hallucination is a wrong answer that sounds sure of itself. See why models make things up and how to reduce it, explained in one minute with a small animation.',
    keywords: ['what is an AI hallucination', 'AI hallucination', 'LLM hallucination', 'why does AI make things up', 'how to reduce AI hallucinations', 'AI wrong answers'],
    next: { lead: 'Want AI answers your team can check?', ...CONTACT },
    published: '2026-12-17',
  },
  {
    slug: 'context-window',
    sym: 'Cw',
    name: 'Context window',
    cat: 'AI basics',
    tone: 'peach',
    title: 'What is a context window?',
    line: 'How much text a model can look at in one go.',
    simple: [
      'It holds everything the model can see right now: your messages, your files and its own replies.',
      'The size is counted in tokens, which are small pieces of words.',
      'When it fills up, something has to go. Many chat apps drop or shorten the oldest messages.',
    ],
    example: 'You say your name at the start of a very long chat. Later it asks who you are, because that message no longer fits.',
    caption: 'A new message comes in, the oldest one slides out of view.',
    faq: [
      {
        q: 'What is a token?',
        a: 'A small piece of text: a short word, part of a longer word, or a punctuation mark. In English, one token is about three quarters of a word on average.',
      },
      {
        q: 'Is the context window the same as memory?',
        a: 'No. The context window is only what the model can see right now. When an app remembers you between chats, it has saved some notes and puts them back into the window.',
      },
      {
        q: 'Is a bigger context window always better?',
        a: 'Not always. More text costs more and takes longer to read, and a model can miss a detail buried in the middle. Giving it the right few pages often works better than giving it everything.',
      },
    ],
    metaTitle: 'What Is a Context Window? Explained in One Minute',
    description:
      'A context window is how much text an AI model can look at in one go, counted in tokens. See why long chats forget the start, explained in one minute with a small animation.',
    keywords: ['what is a context window', 'context window', 'LLM context window', 'what is a token in AI', 'why does AI forget', 'context window vs memory'],
    next: { lead: 'Working with long documents and AI?', ...CONTACT },
    published: '2026-12-17',
  },
  {
    slug: 'embeddings',
    sym: 'Em',
    name: 'Embeddings',
    cat: 'AI basics',
    tone: 'lilac',
    title: 'What are embeddings?',
    line: 'Text turned into numbers, so AI can compare meaning.',
    simple: [
      'An embedding is a long list of numbers that stands for a piece of text.',
      'Texts with a similar meaning get similar numbers, so they sit close together.',
      'That lets a search find the right page even when it uses different words.',
    ],
    example: 'Search for "car" and it also finds "vehicle", although the two words share almost no letters.',
    caption: 'Similar meanings move close together. A real map has hundreds of directions, not two.',
    faq: [
      {
        q: 'What are embeddings used for?',
        a: 'Search by meaning, finding similar items, grouping feedback by topic, and recommendations. Many RAG systems use them to find the right documents.',
      },
      {
        q: 'What is a vector database?',
        a: 'A database built to store embeddings and quickly find the ones closest to your question. "Vector" is just the word for a list of numbers.',
      },
      {
        q: 'Are embeddings the same as keyword search?',
        a: 'No. Keyword search looks for the same words. Embeddings look for a similar meaning. Keywords are still better for exact things like an order number, so many systems use both.',
      },
    ],
    metaTitle: 'What Are Embeddings? Search by Meaning in One Minute',
    description:
      'Embeddings turn text into numbers so AI can compare meaning. See why "car" lands next to "vehicle" and how search uses it, explained in one minute with a small animation.',
    keywords: ['what are embeddings', 'embeddings explained', 'text embeddings', 'vector embeddings', 'semantic search', 'what is a vector database'],
    next: { lead: 'Want search that understands meaning?', ...CONTACT },
    published: '2026-12-17',
  },
  {
    slug: 'fine-tuning',
    sym: 'Ft',
    name: 'Fine-tuning',
    cat: 'Training',
    tone: 'blue',
    title: 'What is fine-tuning?',
    line: 'Extra training that teaches a model your way of working.',
    simple: [
      'You start with a model that is already trained, not from zero.',
      'You show it many examples of a question and the answer you would want.',
      'Its inner settings shift a little, so it answers in that style by itself.',
    ],
    example: 'Train it on your best support replies, and new replies come out in the same tone and format.',
    caption: 'Same question, before and after it has studied your examples.',
    faq: [
      {
        q: 'What is the difference between fine-tuning and RAG?',
        a: 'Fine-tuning changes how a model behaves: its tone, its format, how it does one task. RAG changes what it can read: it hands over the right documents at the moment of the question. For facts that change, use RAG.',
      },
      {
        q: 'Do I need fine-tuning?',
        a: 'Usually not as a first step. Try clear instructions, a few examples in the prompt, and RAG first. Fine-tune when those still do not give you a steady result.',
      },
      {
        q: 'How many examples does fine-tuning need?',
        a: 'It depends on the job. Some narrow tasks improve with a hundred or so good examples, harder ones need thousands. Clean, consistent examples matter more than a big pile of mixed ones.',
      },
    ],
    metaTitle: 'What Is Fine-Tuning? Fine-Tuning vs RAG in One Minute',
    description:
      'Fine-tuning is extra training that teaches a ready-made AI model your way of doing a job. See how it works and when to use RAG instead, in one minute with a small animation.',
    keywords: ['what is fine-tuning', 'fine-tuning explained', 'LLM fine-tuning', 'fine-tuning vs RAG', 'when to fine-tune a model', 'train AI on your own data'],
    next: { lead: 'Not sure if you need fine-tuning or RAG?', ...CONTACT },
    published: '2026-12-17',
  },
  {
    slug: 'evals',
    sym: 'Ev',
    name: 'Evals',
    cat: 'Testing',
    tone: 'yellow',
    title: 'What are AI evals?',
    line: 'Tests that show whether an AI really does its job.',
    simple: [
      'Evals is short for evaluations.',
      'You write a set of test questions and decide what a good answer looks like.',
      'Run the same set after every change, and you can see if the AI got better or worse.',
    ],
    example: 'Ask a support bot the same 50 customer questions before and after you change its instructions, then compare the scores.',
    caption: 'Each answer is checked and marked. The failed ones show you what to fix.',
    faq: [
      {
        q: 'Why not just try the AI a few times?',
        a: 'A few good answers can hide the bad ones, and the same question can get a different answer next time. A fixed set of tests shows the full picture, and you can repeat it.',
      },
      {
        q: 'Who marks the answers?',
        a: 'It depends on the question. Plain code can check an exact answer, such as a date or a price. For open answers, a person marks them, or a second model does it by written rules and a person checks some of its marks.',
      },
      {
        q: 'How many test questions do I need?',
        a: 'Start small. Twenty or thirty real questions, including the ones that went wrong before, already teach you a lot. Add a new one each time you find a mistake.',
      },
    ],
    metaTitle: 'What Are AI Evals? Testing AI in One Minute',
    description:
      'Evals are tests that show whether an AI really does its job: set questions, marked answers and a score you can compare. Explained in one minute with a small animation.',
    keywords: ['what are AI evals', 'AI evals', 'LLM evals', 'LLM evaluation', 'how to test an AI agent', 'AI testing explained'],
    next: { lead: 'Want to know if your AI really works?', ...CONTACT },
    published: '2026-12-17',
  },
]

export const getTerm = (slug: string) => learnTerms.find((t) => t.slug === slug)!
export const termPath = (t: Pick<LearnTerm, 'slug'>) => `${LEARN_PATH}/${t.slug}`
