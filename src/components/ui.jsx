import { useState, useId } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import { Search, Share2, Layers, BarChart3, Activity, Eye, FlaskConical, ShieldCheck, MessagesSquare, Globe, BookOpen, ClipboardList, Scale, ArrowRight, ChevronDown, Circle } from 'lucide-react'

const Icons = { Search, Share2, Layers, BarChart3, Activity, Eye, FlaskConical, ShieldCheck, MessagesSquare, Globe, BookOpen, ClipboardList, Scale, ArrowRight, Circle }

export function Icon({ name, ...props }) {
  const C = Icons[name] || Circle
  return <C aria-hidden="true" {...props} />
}

export function Reveal({ children, delay = 0, className = '', as = 'div', y = 14 }) {
  const reduce = useReducedMotion()
  const M = motion[as]
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
    >
      {children}
    </M>
  )
}

export function SectionHead({ index, label, title, lead, align = 'left', as: H = 'h2' }) {
  return (
    <Reveal className={`mb-10 md:mb-14 max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p className="ax-eyebrow mb-3">
        {index} / {label}
      </p>
      <H className="ax-h2">{title}</H>
      {lead && <p className="ax-lead mt-4">{lead}</p>}
    </Reveal>
  )
}

export function PageHero({ eyebrow, title, lead, children }) {
  return (
    <section className="relative overflow-hidden border-b border-ink-600 bg-ink-950">
      <div className="ax-grid-bg absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="ax-container relative py-14 md:py-20">
        <Reveal>
          <p className="ax-eyebrow mb-4">{eyebrow}</p>
          <h1 className="ax-h1 max-w-3xl">{title}</h1>
          {lead && <p className="ax-lead mt-5 max-w-2xl">{lead}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  )
}

export function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 font-mono text-xs text-ink-300 sm:mb-6">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {it.to ? (
              <Link to={it.to} className="inline-flex min-h-[2.25rem] items-center hover:text-signal-ink sm:min-h-0">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-heading">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function Accordion({ items, idPrefix = 'faq' }) {
  const [open, setOpen] = useState(0)
  const base = useId()
  return (
    <div className="divide-y divide-ink-600 border border-ink-600 rounded-ax bg-ink-800">
      {items.map((it, i) => {
        const isOpen = open === i
        const id = `${idPrefix}-${base}-${i}`
        return (
          <div key={it.q}>
            <h3>
              <button
                type="button"
                id={`${id}-btn`}
                aria-expanded={isOpen}
                aria-controls={`${id}-panel`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-heading hover:bg-ink-700/60 focus-visible:outline-2 focus-visible:-outline-offset-2"
              >
                <span className="flex gap-3">
                  <span className="font-mono text-xs text-signal-ink pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                  {it.q}
                </span>
                <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 text-signal-ink transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-panel`}
                  role="region"
                  aria-labelledby={`${id}-btn`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 pl-[3.2rem] text-sm leading-relaxed text-ink-300">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

export function CTASection({
  title = 'Ready to Scale Your Revenue?',
  text = 'Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days.',
  primary = { to: '/contact', label: 'Get Free Audit' },
  secondary = { to: '/service', label: 'View Services' },
}) {
  return (
    <section className="ax-section">
      <div className="ax-container">
        <Reveal className="relative overflow-hidden rounded-ax border border-signal/30 bg-ink-800 p-8 md:p-12">
          <div className="ax-grid-bg absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="ax-eyebrow mb-3">NEXT STEP</p>
              <h2 className="ax-h2 max-w-2xl">{title}</h2>
              <p className="ax-lead mt-3 max-w-xl">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <Link to={primary.to} className="ax-btn-primary">
                {primary.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to={secondary.to} className="ax-btn-ghost">
                {secondary.label}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function CodeBlock({ lines, title = 'config' }) {
  return (
    <div className="overflow-hidden rounded-ax border border-ink-600 bg-ink-850">
      <div className="flex items-center gap-2 border-b border-ink-600 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-ink-500" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink-500" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink-500" />
        <span className="ml-2 font-mono text-[11px] text-ink-300">{title}</span>
      </div>
      <pre className="ax-code !border-0 !rounded-none" tabIndex={0} aria-label="Illustrative configuration example">
        <code>
          {lines.map((l, i) => (
            <div key={i} className={l.k === 'comment' ? 'text-ink-400' : l.k === 'status' ? 'text-signal-ink' : ''}>
              <span className="mr-4 select-none text-ink-400">{String(i + 1).padStart(2, '0')}</span>
              {l.c}
            </div>
          ))}
          <span className="ax-caret text-signal-ink" aria-hidden="true">
            _
          </span>
        </code>
      </pre>
    </div>
  )
}

export function SampleBadge({ children = 'Sample data' }) {
  return <span className="ax-pill ax-pill-warn">{children}</span>
}
