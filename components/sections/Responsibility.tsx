import { SectionFrame } from '@/components/primitives/SectionFrame'
import { Label } from '@/components/primitives/Label'
import { EyebrowList, type EyebrowListItem } from '@/components/primitives/EyebrowList'

const SAFETY: EyebrowListItem[] = [
  { lead: 'Every pipeline has a bear.', body: 'Bull and bear agents debate every decision. Nothing ships unchallenged.' },
  { lead: 'Every pipeline has a judge.', body: 'Explicit verdict, recorded reasoning, traceable weights.' },
  { lead: 'Every output has a gate.', body: 'Fact-checkers, code reviewers, pentesters, compliance and legal specialists sit between the work and the world.' },
  { lead: 'Every action is logged.', body: 'Which agent, which model, which prompt, which decision, which outcome. No black boxes.' },
]

const OWE: EyebrowListItem[] = [
  { lead: 'Truth.', body: 'Every published claim is verified. Unverified content does not ship.' },
  { lead: 'Consent.', body: 'Users of Ezra Labs products understand what is automated and what is not.' },
  { lead: 'Privacy.', body: 'GDPR and eIDAS compliance are the floor, not the goal. Data minimisation by default.' },
  { lead: 'Accountability.', body: 'Every decision, even automated ones, can be traced to an accountable human. The operator signs the work.' },
]

/**
 * Section 5 — Responsibility.
 */
export function Responsibility() {
  return (
    <SectionFrame aria-labelledby="responsibility-heading">
      <div style={{ maxWidth: 720 }}>
        <Label>08 / Responsibility</Label>
        <h2
          id="responsibility-heading"
          className="t-large reveal"
          style={{
            marginTop: 32,
            color: 'var(--text)',
            ['--stagger-index' as string]: 1,
          }}
        >
          Speed is nothing
          <br />
          without trust.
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
          A system that can ship anything in hours has to be a system you can
          trust with hours of autonomy. Responsibility is not a compliance
          checkbox at Ezra Labs. It is a structural property of how the machine
          is built.
        </p>
      </div>

      <div className="two-col-grid" style={{ marginTop: 64 }}>
        <EyebrowList
          items={SAFETY}
          eyebrow="How safety is built in"
          eyebrowColor="var(--emerald)"
        />
        <EyebrowList
          items={OWE}
          eyebrow="What we owe the world"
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
          Autonomy without accountability is chaos. Automation without trust is
          noise. Ezra Labs is built to be both fast and answerable. One without
          the other is not worth building.
        </p>
      </blockquote>
    </SectionFrame>
  )
}
