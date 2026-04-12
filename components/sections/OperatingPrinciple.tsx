import { SectionFrame } from '@/components/primitives/SectionFrame'
import { Label } from '@/components/primitives/Label'
import { EyebrowList, type EyebrowListItem } from '@/components/primitives/EyebrowList'

const FIVE_MOVES: EyebrowListItem[] = [
  { lead: 'Brief.', body: 'Orchestrator defines the goal and the constraints.' },
  { lead: 'Analyse.', body: 'Specialists gather evidence in parallel.' },
  { lead: 'Debate.', body: 'Advocates build the strongest case both for and against.' },
  { lead: 'Decide.', body: 'A judge weighs the evidence and rules.' },
  { lead: 'Ship.', body: 'An executor acts. The outcome becomes training data.' },
]

const WHY_SCALES: EyebrowListItem[] = [
  { body: 'A new domain is a new prompt, not a new system.' },
  { body: 'Every pipeline is auditable end-to-end.' },
  { body: 'Specialists are swappable. If a better model arrives, the pattern absorbs it.' },
  { body: 'Quality is enforced by the system, not the operator.' },
  { body: 'The operator stays in the loop on direction, never on execution.' },
]

/**
 * Section 4 — Operating principle.
 * Two-column pattern: left = five moves (emerald eyebrow),
 * right = why it scales (neural eyebrow). Pull quote below.
 */
export function OperatingPrinciple() {
  return (
    <SectionFrame aria-labelledby="op-principle-heading">
      <div style={{ maxWidth: 720 }}>
        <Label>07 / Operating principle</Label>
        <h2
          id="op-principle-heading"
          className="t-large reveal"
          style={{
            marginTop: 32,
            color: 'var(--text)',
            ['--stagger-index' as string]: 1,
          }}
        >
          One pattern.
          <br />
          Infinite range.
        </h2>
        <p
          className="t-medium reveal"
          style={{
            marginTop: 32,
            maxWidth: 640,
            color: 'var(--text-2)',
            ['--stagger-index' as string]: 2,
          }}
        >
          Every Ezra Labs pipeline follows the same shape. An orchestrator sets
          the brief. Specialists run in parallel. Quality gates challenge the
          output. A judge decides. An executor ships. Feedback returns to the
          orchestrator.
        </p>
      </div>

      <div className="two-col-grid" style={{ marginTop: 64 }}>
        <EyebrowList
          items={FIVE_MOVES}
          eyebrow="The five moves"
          eyebrowColor="var(--emerald)"
        />
        <EyebrowList
          items={WHY_SCALES}
          eyebrow="Why this scales"
          eyebrowColor="var(--neural)"
        />
      </div>

      <blockquote
        className="reveal"
        style={{
          marginTop: 64,
          borderLeft: '2px solid var(--emerald)',
          paddingLeft: 32,
          maxWidth: 620,
        }}
      >
        <p className="t-medium" style={{ color: 'var(--text-2)' }}>
          Content pipelines, trading pipelines, dev pipelines, compliance
          checks. Same pattern, different domain. Once you see the shape, the
          work is mostly schema.
        </p>
      </blockquote>
    </SectionFrame>
  )
}
