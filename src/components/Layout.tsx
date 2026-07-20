import { Link, useLocation } from 'react-router-dom'
import { visibleScenarios } from '../data/scenarios'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 text-sm font-bold text-white">
              AI
            </div>
            <div>
              <span className="font-display text-lg font-bold tracking-tight">Best AI For</span>
              <span className="hidden text-xs text-slate-400 sm:block">Compare & Test Side by Side</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {visibleScenarios.map((s) => (
              <Link
                key={s.id}
                to={`/scene/${s.id}`}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  location.pathname.includes(s.id)
                    ? 'bg-white/10 text-white'
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
              >
                {s.icon} {s.title}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-sm font-semibold">Best AI For</p>
              <p className="mt-1 text-sm text-slate-400">
                Compare AI tools with live side-by-side tests. Find the best AI for your task.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-slate-400">
              {visibleScenarios.map((s) => (
                <Link key={s.id} to={`/scene/${s.id}`} className="hover:text-white">
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
          <p className="mt-8 text-center text-xs text-slate-600">
            © {new Date().getFullYear()} Best AI For. Affiliate links may earn commission.
          </p>
        </div>
      </footer>
    </div>
  )
}
