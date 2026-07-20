import { Link, Navigate, useParams } from 'react-router-dom'
import { getScenario } from '../data/scenarios'
import { getToolsByIds } from '../data/tools'
import ToolCard from '../components/ToolCard'
import ComparisonTable from '../components/ComparisonTable'
import FAQ from '../components/FAQ'
import Breadcrumb from '../components/Breadcrumb'
import SEO, { breadcrumbSchema, faqSchema, itemListSchema } from '../components/SEO'
import { absoluteUrl } from '../lib/site'

export default function ScenePage() {
  const { scenarioId } = useParams()
  const scenario = getScenario(scenarioId || '')

  if (!scenario) return <Navigate to="/" replace />

  const scenarioTools = getToolsByIds(scenario.toolIds)

  const seoDescription = `${scenario.description} Compare ${scenarioTools.map((t) => t.name).join(', ')} with live side-by-side tests. Updated for 2026.`

  return (
    <>
      <SEO
        title={scenario.headline}
        description={seoDescription}
        path={`/scene/${scenario.id}`}
        keywords={scenario.seoKeywords}
        jsonLd={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: scenario.headline, path: `/scene/${scenario.id}` },
          ]),
          itemListSchema(
            scenario.headline,
            scenarioTools.map((t) => ({ name: t.name, url: absoluteUrl(`/compare/${scenario.id}`) })),
          ),
          faqSchema(scenario.faqs),
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
        <Breadcrumb
          items={[
            { label: 'Home', path: '/' },
            { label: scenario.headline },
          ]}
        />

        <header className={`rounded-2xl bg-gradient-to-r ${scenario.gradient} p-8 sm:p-10`}>
          <span className="text-4xl" aria-hidden="true">{scenario.icon}</span>
          <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            {scenario.headline}
          </h1>
          <p className="mt-2 max-w-2xl text-white/80">{scenario.description}</p>
          <p className="mt-2 text-sm text-white/60">{scenario.searchVolume}</p>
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
        </header>

        <section className="mt-12" aria-labelledby="ranked-tools">
          <h2 id="ranked-tools" className="font-display text-2xl font-bold text-white">
            Top {scenario.title} AI Tools Ranked
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Based on features, pricing, and user ratings — {scenario.searchVolume}
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {scenarioTools.map((tool, i) => (
              <ToolCard key={tool.id} tool={tool} rank={i + 1} />
            ))}
          </div>
        </section>

        <section className="mt-16" aria-labelledby="feature-comparison">
          <h2 id="feature-comparison" className="font-display text-2xl font-bold text-white">
            {scenario.title} AI Tool Comparison Table
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Side-by-side specs, pricing, and pros/cons for all {scenario.title.toLowerCase()} AI tools
          </p>
          <div className="mt-6">
            <ComparisonTable tools={scenarioTools} />
          </div>
        </section>

        <FAQ faqs={scenario.faqs} />

        <section className="mt-16 rounded-2xl border border-brand-500/20 bg-brand-500/5 p-8 text-center sm:p-12">
          <h2 className="font-display text-2xl font-bold text-white">
            Still not sure? Run a live test.
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-slate-400">
            Enter your own prompt and see how each AI handles it — in real time, side by side.
          </p>
          <Link to={`/compare/${scenario.id}`} className="btn-primary mt-6 inline-flex px-8 py-3">
            ⚡ Compare {scenario.title} AI Tools Now
          </Link>
        </section>
      </div>
    </>
  )
}
