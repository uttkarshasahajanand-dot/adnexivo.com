import { Check } from 'lucide-react'
import { PageHero, Reveal, SectionHead, CTASection } from './ui'
import { StatGrid, TitledCards, BulletList } from './blocks'
import { Field, CheckGroup, SuccessPanel, DemoNote } from './forms'
import { useForm, v } from '../hooks/useForm'
import usePageTitle from '../hooks/usePageTitle'
import { O } from '../content/original'

const pages = { 'search-arbitrage': O.quoteSearch, 'social-media-marketing': O.quoteSocial, monetisation: O.quoteMonetisation }

// General quote form (/quote): original fields use placeholders only, so the placeholder text doubles as the label.
function buildGeneral() {
  const g = O.quoteGeneral
  return {
    badge: 'QUOTE / GENERAL',
    title: g.title,
    lead: g.lead,
    formTitle: null,
    fields: [
      { name: 'name', label: g.namePh, placeholder: g.namePh, required: true },
      { name: 'email', label: g.emailPh, placeholder: g.emailPh, required: true, type: 'email' },
      { name: 'website', label: g.websitePh, placeholder: g.websitePh, required: true, type: 'url' },
      { name: 'budget', label: g.budgetLabel, select: g.budgetLabel, options: g.budgetOptions, required: true },
      { name: 'goals', label: g.goalPh, placeholder: g.goalPh, required: true },
      { name: 'channels', label: g.channelsLabel, checks: g.channels },
      { name: 'message', label: g.messagePh, placeholder: g.messagePh, textarea: true, required: true },
    ],
    submit: g.submit,
    note: g.note,
  }
}

export default function QuoteForm({ id }) {
  const general = id === 'general'
  const cfg = general ? buildGeneral() : pages[id]
  usePageTitle(cfg.title, cfg.lead)

  const initial = {}
  const rules = {}
  cfg.fields.forEach((f) => {
    initial[f.name] = f.checks ? [] : ''
    const r = []
    if (f.required) r.push(v.required(f.checks ? 'Select at least one option.' : f.select ? 'Please choose an option.' : 'This field is required.'))
    if (f.type === 'email') r.push(v.email)
    if (f.type === 'url') r.push(v.url)
    if (f.name === 'name') r.push(v.minLength(2))
    if (f.textarea || f.name === 'message') r.push(v.maxLength(2000))
    if (r.length) rules[f.name] = r
  })
  const form = useForm(initial, rules)

  const clean = (t) => t.replace(/ \*$/, '')
  const renderField = (f) =>
    f.checks ? (
      <CheckGroup key={f.name} form={form} name={f.name} label={clean(f.label)} options={f.checks} required={f.required} />
    ) : (
      <Field key={f.name} form={form} name={f.name} label={clean(f.label)} placeholder={f.placeholder} type={f.type} as={f.select ? 'select' : f.textarea ? 'textarea' : 'input'} options={f.options} selectLabel={f.select} required={f.required} />
    )
  // group consecutive short fields in pairs, long fields full width
  const short = (f) => !f.textarea && !f.checks && f.name !== 'goals' && f.name !== 'website'
  const rows = []
  cfg.fields.forEach((f) => {
    const last = rows[rows.length - 1]
    if (short(f) && last && last.pair && last.items.length < 2) last.items.push(f)
    else rows.push({ pair: short(f), items: [f] })
  })

  return (
    <>
      <PageHero eyebrow={cfg.badge} title={cfg.title} lead={cfg.lead} />

      {general && (
        <section className="ax-section">
          <div className="ax-container grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <h2 className="mb-4 text-xl font-semibold text-heading">{O.quoteGeneral.includesTitle}</h2>
              <ul className="space-y-3">
                {O.quoteGeneral.includes.map((i) => (
                  <li key={i} className="flex gap-3 text-sm text-ink-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal-ink" aria-hidden="true" /> {i}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              {renderForm()}
            </Reveal>
          </div>
        </section>
      )}

      {!general && (
        <>
          <section className="ax-section">
            <div className="ax-container">
              <SectionHead index="01" label="PARTNERS" title={cfg.partnersTitle} lead={cfg.partnersLead} />
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {cfg.partners.map((p, i) => (
                  <Reveal key={p.name} delay={(i % 3) * 0.05} className="ax-panel ax-panel-hover p-6">
                    <h3 className="font-semibold">{p.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-300">{p.description}</p>
                    <p className="ax-eyebrow mt-5">{cfg.featuresLabel}</p>
                    <BulletList items={p.features} />
                    <p className="ax-eyebrow mt-5">{cfg.benefitsLabel}</p>
                    <BulletList items={p.benefits} />
                    {p.stats && (
                      <>
                        <p className="ax-eyebrow mt-5">{cfg.statsLabel}</p>
                        <BulletList items={p.stats} />
                      </>
                    )}
                    {p.revenue && <p className="mt-5 font-mono text-xs text-signal-ink">{p.revenue}</p>}
                  </Reveal>
                ))}
              </div>
              <div className="mt-8">
                <StatGrid items={cfg.stats} />
              </div>
            </div>
          </section>

          {cfg.strategies && (
            <section className="ax-section border-y border-ink-600 bg-ink-850">
              <div className="ax-container">
                <SectionHead index="02" label="FRAMEWORK" title={cfg.frameworkTitle} lead={cfg.frameworkLead} />
                <div className="grid gap-4 md:grid-cols-2">
                  {cfg.strategies.map((s, i) => (
                    <Reveal key={s.title} delay={(i % 2) * 0.05} className="ax-panel p-6">
                      <h3 className="font-semibold">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-300">{s.description}</p>
                      <BulletList items={s.features} />
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          )}

          <section className="ax-section">
            <div className="ax-container max-w-3xl">
              <SectionHead index={cfg.strategies ? '03' : '02'} label="QUOTE" title={cfg.formTitle} lead={cfg.formLead} />
              <Reveal>
                {renderForm()}
              </Reveal>
            </div>
          </section>

          <section className="ax-section border-y border-ink-600 bg-ink-850">
            <div className="ax-container">
              <SectionHead index={cfg.strategies ? '04' : '03'} label="WHY CHOOSE US" title={cfg.whyTitle} lead={cfg.whyLead} />
              <TitledCards cols="sm:grid-cols-2 lg:grid-cols-4" items={cfg.why.map((w) => ({ title: w.title, desc: w.description }))} />
            </div>
          </section>

          <CTASection title={cfg.cta.title} text={cfg.cta.text} primary={{ to: '/contact', label: cfg.cta.primary }} secondary={{ to: '/contact', label: cfg.cta.secondary }} />
        </>
      )}
    </>
  )

  function renderForm() {
    return form.done ? (
      <SuccessPanel title="Quote form checks passed" onReset={form.reset} />
    ) : (
      <form onSubmit={form.submit} noValidate className="ax-panel grid gap-5 p-5 sm:p-7" aria-label={cfg.formTitle || cfg.title}>
        {rows.map((r) =>
          r.pair ? (
            <div key={r.items[0].name} className="grid gap-5 sm:grid-cols-2">
              {r.items.map(renderField)}
            </div>
          ) : (
            renderField(r.items[0])
          ),
        )}
        <div>
          <button type="submit" className="ax-btn-primary">{cfg.submit}</button>
          <p className="mt-3 text-sm text-ink-300">{cfg.note}</p>
          <DemoNote />
        </div>
      </form>
    )
  }
}
