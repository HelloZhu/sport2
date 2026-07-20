import { Link, useLocation } from 'react-router-dom'
import { visibleScenarios } from '../data/scenarios'
import MobileNav from './MobileNav'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl safe-top">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
          <Link to="/" className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 text-sm font-bold text-white">
              AI
            </div>
            <div className="min-w-0">
              <span className="block truncate font-display text-base font-bold tracking-tight sm:text-lg">
                Best AI For
              </span>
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

          <MobileNav />
        </div>
      </header>

      <main className="flex-1 overflow-x-hidden">{children}</main>

      <footer className="border-t border-white/10 bg-slate-950 safe-bottom">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-display text-sm font-semibold">Best AI For</p>
              <p className="mt-1 text-sm text-slate-400">
                Compare AI tools with live side-by-side tests.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4">
              <Link
                to="/guides"
                className="flex min-h-10 items-center justify-center rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-400 active:bg-white/10 sm:bg-transparent sm:p-0 sm:hover:text-white"
              >
                Guides
              </Link>
              {visibleScenarios.map((s) => (
                <Link
                  key={s.id}
                  to={`/scene/${s.id}`}
                  className="flex min-h-10 items-center justify-center rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-400 active:bg-white/10 sm:bg-transparent sm:p-0 sm:hover:text-white"
                >
                  {s.icon} {s.title}
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-sm text-slate-500">
            <Link to="/about" className="hover:text-slate-300">
              About
            </Link>
            <Link to="/contact" className="hover:text-slate-300">
              Contact
            </Link>
            <Link to="/privacy" className="hover:text-slate-300">
              Privacy Policy
            </Link>
          </div>
          <p className="mt-4 text-center text-xs text-slate-600">
            © {new Date().getFullYear()} Best AI For. Affiliate links may earn commission.
          </p>
        </div>
      </footer>
    </div>
  )
}
