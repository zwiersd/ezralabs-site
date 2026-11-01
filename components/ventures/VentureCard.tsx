import type { Venture } from '@/components/content/ventures'
import { VentureArt } from './VentureArt'

export function VentureCard({ venture }: { venture: Venture }) {
  const isNext = venture.status === 'next'
  const href = 'href' in venture ? venture.href : undefined
  const card = (
    <figure className={`venture-card reveal${isNext ? ' venture-card-next' : ''}`}>
      <div className="venture-card-art">
        <VentureArt variant={venture.slug} />
        {isNext && (
          <span className="venture-card-badge t-label" aria-label="Coming next">
            NEXT
          </span>
        )}
      </div>
      <figcaption className="venture-card-meta">
        <div className="venture-card-row">
          <span className="venture-card-name">{venture.name}</span>
          <span className="venture-card-category t-label">
            {venture.category}
          </span>
        </div>
        <p className="venture-card-tagline">{venture.tagline}</p>
      </figcaption>
    </figure>
  )
  if (!href) return card
  return (
    // Plain anchor on purpose: the inline reveal observer only runs once per document.
    <a href={href} className="venture-card-link" aria-label={`${venture.name}: ${venture.tagline}`}>
      {card}
    </a>
  )
}
