import usePageTitle from '../hooks/usePageTitle'
import { PageHero, Reveal, SectionHead, CTASection } from '../components/ui'
import { O } from '../content/original'
import { StatGrid, Testimonials } from '../components/blocks'

export default function About() {
  usePageTitle('About', O.about.lead)
  return (
    <>
      <PageHero
        eyebrow={`02 / ${O.about.badge}`}
        title={O.about.title}
        lead={O.about.lead}
      />

      <section className="ax-section">
        <div className="ax-container grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <Reveal>
            <p className="ax-eyebrow mb-3">01 / WHO WE ARE</p>
            <h2 className="ax-h2">{O.about.whoTitle}</h2>
            <div className="mt-5 space-y-4 text-ink-300 leading-relaxed">
              <p>{O.about.who1}</p>
              <p>{O.about.who2}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="ax-panel overflow-hidden">
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=560&fit=crop" alt="Our Digital Marketing Team" loading="lazy" width="800" height="560" className="aspect-[10/7] w-full object-cover opacity-80" />
            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-ink-600 p-4 font-mono text-[11px] uppercase tracking-wider text-ink-300">
              <span>{O.about.roas.value} {O.about.roas.label}</span>
              <span>{O.about.revenue.value} {O.about.revenue.label}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="ax-section">
        <div className="ax-container space-y-10">
          <StatGrid items={O.about.stats.map(([value, label]) => ({ value, label }))} />
          <div className="grid gap-4 md:grid-cols-2">
            {[O.about.mission, O.about.vision].map((m) => (
              <Reveal key={m.title} className="ax-panel p-6">
                <h2 className="text-xl font-semibold">{m.title}</h2>
                <p className="mt-3 leading-relaxed text-ink-300">{m.pre} <strong className="text-heading">{m.em}</strong>{m.post.startsWith(',') ? '' : ' '}{m.post}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ax-section border-y border-ink-600 bg-ink-850">
        <div className="ax-container">
          <SectionHead index="02" label="PRINCIPLES" title={O.about.valuesTitle} lead={O.about.valuesLead} />
          <div className="grid gap-px border border-ink-600 bg-ink-600 sm:grid-cols-2 lg:grid-cols-4">
            {O.about.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05} className="bg-ink-800 p-6">
                <span className="font-mono text-xs text-signal-ink">P-{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{v.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ax-section">
        <div className="ax-container">
          <SectionHead index="03" label="TEAM" title={O.about.teamTitle} lead={O.about.teamLead} />
          <div className="grid gap-4 md:grid-cols-3">
            {O.about.team.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.06} className="ax-panel ax-panel-hover overflow-hidden">
                <img src={m.image} alt={m.name} loading="lazy" width="400" height="300" className="aspect-[4/3] w-full object-cover opacity-80" />
                <div className="p-6">
                  <h3 className="font-semibold">{m.name}</h3>
                  <p className="text-sm text-signal-ink">{m.role}</p>
                  <p className="mt-1 font-mono text-xs text-ink-400">{m.expertise}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-300">{m.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {O.about.areas.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.06} className="ax-panel p-6">
                <h3 className="font-semibold">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{a.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ax-section">
        <div className="ax-container">
          <SectionHead index="04" label="ACHIEVEMENTS" title={O.about.achievementsTitle} lead={O.about.achievementsLead} />
          <div className="grid gap-px border border-ink-600 bg-ink-600 sm:grid-cols-2 lg:grid-cols-4">
            {O.about.achievements.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.05} className="bg-ink-800 p-6">
                <h3 className="font-mono text-lg text-signal-ink">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{a.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials items={O.about.testimonials} index="05" label="TESTIMONIALS" title={O.about.testimonialsTitle} />
      <CTASection title="Ready to Scale Your Business?" />
    </>
  )
}
