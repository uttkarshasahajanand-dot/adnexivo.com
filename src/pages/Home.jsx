import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'
import { Reveal, SectionHead, CTASection } from '../components/ui'
import { O } from '../content/original'
import { TrustBadges, AdBanner, StatGrid, Testimonials } from '../components/blocks'
import { process, whyUs } from '../content/site'

export default function Home() {
  usePageTitle('', 'Digital marketing and monetisation studio helping brands acquire customers, increase conversions, and grow revenue with data-driven campaigns.')
  return (
    <>
      <section className="relative overflow-hidden border-b border-ink-600 bg-ink-950">
        <div className="ax-grid-bg absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_75%)]" aria-hidden="true" />
        <div className="ax-container relative grid gap-12 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <Reveal>
            <p className="ax-eyebrow mb-5 flex items-center gap-2">
              <span className="inline-block h-px w-8 bg-signal" aria-hidden="true" /> 00 / {O.home.badge}
            </p>
            <h1 className="ax-h1">
              Scale Revenue <span className="text-signal-ink">With Performance Marketing</span>
            </h1>
            <p className="ax-lead mt-6 max-w-xl">
              Search Arbitrage, Social Media, Digital Marketing and Monetisation — executed by experts, measured daily, and optimized for ROAS, CPA and LTV.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="ax-btn-primary">
                Get Free Growth Audit <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/service" className="ax-btn-ghost">
                Explore Services
              </Link>
            </div>
            <TrustBadges items={O.home.trust} className="mt-10 border-t border-ink-600 pt-6" />
          </Reveal>
        </div>
      </section>

      <section className="ax-section" aria-labelledby="svc-h">
        <div className="ax-container">
          <SectionHead index="01" label="SERVICES" title={<span id="svc-h">{O.home.growth.title}</span>} lead={O.home.growth.lead} />
          <AdBanner ad={O.home.growth.ad} />
          <div className="grid gap-px border border-ink-600 bg-ink-600 md:grid-cols-2 lg:grid-cols-3">
            {O.home.growth.cards.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.05} className="bg-ink-800">
                <Link to={s.link} className="group flex h-full flex-col transition-colors hover:bg-ink-700">
                  <img src={s.image} alt={s.title} loading="lazy" width="400" height="300" className="aspect-[4/3] w-full object-cover opacity-80" />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-300">{s.description}</p>
                    <ul className="mt-4 flex-1 space-y-1.5 text-sm text-ink-300">
                      {s.features.map((f) => (
                        <li key={f} className="flex gap-2"><span className="text-signal-ink" aria-hidden="true">•</span> {f}</li>
                      ))}
                    </ul>
                    <span className="mt-6 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-signal-ink">
                      Learn More <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ax-section">
        <div className="ax-container">
          <SectionHead index="02" label="PROCESS" title={O.home.process.title} lead={O.home.process.lead} />
          <ol className="grid gap-px border border-ink-600 bg-ink-600 md:grid-cols-4">
            {process.map((p, i) => (
              <Reveal as="li" key={p.n} delay={i * 0.06} className="bg-ink-800 p-6">
                <span className="font-mono text-2xl text-signal-ink">{p.n}</span>
                <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="ax-section border-y border-ink-600 bg-ink-850">
        <div className="ax-container grid gap-10 lg:grid-cols-2 lg:items-start [&>*]:min-w-0">
          <div>
            <SectionHead index="03" label="WHY ADNEXIVO" title={O.home.why.title} lead={O.home.why.lead} />
            <ul className="space-y-5">
              {whyUs.map((w) => (
                <Reveal as="li" key={w.title} className="border-l-2 border-signal pl-4">
                  <h3 className="font-semibold">{w.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-300">{w.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="ax-section">
        <div className="ax-container">
          <SectionHead index="04" label="FEATURES AND BENEFITS" title={O.home.engineHead.title} lead={O.home.engineHead.lead} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {O.home.engine.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05} className="ax-panel ax-panel-hover overflow-hidden">
                <img src={f.image} alt={f.title} loading="lazy" width="300" height="200" className="aspect-[3/2] w-full object-cover opacity-80" />
                <div className="p-6">
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-300">{f.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials items={O.home.testimonials} index="05" label="TESTIMONIALS" title={O.home.stories.title} lead={O.home.stories.lead} />

      <section className="ax-section border-y border-ink-600 bg-ink-850">
        <div className="ax-container">
          <StatGrid items={O.home.stats.map((x) => ({ value: x.number, label: x.label }))} />
        </div>
      </section>

      <CTASection />
    </>
  )
}
