import { Link, Navigate, useParams } from 'react-router-dom'
import { getVersusPage, allVersusPages } from '../data/longtail'
import { getScenario } from '../data/scenarios'
import { tools } from '../data/tools'
import FAQ from '../components/FAQ'
import Breadcrumb from '../components/Breadcrumb'
import SEO, { breadcrumbSchema, faqSchema } from '../components/SEO'

export default function VersusPageView() {
  const { slug } = useParams()
  const page = getVersusPage(slug || '')
  const scenario = page ? getScenario(page.scenarioId) : undefined

  if (!page || !scenario) return <Navigate to="/" replace />

  const toolA = tools[page.toolA]
  const toolB = tools[page.toolB]
  const path = `/vs/${page.slug}`
  const related = allVersusPages.filter((p) => p.slug !== page.slug).slice(0, 6)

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
            { name: page.title, path },
          ]),
          faqSchema(page.faqs),
        ]}
      />

      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-16">
        <Breadcrumb
          items={[
            { label: 'Home', path: '/' },
            { label: 'Comparisons', path: '/guides' },
            { label: page.slug.replace(/-/g, ' ') },
          ]}
        />

        <header className="text-center">
          <h1 className="font-display text-2xl font-bold text-white sm:text-4xl">
            {page.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {page.intro}
          </p>
        </header>

        {/* VS cards */}
        <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2">
          {[toolA, toolB].map((tool) => (
            <div key={tool.id} className="glass-card p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold text-white"
                  style={{ backgroundColor: tool.color }}
                >
                  {tool.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">{tool.name}</h2>
                  <p className="text-xs text-slate-400">{tool.provider}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-300">{tool.tagline}</p>
              <ul className="mt-4 space-y-1.5">
                {(tool.id === page.toolA ? page.toolAPros : page.toolBPros).map((pro) => (
                  <li key={pro} className="text-sm text-emerald-300">+ {pro}</li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-slate-500">{tool.pricing}</span>
                <span className="text-amber-300">★ {tool.rating}</span>
              </div>
              <a
                href={tool.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary mt-4 w-full"
              >
                Try {tool.name} →
              </a>
            </div>
          ))}
        </div>

        {/* Verdict */}
        <div className="mt-8 rounded-2xl border border-brand-500/20 bg-brand-500/5 p-5 text-center sm:p-8">
          <p className="text-sm font-medium text-brand-300">Our Verdict</p>
          <p className="mt-2 text-lg font-bold text-white sm:text-xl">
            Winner: {page.winner}
          </p>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">{page.verdict}</p>
        </div>

        {/* Sample prompt */}
        <section className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-8">
          <h2 className="font-display text-lg font-bold text-white">Test It Yourself</h2>
          <blockquote className="mt-3 rounded-xl bg-black/20 p-4 text-sm italic text-slate-300">
            "{page.samplePrompt}"
          </blockquote>
          <Link
            to={`/compare/${scenario.id}`}
            className="btn-primary mt-4 inline-flex w-full sm:w-auto"
          >
            ⚡ Run Side-by-Side Compare
          </Link>
        </section>

        <FAQ faqs={page.faqs} />

        {/* Related comparisons */}
        <section className="mt-10 sm:mt-16" aria-labelledby="related-vs">
          <h2 id="related-vs" className="font-display text-xl font-bold text-white sm:text-2xl">
            More Comparisons
          </h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/vs/${r.slug}`}
                className="glass-card flex min-h-11 items-center px-4 py-3 text-sm text-brand-400 active:bg-brand-500/5"
              >
                {r.title} →
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
