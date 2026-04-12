import { SectionFrame } from '@/components/primitives/SectionFrame'
import { Label } from '@/components/primitives/Label'

/**
 * Section 2 — What this is.
 * Left-aligned block. Establishes the premise.
 */
export function WhatThisIs() {
  return (
    <SectionFrame aria-labelledby="what-this-is-heading">
      <div style={{ maxWidth: 880 }}>
        <Label>What this is</Label>

        <h2
          id="what-this-is-heading"
          className="t-large reveal"
          style={{
            marginTop: 32,
            maxWidth: 800,
            color: 'var(--text)',
            ['--stagger-index' as string]: 1,
          }}
        >
          No ceiling.
          <br />
          No team.
          <br />
          No excuses.
        </h2>

        <p
          className="t-medium reveal"
          style={{
            marginTop: 40,
            maxWidth: 640,
            color: 'var(--text-2)',
            ['--stagger-index' as string]: 2,
          }}
        >
          Ezra Labs is an agentic enterprise. A single operator directing a
          fleet of specialised AI agents that can build, trade, write, ship,
          audit, and monitor anything. Not a studio. Not a consultancy. Not a
          product. A <span style={{ color: 'var(--text)' }}>capability</span>.
        </p>

        <p
          className="t-medium reveal"
          style={{
            marginTop: 24,
            maxWidth: 640,
            color: 'var(--text-2)',
            ['--stagger-index' as string]: 3,
          }}
        >
          If it can be reasoned about, Ezra Labs can do it. What you see in the
          market is output. What you do not see is the{' '}
          <span style={{ color: 'var(--text)' }}>machine</span>.
        </p>
      </div>
    </SectionFrame>
  )
}
