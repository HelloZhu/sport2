export const COMPARE_DAILY_LIMIT = 5
const STORAGE_KEY = 'best_ai_compare_usage'

export interface CompareUsage {
  remainingUses: number
  dailyLimit: number
  used: number
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10)
}

export function readCachedUsage(): CompareUsage | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw) as { date: string; used: number; dailyLimit: number }
    if (parsed.date !== todayKey()) return null

    return {
      used: parsed.used,
      dailyLimit: parsed.dailyLimit,
      remainingUses: Math.max(0, parsed.dailyLimit - parsed.used),
    }
  } catch {
    return null
  }
}

export function writeCachedUsage(usage: CompareUsage): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ date: todayKey(), used: usage.used, dailyLimit: usage.dailyLimit }),
    )
  } catch {
    // ignore storage errors
  }
}

export function defaultUsage(dailyLimit = COMPARE_DAILY_LIMIT): CompareUsage {
  return { used: 0, dailyLimit, remainingUses: dailyLimit }
}

export function isLimitReached(usage: CompareUsage): boolean {
  return usage.remainingUses <= 0
}
