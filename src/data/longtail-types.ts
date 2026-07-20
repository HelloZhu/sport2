import type { ScenarioId } from '../types'

export interface ToolRanking {
  toolId: string
  rank: number
  verdict: string
}

export interface TopicPage {
  type: 'topic'
  slug: string
  scenarioId: ScenarioId
  title: string
  metaDescription: string
  keywords: string
  intro: string
  toolIds: string[]
  rankings: ToolRanking[]
  samplePrompt: string
  faqs: { question: string; answer: string }[]
}

export interface VersusPage {
  type: 'versus'
  slug: string
  scenarioId: ScenarioId
  title: string
  metaDescription: string
  keywords: string
  intro: string
  toolA: string
  toolB: string
  winner: string
  verdict: string
  toolAPros: string[]
  toolBPros: string[]
  samplePrompt: string
  faqs: { question: string; answer: string }[]
}

export type LongTailPage = TopicPage | VersusPage

export function getTopicPath(page: TopicPage): string {
  return `/best-ai-for-${page.scenarioId}/${page.slug}`
}

export function getVersusPath(page: VersusPage): string {
  return `/vs/${page.slug}`
}

export function getLongTailPath(page: LongTailPage): string {
  return page.type === 'topic' ? getTopicPath(page) : getVersusPath(page)
}
