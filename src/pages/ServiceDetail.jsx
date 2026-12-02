import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'
import { PageHero, Reveal, CTASection, Breadcrumb } from '../components/ui'
import { CardBlock } from '../components/blocks'
import { getService } from '../content/services'
import { O } from '../content/original'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug } = useParams()
  const s = getService(slug)
  const d = O.detail[slug]
  usePageTitle(d?.title, d?.lead)
  if (!s || !d) return <NotFound />

  return (
    <>
      <PageHero eyebrow={d.badge} title={d.title} lead={d.lead}>
        <div className="mt-8">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/service' }, { label: s.name }]} />
        </div>
      </PageHero>

      {d.intro && (
        <section className="ax-section">
          <div className="ax-container grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
            <Reveal className="ax-panel overflow-hidden">
              <img src={s.image} alt={`${d.title} illustration photo`} loading="lazy" width="900" height="600" className="aspect-[3/2] w-full object-cover opacity-80" />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="space-y-4 text-ink-300 leading-relaxed">
                {d.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {d.start && (
                <Link to={d.start.to} className="ax-btn-primary mt-8">
                  {d.start.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {d.blocks.map((b, i) => (
        <CardBlock key={`${b.heading}-${i}`} block={b} index={String(i + 1).padStart(2, '0')} label="DETAILS" alt={i % 2 === 0} />
      ))}

      {d.cta && <CTASection title={d.cta.title} text={d.cta.text} primary={{ to: d.cta.to, label: d.cta.label }} />}
    </>
  )
}
