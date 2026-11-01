import { Wordmark } from '@/components/primitives/Wordmark'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        {/* Full page load on purpose: the inline reveal observer only runs once per document. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="site-footer-cell site-footer-left" href="/" aria-label="Ezra Labs home">
          <Wordmark variant="inline" />
        </a>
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
  )
}
