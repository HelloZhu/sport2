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
    <div className="overflow-x-auto rounded-2xl border border-white/10">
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
  )
}
