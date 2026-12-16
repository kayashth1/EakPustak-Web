import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Button from '../ui/Button'
import { NAV } from '../../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const activePath = pathname === '/' ? '/' : pathname.replace(/\/$/, '')

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="relative mx-auto flex w-fit max-w-full items-center gap-2 rounded-full border border-white/60 bg-white/65 p-2 shadow-xl shadow-forest/10 backdrop-blur-xl">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          aria-label="EAK Pustak home"
          className="group flex shrink-0 items-center gap-2 rounded-full py-1 pl-1 pr-3"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-forest font-display text-[10px] font-extrabold tracking-tight text-lime transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105">
            EAK
          </span>
          <span className="hidden font-display text-sm font-extrabold tracking-tight text-forest sm:inline">
            EAK Pustak
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV.map(([to, label]) => {
            const href = to.startsWith('/') ? to : `/${to}`
            const active = href === activePath

            return (
              <NavLink
                key={to}
                to={to}
                end={href === '/'}
                className={`group relative isolate overflow-hidden rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                  active
                    ? 'text-ink'
                    : 'text-muted hover:text-ink'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 -z-10 rounded-full bg-lime transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active
                      ? 'scale-100 opacity-100'
                      : 'scale-75 translate-y-5 opacity-0 group-hover:scale-100 group-hover:translate-y-0 group-hover:opacity-100'
                  }`}
                />
                <span className="relative">{label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-forest animate-pulse"
                  />
                )}
              </NavLink>
            )
          })}
        </nav>

        <Button
          to="/contact"
          className="hidden shrink-0 px-5 py-2.5 text-sm shadow-sm transition-transform duration-200 hover:scale-[1.03] sm:inline-flex"
        >
          Request a demo
        </Button>

        <button
          type="button"
          className="rounded-full px-4 py-2 text-sm font-semibold text-forest transition-colors hover:bg-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal md:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <div
          id="mobile-navigation"
          aria-hidden={!open}
          className={`absolute left-0 right-0 top-[calc(100%+0.6rem)] origin-top rounded-3xl border border-white/60 bg-white/80 p-3 shadow-xl shadow-forest/10 backdrop-blur-xl transition-all duration-300 ease-out md:hidden ${
            open
              ? 'visible translate-y-0 scale-100 opacity-100'
              : 'invisible -translate-y-2 scale-[0.98] opacity-0'
          }`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV.map(([to, label], index) => {
              const href = to.startsWith('/') ? to : `/${to}`

              return (
                <NavLink
                  key={to}
                  to={to}
                  end={href === '/'}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${index * 35}ms` : '0ms' }}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'translate-x-1 bg-lime text-ink'
                        : 'text-muted hover:translate-x-1 hover:bg-white hover:text-ink'
                    }`
                  }
                >
                  {label}
                </NavLink>
              )
            })}

            <Button
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 justify-center sm:hidden"
            >
              Request a demo
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}