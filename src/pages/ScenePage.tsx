import { Link, Navigate, useParams } from 'react-router-dom'
import { getScenario } from '../data/scenarios'
import { getToolsByIds } from '../data/tools'
import ToolCard from '../components/ToolCard'
import ComparisonTable from '../components/ComparisonTable'

export default function ScenePage() {
  const { scenarioId } = useParams()
  const scenario = getScenario(scenarioId || '')

  if (!scenario) return <Navigate to="/" replace />

  const scenarioTools = getToolsByIds(scenario.toolIds)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-300">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-slate-300">{scenario.headline}</span>
      </nav>

      {/* Header */}
      <div className={`rounded-2xl bg-gradient-to-r ${scenario.gradient} p-8 sm:p-10`}>
        <span className="text-4xl">{scenario.icon}</span>
        <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
          {scenario.headline}
        </h1>
        <p className="mt-2 max-w-2xl text-white/80">{scenario.description}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={`/compare/${scenario.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-white/90"
          >
            ⚡ Run Live Compare
          </Link>
          <Link
            to={`/how-to/${scenario.howToSlug}`}
            className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            📖 How-to Guide
          </Link>
        </div>
      </div>

      {/* Tool cards */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-white">Top Tools Ranked</h2>
        <p className="mt-1 text-sm text-slate-400">
          Based on features, pricing, and user ratings — {scenario.searchVolume}
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {scenarioTools.map((tool, i) => (
            <ToolCard key={tool.id} tool={tool} rank={i + 1} />
          ))}
        </div>
      </section>

      {/* Comparison table */}
      <section className="mt-16">
        <h2 className="font-display text-2xl font-bold text-white">Feature Comparison</h2>
        <p className="mt-1 text-sm text-slate-400">Side-by-side specs for all tools in this category</p>
        <div className="mt-6">
          <ComparisonTable tools={scenarioTools} />
        </div>
      </section>

      {/* CTA */}
      <section className="mt-16 rounded-2xl border border-brand-500/20 bg-brand-500/5 p-8 text-center sm:p-12">
        <h2 className="font-display text-2xl font-bold text-white">
          Still not sure? Run a live test.
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-slate-400">
          Enter your own prompt and see how each AI handles it — in real time, side by side.
        </p>
        <Link to={`/compare/${scenario.id}`} className="btn-primary mt-6 inline-flex px-8 py-3">
          ⚡ Compare Now
        </Link>
      </section>
    </div>
  )
}
