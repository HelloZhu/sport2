import { Link } from 'react-router-dom'
import type { AITool } from '../types'

interface ToolCardProps {
  tool: AITool
  rank?: number
  showAffiliate?: boolean
}

export default function ToolCard({ tool, rank, showAffiliate = true }: ToolCardProps) {
  return (
    <div className="glass-card flex flex-col p-4 transition hover:border-white/20 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {rank && (
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm font-bold text-brand-300">
              #{rank}
            </span>
          )}
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
            style={{ backgroundColor: tool.color }}
          >
            {tool.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-semibold text-white">{tool.name}</h3>
            <p className="text-xs text-slate-400">{tool.provider}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-amber-500/10 px-2 py-1">
          <span className="text-amber-400">★</span>
          <span className="text-sm font-semibold text-amber-300">{tool.rating}</span>
        </div>
      </div>

      <p className="mt-3 text-sm text-slate-300">{tool.tagline}</p>

      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-lg bg-white/5 px-3 py-2">
          <span className="text-slate-500">Pricing</span>
          <p className="mt-0.5 font-medium text-slate-200">{tool.pricing}</p>
        </div>
        <div className="rounded-lg bg-white/5 px-3 py-2">
          <span className="text-slate-500">Free tier</span>
          <p className="mt-0.5 font-medium text-slate-200">{tool.freeTier}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {tool.pros.slice(0, 2).map((pro) => (
          <span key={pro} className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs text-emerald-300">
            + {pro}
          </span>
        ))}
      </div>

      {showAffiliate && (
        <a
          href={tool.affiliateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary mt-4 w-full text-center"
        >
          Try {tool.name} →
        </a>
      )}
    </div>
  )
}

interface ToolCardLinkProps {
  tool: AITool
  scenarioId: string
}

export function ToolCardCompact({ tool, scenarioId }: ToolCardLinkProps) {
  return (
    <Link
      to={`/compare/${scenarioId}?tools=${tool.id}`}
      className="glass-card flex items-center gap-3 p-4 transition hover:border-brand-500/30 hover:bg-brand-500/5"
    >
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white"
        style={{ backgroundColor: tool.color }}
      >
        {tool.name.charAt(0)}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-white">{tool.name}</p>
        <p className="truncate text-xs text-slate-400">{tool.tagline}</p>
      </div>
      <span className="text-xs text-brand-400">Test →</span>
    </Link>
  )
}
