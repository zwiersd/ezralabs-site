const POWER = ['We design.', 'We build.', 'We film.', 'We ship.'] as const
const RESTRAINT = [
  'We test.',
  'We check.',
  'We explain.',
  'We stand behind it.',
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
              CRAFT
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
              CARE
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
          Ambitious in what we make. Careful in how we make it.
        </p>
      </div>
    </section>
  )
}
