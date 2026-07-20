import { Link, Navigate, useParams } from 'react-router-dom'
import { getScenario } from '../data/scenarios'
import { getToolsByIds } from '../data/tools'
import ToolCard from '../components/ToolCard'
import ComparisonTable from '../components/ComparisonTable'
import FAQ from '../components/FAQ'
import Breadcrumb from '../components/Breadcrumb'
import SEO, { breadcrumbSchema, faqSchema, itemListSchema } from '../components/SEO'
import { getRelatedTopicPages, allTopicPages } from '../data/longtail'
import { absoluteUrl } from '../lib/site'

export default function ScenePage() {
  const { scenarioId } = useParams()
  const scenario = getScenario(scenarioId || '')

  if (!scenario) return <Navigate to="/" replace />

  const scenarioTools = getToolsByIds(scenario.toolIds)
  const relatedGuides = getRelatedTopicPages(scenario.id)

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

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-16">
        <Breadcrumb
          items={[
            { label: 'Home', path: '/' },
            { label: scenario.headline },
          ]}
        />

        <header className={`rounded-2xl bg-gradient-to-r ${scenario.gradient} p-5 sm:p-10`}>
          <span className="text-3xl sm:text-4xl" aria-hidden="true">{scenario.icon}</span>
          <h1 className="mt-2 font-display text-2xl font-bold text-white sm:mt-3 sm:text-4xl">
            {scenario.headline}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-white/80 sm:text-base">{scenario.description}</p>
          <p className="mt-2 text-xs text-white/60 sm:text-sm">{scenario.searchVolume}</p>
          <div className="mt-5 flex flex-col gap-2 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
            <Link
              to={`/compare/${scenario.id}`}
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition active:bg-white/90 sm:py-2.5"
            >
              ⚡ Run Live Compare
            </Link>
            <Link
              to={`/how-to/${scenario.howToSlug}`}
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition active:bg-white/10 sm:py-2.5"
            >
              📖 How-to Guide
            </Link>
          </div>
        </header>

        <section className="mt-8 sm:mt-12" aria-labelledby="ranked-tools">
          <h2 id="ranked-tools" className="font-display text-xl font-bold text-white sm:text-2xl">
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

        <section className="mt-10 sm:mt-16" aria-labelledby="feature-comparison">
          <h2 id="feature-comparison" className="font-display text-xl font-bold text-white sm:text-2xl">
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

        {relatedGuides.length > 0 && (
          <section className="mt-10 sm:mt-16" aria-labelledby="topic-guides">
            <h2 id="topic-guides" className="font-display text-xl font-bold text-white sm:text-2xl">
              Topic Guides
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              In-depth guides for specific {scenario.title.toLowerCase()} tasks
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {relatedGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  to={`/best-ai-for-${guide.scenarioId}/${guide.slug}`}
                  className="glass-card px-4 py-3 text-sm text-slate-300 transition active:bg-white/5"
                >
                  {guide.title}
                </Link>
              ))}
            </div>
            <p className="mt-4 text-center">
              <Link to="/guides" className="text-sm text-brand-400 active:text-brand-300">
                View all {allTopicPages.length}+ guides →
              </Link>
            </p>
          </section>
        )}

        <section className="mt-10 rounded-2xl border border-brand-500/20 bg-brand-500/5 p-5 text-center sm:mt-16 sm:p-12">
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
            Still not sure? Run a live test.
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-slate-400">
            Enter your own prompt and see how each AI handles it — in real time, side by side.
          </p>
          <Link to={`/compare/${scenario.id}`} className="btn-primary mt-5 inline-flex w-full px-8 py-3.5 sm:mt-6 sm:w-auto">
            ⚡ Compare {scenario.title} AI Tools Now
          </Link>
        </section>
      </div>
    </>
  )
}
