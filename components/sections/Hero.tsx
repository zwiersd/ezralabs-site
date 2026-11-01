import { HeroTriangle } from '@/components/primitives/HeroTriangle'

/**
 * Section 1 — Hero.
 * Asymmetric grid: kinetic type left, cursor-tilt triangle right.
 * The h1 paints at opacity 1 from frame 1 (LCP candidate).
 */
export function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-grid">
        <div className="hero-left">
          <div
            className="t-label"
            style={{ color: 'var(--text-4)', marginBottom: 32 }}
          >
            EZRA LABS · 2026
          </div>
          <h1 className="hero-headline">
            <span className="hero-line">Technology,</span>
            <span className="hero-line">
              built <span className="gradient-text">properly.</span>
            </span>
            <span className="hero-subline-text">
              Software, data, media and film. Quietly shipping ventures.
            </span>
          </h1>
        </div>
        <div className="hero-right">
          <HeroTriangle />
        </div>
      </div>
    </section>
  )
}
