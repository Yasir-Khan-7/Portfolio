/**
 * Reads the live site for the "Ask" assistant: every page in the sitemap, as plain text,
 * so the assistant knows a page the moment it is published, with nothing to update by hand.
 * Runs only on the server. Pages are kept in memory for a while; when the site cannot be
 * read the caller still has the built-in facts from lib/knowledge.ts.
 */

type Page = { url: string; title: string; chunks: string[] }

const KEEP_MS = 20 * 60_000
const MAX_PAGES = 60
let cache: { at: number; origin: string; pages: Page[] } | null = null
let loading: Promise<Page[]> | null = null

const decode = (s: string) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))

/** The words of a page: its main part, without scripts, styles, navigation or markup. */
export function pageText(html: string): { title: string; text: string } {
  const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim()
  const main = html.match(/<main[\s\S]*<\/main>/i)?.[0] ?? html.match(/<body[\s\S]*<\/body>/i)?.[0] ?? html
  const text = decode(
    main
      .replace(/<(script|style|svg|noscript|nav|template)[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<\/(p|div|li|h[1-6]|section|dt|dd|summary|tr|figcaption|blockquote)>|<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/[ \t\r]+/g, ' ')
    .replace(/\s*\n\s*/g, '\n')
    .trim()
  return { title, text }
}

/** Cuts a page into pieces of a few lines each, so only the relevant ones are sent to the model. */
export function chunksOf(text: string, size = 700): string[] {
  const out: string[] = []
  let now = ''
  for (const line of text.split('\n')) {
    if (now && now.length + line.length > size) {
      out.push(now)
      now = ''
    }
    now = now ? `${now}\n${line}` : line
    while (now.length > size * 1.6) {
      out.push(now.slice(0, size))
      now = now.slice(size)
    }
  }
  if (now) out.push(now)
  return out
}

async function get(url: string, ms: number): Promise<string | null> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(ms), headers: { 'User-Agent': 'site-assistant' }, cache: 'no-store' })
    return res.ok ? await res.text() : null
  } catch {
    return null
  }
}

async function readSite(origin: string): Promise<Page[]> {
  const map = await get(`${origin}/sitemap.xml`, 4000)
  if (!map) return []
  // The sitemap names the public domain; the pages are read from this deployment, which has the same paths.
  const paths = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => {
      try {
        return new URL(m[1].trim()).pathname
      } catch {
        return ''
      }
    })
    .filter(Boolean)
    .slice(0, MAX_PAGES)
  const pages = await Promise.all(
    [...new Set(paths)].map(async (path): Promise<Page | null> => {
      const html = await get(`${origin}${path}`, 5000)
      if (!html) return null
      const { title, text } = pageText(html)
      return text.length > 40 ? { url: `https://developwithyasir.com${path === '/' ? '' : path}`, title, chunks: chunksOf(text.slice(0, 12_000)) } : null
    }),
  )
  return pages.filter((p): p is Page => p !== null)
}

async function pagesOf(origin: string): Promise<Page[]> {
  if (cache && cache.origin === origin && Date.now() - cache.at < KEEP_MS) return cache.pages
  loading ??= readSite(origin)
    .then((pages) => {
      // A failed read keeps what was read before, however old.
      if (pages.length) cache = { at: Date.now(), origin, pages }
      return cache?.pages ?? []
    })
    .finally(() => {
      loading = null
    })
  return loading
}

const STOP = new Set('a an and are as at be but by can do does for from has have he his how i in is it its me my of on or that the their this to was what when where which who why will with you your yasir about tell show give know'.split(' '))
const words = (s: string) => (s.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => w.length > 1 && !STOP.has(w))

/** Scores the pieces of every page against the question and returns the best ones, as text for the model. */
export function pick(pages: Page[], question: string, max = 4): { text: string; top: { title: string; url: string } | null } {
  const asked = [...new Set(words(question))]
  if (!asked.length) return { text: '', top: null }
  const scored: { score: number; url: string; title: string; chunk: string }[] = []
  for (const page of pages) {
    const inTitle = new Set(words(`${page.title} ${page.url}`))
    // A page whose address is the thing asked about (/learn/mcp for "what is MCP") is the page to send people to.
    const slug = words(page.url.split('/').pop() ?? '')
    for (const chunk of page.chunks) {
      const has = new Set(words(chunk))
      let score = 0
      for (const w of asked) score += (has.has(w) ? 2 : 0) + (inTitle.has(w) ? 3 : 0) + (slug.includes(w) ? 6 / slug.length : 0)
      if (score > 0) scored.push({ score: score / Math.sqrt(1 + chunk.length / 700), url: page.url, title: page.title, chunk })
    }
  }
  const best = scored.sort((a, b) => b.score - a.score).slice(0, max)
  return { text: best.map((s) => `[${s.title} | ${s.url}]\n${s.chunk}`).join('\n\n'), top: best[0] ? { title: best[0].title, url: best[0].url } : null }
}

/** The parts of the live site that bear on the question, and the page that matches best. Empty when the site cannot be read in time. */
export async function liveFacts(origin: string, question: string) {
  const pages = await Promise.race([pagesOf(origin), new Promise<Page[]>((resolve) => setTimeout(() => resolve(cache?.pages ?? []), 6000))])
  return pick(pages, question)
}
