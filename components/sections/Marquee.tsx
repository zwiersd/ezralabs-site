'use client'

const VERBS = [
  'WRITE',
  'TRADE',
  'BUILD',
  'DESIGN',
  'SHIP',
  'AUDIT',
  'ANALYSE',
  'RESEARCH',
  'COMPOSE',
  'PUBLISH',
  'LEARN',
] as const

const GRADIENT = ['BUILD', 'SHIP']

function Verb({ word, gradient }: { word: string; gradient: readonly string[] }) {
  return (
    <span
      className={
        gradient.includes(word) ? 'marquee-word gradient-text' : 'marquee-word'
      }
    >
      {word}
    </span>
  )
}

type MarqueeProps = {
  verbs?: readonly string[]
  gradient?: readonly string[]
  heading?: string
}

/**
 * Full-bleed kinetic marquee. Two copies of the verb string for seamless loop.
 * First copy exposes the heading semantically; second is aria-hidden.
 */
export function Marquee({
  verbs = VERBS,
  gradient = GRADIENT,
  heading = 'What Ezra Labs does',
}: MarqueeProps = {}) {
  return (
    <section className="marquee-section" aria-labelledby="marquee-heading">
      <h2 id="marquee-heading" className="sr-only">
        {heading}
      </h2>
      <div className="marquee">
        <div className="marquee-track" aria-hidden="false">
          {verbs.map((v, i) => (
            <span key={`a-${i}`} className="marquee-item">
              <Verb word={v} gradient={gradient} />
              <span className="marquee-dot" aria-hidden="true">
                ·
              </span>
            </span>
          ))}
          {verbs.map((v, i) => (
            <span key={`b-${i}`} className="marquee-item" aria-hidden="true">
              <Verb word={v} gradient={gradient} />
              <span className="marquee-dot">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
