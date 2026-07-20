import { getStore } from '@netlify/blobs'
import { randomUUID } from 'crypto'
import type { HandlerEvent } from '@netlify/functions'

export const DAILY_LIMIT = 5
const COOKIE_NAME = 'compare_uid'
const STORE_NAME = 'compare-usage'

export interface RateLimitStatus {
  allowed: boolean
  remaining: number
  used: number
  limit: number
}

const memoryUsage = new Map<string, number>()

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10)
}

function getStorageKey(userId: string): string {
  return `usage:${userId}:${getTodayKey()}`
}

function parseCookies(cookieHeader: string): Record<string, string> {
  const cookies: Record<string, string> = {}
  for (const part of cookieHeader.split(';')) {
    const trimmed = part.trim()
    if (!trimmed) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    cookies[trimmed.slice(0, eq)] = trimmed.slice(eq + 1)
  }
  return cookies
}

export function resolveUserId(event: HandlerEvent): { userId: string; isNew: boolean } {
  const cookies = parseCookies(event.headers.cookie || '')
  const existing = cookies[COOKIE_NAME]
  if (existing) {
    return { userId: existing, isNew: false }
  }
  return { userId: randomUUID(), isNew: true }
}

export function buildCookieHeader(userId: string): string {
  const secure = process.env.CONTEXT === 'production' ? '; Secure' : ''
  return `${COOKIE_NAME}=${userId}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000${secure}`
}

async function getCount(key: string): Promise<number> {
  try {
    const store = getStore(STORE_NAME)
    const value = await store.get(key, { type: 'text' })
    return value ? parseInt(value, 10) : 0
  } catch {
    return memoryUsage.get(key) ?? 0
  }
}

async function setCount(key: string, count: number): Promise<void> {
  try {
    const store = getStore(STORE_NAME)
    await store.set(key, String(count))
  } catch {
    memoryUsage.set(key, count)
  }
}

export async function getRateLimitStatus(userId: string): Promise<RateLimitStatus> {
  const used = await getCount(getStorageKey(userId))
  const remaining = Math.max(0, DAILY_LIMIT - used)
  return {
    allowed: remaining > 0,
    remaining,
    used,
    limit: DAILY_LIMIT,
  }
}

export async function consumeRateLimit(userId: string): Promise<RateLimitStatus> {
  const key = getStorageKey(userId)
  const used = await getCount(key)

  if (used >= DAILY_LIMIT) {
    return { allowed: false, remaining: 0, used, limit: DAILY_LIMIT }
  }

  const newUsed = used + 1
  await setCount(key, newUsed)

  return {
    allowed: true,
    remaining: DAILY_LIMIT - newUsed,
    used: newUsed,
    limit: DAILY_LIMIT,
  }
}
