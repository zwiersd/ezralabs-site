const POWER = ['We write.', 'We trade.', 'We build.', 'We ship.'] as const
const RESTRAINT = [
  'We audit.',
  'We explain.',
  'We stop.',
  'We answer.',
] as const

export function Pact() {
  return (
    <section className="pact-section">
      <div className="pact-inner">
        <div className="pact-grid">
          <div className="pact-col">
            <div
              className="t-label reveal"
              style={{ color: 'var(--emerald)', marginBottom: 32 }}
            >
              POWER
            </div>
            <ul className="pact-list">
              {POWER.map((line, i) => (
                <li
                  key={line}
                  className="pact-item reveal"
                  style={{ ['--stagger-index' as string]: i }}
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="pact-hairline" aria-hidden="true" />
          <div className="pact-col">
            <div
              className="t-label reveal"
              style={{ color: 'var(--text-3)', marginBottom: 32 }}
            >
              RESTRAINT
            </div>
            <ul className="pact-list">
              {RESTRAINT.map((line, i) => (
                <li
                  key={line}
                  className="pact-item reveal"
                  style={{ ['--stagger-index' as string]: i }}
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="pact-footer reveal t-medium">
          One hand builds. The other checks.
        </p>
      </div>
    </section>
  )
}
