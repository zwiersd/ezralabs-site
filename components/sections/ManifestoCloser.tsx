import { GradientText } from '@/components/primitives/GradientText'

/**
 * Section 7 — Manifesto closer.
 * Gradient seal headline (one of 4 locked gradient uses), body, tagline seal, footer.
 * Reveal pacing is handled via per-element stagger indexes.
 */
export function ManifestoCloser() {
  return (
    <section
      className="section-frame"
      aria-labelledby="closer-heading"
      style={{ minHeight: '100vh' }}
    >
      <div className="section-frame-inner" style={{ maxWidth: 1000 }}>
        <h2
          id="closer-heading"
          className="t-giant reveal"
          style={{
            maxWidth: 900,
            ['--stagger-index' as string]: 0,
          }}
        >
          <GradientText>The machines that build machines.</GradientText>
        </h2>

        <p
          className="t-medium reveal"
          style={{
            marginTop: 56,
            maxWidth: 620,
            color: 'var(--text-2)',
            ['--stagger-index' as string]: 10, // ~600ms
          }}
        >
          There are no departments. No org chart of humans. There is one
          operator with a vision and a fleet of AI agents that execute it.
          Every article researched, written, checked, and shipped by agents.
          Every trade scanned, debated, judged, and executed by agents. Every
          line of code architected, written, reviewed, tested, and deployed by
          agents.
        </p>

        <div
          className="t-large reveal"
          style={{
            marginTop: 96,
            maxWidth: 900,
            color: 'var(--text)',
            fontWeight: 900,
            letterSpacing: '-0.02em',
            ['--stagger-index' as string]: 30, // ~1800ms
          }}
        >
          Powerful. Responsible. Truthful.
        </div>

        <div
          className="mono reveal"
          style={{
            marginTop: 120,
            fontSize: '0.75rem',
            letterSpacing: '0.1em',
            color: 'var(--text-5)',
            textAlign: 'center',
            ['--stagger-index' as string]: 43, // ~2600ms
          }}
        >
          EZRA LABS<span style={{ color: 'var(--emerald)' }}>.</span> · ezralabs.ai ·
          2026
        </div>
      </div>
    </section>
  )
}
