import type { CSSProperties } from 'react'

export type EyebrowListItem = {
  /** Optional bold lead (rendered as <strong>, e.g. "Brief."). */
  lead?: string
  /** Body text after the lead. */
  body: string
}

type EyebrowListProps = {
  eyebrow: string
  /** Any valid CSS colour — usually a var(--...) token. */
  eyebrowColor: string
  items: EyebrowListItem[]
}

/**
 * Shared eyebrow + bold-lead list block used in OperatingPrinciple,
 * Responsibility, and Truth. Consolidates what used to be three near-identical
 * inline components.
 */
export function EyebrowList({
  eyebrow,
  eyebrowColor,
  items,
}: EyebrowListProps) {
  const eyebrowStyle: CSSProperties = {
    fontSize: '0.85rem',
    fontWeight: 700,
    color: eyebrowColor,
    marginBottom: 24,
    letterSpacing: '0.02em',
  }

  return (
    <div>
      <div className="reveal" style={eyebrowStyle}>
        {eyebrow}
      </div>
      <ul
        style={{ listStyle: 'none', padding: 0, margin: 0 }}
        className="reveal"
      >
        {items.map((item, i) => (
          <li
            key={`${item.lead ?? 'item'}-${i}`}
            style={{
              padding: '16px 0',
              borderBottom: '1px solid var(--hair-soft)',
              fontSize: '1rem',
              color: 'var(--text-2)',
              lineHeight: 1.5,
            }}
          >
            {item.lead && (
              <strong style={{ color: 'var(--text)', fontWeight: 700 }}>
                {item.lead}
                {' '}
              </strong>
            )}
            {item.body}
          </li>
        ))}
      </ul>
    </div>
  )
}
