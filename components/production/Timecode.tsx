'use client'

import { useEffect, useRef } from 'react'

const FPS = 25

function format(frames: number) {
  const ff = frames % FPS
  const totalSeconds = Math.floor(frames / FPS)
  const ss = totalSeconds % 60
  const mm = Math.floor(totalSeconds / 60) % 60
  const hh = Math.floor(totalSeconds / 3600)
  return [hh, mm, ss, ff].map((n) => String(n).padStart(2, '0')).join(':')
}

/**
 * Running SMPTE timecode at 25fps. Writes straight to the DOM node so the
 * tick never re-renders React. Static under prefers-reduced-motion.
 */
export function Timecode({ start = 0 }: { start?: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const t0 = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const frames = start + Math.floor(((now - t0) / 1000) * FPS)
      el.textContent = format(frames)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start])

  return (
    <span ref={ref} className="mono" aria-hidden="true">
      {format(start)}
    </span>
  )
}
