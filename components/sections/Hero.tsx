import { Triangle } from '@/components/primitives/Triangle'
import { Wordmark } from '@/components/primitives/Wordmark'

/**
 * Section 1 — Hero.
 * Centred, full-viewport, with mount-choreographed animations.
 * EZRA paints at opacity 1 from frame 1 (LCP candidate). Triangle draws in,
 * LABS / subline / tagline fade in sequentially. Timing in globals.css.
 */
export function Hero() {
  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center text-center"
      style={{ padding: '96px 24px' }}
    >
      {/* Accessible heading for screen readers only */}
      <h1 className="sr-only">Ezra Labs — Agentic AI Enterprise</h1>

      <Triangle
        animated
        size="clamp(120px, 20vw, 200px)"
        className="mb-12"
        gradientId="hero"
      />

      <Wordmark />

      <div
        className="hero-subline mono"
        style={{
          marginTop: 32,
          fontSize: '0.85rem',
          fontWeight: 500,
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'var(--text-4)',
        }}
      >
        AGENTIC AI ENTERPRISE · ezralabs.ai
      </div>

      <div
        className="hero-tagline"
        style={{
          marginTop: 40,
          fontSize: '1rem',
          fontWeight: 300,
          letterSpacing: '0.05em',
          color: 'var(--text-3)',
        }}
      >
        Powerful. Responsible. Truthful.
      </div>
    </section>
  )
}
