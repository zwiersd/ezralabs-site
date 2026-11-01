'use client'

import { useEffect, useRef } from 'react'
import { Wordmark } from '@/components/primitives/Wordmark'

/**
 * Sticky top navigation.
 * At rest: transparent. Past 24px scroll: blurred dark background + hairline.
 * State toggled via data-scrolled attribute; CSS does the rest.
 */
export function TopNav() {
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = headerRef.current
    if (!el) return

    const apply = () => {
      const scrolled = window.scrollY > 24
      if (el.dataset.scrolled !== String(scrolled)) {
        el.dataset.scrolled = String(scrolled)
      }
    }

    apply()
    window.addEventListener('scroll', apply, { passive: true })
    return () => window.removeEventListener('scroll', apply)
  }, [])

  return (
    <header ref={headerRef} className="top-nav" data-scrolled="false">
      <div className="top-nav-inner">
        {/* Full page load on purpose: the inline reveal observer only runs once per document. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" aria-label="Ezra Labs home" className="top-nav-brand">
          <Wordmark variant="inline" />
        </a>
        <nav className="top-nav-links" aria-label="Primary">
          <a href="/production" className="t-label top-nav-link">
            Production
          </a>
          <a
            href="mailto:hello@ezralabs.ai"
            className="t-label top-nav-link top-nav-email"
          >
            hello@ezralabs.ai
          </a>
        </nav>
      </div>
    </header>
  )
}
