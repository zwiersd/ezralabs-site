import { Wordmark } from '@/components/primitives/Wordmark'

export function Closer() {
  return (
    <section className="closer-section">
      <div className="closer-inner">
        <h2 className="closer-headline reveal t-giant">
          <span className="gradient-text">
            The machines that build machines.
          </span>
        </h2>
        <p
          className="closer-sub reveal t-large"
          style={{ ['--stagger-index' as string]: 4 }}
        >
          Powerful. Responsible. Truthful.
        </p>
      </div>
      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="site-footer-cell site-footer-left">
            <Wordmark variant="inline" />
          </div>
          <a
            className="site-footer-cell site-footer-centre t-label"
            href="mailto:hello@ezralabs.ai"
          >
            hello@ezralabs.ai
          </a>
          <div className="site-footer-cell site-footer-right t-label">
            &copy; 2026
          </div>
        </div>
      </footer>
    </section>
  )
}
