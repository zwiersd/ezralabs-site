type TriangleVariant = 'gradient' | 'mono'

type TriangleProps = {
  /** true = hero triangle (draw + breathe animation classes applied) */
  animated?: boolean
  className?: string
  /** CSS size, defaults to whatever the caller sets via className. */
  size?: string
  /**
   * Stroke style.
   * - 'gradient' (default): locked brand gradient. Used in hero, apple-icon, OG image.
   *   Gradient stroke is a LOCKED visual asset; all other surfaces must pass 'mono'.
   * - 'mono': solid currentColor stroke (inherits text colour). Used in 404 etc.
   */
  variant?: TriangleVariant
  /**
   * Unique suffix for the inline gradient id, to avoid collisions when multiple
   * gradient triangles are present in the same document. Only needed for
   * variant='gradient'. Hard-coded at callsite.
   */
  gradientId?: string
}

/**
 * Equilateral triangle logomark — pure server component.
 * Locked gradient usage: hero triangle, apple-icon, OG image.
 * Every other caller should pass variant="mono".
 */
export function Triangle({
  animated = false,
  className,
  size,
  variant = 'gradient',
  gradientId = 'main',
}: TriangleProps) {
  const style = size ? { width: size, height: size } : undefined
  const gradId = `triangle-gradient-${gradientId}`
  const stroke = variant === 'gradient' ? `url(#${gradId})` : 'currentColor'

  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      {variant === 'gradient' && (
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00e6b0" />
            <stop offset="50%" stopColor="#5db8fe" />
            <stop offset="100%" stopColor="#b06aff" />
          </linearGradient>
        </defs>
      )}
      <polygon
        points="100,16 184,176 16,176"
        fill="none"
        stroke={stroke}
        strokeWidth={4}
        strokeLinejoin="miter"
        className={animated ? 'hero-triangle' : undefined}
      />
    </svg>
  )
}
