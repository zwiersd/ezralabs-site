import type { ReactNode, ElementType } from 'react'
import { cn } from '@/lib/cn'

type GradientTextProps = {
  children: ReactNode
  as?: ElementType
  className?: string
}

/**
 * Applies the locked brand gradient as text fill.
 * LOCKED usage: Hero EZRA, Hero triangle, ManifestoCloser seal headline, OG image.
 */
export function GradientText({
  children,
  as: Tag = 'span',
  className,
}: GradientTextProps) {
  return <Tag className={cn('gradient-text', className)}>{children}</Tag>
}
