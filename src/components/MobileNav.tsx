import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { visibleScenarios } from '../data/scenarios'

export default function MobileNav() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition active:bg-white/10"
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
      >
        {open ? (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 top-[65px] z-40 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <nav className="fixed left-0 right-0 top-[65px] z-50 border-b border-white/10 bg-slate-950/95 px-4 py-4 backdrop-blur-xl safe-bottom">
            <div className="space-y-1">
              <Link
                to="/"
                className={`flex min-h-11 items-center rounded-xl px-4 py-3 text-sm font-medium transition ${
                  location.pathname === '/'
                    ? 'bg-brand-500/15 text-brand-200'
                    : 'text-slate-300 active:bg-white/5'
                }`}
              >
                🏠 Home
              </Link>
              <Link
                to="/guides"
                className={`flex min-h-11 items-center rounded-xl px-4 py-3 text-sm font-medium transition ${
                  location.pathname === '/guides'
                    ? 'bg-brand-500/15 text-brand-200'
                    : 'text-slate-300 active:bg-white/5'
                }`}
              >
                📚 All Guides
              </Link>
              {visibleScenarios.map((s) => (
                <Link
                  key={s.id}
                  to={`/scene/${s.id}`}
                  className={`flex min-h-11 items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    location.pathname.includes(s.id)
                      ? 'bg-brand-500/15 text-brand-200'
                      : 'text-slate-300 active:bg-white/5'
                  }`}
                >
                  <span>{s.icon}</span>
                  {s.headline}
                </Link>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2 border-t border-white/10 pt-4">
              {visibleScenarios.map((s) => (
                <Link
                  key={`compare-${s.id}`}
                  to={`/compare/${s.id}`}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-500/10 px-4 py-3 text-sm font-semibold text-brand-300 active:bg-brand-500/20"
                >
                  ⚡ Live test: {s.title}
                </Link>
              ))}
            </div>
          </nav>
        </>
      )}
    </div>
  )
}
