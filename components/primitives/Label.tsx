import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type LabelProps = {
  children: ReactNode
  className?: string
}

/**
 * Monospaced section label (e.g. "05 / Capability").
 * Colour is --text-4 (#7a7a7a) — AA-compliant on #000.
 */
export function Label({ children, className }: LabelProps) {
  return (
    <div
      className={cn('t-label reveal', className)}
      style={{ color: 'var(--text-4)' }}
    >
      {children}
    </div>
  )
}
