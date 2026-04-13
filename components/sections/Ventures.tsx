import { ventures } from '@/components/content/ventures'
import { VentureCard } from '@/components/ventures/VentureCard'

export function Ventures() {
  return (
    <section className="ventures-section">
      <div className="ventures-inner">
        <header className="ventures-header">
          <div
            className="t-label reveal"
            style={{ color: 'var(--text-4)', marginBottom: 20 }}
          >
            DOMAINS
          </div>
          <h2 className="t-large reveal">Where we build.</h2>
          <p className="t-medium reveal" style={{ color: 'var(--text-2)', marginTop: 24, maxWidth: 640 }}>
            The fields Ezra Labs operates in today, and the ones already in motion for tomorrow.
          </p>
        </header>
        <div className="ventures-grid">
          {ventures.map((v) => (
            <VentureCard key={v.slug} venture={v} />
          ))}
        </div>
      </div>
    </section>
  )
}
