import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'
import { PageHero, Reveal, SectionHead, Accordion } from '../components/ui'
import { offerFaqs } from '../content/site'

const audit = [
  'Audit of current acquisition and analytics (GA4/GTM)',
  'Paid media plan with creative angles and budgets',
  'SEO roadmap: technical fixes, topical map, content briefs',
  'CRO experiments prioritized by projected uplift',
  'Affiliate monetisation setup and partner sourcing',
  'Measurement framework with KPIs and reporting cadence',
]

const steps = [
  { t: 'Starter', price: '$1,499/mo', items: ['Account setup', '3 experiments/mo', 'Monthly reporting'] },
  { t: 'Growth', price: '$3,999/mo', items: ['Multi-channel ads', '6 experiments/mo', 'Weekly reporting'] },
  { t: 'Scale', price: 'Custom', items: ['7-figure budgets', 'Advanced attribution', 'Dedicated squad'] },
]

export default function Offer() {
  usePageTitle('Growth & Monetisation Blueprint', 'A step-by-step plan to acquire users, increase conversions, and maximize revenue across paid, organic, CRO, and affiliates.')
  return (
    <>
      <PageHero eyebrow="05 / OFFER" title="Growth &amp; Monetisation Blueprint" lead="A step-by-step plan to acquire users, increase conversions, and maximize revenue across paid, organic, CRO, and affiliates.">
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/contact" className="ax-btn-primary">Get Your Blueprint <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </PageHero>

      <section className="ax-section">
        <div className="ax-container grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <SectionHead index="01" label="WHAT YOU GET" title="What you get" />
            <ul className="grid gap-3 sm:grid-cols-2">
              {audit.map((a) => (
                <Reveal as="li" key={a} className="ax-panel flex gap-3 p-4 text-sm text-ink-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal-ink" aria-hidden="true" /> {a}
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={0.1} className="ax-panel overflow-hidden">
            <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&h=640&fit=crop" alt="Growth Plan" loading="lazy" width="900" height="640" className="aspect-[9/6] w-full object-cover opacity-80" />
          </Reveal>
        </div>
      </section>

      <section className="ax-section border-y border-ink-600 bg-ink-850">
        <div className="ax-container">
          <SectionHead index="02" label="PLANS" title="Plans" />
          <ol className="grid gap-px border border-ink-600 bg-ink-600 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.t} className="bg-ink-800 p-6">
                <h3 className="font-semibold">{s.t}</h3>
                <p className="mt-1 font-mono text-2xl text-signal-ink">{s.price}</p>
                <ul className="mt-4 space-y-2 text-sm text-ink-300">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-signal-ink" aria-hidden="true" /> {it}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ax-section">
        <div className="ax-container grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <SectionHead index="03" label="FAQ" title="FAQ" />
          <Accordion items={offerFaqs} idPrefix="offer-faq" />
        </div>
      </section>
    </>
  )
}
