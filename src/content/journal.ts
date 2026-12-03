/** Journal posts. A post with a `slug` is published and has its own page under /journal. */
export type JournalPost = {
  tag: string
  title: string
  cover: 'template' | 'code' | 'word'
  slug?: string
  description?: string
  published?: string // ISO date
  readTime?: string
}

export const journalPosts: JournalPost[] = [
  {
    tag: 'MCP',
    title: 'How I built one MCP server that became the template for the next five',
    cover: 'template',
    slug: 'mcp-server-template',
    description:
      'A practical MCP server template: split the shared core from the tools, test it until you trust it, then reuse it. The structure that made servers two to six quick to build.',
    published: '2026-12-03',
    readTime: '7 min read',
  },
  { tag: 'Agents', title: 'Five agents, one pipeline: streaming progress with SSE', cover: 'code' },
  { tag: 'Career', title: 'What a forward deployed engineer actually does', cover: 'word' },
]

export const publishedPosts = journalPosts.filter((p): p is JournalPost & { slug: string } => Boolean(p.slug))

export const journalTopics = ['MCP', 'Agents', 'Career', 'Forward deployed work']
