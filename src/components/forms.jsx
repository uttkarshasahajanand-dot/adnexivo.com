import { CheckCircle2, AlertCircle } from 'lucide-react'
import { brand } from '../brand'

export function Field({ form, name, label, type = 'text', required, as = 'input', options, rows = 5, hint, placeholder, autoComplete, selectLabel = 'Select...' }) {
  const err = form.errors[name]
  const id = `fld-${name}`
  const describedBy = [err ? `${id}-err` : null, hint ? `${id}-hint` : null].filter(Boolean).join(' ') || undefined
  const common = {
    id,
    name,
    value: form.values[name],
    onChange: form.onChange,
    onBlur: form.onBlur,
    'aria-invalid': err ? 'true' : 'false',
    'aria-describedby': describedBy,
    'aria-required': required ? 'true' : undefined,
    className: 'ax-input',
    placeholder,
    autoComplete,
  }
  return (
    <div>
      <label htmlFor={id} className="ax-label">
        {label}
        {required ? <span className="text-signal-ink"> *</span> : <span className="normal-case tracking-normal text-ink-400"> (optional)</span>}
      </label>
      {as === 'textarea' ? (
        <textarea rows={rows} {...common} />
      ) : as === 'select' ? (
        <select {...common}>
          <option value="">{selectLabel}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input type={type} {...common} />
      )}
      {hint && !err && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink-400">
          {hint}
        </p>
      )}
      {err && (
        <p id={`${id}-err`} className="ax-error flex items-start gap-1.5" role="alert">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {err}
        </p>
      )}
    </div>
  )
}

export function CheckGroup({ form, name, label, options, required }) {
  const err = form.errors[name]
  return (
    <fieldset aria-describedby={err ? `fld-${name}-err` : undefined}>
      <legend className="ax-label">
        {label}
        {required ? <span className="text-signal-ink"> *</span> : <span className="normal-case tracking-normal text-ink-400"> (optional)</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = form.values[name].includes(o)
          return (
            <label key={o} className={`cursor-pointer rounded-ax border px-3 py-2 text-sm transition focus-within:outline focus-within:outline-2 focus-within:outline-signal ${on ? 'border-signal bg-signal/10 text-heading' : 'border-ink-500 text-ink-300 hover:border-ink-300'}`}>
              <input type="checkbox" className="sr-only" checked={on} onChange={() => form.toggle(name, o)} />
              {o}
            </label>
          )
        })}
      </div>
      {err && (
        <p id={`fld-${name}-err`} className="ax-error" role="alert">
          {err}
        </p>
      )}
    </fieldset>
  )
}

export function DemoNote() {
  return <p className="mt-4 font-mono text-[11px] leading-relaxed text-ink-400">DEMO: this form is validated in your browser only. Nothing is transmitted or stored.</p>
}

export function SuccessPanel({ title = 'Looks good. Form checks passed.', onReset, children }) {
  return (
    <div className="ax-panel border-emerald-500/40 p-6 sm:p-8" role="status">
      <CheckCircle2 className="mb-4 h-8 w-8 text-emerald-600" aria-hidden="true" />
      <h2 className="text-xl font-semibold text-heading">{title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-ink-300">{brand.demoNotice}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-300">
        To reach us, email <a className="text-signal-ink underline" href={`mailto:${brand.email}`}>{brand.email}</a> yourself.
      </p>
      {children}
      <button type="button" onClick={onReset} className="ax-btn-ghost mt-6">
        Fill the form again
      </button>
    </div>
  )
}
