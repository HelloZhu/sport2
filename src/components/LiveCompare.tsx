import { useEffect, useState } from 'react'
import type { CompareResult, ScenarioId } from '../types'
import { tools } from '../data/tools'
import {
  defaultUsage,
  isLimitReached,
  readCachedUsage,
  writeCachedUsage,
  type CompareUsage,
} from '../lib/compareUsage'

interface LiveCompareProps {
  scenarioId: ScenarioId
  defaultPrompt: string
  toolIds: string[]
}

export default function LiveCompare({ scenarioId, defaultPrompt, toolIds }: LiveCompareProps) {
  const [prompt, setPrompt] = useState(defaultPrompt)
  const [selectedTools, setSelectedTools] = useState<string[]>(toolIds.slice(0, 2))
  const [results, setResults] = useState<CompareResult[]>([])
  const [activeResult, setActiveResult] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [demoMode, setDemoMode] = useState(false)
  const [usage, setUsage] = useState<CompareUsage>(() => readCachedUsage() ?? defaultUsage())

  const updateUsage = (next: CompareUsage) => {
    setUsage(next)
    writeCachedUsage(next)
  }

  useEffect(() => {
    fetch('/api/compare')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.remainingUses === 'number') {
          updateUsage({
            remainingUses: data.remainingUses,
            dailyLimit: data.dailyLimit,
            used: data.used,
          })
        }
      })
      .catch(() => {})
  }, [])

  const limitReached = isLimitReached(usage)

  const toggleTool = (id: string) => {
    setSelectedTools((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((t) => t !== id) : prev
      }
      if (prev.length >= 3) return prev
      return [...prev, id]
    })
  }

  const runCompare = async () => {
    if (!prompt.trim()) return

    if (isLimitReached(usage)) {
      setError(
        `Daily limit reached. You can run ${usage.dailyLimit} AI comparisons per day. Try again tomorrow.`,
      )
      return
    }

    setLoading(true)
    setError('')
    setResults([])
    setActiveResult(0)

    try {
      const res = await fetch('/api/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt.trim(),
          scenarioId,
          toolIds: selectedTools,
        }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        if (res.status === 429 && typeof data.dailyLimit === 'number') {
          updateUsage({
            remainingUses: 0,
            dailyLimit: data.dailyLimit,
            used: data.used ?? data.dailyLimit,
          })
        }
        throw new Error(data.error || `Request failed (${res.status})`)
      }

      const data = await res.json()
      setResults(data.results)
      setDemoMode(data.demoMode)
      if (typeof data.remainingUses === 'number' && typeof data.dailyLimit === 'number') {
        updateUsage({
          remainingUses: data.remainingUses,
          dailyLimit: data.dailyLimit,
          used: data.used ?? data.dailyLimit - data.remainingUses,
        })
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const isImage = scenarioId === 'image'

  return (
    <div className="space-y-5 sm:space-y-6">
      {usage && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            limitReached
              ? 'border-rose-500/20 bg-rose-500/5 text-rose-200'
              : 'border-white/10 bg-white/5 text-slate-300'
          }`}
        >
          {limitReached ? (
            <>
              <strong>Daily limit reached.</strong> You&apos;ve used all {usage.dailyLimit} AI
              comparisons for today. Come back tomorrow for more.
            </>
          ) : (
            <>
              <strong>{usage.remainingUses}</strong> of {usage.dailyLimit} AI comparisons remaining
              today
            </>
          )}
        </div>
      )}

      {/* Tool selector — horizontal scroll on mobile */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Select tools to compare <span className="text-slate-500">(max 3)</span>
        </label>
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 scrollbar-thin snap-x snap-mandatory">
          {toolIds.map((id) => {
            const tool = tools[id]
            const selected = selectedTools.includes(id)
            return (
              <button
                key={id}
                type="button"
                onClick={() => toggleTool(id)}
                className={`flex shrink-0 snap-start items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition active:scale-[0.98] ${
                  selected
                    ? 'border-brand-500/50 bg-brand-500/10 text-brand-200'
                    : 'border-white/10 bg-white/5 text-slate-400'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: tool.color }}
                />
                {tool.name}
              </button>
            )
          })}
        </div>
      </div>

      {/* Prompt input */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300">
          {isImage ? 'Image prompt' : 'Your prompt'}
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={5}
          className="w-full resize-y rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder-slate-500 outline-none transition focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 sm:text-sm"
          placeholder={isImage ? 'Describe the image you want to generate...' : 'Enter your task or question...'}
        />
      </div>

      {/* Desktop run button */}
      <button
        type="button"
        onClick={runCompare}
        disabled={loading || !prompt.trim() || limitReached}
        className="btn-primary hidden w-full sm:inline-flex sm:w-auto"
      >
        {loading ? (
          <>
            <Spinner />
            Running comparison...
          </>
        ) : (
          <>⚡ Run Side-by-Side Test</>
        )}
      </button>

      {/* Mobile sticky run button */}
      <div className="sticky bottom-0 -mx-4 border-t border-white/10 bg-slate-950/95 px-4 py-3 backdrop-blur-xl safe-bottom sm:hidden">
        <button
          type="button"
          onClick={runCompare}
          disabled={loading || !prompt.trim() || limitReached}
          className="btn-primary w-full py-3.5 text-base"
        >
          {loading ? (
            <>
              <Spinner />
              Running...
            </>
          ) : (
            <>⚡ Run Side-by-Side Test</>
          )}
        </button>
      </div>

      {demoMode && results.length > 0 && (
        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-sm leading-relaxed text-amber-200">
          <strong>Demo mode:</strong> Showing sample responses. Add{' '}
          <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs">DEEPSEEK_API_KEY</code> in
          Netlify for live results.
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="space-y-4">
          {/* Mobile: tab switcher */}
          {results.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1 md:hidden">
              {results.map((result, i) => {
                const tool = tools[result.toolId]
                return (
                  <button
                    key={result.toolId}
                    type="button"
                    onClick={() => setActiveResult(i)}
                    className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                      activeResult === i
                        ? 'border-brand-500/50 bg-brand-500/10 text-brand-200'
                        : 'border-white/10 bg-white/5 text-slate-400'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: tool?.color || '#636ef1' }}
                    />
                    {result.toolName}
                  </button>
                )
              })}
            </div>
          )}

          {/* Mobile: single active result */}
          <div className="md:hidden">
            <ResultCard result={results[activeResult]} isImage={isImage} />
          </div>

          {/* Desktop: grid */}
          <div
            className={`hidden gap-4 md:grid ${
              results.length > 1 ? 'md:grid-cols-2' : ''
            } ${results.length === 3 ? 'lg:grid-cols-3' : ''}`}
          >
            {results.map((result) => (
              <ResultCard key={result.toolId} result={result} isImage={isImage} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function ResultCard({ result, isImage }: { result: CompareResult; isImage: boolean }) {
  const tool = tools[result.toolId]

  return (
    <div className="glass-card flex max-h-[60vh] flex-col overflow-hidden md:max-h-none">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ backgroundColor: tool?.color || '#636ef1' }}
          />
          <span className="truncate font-semibold text-white">{result.toolName}</span>
          {result.demo && (
            <span className="shrink-0 rounded bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium uppercase text-amber-400">
              Demo
            </span>
          )}
        </div>
        <span className="shrink-0 text-xs text-slate-500">{result.latencyMs}ms</span>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        {isImage && result.output.startsWith('http') ? (
          <img
            src={result.output}
            alt={`Generated by ${result.toolName}`}
            className="w-full rounded-lg"
          />
        ) : (
          <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-slate-300">
            {result.output}
          </pre>
        )}
      </div>
      {tool && (
        <div className="border-t border-white/10 p-3">
          <a
            href={tool.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center justify-center text-sm font-medium text-brand-400 active:text-brand-300"
          >
            Open {tool.name} →
          </a>
        </div>
      )}
    </div>
  )
}

function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  )
}
