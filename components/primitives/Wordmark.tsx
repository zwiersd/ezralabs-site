type WordmarkProps = {
  /** 'hero' (default) = giant stacked; 'inline' = compact row for nav/footer */
  variant?: 'hero' | 'inline'
}

/**
 * EZRA / LABS. wordmark.
 * - variant="hero" (default): giant stacked. EZRA paints at opacity 1 (LCP candidate).
 *   LABS fades in via .hero-labs.
 * - variant="inline": compact EZRA LABS. on one line, for TopNav and footer.
 */
export function Wordmark({ variant = 'hero' }: WordmarkProps = {}) {
  if (variant === 'inline') {
    return (
      <div
        className="flex items-baseline"
        aria-label="Ezra Labs"
        style={{ lineHeight: 1 }}
      >
        <span
          className="gradient-text"
          style={{
            fontWeight: 900,
            fontSize: '1.05rem',
            letterSpacing: '0.08em',
          }}
        >
          EZRA
        </span>
        <span
          style={{
            marginLeft: '0.55em',
            color: 'var(--text-4)',
            fontWeight: 400,
            fontSize: '0.72rem',
            letterSpacing: '0.35em',
          }}
        >
          LABS
        </span>
        <span
          style={{
            color: 'var(--emerald)',
            fontWeight: 400,
            fontSize: '0.72rem',
          }}
        >
          .
        </span>
      </div>
    )
  }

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
          fontSize: 'clamp(0.88rem, 2.64vw, 2.2rem)',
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
