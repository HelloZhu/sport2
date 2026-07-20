import { Link, Navigate, useParams } from 'react-router-dom'
import { getTopicPage, getRelatedTopicPages } from '../data/longtail'
import { getScenario } from '../data/scenarios'
import { getToolsByIds } from '../data/tools'
import ToolCard from '../components/ToolCard'
import FAQ from '../components/FAQ'
import Breadcrumb from '../components/Breadcrumb'
import SEO, { breadcrumbSchema, faqSchema, itemListSchema } from '../components/SEO'
import { absoluteUrl } from '../lib/site'

export default function TopicPageView() {
  const { scenarioId, topic } = useParams()
  const page = getTopicPage(scenarioId || '', topic || '')
  const scenario = getScenario(scenarioId || '')

  if (!page || !scenario) return <Navigate to="/" replace />

  const tools = getToolsByIds(page.toolIds)
  const related = getRelatedTopicPages(page.scenarioId, page.slug)
  const path = `/best-ai-for-${page.scenarioId}/${page.slug}`

  return (
    <>
      <SEO
        title={page.title}
        description={page.metaDescription}
        path={path}
        keywords={page.keywords}
        jsonLd={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: scenario.headline, path: `/scene/${scenario.id}` },
            { name: page.title, path },
          ]),
          itemListSchema(
            page.title,
            tools.map((t) => ({ name: t.name, url: absoluteUrl(`/compare/${scenario.id}`) })),
          ),
          faqSchema(page.faqs),
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-16">
        <Breadcrumb
          items={[
            { label: 'Home', path: '/' },
            { label: scenario.title, path: `/scene/${scenario.id}` },
            { label: page.slug.replace(/-/g, ' ') },
          ]}
        />

        <header className={`rounded-2xl bg-gradient-to-r ${scenario.gradient} p-5 sm:p-10`}>
          <span className="text-2xl sm:text-3xl" aria-hidden="true">{scenario.icon}</span>
          <h1 className="mt-2 font-display text-2xl font-bold text-white sm:mt-3 sm:text-4xl">
            {page.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">{page.intro}</p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:gap-3">
            <Link
              to={`/compare/${scenario.id}`}
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 active:bg-white/90"
            >
              ⚡ Test with Live Compare
            </Link>
            <Link
              to={`/scene/${scenario.id}`}
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white active:bg-white/10"
            >
              All {scenario.title} Tools →
            </Link>
          </div>
        </header>

        {/* Rankings */}
        <section className="mt-8 sm:mt-12" aria-labelledby="rankings">
          <h2 id="rankings" className="font-display text-xl font-bold text-white sm:text-2xl">
            Our Top Picks
          </h2>
          <div className="mt-4 space-y-3 sm:mt-6">
            {page.rankings.map((ranking) => {
              const tool = tools.find((t) => t.id === ranking.toolId)
              if (!tool) return null
              return (
                <div key={ranking.toolId} className="glass-card flex gap-4 p-4 sm:p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-lg font-bold text-brand-300">
                    #{ranking.rank}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: tool.color }}
                      />
                      <h3 className="font-semibold text-white">{tool.name}</h3>
                      <span className="text-xs text-amber-300">★ {tool.rating}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-400">{ranking.verdict}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Tool cards */}
        <section className="mt-10 sm:mt-16" aria-labelledby="tool-details">
          <h2 id="tool-details" className="font-display text-xl font-bold text-white sm:text-2xl">
            Tool Details
          </h2>
          <div className="mt-4 grid gap-4 sm:mt-6 sm:grid-cols-2">
            {tools.map((tool, i) => (
              <ToolCard key={tool.id} tool={tool} rank={i + 1} />
            ))}
          </div>
        </section>

        {/* Sample prompt CTA */}
        <section className="mt-10 rounded-2xl border border-brand-500/20 bg-brand-500/5 p-5 sm:mt-16 sm:p-8">
          <h2 className="font-display text-lg font-bold text-white sm:text-xl">
            Try It Yourself
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Run this sample prompt on multiple AI tools and compare results side by side:
          </p>
          <blockquote className="mt-3 rounded-xl bg-black/20 p-4 text-sm italic text-slate-300">
            "{page.samplePrompt}"
          </blockquote>
          <Link
            to={`/compare/${scenario.id}`}
            className="btn-primary mt-4 inline-flex w-full sm:w-auto"
          >
            ⚡ Run Live Compare
          </Link>
        </section>

        <FAQ faqs={page.faqs} />

        {/* Related pages */}
        {related.length > 0 && (
          <section className="mt-10 sm:mt-16" aria-labelledby="related">
            <h2 id="related" className="font-display text-xl font-bold text-white sm:text-2xl">
              Related Guides
            </h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/best-ai-for-${r.scenarioId}/${r.slug}`}
                  className="glass-card flex min-h-11 items-center px-4 py-3 text-sm text-brand-400 active:bg-brand-500/5"
                >
                  {r.title} →
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
