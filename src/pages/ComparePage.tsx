import { Link, Navigate, useParams } from 'react-router-dom'
import { getScenario } from '../data/scenarios'
import LiveCompare from '../components/LiveCompare'
import Breadcrumb from '../components/Breadcrumb'
import SEO, { breadcrumbSchema } from '../components/SEO'

export default function ComparePage() {
  const { scenarioId } = useParams()
  const scenario = getScenario(scenarioId || '')

  if (!scenario) return <Navigate to="/" replace />

  const seoDescription = `Run a live side-by-side test of the best AI tools for ${scenario.title.toLowerCase()}. Enter your prompt and compare results from ${scenario.toolIds.length} leading AI assistants instantly.`

  return (
    <>
      <SEO
        title={`Live Compare: Best AI for ${scenario.title}`}
        description={seoDescription}
        path={`/compare/${scenario.id}`}
        keywords={`${scenario.seoKeywords}, ai side by side compare, ai tool test`}
        jsonLd={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: scenario.headline, path: `/scene/${scenario.id}` },
            { name: 'Live Compare', path: `/compare/${scenario.id}` },
          ]),
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 py-6 pb-24 sm:px-6 sm:py-16 sm:pb-16">
        <Breadcrumb
          items={[
            { label: 'Home', path: '/' },
            { label: scenario.title, path: `/scene/${scenario.id}` },
            { label: 'Compare' },
          ]}
        />

        <header className="mb-6 sm:mb-8">
          <div className="flex items-start gap-3">
            <span className="text-2xl sm:text-3xl" aria-hidden="true">{scenario.icon}</span>
            <div className="min-w-0">
              <h1 className="font-display text-xl font-bold leading-tight text-white sm:text-3xl">
                Live Compare: {scenario.headline}
              </h1>
              <p className="mt-1 text-sm text-slate-400 sm:text-base">
                Run the same prompt on multiple AI tools side by side
              </p>
            </div>
          </div>
        </header>

        <div className="glass-card p-4 sm:p-8">
          <LiveCompare
            scenarioId={scenario.id}
            defaultPrompt={scenario.samplePrompt}
            toolIds={scenario.toolIds}
          />
        </div>

        <p className="mt-6 text-center sm:mt-8">
          <Link
            to={`/how-to/${scenario.howToSlug}`}
            className="inline-flex min-h-11 items-center text-sm text-brand-400 active:text-brand-300"
          >
            📖 Read the {scenario.title.toLowerCase()} how-to guide →
          </Link>
        </p>
      </div>
    </>
  )
}
