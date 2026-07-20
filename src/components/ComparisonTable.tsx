import type { AITool } from '../types'

interface ComparisonTableProps {
  tools: AITool[]
}

export default function ComparisonTable({ tools }: ComparisonTableProps) {
  const rows = [
    { label: 'Provider', key: 'provider' as const },
    { label: 'Pricing', key: 'pricing' as const },
    { label: 'Free Tier', key: 'freeTier' as const },
    { label: 'Rating', key: 'rating' as const, format: (v: number) => `★ ${v}` },
  ]

  return (
    <>
      {/* Mobile: card layout */}
      <div className="space-y-4 md:hidden">
        {tools.map((tool, i) => (
          <div key={tool.id} className="glass-card overflow-hidden">
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-xs font-bold text-brand-300">
                #{i + 1}
              </span>
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white"
                style={{ backgroundColor: tool.color }}
              >
                {tool.name.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-white">{tool.name}</p>
                <p className="text-xs text-slate-400">{tool.provider}</p>
              </div>
              <span className="shrink-0 rounded-lg bg-amber-500/10 px-2 py-1 text-sm font-semibold text-amber-300">
                ★ {tool.rating}
              </span>
            </div>
            <dl className="divide-y divide-white/5 px-4">
              {rows.map((row) => (
                <div key={row.label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="shrink-0 text-slate-500">{row.label}</dt>
                  <dd className="text-right text-slate-200">
                    {row.format
                      ? row.format(tool[row.key] as number)
                      : String(tool[row.key])}
                  </dd>
                </div>
              ))}
              <div className="py-3">
                <dt className="mb-2 text-sm text-slate-500">Pros</dt>
                <dd className="space-y-1">
                  {tool.pros.map((pro) => (
                    <p key={pro} className="text-xs text-emerald-300">+ {pro}</p>
                  ))}
                </dd>
              </div>
              <div className="py-3">
                <dt className="mb-2 text-sm text-slate-500">Cons</dt>
                <dd className="space-y-1">
                  {tool.cons.map((con) => (
                    <p key={con} className="text-xs text-rose-300">− {con}</p>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        ))}
      </div>

      {/* Desktop: table layout */}
      <div className="hidden overflow-x-auto rounded-2xl border border-white/10 md:block">
        <table className="w-full min-w-[600px] text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="px-4 py-3 text-left font-medium text-slate-400">Feature</th>
              {tools.map((tool) => (
                <th key={tool.id} className="px-4 py-3 text-left font-semibold text-white">
                  {tool.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-white/5">
                <td className="px-4 py-3 text-slate-400">{row.label}</td>
                {tools.map((tool) => (
                  <td key={tool.id} className="px-4 py-3 text-slate-200">
                    {row.format
                      ? row.format(tool[row.key] as number)
                      : String(tool[row.key])}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-b border-white/5">
              <td className="px-4 py-3 align-top text-slate-400">Pros</td>
              {tools.map((tool) => (
                <td key={tool.id} className="px-4 py-3 align-top">
                  <ul className="space-y-1">
                    {tool.pros.map((pro) => (
                      <li key={pro} className="text-xs text-emerald-300">+ {pro}</li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-4 py-3 align-top text-slate-400">Cons</td>
              {tools.map((tool) => (
                <td key={tool.id} className="px-4 py-3 align-top">
                  <ul className="space-y-1">
                    {tool.cons.map((con) => (
                      <li key={con} className="text-xs text-rose-300">− {con}</li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </>
  )
}
