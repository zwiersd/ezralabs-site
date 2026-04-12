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
            VENTURES
          </div>
          <h2 className="t-large reveal">Products we ship.</h2>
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
