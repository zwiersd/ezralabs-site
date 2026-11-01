import { SiteFooter } from '@/components/sections/SiteFooter'
import { ProductionLockup } from './ProductionLockup'

const ENQUIRY = 'mailto:hello@ezralabs.ai?subject=Production%20enquiry'

export function ProductionCloser() {
  return (
    <section className="closer-section">
      <div className="closer-inner">
        <div className="reveal pd-closer-lockup">
          <ProductionLockup />
        </div>
        <h2 className="closer-headline reveal t-giant" style={{ maxWidth: '14ch' }}>
          Bring us the <span className="gradient-text">brief.</span>
        </h2>
        <p
          className="reveal t-medium"
          style={{ ['--stagger-index' as string]: 2, color: 'var(--text-2)', margin: 0, maxWidth: 560 }}
        >
          Tell us what it needs to do. We will shoot it, shape it and deliver
          it, ready to publish.
        </p>
        <div className="pd-cta-row reveal" style={{ ['--stagger-index' as string]: 4 }}>
          <a className="pd-cta" href={ENQUIRY}>
            Start a project
          </a>
          <a className="pd-cta pd-cta-ghost" href="mailto:hello@ezralabs.ai">
            hello@ezralabs.ai
          </a>
        </div>
      </div>
      <SiteFooter />
    </section>
  )
}
