import { Link, Navigate, useParams } from 'react-router-dom'
import { getHowTo } from '../data/scenarios'

export default function HowToPage() {
  const { slug } = useParams()
  const guide = getHowTo(slug || '')

  if (!guide) return <Navigate to="/" replace />

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <nav className="mb-6 text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-300">Home</Link>
        <span className="mx-2">/</span>
        <Link to={`/scene/${guide.scenarioId}`} className="hover:text-slate-300">
          {guide.scenarioId}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-300">Guide</span>
      </nav>

      <article>
        <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">{guide.title}</h1>
        <p className="mt-3 text-lg text-slate-400">{guide.subtitle}</p>

        <div className="mt-10 space-y-8">
          {guide.steps.map((step, i) => (
            <div key={step.title} className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-sm font-bold text-brand-400">
                {i + 1}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">{step.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="font-semibold text-white">💡 Pro Tips</h3>
          <ul className="mt-3 space-y-2">
            {guide.tips.map((tip) => (
              <li key={tip} className="flex gap-2 text-sm text-slate-400">
                <span className="text-brand-400">→</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 text-center">
          <Link to={`/compare/${guide.scenarioId}`} className="btn-primary inline-flex px-8 py-3">
            ⚡ Try Live Compare for {guide.scenarioId}
          </Link>
        </div>
      </article>
    </div>
  )
}
