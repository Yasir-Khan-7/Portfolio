import { TermPage, termMeta } from '@/components/learn/TermPage'
import '../learn.css'

export const metadata = termMeta('llm')

export default function Page() {
  return <TermPage slug="llm" />
}
