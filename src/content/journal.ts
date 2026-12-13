/** Journal posts, newest first. A post with a `slug` is published and has its own page under /journal. */
export type JournalPost = {
  tag: string
  title: string
  /** Pixel size of public/images/journal/<slug>.webp, a capture of the post's opening figure. */
  cover?: { width: number; height: number }
  slug?: string
  description?: string
  published?: string // ISO date
  readTime?: string
}

export const journalPosts: JournalPost[] = [
  {
    tag: 'Agent Skills',
    title: 'How to write skills that make your tools work together',
    cover: { width: 1712, height: 876 },
    slug: 'agent-skills-mcp-tools',
    description:
      'A practical guide to agent skills: write a SKILL.md that runs your MCP tools in the right order, ship it with the server, and show results as cards people can check before anything is sent.',
    published: '2026-12-13',
    readTime: '6 min read',
  },
  {
    tag: 'MCP',
    title: 'How I built one MCP server that became the template for the next five',
    cover: { width: 1712, height: 812 },
    slug: 'mcp-server-template',
    description:
      'A practical MCP server template: split the shared core from the tools, test it until you trust it, then reuse it. The structure that made servers two to six quick to build.',
    published: '2026-12-03',
    readTime: '7 min read',
  },
  { tag: 'Agents', title: 'Five agents, one pipeline: streaming progress with SSE' },
  { tag: 'Career', title: 'What a forward deployed engineer actually does' },
]

type Published = JournalPost & { slug: string; cover: { width: number; height: number } }

export const publishedPosts = journalPosts.filter((p): p is Published => Boolean(p.slug))
export const upcomingPosts = journalPosts.filter((p) => !p.slug)

/** '2026-12-13' to '13 December 2026', without depending on the build machine's time zone. */
export const formatPostDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export const journalTopics = ['MCP', 'Agent Skills', 'Agents', 'Career', 'Forward deployed work']
