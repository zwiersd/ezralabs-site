import { Triangle } from '@/components/primitives/Triangle'
import { Timecode } from './Timecode'

const ENQUIRY = 'mailto:hello@ezralabs.ai?subject=Production%20enquiry'

/**
 * Production hero. Kinetic type left, live camera viewfinder right.
 */
export function ProductionHero() {
  return (
    <section className="hero-section">
      <div className="hero-grid">
        <div className="hero-left">
          <div
            className="t-label"
            style={{ color: 'var(--text-4)', marginBottom: 32 }}
          >
            EZRA LABS · PRODUCTION DEPARTMENT
          </div>
          <h1 className="hero-headline">
            <span className="hero-line">Shot properly.</span>
            <span className="hero-line">
              Cut <span className="gradient-text">beautifully.</span>
            </span>
            <span className="hero-subline-text">
              Video production and post-production. We film it right, then
              craft every second until it lands the brief.
            </span>
          </h1>
          <div className="pd-cta-row hero-tagline">
            <a className="pd-cta" href={ENQUIRY}>
              Start a project
            </a>
            <a className="pd-cta pd-cta-ghost" href="#process">
              See the process
            </a>
          </div>
        </div>
        <div className="hero-right">
          <div className="pd-vf" aria-hidden="true">
            <span className="pd-vf-glow pd-vf-glow-a" />
            <span className="pd-vf-glow pd-vf-glow-b" />
            <span className="pd-vf-third pd-vf-third-v1" />
            <span className="pd-vf-third pd-vf-third-v2" />
            <span className="pd-vf-third pd-vf-third-h1" />
            <span className="pd-vf-third pd-vf-third-h2" />
            <span className="pd-vf-corner pd-vf-corner-tl" />
            <span className="pd-vf-corner pd-vf-corner-tr" />
            <span className="pd-vf-corner pd-vf-corner-bl" />
            <span className="pd-vf-corner pd-vf-corner-br" />

            <div className="pd-vf-bar pd-vf-top t-label">
              <span className="pd-vf-rec">
                <span className="pd-vf-rec-dot" />
                REC
              </span>
              <Timecode start={25 * 60 * 14 + 25 * 7} />
            </div>

            <div className="pd-vf-subject">
              <span className="pd-vf-focus" />
              <Triangle animated gradientId="vf" className="pd-vf-triangle" />
            </div>

            <div className="pd-vf-meters">
              <span className="pd-vf-meter pd-vf-meter-l" />
              <span className="pd-vf-meter pd-vf-meter-r" />
            </div>

            <div className="pd-vf-bar pd-vf-bottom t-label">
              <span>4K UHD · 25P · LOG</span>
              <span>48 kHz · 24-BIT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
