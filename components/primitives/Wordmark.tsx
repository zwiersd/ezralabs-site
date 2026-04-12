/**
 * EZRA / LABS. stacked wordmark (hero only).
 * Gradient EZRA paints at opacity 1 (LCP candidate). LABS fades in via .hero-labs.
 * A hidden <h1> in Hero provides the accessible name; this wordmark is aria-hidden.
 */
export function Wordmark() {
  return (
    <div className="relative text-center" aria-hidden="true">
      <div
        className="hero-ezra gradient-text"
        style={{
          fontWeight: 900,
          fontSize: 'clamp(4rem, 12vw, 10rem)',
          letterSpacing: '0.08em',
          lineHeight: 0.95,
        }}
      >
        EZRA
      </div>
      <div
        className="hero-labs"
        style={{
          marginTop: '0.5em',
          color: 'var(--text-4)',
          fontWeight: 400,
          fontSize: 'clamp(0.88rem, 2.64vw, 2.2rem)', // 22% of EZRA
          letterSpacing: '0.5em',
          lineHeight: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'baseline',
        }}
      >
        <span>LABS</span>
        <span style={{ color: 'var(--emerald)', marginLeft: '0.1em' }}>.</span>
      </div>
    </div>
  )
}
