'use client'

import { useEffect, useRef } from 'react'
import { Triangle } from './Triangle'

/**
 * Cursor-tilt wrapper for the hero triangle.
 * Listens on the parent <section> for pointer movement and maps it to a
 * perspective tilt via CSS custom properties. Disabled for reduced-motion
 * and coarse pointers.
 */
export function HeroTriangle() {
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrapperRef.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(pointer: fine)').matches
    if (reduced || !fine) return

    const hero = el.closest('section')
    if (!hero) return

    let rafId = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect()
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * -16
        el.style.setProperty('--tilt-x', `${x}deg`)
        el.style.setProperty('--tilt-y', `${y}deg`)
      })
    }
    const onLeave = () => {
      cancelAnimationFrame(rafId)
      el.style.setProperty('--tilt-x', '0deg')
      el.style.setProperty('--tilt-y', '0deg')
    }

    hero.addEventListener('pointermove', onMove, { passive: true })
    hero.addEventListener('pointerleave', onLeave, { passive: true })
    return () => {
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div ref={wrapperRef} className="hero-triangle-wrap">
      <Triangle
        animated
        size="clamp(220px, 32vw, 440px)"
        gradientId="hero"
      />
    </div>
  )
}
