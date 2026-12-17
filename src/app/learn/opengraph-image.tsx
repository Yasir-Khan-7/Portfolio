import { ImageResponse } from 'next/og'
import { learnTerms } from '@/content/learn'

export const dynamic = 'force-static'
export const alt = 'AI in a Minute: AI agent, LLM, MCP, RAG and other AI terms explained by Yasir Khan.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const TONES: Record<string, string> = { lilac: '#E9E4FB', blue: '#BFE4F9', green: '#D4EFDC', yellow: '#FFF0B5', peach: '#FFE4CF' }

/** Share image for /learn and every term page under it. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#FBFBF9', color: '#0A0A0A' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 34, fontWeight: 700 }}>
          <div style={{ width: 22, height: 22, borderRadius: 5, background: '#8ACBF3' }} />
          Yasir Khan
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 112, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>
          <span>AI in a</span>
          <span style={{ color: '#2E86C1' }}>minute.</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          {learnTerms.map((t) => (
            <div
              key={t.slug}
              style={{ display: 'flex', alignItems: 'center', padding: '11px 22px', borderRadius: 18, border: '3px solid #0A0A0A', background: TONES[t.tone], fontSize: 30, fontWeight: 700 }}
            >
              {t.name}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
