import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Briefcase, Clock } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'
import { PageHero, Reveal, SectionHead, Icon } from '../components/ui'
import { Field, SuccessPanel, DemoNote } from '../components/forms'
import { useForm, v } from '../hooks/useForm'
import { perks } from '../content/career'
import { O } from '../content/original'

const rules = {
  position: [v.required('Please choose a role.')],
  name: [v.required('Please enter your name.'), v.minLength(2)],
  email: [v.required('Please enter your email address.'), v.email],
  phone: [v.required('Please enter your phone number.'), v.phone],
  message: [v.required('Please write a message.'), v.minLength(20), v.maxLength(2000)],
}

function QuickApply({ role, onCancel }) {
  const c = O.career
  const m = c.modalFields
  const form = useForm({ position: role, name: '', email: '', phone: '', message: '' }, rules)
  if (form.done) return <SuccessPanel title="Application form checks passed" onReset={onCancel} />
  return (
    <form onSubmit={form.submit} noValidate className="ax-panel grid gap-5 p-5 sm:p-7" aria-label={`${c.quick}: ${role}`}>
      <p className="text-sm text-ink-300">{c.modalLead}</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field form={form} as="select" name="position" label={m.position} selectLabel={O.apply.fields.selectPosition} options={O.apply.positions} required />
        <Field form={form} name="name" label={m.name} placeholder={m.namePh} required autoComplete="name" />
        <Field form={form} name="email" label={m.email} placeholder={m.emailPh} type="email" required autoComplete="email" />
        <Field form={form} name="phone" label={m.phone} placeholder={m.phonePh} type="tel" required autoComplete="tel" />
      </div>
      <Field form={form} as="textarea" name="message" label={m.message} placeholder={m.messagePh} required rows={4} />
      <div>
        <div className="flex flex-wrap gap-3">
          <button type="submit" className="ax-btn-primary">{c.quick}</button>
          <button type="button" onClick={onCancel} className="ax-btn-ghost">{c.cancel}</button>
        </div>
        <DemoNote />
      </div>
    </form>
  )
}

export default function Career() {
  const c = O.career
  const [open, setOpen] = useState(null)
  usePageTitle('Careers', c.lead)
  return (
    <>
      <PageHero eyebrow="04 / CAREER" title={c.title} lead={c.lead} />

      <section className="ax-section">
        <div className="ax-container">
          <SectionHead index="01" label="OPEN ROLES" title={c.rolesTitle} lead={c.rolesLead} />
          <ul className="space-y-4">
            {c.roles.map((r) => (
              <Reveal as="li" key={r.title} className="ax-panel ax-panel-hover p-6">
                <div className="grid gap-4 md:grid-cols-[1.4fr_1fr_auto] md:items-center">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-signal-ink">{r.department}</p>
                    <h3 className="mt-1 text-lg font-semibold">{r.title}</h3>
                    <p className="mt-2 text-sm text-ink-300">{r.description}</p>
                  </div>
                  <div>
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-400">{c.requirements}</p>
                    <ul className="space-y-1.5 text-sm text-ink-300">
                      {r.requirements.map((n) => (
                        <li key={n} className="flex gap-2"><span className="text-signal-ink" aria-hidden="true">&gt;</span> {n}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col gap-3 md:items-end">
                    <div className="flex flex-wrap gap-3 font-mono text-[11px] text-ink-300">
                      <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" aria-hidden="true" />{r.location}</span>
                      <span className="inline-flex items-center gap-1"><Briefcase className="h-3 w-3" aria-hidden="true" />{r.type}</span>
                      <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" aria-hidden="true" />{r.experience}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" onClick={() => setOpen(open === r.title ? null : r.title)} aria-expanded={open === r.title} className="ax-btn-ghost !py-2">
                        {c.quick}
                      </button>
                      <Link to="/career/apply" state={{ role: r.title }} className="ax-btn-primary !py-2">
                        {c.full} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
                {open === r.title && (
                  <div className="mt-6">
                    <QuickApply role={r.title} onCancel={() => setOpen(null)} />
                  </div>
                )}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="ax-section border-y border-ink-600 bg-ink-850">
        <div className="ax-container">
          <SectionHead index="02" label="WAYS OF WORKING" title={c.whyTitle} lead={c.whyLead} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.benefits.map((p, i) => (
              <Reveal key={p.title} className="ax-panel p-6">
                <Icon name={perks[i]?.icon} className="h-5 w-5 text-signal-ink" />
                <h3 className="mt-4 font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-ink-300">{p.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ax-section">
        <div className="ax-container">
          <SectionHead index="03" label="HIRING PROCESS" title={c.hiringTitle} lead={c.hiringLead} />
          <ol className="grid gap-px border border-ink-600 bg-ink-600 md:grid-cols-4">
            {c.hiring.map((s) => (
              <li key={s.step} className="bg-ink-800 p-6">
                <span className="font-mono text-2xl text-signal-ink">{s.step}</span>
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-300">{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
