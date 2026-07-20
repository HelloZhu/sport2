import SEO, { websiteSchema } from '../components/SEO'
import { visibleScenarios } from '../data/scenarios'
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

          <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1.5 text-xs text-brand-300 sm:mb-6 sm:px-4 sm:text-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
                </span>
                Based on 2025-2026 Google Trends data
              </div>

              <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Find the{' '}
                <span className="bg-gradient-to-r from-brand-400 to-violet-400 bg-clip-text text-transparent">
                  Best AI
                </span>{' '}
                for Your Task
              </h1>

              <p className="mt-4 text-base text-slate-400 sm:mt-6 sm:text-xl">
                Stop guessing from review roundups. Run the same prompt on multiple AIs and read the
                answers side by side before you pick a tool.
              </p>

              <div className="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:flex-row sm:justify-center">
                <Link to="/compare/coding" className="btn-primary w-full px-8 py-3.5 text-base sm:w-auto">
                  ⚡ Try Live Compare
                </Link>
                <a href="#scenarios" className="btn-secondary w-full px-8 py-3.5 text-base sm:w-auto">
                  Browse Scenarios
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-3 text-center sm:mt-12 sm:gap-8">
                {[
                  { value: '3', label: 'Scenarios' },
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
        <section id="scenarios" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-24">
          <div className="mb-8 text-center sm:mb-10">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Choose Your Scenario</h2>
            <p className="mt-2 text-slate-400">
              The "best AI for ___" searches people actually type into Google, sorted by monthly volume
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {visibleScenarios.map((scenario) => (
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
                <div className="p-4 sm:p-6">
                  <p className="text-sm leading-relaxed text-slate-400">{scenario.description}</p>
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <Link
                      to={`/scene/${scenario.id}`}
                      className="text-sm font-medium text-brand-400 group-hover:text-brand-300"
                    >
                      Compare {scenario.title.toLowerCase()} AI tools →
                    </Link>
                    <Link
                      to={`/compare/${scenario.id}`}
                      className="flex min-h-10 items-center justify-center rounded-lg bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 transition active:bg-brand-500/20 sm:justify-start sm:py-1.5"
                    >
                      ⚡ Live test
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Guides hub */}
        <section className="border-t border-white/10 bg-white/[0.02]">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="text-center">
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                40+ In-Depth Guides
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
                Narrow picks for Python, essays, calculus, and more, plus direct tool matchups
              </p>
              <Link to="/guides" className="btn-primary mt-6 inline-flex w-full sm:w-auto">
                Browse All Guides →
              </Link>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-t border-white/10 bg-white/[0.02]">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-24">
            <h2 className="text-center font-display text-2xl font-bold text-white sm:text-3xl">How It Works</h2>
            <div className="mt-8 grid gap-6 sm:mt-12 sm:grid-cols-3 sm:gap-8">
              {[
                {
                  step: '1',
                  title: 'Pick a scenario',
                  desc: 'Coding, writing, or math. Start with the scenario that matches your task.',
                },
                {
                  step: '2',
                  title: 'Run live compare',
                  desc: 'Type your prompt once. We send it to several tools at the same time and line up the answers.',
                },
                {
                  step: '3',
                  title: 'Choose the winner',
                  desc: 'Read the outputs, pick a winner for your use case, and jump to that tool.',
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
