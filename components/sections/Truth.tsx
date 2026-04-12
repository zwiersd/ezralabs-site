import { SectionFrame } from '@/components/primitives/SectionFrame'
import { Label } from '@/components/primitives/Label'
import { EyebrowList, type EyebrowListItem } from '@/components/primitives/EyebrowList'

const ENFORCED: EyebrowListItem[] = [
  { lead: 'Fact-checkers sit between writer and reader.', body: 'Unsupported claims are flagged, not published.' },
  { lead: 'Every source is cited.', body: 'Expert quotes carry name, credential, and URL. No anonymous authority.' },
  { lead: 'Numbers are raw.', body: 'Profit factor 0.23 is published as 0.23. Losing streaks are named. Drawdowns are disclosed.' },
  { lead: 'Bear agents have veto power.', body: 'If the evidence against is stronger than the evidence for, the trade does not happen.' },
]

const MEANS: EyebrowListItem[] = [
  { lead: 'Inconvenient truths are published first.', body: 'If the analysis says hold, we hold. If it says sell, we sell. The operator does not override the evidence.' },
  { lead: 'Mistakes are named.', body: 'When we are wrong, we say so. Post-mortems are public to the team, never buried.' },
  { lead: 'Marketing bends to reality, not the other way.', body: 'Claims in public match data in private. No exceptions.' },
  { lead: 'AI-generated is declared.', body: 'Automated content is labelled automated. Readers know what they are reading.' },
]

/**
 * Section 6 — Truth.
 */
export function Truth() {
  return (
    <SectionFrame aria-labelledby="truth-heading">
      <div style={{ maxWidth: 720 }}>
        <Label>09 / Truth</Label>
        <h2
          id="truth-heading"
          className="t-large reveal"
          style={{
            marginTop: 32,
            color: 'var(--text)',
            ['--stagger-index' as string]: 1,
          }}
        >
          Facts before polish.
          <br />
          Always.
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
          Ezra Labs is factual and truth-seeking by architecture. Every claim
          is verified before it ships. Every number is the real number. Every
          decision is the decision that the evidence supports, even when it is
          not the decision anyone wanted.
        </p>
      </div>

      <div className="two-col-grid" style={{ marginTop: 64 }}>
        <EyebrowList
          items={ENFORCED}
          eyebrow="How truth is enforced"
          eyebrowColor="var(--emerald)"
        />
        <EyebrowList
          items={MEANS}
          eyebrow="What truth means here"
          eyebrowColor="var(--circuit)"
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
          Power without truth is propaganda. Speed without truth is
          misinformation at scale. Ezra Labs refuses both. If the machine
          cannot stand behind what it says, the machine does not say it.
        </p>
      </blockquote>
    </SectionFrame>
  )
}
