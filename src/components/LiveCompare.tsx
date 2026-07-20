import { useState } from 'react'
import type { CompareResult, ScenarioId } from '../types'
import { tools } from '../data/tools'

interface LiveCompareProps {
  scenarioId: ScenarioId
  defaultPrompt: string
  toolIds: string[]
}

export default function LiveCompare({ scenarioId, defaultPrompt, toolIds }: LiveCompareProps) {
  const [prompt, setPrompt] = useState(defaultPrompt)
  const [selectedTools, setSelectedTools] = useState<string[]>(toolIds.slice(0, 2))
  const [results, setResults] = useState<CompareResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [demoMode, setDemoMode] = useState(false)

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
    setLoading(true)
    setError('')
    setResults([])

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
        throw new Error(data.error || `Request failed (${res.status})`)
      }

      const data = await res.json()
      setResults(data.results)
      setDemoMode(data.demoMode)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const isImage = scenarioId === 'image'

  return (
    <div className="space-y-6">
      {/* Tool selector */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Select tools to compare (max 3)
        </label>
        <div className="flex flex-wrap gap-2">
          {toolIds.map((id) => {
            const tool = tools[id]
            const selected = selectedTools.includes(id)
            return (
              <button
                key={id}
                onClick={() => toggleTool(id)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition ${
                  selected
                    ? 'border-brand-500/50 bg-brand-500/10 text-brand-200'
                    : 'border-white/10 bg-white/5 text-slate-400 hover:border-white/20'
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
          rows={4}
          className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30"
          placeholder={isImage ? 'Describe the image you want to generate...' : 'Enter your task or question...'}
        />
      </div>

      <button
        onClick={runCompare}
        disabled={loading || !prompt.trim()}
        className="btn-primary w-full sm:w-auto"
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

      {demoMode && results.length > 0 && (
        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-sm text-amber-200">
          <strong>Demo mode:</strong> Showing sample responses. Add{' '}
          <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs">DEEPSEEK_API_KEY</code> or{' '}
          <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs">OPENAI_API_KEY</code> in
          Netlify environment variables for live results.
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className={`grid gap-4 ${results.length > 1 ? 'md:grid-cols-2' : ''} ${results.length === 3 ? 'lg:grid-cols-3' : ''}`}>
          {results.map((result) => {
            const tool = tools[result.toolId]
            return (
              <div key={result.toolId} className="glass-card flex flex-col overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: tool?.color || '#636ef1' }}
                    />
                    <span className="font-semibold text-white">{result.toolName}</span>
                    {result.demo && (
                      <span className="rounded bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium uppercase text-amber-400">
                        Demo
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-500">{result.latencyMs}ms</span>
                </div>
                <div className="flex-1 overflow-auto p-4">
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
                      className="block text-center text-xs font-medium text-brand-400 hover:text-brand-300"
                    >
                      Open {tool.name} →
                    </a>
                  </div>
                )}
              </div>
            )
          })}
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
