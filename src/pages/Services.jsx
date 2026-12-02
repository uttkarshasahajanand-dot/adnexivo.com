import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'
import { PageHero, Reveal, SectionHead, CTASection } from '../components/ui'
import { AdBanner, StatGrid } from '../components/blocks'
import { O } from '../content/original'

export default function Services() {
  const sv = O.services
  usePageTitle('Services', sv.lead)
  return (
    <>
      <PageHero eyebrow={`01 / ${sv.badge}`} title={sv.title} lead={sv.lead} />

      <section className="ax-section">
        <div className="ax-container">
          <SectionHead index="02" label="SERVICES" title={sv.engineTitle} lead={sv.engineLead} />
          <AdBanner ad={sv.ad} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sv.cards.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.05} className="ax-panel ax-panel-hover flex flex-col overflow-hidden">
                <img src={s.image} alt={s.title} loading="lazy" width="400" height="300" className="aspect-[4/3] w-full object-cover opacity-80" />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 text-ink-300">{s.description}</p>
                  <ul className="mt-4 flex-1 space-y-2.5">
                    {s.features.map((x) => (
                      <li key={x} className="flex gap-3 text-sm text-ink-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal-ink" aria-hidden="true" /> {x}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 font-mono text-sm font-bold text-signal-ink">{s.price}</p>
                  <Link to={s.link} className="ax-btn-primary mt-4">
                    {sv.learn} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ax-section border-y border-ink-600 bg-ink-850">
        <div className="ax-container">
          <SectionHead index="03" label="PROCESS" title={sv.processTitle} lead={sv.processLead} />
          <ol className="grid gap-px border border-ink-600 bg-ink-600 md:grid-cols-3">
            {sv.process.map((p) => (
              <li key={p.step} className="bg-ink-800 p-6">
                <span className="font-mono text-2xl text-signal-ink">{p.step}</span>
                <h3 className="mt-3 font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-ink-300">{p.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ax-section">
        <div className="ax-container space-y-10">
          <SectionHead index="04" label="WHY CHOOSE US" title={sv.whyTitle} lead={sv.whyLead} />
          <StatGrid cols="md:grid-cols-3" items={sv.whyStats.map(([value, label]) => ({ value, label }))} />
          <div className="grid gap-4 md:grid-cols-3">
            {sv.whyItems.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.06} className="ax-panel p-6">
                <h3 className="font-semibold">{w.title}</h3>
                <p className="mt-2 text-sm text-ink-300">{w.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection primary={{ to: '/contact', label: 'Get Free Growth Audit' }} secondary={{ to: '/quote', label: 'Get Custom Quote' }} />
    </>
  )
}
