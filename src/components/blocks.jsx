import { Link } from 'react-router-dom'
import { Check, Star, ArrowUpRight } from 'lucide-react'
import { Reveal, SectionHead } from './ui'

// Content blocks built only from Adnexivo's existing utility classes (no new CSS).

export function TrustBadges({ items, label = 'Trust indicators', className = '' }) {
  return (
    <ul className={`flex max-w-xl flex-wrap gap-2 ${className}`} aria-label={label}>
      {items.map((t) => (
        <li key={t} className="ax-pill ax-pill-info">{t}</li>
      ))}
    </ul>
  )
}

export function AdBanner({ ad }) {
  return (
    <Reveal className="ax-panel mb-8 overflow-hidden">
      <Link to={ad.href} aria-label={ad.title}>
        <img src={ad.image} alt={ad.title} loading="lazy" width="1200" height="300" className="aspect-[4/1] w-full object-cover opacity-80" />
      </Link>
      <div className="flex items-center justify-between gap-4 p-4">
        <div>
          <p className="font-semibold text-heading">{ad.title}</p>
          <p className="font-mono text-xs text-ink-400">{ad.note}</p>
        </div>
        <Link to={ad.href} className="ax-btn-ghost">
          {ad.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Reveal>
  )
}

export function StatGrid({ items, cols = 'md:grid-cols-4' }) {
  return (
    <div className={`grid gap-px border border-ink-600 bg-ink-600 ${cols}`}>
      {items.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.05} className="bg-ink-800 p-6">
          <p className="font-mono text-2xl text-signal-ink">{s.value}</p>
          <p className="mt-2 text-sm text-ink-300">{s.label}</p>
        </Reveal>
      ))}
    </div>
  )
}

export function TitledCards({ items, cols = 'sm:grid-cols-2 lg:grid-cols-3' }) {
  return (
    <div className={`grid gap-4 ${cols}`}>
      {items.map((c, i) => (
        <Reveal key={c.title} delay={(i % 3) * 0.05} className="ax-panel ax-panel-hover p-6">
          <h3 className="font-semibold">{c.title}</h3>
          {c.desc && <p className="mt-2 text-sm leading-relaxed text-ink-300">{c.desc}</p>}
        </Reveal>
      ))}
    </div>
  )
}

export function Testimonials({ items, index, label, title, lead }) {
  return (
    <section className="ax-section">
      <div className="ax-container">
        <SectionHead index={index} label={label} title={title} lead={lead} />
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06} className="ax-panel flex flex-col p-6">
              <div className="flex gap-1 text-signal-ink" aria-label={`${t.rating} out of 5`}>
                {Array.from({ length: t.rating || 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-200">"{t.content}"</p>
              <div className="mt-5 flex items-center gap-3 border-t border-ink-600 pt-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-signal/10 font-semibold text-signal-ink" aria-hidden="true">{t.name.charAt(0)}</span>
                <div>
                  <p className="text-sm font-semibold text-heading">{t.name}</p>
                  <p className="text-xs text-ink-300">{t.role}, {t.company}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function BulletList({ items }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((b) => (
        <li key={b} className="flex gap-2 text-sm text-ink-300">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal-ink" aria-hidden="true" /> {b}
        </li>
      ))}
    </ul>
  )
}

// A generic section: heading + optional lead + grid of cards (title, desc, bullets, image)
export function CardBlock({ block, index, label = 'DETAILS', alt = false }) {
  label = block.label || label
  return (
    <section className={`ax-section ${alt ? 'border-y border-ink-600 bg-ink-850' : ''}`}>
      <div className="ax-container">
        {block.heading ? <SectionHead index={index} label={label} title={block.heading} lead={block.lead} /> : null}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {block.cards.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.05} className="ax-panel ax-panel-hover overflow-hidden">
              {c.img && <img src={c.img} alt={c.title} loading="lazy" width="800" height="560" className="aspect-[10/7] w-full object-cover opacity-80" />}
              <div className="p-6">
                <h3 className="font-semibold">{c.title}</h3>
                {c.desc && <p className="mt-2 text-sm leading-relaxed text-ink-300">{c.desc}</p>}
                {c.bullets && <BulletList items={c.bullets} />}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
