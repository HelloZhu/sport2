import { Link, Navigate, useParams } from 'react-router-dom'
import { getScenario } from '../data/scenarios'
import LiveCompare from '../components/LiveCompare'

export default function ComparePage() {
  const { scenarioId } = useParams()
  const scenario = getScenario(scenarioId || '')

  if (!scenario) return <Navigate to="/" replace />

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <nav className="mb-6 text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-300">Home</Link>
        <span className="mx-2">/</span>
        <Link to={`/scene/${scenario.id}`} className="hover:text-slate-300">
          {scenario.title}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-300">Live Compare</span>
      </nav>

      <div className="mb-8">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{scenario.icon}</span>
          <div>
            <h1 className="font-display text-3xl font-bold text-white">
              Live Compare: {scenario.title}
            </h1>
            <p className="text-slate-400">
              Run the same prompt on multiple AI tools and compare results instantly
            </p>
          </div>
        </div>
      </div>

      <div className="glass-card p-6 sm:p-8">
        <LiveCompare
          scenarioId={scenario.id}
          defaultPrompt={scenario.samplePrompt}
          toolIds={scenario.toolIds}
        />
      </div>

      <div className="mt-8 text-center">
        <Link
          to={`/how-to/${scenario.howToSlug}`}
          className="text-sm text-brand-400 hover:text-brand-300"
        >
          📖 Read the {scenario.title.toLowerCase()} how-to guide →
        </Link>
      </div>
    </div>
  )
}
