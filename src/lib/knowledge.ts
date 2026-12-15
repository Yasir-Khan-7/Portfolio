import { about, aiTools, brief, career, homeAbout, hero, links, person, processSteps, services, stats, testimonials } from '@/content/site'
import { categoryLabels, clients, personalProjects } from '@/content/projects'
import { publishedPosts } from '@/content/journal'
import { LEARN_NAME, learnTerms } from '@/content/learn'

/**
 * Everything the site says about Yasir, as plain text for the "Ask" assistant.
 * Built from the same content files the pages render, so it cannot drift from
 * the site, and it holds nothing the site does not already publish.
 */
const plain = (s: string) => s.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim()
const SITE = 'https://developwithyasir.com'

export const knowledge: string = [
  `NAME: ${person.name} (goes by ${person.shortName}).`,
  `ROLE: ${person.role}. Currently ${person.current}.`,
  `BASED: ${hero.facts.map((f) => `${f.k}: ${f.v}`).join('. ')}. ${hero.medal}.`,
  `SUMMARY: ${plain(hero.lede)}`,
  `ABOUT: ${plain(homeAbout.body)} ${plain(about.lede)} ${about.journey.map(plain).join(' ')}`,
  `COMPETENCIES: ${about.competencies.map((c) => c.name).join(', ')}.`,
  `AI TOOLS HE WORKS WITH: ${aiTools.join(', ')}.`,
  `CAREER:\n${career.map((c) => `- ${c.years}: ${c.role} at ${c.company}`).join('\n')}`,
  `SERVICES (page ${SITE}/services):\n${services.map((s) => `- ${s.title}: ${s.body} (${s.tags.join(', ')})`).join('\n')}`,
  `HOW AN ENGAGEMENT RUNS:\n${processSteps.map((s) => `${s.n}. ${s.title}: ${s.body}`).join('\n')}`,
  `CLIENT WORK (page ${SITE}/work):\n${clients.map((c) => `- ${c.name} (${c.where}): ${c.description} Stack: ${c.tags.join(', ')}.`).join('\n')}`,
  `RESULTS AT ${stats.source.toUpperCase()} (${stats.region}): ${stats.rings.map((r) => `${r.prefix}${r.value}${r.suffix} ${r.label}`).join('; ')}; ${stats.people.value} ${stats.people.label}`,
  `PERSONAL PROJECTS (page ${SITE}/work?tab=personal):\n${personalProjects
    .map((p) => `- ${p.title} [${categoryLabels[p.category]}]: ${plain(p.description)}. Stack: ${p.stack.join(', ')}.${p.live ? ` Live: ${p.live}` : ''}${p.github ? ` Code: ${p.github}` : ''}`)
    .join('\n')}`,
  `WHAT CLIENTS SAID (quote exactly, never paraphrase as a new quote):\n${testimonials.map((t) => `- "${t.quote}" (${t.name}, ${t.role})`).join('\n')}`,
  `JOURNAL POSTS (page ${SITE}/journal):\n${publishedPosts.map((p) => `- ${p.title}: ${p.description} ${SITE}/journal/${p.slug}`).join('\n')}`,
  `AI TERMS EXPLAINED ("${LEARN_NAME}", page ${SITE}/learn). Use these to answer what a term means:\n${learnTerms
    .map((t) => `- ${t.name} (${SITE}/learn/${t.slug}): ${t.line} ${t.simple.join(' ')} Example: ${t.example}`)
    .join('\n')}`,
  `AVAILABILITY: ${plain(brief.intro)}`,
  `CONTACT: contact form at ${SITE}/contact, email ${links.email}, LinkedIn ${links.linkedin}, GitHub ${links.github}.`,
].join('\n\n')
