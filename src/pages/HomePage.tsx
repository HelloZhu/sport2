import SEO, { websiteSchema } from '../components/SEO'
import { scenarios } from '../data/scenarios'
import { Link } from 'react-router-dom'
import { SITE_DESCRIPTION, SITE_KEYWORDS, SITE_NAME } from '../lib/site'

export default function HomePage() {
  return (
    <>
      <SEO
        title={SITE_NAME}
        description={SITE_DESCRIPTION}
        path="/"
        keywords={SITE_KEYWORDS}
        jsonLd={websiteSchema()}
      />

      <div>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-900/40 via-slate-950 to-slate-950" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggIGQ9Ik0zNiAzNGg0djJoLTR6bTAtNHY0aC00di00em0wLTBoNHY0aC00di00em0wLTBoNHY0aC00di00em0wLTBoNHY0aC00di00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

          <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
                </span>
                Based on 2025–2026 Google Trends data
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Find the{' '}
                <span className="bg-gradient-to-r from-brand-400 to-violet-400 bg-clip-text text-transparent">
                  Best AI
                </span>{' '}
                for Your Task
              </h1>

              <p className="mt-6 text-lg text-slate-400 sm:text-xl">
                Compare AI tools side by side with live tests. Don't just read reviews — run the same
                prompt on multiple AIs and see which one wins.
              </p>

              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <Link to="/compare/coding" className="btn-primary px-8 py-3 text-base">
                  ⚡ Try Live Compare
                </Link>
                <a href="#scenarios" className="btn-secondary px-8 py-3 text-base">
                  Browse Scenarios
                </a>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-4 text-center sm:gap-8">
                {[
                  { value: '4', label: 'Scenarios' },
                  { value: '16+', label: 'AI Tools' },
                  { value: 'Live', label: 'Side-by-Side' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl font-bold text-white sm:text-3xl">{stat.value}</p>
                    <p className="text-xs text-slate-500 sm:text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Scenarios */}
        <section id="scenarios" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl font-bold text-white">Choose Your Scenario</h2>
            <p className="mt-2 text-slate-400">
              Top trending "best AI for ___" searches on Google, ranked by monthly volume
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {scenarios.map((scenario) => (
              <article
                key={scenario.id}
                className="group glass-card overflow-hidden transition hover:border-white/20 hover:shadow-lg hover:shadow-brand-500/5"
              >
                <div className={`bg-gradient-to-r ${scenario.gradient} px-6 py-4`}>
                  <span className="text-3xl" aria-hidden="true">{scenario.icon}</span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    <Link to={`/scene/${scenario.id}`} className="hover:underline">
                      {scenario.headline}
                    </Link>
                  </h3>
                  <p className="text-sm text-white/70">{scenario.searchVolume}</p>
                </div>
                <div className="p-6">
                  <p className="text-sm text-slate-400">{scenario.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <Link
                      to={`/scene/${scenario.id}`}
                      className="text-sm font-medium text-brand-400 group-hover:text-brand-300"
                    >
                      Compare {scenario.title.toLowerCase()} AI tools →
                    </Link>
                    <Link
                      to={`/compare/${scenario.id}`}
                      className="rounded-lg bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-brand-500/20 hover:text-brand-300"
                    >
                      ⚡ Live test
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="border-t border-white/10 bg-white/[0.02]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <h2 className="text-center font-display text-3xl font-bold text-white">How It Works</h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {[
                {
                  step: '1',
                  title: 'Pick a scenario',
                  desc: 'Coding, writing, math, or image generation — the top "best AI for" searches.',
                },
                {
                  step: '2',
                  title: 'Run live compare',
                  desc: 'Enter your prompt. We send it to multiple AI tools simultaneously and show results side by side.',
                },
                {
                  step: '3',
                  title: 'Choose the winner',
                  desc: 'See which AI handles your specific task best. Click through to start using it.',
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-lg font-bold text-brand-400">
                    {item.step}
                  </div>
                  <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
