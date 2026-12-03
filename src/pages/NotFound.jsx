import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'
import { services } from '../content/services'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="relative overflow-hidden bg-ink-950">
      <div className="ax-grid-bg absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="ax-container relative py-20 md:py-28">
        <p className="ax-eyebrow mb-4">ERROR / 404</p>
        <h1 className="ax-h1 max-w-2xl">Page not found</h1>
        <p className="ax-lead mt-5 max-w-xl">That address does not match anything on this site. It may have moved, or the link may contain a typo.</p>
        <div className="ax-code mt-8 max-w-md">
          <div className="text-ink-400"># request log</div>
          <div>GET <span className="text-signal-ink">{typeof window !== 'undefined' ? window.location.pathname : '/'}</span></div>
          <div className="text-amber-700">status: 404 not_found</div>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="ax-btn-primary">Back to home <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link to="/contact" className="ax-btn-ghost">Contact us</Link>
        </div>
        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Popular pages">
          {services.map((s) => (
            <li key={s.slug}><Link to={`/service/${s.slug}`} className="ax-pill ax-pill-info min-h-[2.25rem] hover:bg-signal/20 sm:min-h-0">{s.name}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
