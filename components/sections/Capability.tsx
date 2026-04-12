import { SectionFrame } from '@/components/primitives/SectionFrame'
import { Label } from '@/components/primitives/Label'
import {
  CAPABILITY_TILES,
  ACCENT_COLOR,
} from '@/components/content/capability-tiles'

/**
 * Section 3 — Capability.
 * 13 static info tiles. No hover, no focus, no interactions.
 * Grid gap is a 1px hairline (achieved via var(--hair-soft) grid background).
 */
export function Capability() {
  return (
    <SectionFrame aria-labelledby="capability-heading">
      <div style={{ maxWidth: 760 }}>
        <Label>05 / Capability</Label>
        <h2
          id="capability-heading"
          className="t-large reveal"
          style={{
            marginTop: 32,
            color: 'var(--text)',
            ['--stagger-index' as string]: 1,
          }}
        >
          A capability,
          <br />
          not an inventory.
        </h2>
        <p
          className="t-small reveal"
          style={{
            marginTop: 24,
            maxWidth: 580,
            color: 'var(--text-4)',
            ['--stagger-index' as string]: 2,
          }}
        >
          The fleet is a set of specialised agents organised into pipelines.
          Each pipeline is a reusable factory. When a new capability is
          needed, a new pipeline is drawn. The fleet only grows.
        </p>
      </div>

      <div
        role="list"
        className="capability-grid"
        style={{ marginTop: 64 }}
      >
        {CAPABILITY_TILES.map((tile, i) => (
          <div
            key={tile.title}
            role="listitem"
            className="reveal-tile"
            style={{
              background: 'var(--bg)',
              padding: '28px 24px',
              minHeight: 186,
              ['--stagger-index' as string]: i,
            }}
          >
            <div
              style={{
                fontWeight: 700,
                fontSize: '0.95rem',
                color: ACCENT_COLOR[tile.accent],
                marginBottom: 8,
                letterSpacing: '-0.005em',
              }}
            >
              {tile.title}
            </div>
            <p
              style={{
                fontSize: '0.8rem',
                fontWeight: 400,
                color: 'var(--text-4)',
                lineHeight: 1.55,
              }}
            >
              {tile.body}
            </p>
          </div>
        ))}
      </div>

      <p
        className="t-small reveal"
        style={{
          marginTop: 32,
          maxWidth: 540,
          color: 'var(--text-4)',
        }}
      >
        The fleet is the thing. The agents are just how it is built this week.
        Count is not the point. Coverage is.
      </p>
    </SectionFrame>
  )
}
