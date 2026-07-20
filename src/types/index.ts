export type ScenarioId = 'coding' | 'writing' | 'math' | 'image'

export interface AITool {
  id: string
  name: string
  provider: string
  tagline: string
  pricing: string
  freeTier: string
  rating: number
  pros: string[]
  cons: string[]
  affiliateUrl: string
  modelId?: string
  color: string
}

export interface Scenario {
  id: ScenarioId
  title: string
  headline: string
  description: string
  icon: string
  gradient: string
  searchVolume: string
  toolIds: string[]
  samplePrompt: string
  howToSlug: string
  seoKeywords: string
  faqs: { question: string; answer: string }[]
  hidden?: boolean
}

export interface HowToGuide {
  slug: string
  scenarioId: ScenarioId
  title: string
  subtitle: string
  steps: { title: string; body: string }[]
  tips: string[]
}

export interface CompareRequest {
  prompt: string
  scenarioId: ScenarioId
  toolIds: string[]
}

export interface CompareResult {
  toolId: string
  toolName: string
  output: string
  latencyMs: number
  demo: boolean
}

export interface CompareUsageResponse {
  remainingUses: number
  dailyLimit: number
  used: number
}

export interface CompareResponse {
  results: CompareResult[]
  demoMode: boolean
  remainingUses?: number
  dailyLimit?: number
  used?: number
}
