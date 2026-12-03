import { Link } from 'react-router-dom'
import { Mail, Clock, Phone } from 'lucide-react'
import Logo from '../components/Logo'
import { O } from '../content/original'
import { brand } from '../brand'

export default function Footer() {
  return (
    <footer className="border-t border-ink-600 bg-ink-850">
      <div className="ax-container py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2.6fr]">
          <div>
            <Logo variant="color" size={30} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-300">{O.footer.blurb}</p>
            <h2 className="ax-eyebrow mt-6 !text-ink-300">{O.footer.contactTitle}</h2>
            <ul className="mt-3 space-y-3 text-sm text-ink-300">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-signal-ink" aria-hidden="true" />
                <span>{O.footer.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-signal-ink" aria-hidden="true" />
                <a href={`mailto:${brand.email}`} className="inline-flex min-h-[2.25rem] items-center hover:text-heading sm:min-h-0">{brand.email}</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 text-signal-ink" aria-hidden="true" />
                <span>
                  {O.footer.hours.map((h) => (
                    <span key={h} className="block">{h}</span>
                  ))}
                </span>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <nav aria-label="Services">
              <h2 className="ax-eyebrow mb-4 !text-ink-300">{O.footer.servicesTitle}</h2>
              <ul className="space-y-0.5 text-sm sm:space-y-2.5">
                {O.footer.services.map((label) => (
                  <li key={label}>
                    <Link to="/service" className="block py-1.5 text-ink-200 hover:text-signal-ink sm:py-0">{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={O.footer.quickTitle}>
              <h2 className="ax-eyebrow mb-4 !text-ink-300">{O.footer.quickTitle}</h2>
              <ul className="space-y-0.5 text-sm sm:space-y-2.5">
                {O.footer.quick.map((l) => (
                  <li key={l.name}>
                    <Link to={l.href} className="block py-1.5 text-ink-200 hover:text-signal-ink sm:py-0">{l.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ink-600 pt-6 font-mono text-[11px] text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Adnexivo. All rights reserved. <span className="ml-2">{O.footer.built}</span></p>
          <p className="flex items-center gap-2">
            <span className="ax-live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            adnexivo.com
            <span aria-hidden="true">/</span>
            <Link to="/privacy-policy" className="inline-flex min-h-[2.25rem] items-center hover:text-signal-ink sm:min-h-0">privacy</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
