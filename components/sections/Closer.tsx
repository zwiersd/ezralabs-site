import { SiteFooter } from '@/components/sections/SiteFooter'

export function Closer() {
  return (
    <section className="closer-section">
      <div className="closer-inner">
        <h2 className="closer-headline reveal t-giant">
          <span className="gradient-text">
            Good ideas, built properly.
          </span>
        </h2>
        <p
          className="closer-sub reveal t-large"
          style={{ ['--stagger-index' as string]: 4 }}
        >
          Powerful. Responsible. Truthful.
        </p>
      </div>
      <SiteFooter />
    </section>
  )
}
