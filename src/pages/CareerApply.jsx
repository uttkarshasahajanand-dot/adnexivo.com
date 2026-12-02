import { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { Upload } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'
import { PageHero, Reveal, Breadcrumb } from '../components/ui'
import { Field, SuccessPanel, DemoNote } from '../components/forms'
import { useForm, v } from '../hooks/useForm'
import { O } from '../content/original'

const MAX_FILE_SIZE_MB = 5
const ACCEPT = ['pdf', 'doc', 'docx']

const rules = {
  position: [v.required('Please choose a role.')],
  experience: [v.required('Total experience is required.')],
  name: [v.required('Please enter your name.'), v.minLength(2)],
  email: [v.required('Email is required'), v.email],
  phone: [v.required('Please enter your phone number.'), v.phone],
  company: [v.required('Current company is required.')],
  currentSalary: [v.required('Current salary is required.')],
  expectedSalary: [v.required('Expected salary is required')],
  noticePeriod: [v.required('Notice period is required.')],
  message: [v.required('Message is required'), v.maxLength(2000)],
}

export default function CareerApply() {
  const a = O.apply
  const f = a.fields
  usePageTitle('Apply', a.lead)
  const { state } = useLocation()
  const form = useForm({ position: state?.role || '', experience: '', name: '', email: '', phone: '', working: 'No', company: '', currentSalary: '', expectedSalary: '', noticePeriod: '', message: '' }, rules)
  const [file, setFile] = useState(null)
  const [fileErr, setFileErr] = useState('')

  const onFile = (e) => {
    const picked = e.target.files?.[0]
    if (!picked) return
    const ext = picked.name.split('.').pop().toLowerCase()
    if (!ACCEPT.includes(ext)) { setFile(null); setFileErr('Allowed types: PDF, DOC, DOCX'); return }
    if (picked.size > MAX_FILE_SIZE_MB * 1024 * 1024) { setFile(null); setFileErr(`Max file size is ${MAX_FILE_SIZE_MB}MB`); return }
    setFile(picked)
    setFileErr('')
  }
  const submit = (e) => {
    if (!file) {
      e.preventDefault()
      setFileErr('Resume is required')
      return
    }
    form.submit(e)
  }

  return (
    <>
      <PageHero eyebrow="04 / CAREERS / APPLY" title={a.title} lead={a.lead}>
        <div className="mt-8">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Careers', to: '/career/career-openings' }, { label: 'Apply' }]} />
        </div>
      </PageHero>
      <section className="ax-section">
        <div className="ax-container max-w-3xl">
          <Reveal>
            {form.done ? (
              <SuccessPanel title="Application form checks passed" onReset={form.reset}>
                <p className="mt-3 text-sm text-ink-300">
                  <Link to="/career/career-openings" className="text-signal-ink underline">Back to open roles</Link>
                </p>
              </SuccessPanel>
            ) : (
              <form onSubmit={submit} noValidate className="ax-panel grid gap-5 p-5 sm:p-7" aria-label="Job application form">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field form={form} as="select" name="position" label={f.position} selectLabel={f.selectPosition} options={a.positions} required />
                  <Field form={form} name="experience" label={f.experience} placeholder={f.experiencePh} required />
                  <Field form={form} name="name" label={f.name} placeholder={f.namePh} required autoComplete="name" />
                  <Field form={form} name="email" label={f.email} placeholder={f.emailPh} type="email" required autoComplete="email" />
                  <Field form={form} name="phone" label={f.phone} placeholder={f.phonePh} type="tel" required autoComplete="tel" />
                  <Field form={form} as="select" name="working" label={f.working} options={[f.no, f.yes]} required />
                  <Field form={form} name="company" label={f.company} placeholder={f.companyPh} required autoComplete="organization" />
                  <Field form={form} name="currentSalary" label={f.current} placeholder={f.currentPh} required />
                  <Field form={form} name="expectedSalary" label={f.expected} placeholder={f.expectedPh} required />
                  <Field form={form} name="noticePeriod" label={f.notice} placeholder={f.noticePh} required />
                </div>
                <div>
                  <p className="ax-label">
                    Resume (PDF/DOC/DOCX, max {MAX_FILE_SIZE_MB}MB)<span className="text-signal-ink"> *</span>
                  </p>
                  <div className={`flex items-center justify-between gap-4 rounded-ax border border-dashed p-4 ${fileErr ? 'border-red-500' : 'border-ink-500'}`}>
                    <div className="flex items-center gap-3 text-sm text-ink-300">
                      <Upload className="h-5 w-5 text-signal-ink" aria-hidden="true" />
                      <div>
                        {file ? <span className="text-heading">{file.name}</span> : <span>{f.drop}</span>}
                        <div className="text-xs text-ink-400">{f.accepted}</div>
                      </div>
                    </div>
                    <label className="ax-btn-ghost cursor-pointer !py-2">
                      {f.browse}
                      <input type="file" accept=".pdf,.doc,.docx" onChange={onFile} className="sr-only" aria-label="Resume file" />
                    </label>
                  </div>
                  {fileErr && <p className="ax-error" role="alert">{fileErr}</p>}
                </div>
                <Field form={form} as="textarea" name="message" label={f.cover} placeholder={f.coverPh} required rows={6} />
                <div>
                  <div className="flex flex-wrap gap-3">
                    <button type="submit" className="ax-btn-primary">Submit Application</button>
                    <Link to="/career/career-openings" className="ax-btn-ghost">{a.cancel}</Link>
                  </div>
                  <p className="mt-4 text-xs text-ink-400">{a.privacy}</p>
                  <p className="mt-1 text-xs text-ink-400">{a.tip}</p>
                  <DemoNote />
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  )
}
