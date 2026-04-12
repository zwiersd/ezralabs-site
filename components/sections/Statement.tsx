/**
 * Section 2 — Statement.
 * One three-line beat. No body copy, no eyebrow.
 */
export function Statement() {
  return (
    <section className="statement-section">
      <h2 className="statement-headline">
        <span
          className="reveal t-giant statement-line"
          style={{ ['--stagger-index' as string]: 0 }}
        >
          Capable of anything.
        </span>
        <span
          className="reveal t-giant statement-line statement-line-dim"
          style={{ ['--stagger-index' as string]: 1 }}
        >
          Answerable for everything.
        </span>
        <span
          className="reveal t-giant statement-line"
          style={{ ['--stagger-index' as string]: 2 }}
        >
          Quietly shipping.
        </span>
      </h2>
    </section>
  )
}
