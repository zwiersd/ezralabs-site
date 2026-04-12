import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type SectionFrameProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode
  /** Hide top border (used by Hero, which has no section border above it) */
  noBorder?: boolean
}

/**
 * Standard section shell: min-h-screen, top hairline, padded,
 * content capped at 1280px and centred.
 */
export function SectionFrame({
  children,
  noBorder = false,
  className,
  ...rest
}: SectionFrameProps) {
  return (
    <section
      className={cn('section-frame', noBorder && 'no-top-border', className)}
      style={noBorder ? { borderTop: 'none' } : undefined}
      {...rest}
    >
      <div className="section-frame-inner">{children}</div>
    </section>
  )
}
