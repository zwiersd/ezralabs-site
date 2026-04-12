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
        <a href="#main" aria-label="Ezra Labs — home" className="top-nav-brand">
          <Wordmark variant="inline" />
        </a>
        <a
          href="mailto:hello@ezralabs.ai"
          className="t-label top-nav-link"
        >
          hello@ezralabs.ai
        </a>
      </div>
    </header>
  )
}
