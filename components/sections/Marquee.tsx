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

const GRADIENT = new Set(['BUILD', 'SHIP'])

function Verb({ word }: { word: string }) {
  return (
    <span
      className={
        GRADIENT.has(word) ? 'marquee-word gradient-text' : 'marquee-word'
      }
    >
      {word}
    </span>
  )
}

/**
 * Full-bleed kinetic marquee. Two copies of the verb string for seamless loop.
 * First copy exposes the heading semantically; second is aria-hidden.
 */
export function Marquee() {
  return (
    <section className="marquee-section" aria-labelledby="marquee-heading">
      <h2 id="marquee-heading" className="sr-only">
        What Ezra Labs does
      </h2>
      <div className="marquee">
        <div className="marquee-track" aria-hidden="false">
          {VERBS.map((v, i) => (
            <span key={`a-${i}`} className="marquee-item">
              <Verb word={v} />
              <span className="marquee-dot" aria-hidden="true">
                ·
              </span>
            </span>
          ))}
          {VERBS.map((v, i) => (
            <span key={`b-${i}`} className="marquee-item" aria-hidden="true">
              <Verb word={v} />
              <span className="marquee-dot">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
