import { Link, Navigate, useParams } from 'react-router-dom'
import { getHowTo } from '../data/scenarios'
import Breadcrumb from '../components/Breadcrumb'
import SEO, { breadcrumbSchema, howToSchema } from '../components/SEO'

export default function HowToPage() {
  const { slug } = useParams()
  const guide = getHowTo(slug || '')

  if (!guide) return <Navigate to="/" replace />

  return (
    <>
      <SEO
        title={guide.title}
        description={guide.subtitle}
        path={`/how-to/${guide.slug}`}
        type="article"
        jsonLd={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: guide.title, path: `/how-to/${guide.slug}` },
          ]),
          howToSchema(guide),
        ]}
      />

      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-16">
        <Breadcrumb
          items={[
            { label: 'Home', path: '/' },
            { label: guide.scenarioId, path: `/scene/${guide.scenarioId}` },
            { label: 'Guide' },
          ]}
        />

        <article itemScope itemType="https://schema.org/HowTo">
          <h1 className="font-display text-2xl font-bold leading-tight text-white sm:text-4xl" itemProp="name">
            {guide.title}
          </h1>
          <p className="mt-3 text-lg text-slate-400" itemProp="description">
            {guide.subtitle}
          </p>

          <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-8">
            {guide.steps.map((step, i) => (
              <div
                key={step.title}
                className="flex gap-3 sm:gap-4"
                itemProp="step"
                itemScope
                itemType="https://schema.org/HowToStep"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-sm font-bold text-brand-400">
                  {i + 1}
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white" itemProp="name">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400" itemProp="text">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <aside className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">💡 Pro Tips</h3>
            <ul className="mt-3 space-y-2">
              {guide.tips.map((tip) => (
                <li key={tip} className="flex gap-2 text-sm text-slate-400">
                  <span className="text-brand-400">→</span>
                  {tip}
                </li>
              ))}
            </ul>
          </aside>

          <div className="mt-8 text-center sm:mt-10">
            <Link to={`/compare/${guide.scenarioId}`} className="btn-primary inline-flex w-full px-8 py-3.5 sm:w-auto">
              ⚡ Try Live Compare for {guide.scenarioId}
            </Link>
          </div>
        </article>
      </div>
    </>
  )
}
