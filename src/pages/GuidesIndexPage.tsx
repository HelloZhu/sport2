import { Link } from 'react-router-dom'
import SEO, { breadcrumbSchema } from '../components/SEO'
import { allTopicPages, allVersusPages } from '../data/longtail'
import { visibleScenarios } from '../data/scenarios'

export default function GuidesIndexPage() {
  return (
    <>
      <SEO
        title="AI Tool Guides & Comparisons"
        description="Browse 40+ guides on the best AI tools for coding, writing, and math. Topic-specific recommendations and head-to-head comparisons."
        path="/guides"
        keywords="ai tool guides, best ai comparisons, ai tool reviews"
        jsonLd={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Guides', path: '/guides' },
          ]),
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-16">
        <header className="text-center">
          <h1 className="font-display text-2xl font-bold text-white sm:text-4xl">
            AI Tool Guides & Comparisons
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            {allTopicPages.length + allVersusPages.length} in-depth guides to help you find the best AI for every task.
          </p>
        </header>

        {visibleScenarios.map((scenario) => {
          const topics = allTopicPages.filter((p) => p.scenarioId === scenario.id)
          return (
            <section key={scenario.id} className="mt-10 sm:mt-14">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {scenario.icon} {scenario.headline}
                </h2>
                <Link
                  to={`/scene/${scenario.id}`}
                  className="text-sm text-brand-400 active:text-brand-300"
                >
                  View all →
                </Link>
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {topics.map((page) => (
                  <Link
                    key={page.slug}
                    to={`/best-ai-for-${page.scenarioId}/${page.slug}`}
                    className="glass-card px-4 py-3 text-sm text-slate-300 transition active:bg-white/5"
                  >
                    {page.title}
                  </Link>
                ))}
              </div>
            </section>
          )
        })}

        <section className="mt-10 sm:mt-14">
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
            ⚔️ Head-to-Head Comparisons
          </h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {allVersusPages.map((page) => (
              <Link
                key={page.slug}
                to={`/vs/${page.slug}`}
                className="glass-card px-4 py-3 text-sm text-slate-300 transition active:bg-white/5"
              >
                {page.title}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
