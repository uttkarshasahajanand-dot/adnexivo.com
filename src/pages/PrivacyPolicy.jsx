import usePageTitle from '../hooks/usePageTitle'
import { PageHero } from '../components/ui'
import { privacySections } from '../content/privacy'
import { brand } from '../brand'
import { O } from '../content/original'

export default function PrivacyPolicy() {
  usePageTitle('Privacy policy', 'How Adnexivo collects, uses and protects personal information.')
  return (
    <>
      <PageHero eyebrow="LEGAL / PRIVACY" title="Privacy Policy" lead={`Last updated: ${new Date().toLocaleDateString()}`} />
      <section className="ax-section">
        <div className="ax-container max-w-3xl">
          <div className="space-y-10">
            {privacySections.map((s) => (
              <section key={s.h} aria-labelledby={`p-${s.h.slice(0, 2)}`}>
                <h2 id={`p-${s.h.slice(0, 2)}`} className="mb-3 border-l-2 border-signal pl-4 text-xl font-semibold">{s.h}</h2>
                {s.p?.map((t) => (
                  <p key={t} className="mb-3 leading-relaxed text-ink-300">{t}</p>
                ))}
                {s.list && (
                  <ul className="ml-5 list-disc space-y-1.5 text-ink-300 marker:text-signal-ink">
                    {s.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <section aria-labelledby="p-10">
              <h2 id="p-10" className="mb-3 border-l-2 border-signal pl-4 text-xl font-semibold">10. Contact Us</h2>
              <p className="mb-3 leading-relaxed text-ink-300">If you have any questions about this privacy policy, please contact us at:</p>
              <div className="ax-panel p-5 text-sm text-ink-200">
                <p><strong>Email:</strong> <a className="text-signal-ink underline" href={`mailto:${brand.email}`}>{brand.email}</a></p>
                <p className="mt-2"><strong>Phone:</strong> {O.privacy.phone}</p>
                <p className="mt-2"><strong>Address:</strong> {brand.address}</p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  )
}
