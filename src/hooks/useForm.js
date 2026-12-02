import { useState, useCallback } from 'react'

// Validators return an error string or ''.
export const v = {
  required: (msg = 'This field is required.') => (val) => (Array.isArray(val) ? (val.length ? '' : msg) : String(val ?? '').trim() ? '' : msg),
  email: (val) => (!val || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim()) ? '' : 'Enter a valid email address, for example name@company.com.'),
  phone: (val) => (!val || (/^[+()\d\s.-]{7,20}$/.test(val.trim()) && (val.match(/\d/g) || []).length >= 7) ? '' : 'Enter a valid phone number (7 to 15 digits, may start with +).'),
  url: (val) => {
    if (!val) return ''
    try {
      const u = new URL(/^https?:\/\//i.test(val.trim()) ? val.trim() : `https://${val.trim()}`)
      return u.hostname.includes('.') && !/\s/.test(val.trim()) ? '' : 'Enter a valid web address, for example example.com.'
    } catch {
      return 'Enter a valid web address, for example example.com.'
    }
  },
  minLength: (n) => (val) => (!val || val.trim().length >= n ? '' : `Please write at least ${n} characters.`),
  maxLength: (n) => (val) => (!val || val.length <= n ? '' : `Please keep this under ${n} characters.`),
}

export function useForm(initial, rules) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const check = useCallback(
    (name, val) => {
      for (const rule of rules[name] || []) {
        const msg = rule(val)
        if (msg) return msg
      }
      return ''
    },
    [rules],
  )

  const setValue = (name, val) => {
    setValues((s) => ({ ...s, [name]: val }))
    setErrors((e) => (e[name] ? { ...e, [name]: check(name, val) } : e))
  }

  const onChange = (e) => setValue(e.target.name, e.target.value)
  const onBlur = (e) => setErrors((er) => ({ ...er, [e.target.name]: check(e.target.name, values[e.target.name]) }))
  const toggle = (name, option) => setValue(name, values[name].includes(option) ? values[name].filter((o) => o !== option) : [...values[name], option])

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    Object.keys(rules).forEach((k) => {
      const m = check(k, values[k])
      if (m) next[k] = m
    })
    setErrors(next)
    const keys = Object.keys(next)
    if (keys.length) {
      requestAnimationFrame(() => {
        const el = e.target.querySelector(`[name="${keys[0]}"]`) || document.getElementById(`fld-${keys[0]}`)
        el?.focus?.()
      })
      return
    }
    setDone(true)
  }

  const reset = () => {
    setValues(initial)
    setErrors({})
    setDone(false)
  }

  return { values, errors, done, onChange, onBlur, toggle, submit, reset }
}
