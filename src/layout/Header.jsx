import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Logo from '../components/Logo'
import { Icon } from '../components/ui'
import { nav } from '../content/site'
import { services } from '../content/services'
import { brand } from '../brand'
import { O } from '../content/original'

const linkCls = ({ isActive }) =>
  `relative px-3 py-2 text-sm font-medium transition-colors ${isActive ? 'text-heading after:absolute after:inset-x-3 after:-bottom-[1px] after:h-0.5 after:bg-signal' : 'text-ink-300 hover:text-heading'}`

export default function Header() {
  const [drawer, setDrawer] = useState(false)
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const loc = useLocation()
  const menuRef = useRef(null)
  const closeRef = useRef(null)
  const toggleRef = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    setDrawer(false)
    setMenu(false)
  }, [loc.pathname])

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (drawer) {
          setDrawer(false)
          toggleRef.current?.focus()
        }
        setMenu(false)
      }
    }
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenu(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [drawer])

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
    if (drawer) closeRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
    }
  }, [drawer])

  const onServices = loc.pathname.startsWith('/service')

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors ${scrolled ? 'border-ink-600 bg-ink-950/95 backdrop-blur' : 'border-ink-700 bg-ink-950'}`}>
      <div className="hidden border-b border-ink-700 bg-ink-900 sm:block">
        <div className="ax-container flex h-8 items-center justify-between font-mono text-[11px] text-ink-300">
          <span className="flex items-center gap-2">
            <span className="ax-live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span className="uppercase tracking-wider">Free Consultation Available</span>
          </span>
          <span className="flex items-center gap-5">
            <span>{O.footer.phone}</span>
            <a href={`mailto:${brand.email}`} className="hover:text-signal-ink">
              {brand.email}
            </a>
          </span>
        </div>
      </div>

      <div className="ax-container flex h-16 items-center justify-between">
        <Link to="/" aria-label="Adnexivo home" className="shrink-0 rounded-ax">
          <Logo variant="color" size={30} />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} ref={menuRef} className="relative">
                <button
                  type="button"
                  aria-expanded={menu}
                  aria-haspopup="true"
                  aria-controls="services-menu"
                  onClick={() => setMenu((m) => !m)}
                  className={`relative flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors ${onServices ? 'text-heading after:absolute after:inset-x-3 after:-bottom-[1px] after:h-0.5 after:bg-signal' : 'text-ink-300 hover:text-heading'}`}
                >
                  {item.label}
                  <ChevronDown aria-hidden="true" className={`h-3.5 w-3.5 transition-transform ${menu ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {menu && (
                    <motion.div
                      id="services-menu"
                      initial={reduce ? false : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full mt-2 w-[380px] rounded-ax border border-ink-500 bg-ink-800 p-2 shadow-2xl shadow-black/10"
                    >
                      <Link to="/service" className="flex items-center justify-between rounded-ax px-3 py-2.5 text-sm font-medium text-heading hover:bg-ink-700">
                        All services <ArrowRight className="h-3.5 w-3.5 text-signal-ink" aria-hidden="true" />
                      </Link>
                      <div className="my-1 border-t border-ink-600" />
                      {services.map((s) => (
                        <Link key={s.slug} to={`/service/${s.slug}`} className="group flex gap-3 rounded-ax px-3 py-2.5 hover:bg-ink-700">
                          <Icon name={s.icon} className="mt-0.5 h-4 w-4 shrink-0 text-signal-ink" />
                          <span>
                            <span className="block text-sm font-medium text-heading">{s.name}</span>
                            <span className="block text-xs text-ink-300">{s.tagline}</span>
                          </span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <NavLink key={item.label} to={item.to} end={item.to === '/'} className={linkCls}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/quote" className="ax-btn-primary hidden !py-2 sm:inline-flex">
            Get Quote
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-ax border border-ink-500 text-heading lg:hidden"
            aria-label="Open menu"
            aria-expanded={drawer}
            aria-controls="mobile-drawer"
            onClick={() => setDrawer(true)}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {drawer && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-black/70 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} aria-hidden="true" />
            <motion.aside
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={reduce ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed inset-y-0 right-0 z-50 flex w-[88%] max-w-sm flex-col border-l border-ink-500 bg-ink-900 lg:hidden"
            >
              <div className="flex h-16 items-center justify-between border-b border-ink-600 px-4">
                <Logo variant="color" size={26} />
                <button ref={closeRef} type="button" aria-label="Close menu" onClick={() => { setDrawer(false); toggleRef.current?.focus() }} className="inline-flex h-10 w-10 items-center justify-center rounded-ax border border-ink-500 text-heading">
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-5">
                <p className="ax-eyebrow mb-3">NAVIGATION</p>
                <ul className="space-y-1">
                  {nav.map((item) => (
                    <li key={item.label}>
                      <NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => `flex items-center justify-between rounded-ax px-3 py-3 text-base font-medium ${isActive ? 'bg-ink-700 text-heading' : 'text-ink-200 hover:bg-ink-800'}`}>
                        {item.label}
                      </NavLink>
                      {item.children && (
                        <ul className="mb-2 ml-3 border-l border-ink-600 pl-3">
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link to={`/service/${s.slug}`} className="block py-2 text-sm text-ink-300 hover:text-signal-ink">
                                {s.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="border-t border-ink-600 p-4">
                <Link to="/quote" className="ax-btn-primary w-full">
                  Get Quote
                </Link>
                <p className="mt-3 text-center font-mono text-[11px] text-ink-400">{brand.email}</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
