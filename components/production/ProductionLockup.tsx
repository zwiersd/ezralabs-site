import { Triangle } from '@/components/primitives/Triangle'

/**
 * Production Department lockup. Mirrors the Box master artwork:
 * gradient triangle, hairline divider, EZRA LABS. over PRODUCTION DEPARTMENT,
 * then the tagline flanked by gradient rules.
 */
export function ProductionLockup() {
  return (
    <div className="pd-lockup" role="img" aria-label="Ezra Labs Production Department. Video production and post-production.">
      <div className="pd-lockup-row" aria-hidden="true">
        <Triangle className="pd-lockup-mark" gradientId="lockup" />
        <span className="pd-lockup-rule" />
        <div className="pd-lockup-text">
          <span className="pd-lockup-name">
            EZRA LABS<span className="pd-lockup-dot">.</span>
          </span>
          <span className="pd-lockup-dept">PRODUCTION DEPARTMENT</span>
        </div>
      </div>
      <div className="pd-lockup-tag" aria-hidden="true">
        <span className="pd-lockup-bar pd-lockup-bar-l" />
        <span className="pd-lockup-tagline">VIDEO PRODUCTION &amp; POST-PRODUCTION</span>
        <span className="pd-lockup-bar pd-lockup-bar-r" />
      </div>
    </div>
  )
}
