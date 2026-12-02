import { Mail, Clock, MapPin, Phone, Facebook, Twitter, Linkedin } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'
import { PageHero, Reveal, Accordion } from '../components/ui'
import { Field, SuccessPanel, DemoNote } from '../components/forms'
import { useForm, v } from '../hooks/useForm'
import { O } from '../content/original'
import { contactFaqs } from '../content/site'

const icons = { Phone, Email: Mail, Address: MapPin, 'Business Hours': Clock }
const initial = { name: '', email: '', phone: '', company: '', topic: '', message: '' }
const rules = {
  name: [v.required('Please enter your name.'), v.minLength(2)],
  email: [v.required('Please enter your email address.'), v.email],
  phone: [v.phone],
  topic: [v.required('Please choose a topic.')],
  message: [v.required('Please write a message.'), v.minLength(20), v.maxLength(2000)],
}

export default function Contact() {
  const c = O.contact
  usePageTitle('Contact', c.lead)
  const form = useForm(initial, rules)
  return (
    <>
      <PageHero eyebrow="03 / CONTACT" title={c.title} lead={c.lead} />
      <section className="ax-section">
        <div className="ax-container grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <Reveal className="space-y-4">
            {c.info.map((i) => {
              const Ic = icons[i.title] || Mail
              return (
                <div key={i.title} className="ax-panel p-5">
                  <Ic className="h-5 w-5 text-signal-ink" aria-hidden="true" />
                  <h2 className="mt-3 font-semibold">{i.title}</h2>
                  {i.details.map((x) => (
                    <p key={x} className="mt-1 text-sm text-ink-200">{x}</p>
                  ))}
                  <p className="mt-2 text-xs text-ink-400">{i.description}</p>
                </div>
              )
            })}
            <div className="ax-panel overflow-hidden">
              <h2 className="p-5 pb-3 font-semibold">{c.findUs.title}</h2>
              <iframe title={c.findUs.mapTitle} src={c.findUs.map} loading="lazy" className="h-56 w-full border-0" />
            </div>
            <div className="ax-panel p-5">
              <h2 className="font-semibold">{c.followUs}</h2>
              <div className="mt-3 flex gap-3">
                {[['Facebook', Facebook], ['Twitter', Twitter], ['LinkedIn', Linkedin]].map(([n, Ic]) => (
                  <a key={n} href="#" aria-label={n} className="flex h-9 w-9 items-center justify-center rounded-ax border border-ink-500 text-ink-300 hover:text-signal-ink">
                    <Ic className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
            <div className="ax-panel p-5">
              <h2 className="font-semibold">{c.quick.title}</h2>
              <p className="mt-1 text-sm text-ink-300">{c.quick.text}</p>
            </div>
            <div className="ax-panel p-5">
              <h2 className="font-semibold">{c.free.title}</h2>
              <p className="mt-1 text-sm text-ink-300">{c.free.text}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            {form.done ? (
              <SuccessPanel title="Contact form checks passed" onReset={form.reset} />
            ) : (
              <form onSubmit={form.submit} noValidate className="ax-panel grid gap-5 p-5 sm:p-7" aria-label="Contact form">
                <h2 className="text-xl font-semibold text-heading">{c.formTitle}</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field form={form} name="name" label={c.fields.name.label} placeholder={c.fields.name.placeholder} required autoComplete="name" />
                  <Field form={form} name="email" label={c.fields.email.label} placeholder={c.fields.email.placeholder} type="email" required autoComplete="email" />
                  <Field form={form} name="phone" label={c.fields.phone.label} placeholder={c.fields.phone.placeholder} type="tel" autoComplete="tel" />
                  <Field form={form} name="company" label={c.fields.company.label} placeholder={c.fields.company.placeholder} autoComplete="organization" />
                  <Field form={form} as="select" name="topic" label={c.fields.service.label} selectLabel={c.fields.service.placeholder} options={c.services} required />
                </div>
                <Field form={form} as="textarea" name="message" label={c.fields.message.label} placeholder={c.fields.message.placeholder} required />
                <div>
                  <button type="submit" className="ax-btn-primary">{c.submit}</button>
                  <DemoNote />
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>
      <section className="ax-section border-t border-ink-600 bg-ink-850">
        <div className="ax-container max-w-3xl">
          <p className="ax-eyebrow mb-3">04 / FAQ</p>
          <h2 className="ax-h2 mb-8">{c.faqTitle}</h2>
          <Accordion items={contactFaqs} idPrefix="contact-faq" />
        </div>
      </section>
    </>
  )
}
