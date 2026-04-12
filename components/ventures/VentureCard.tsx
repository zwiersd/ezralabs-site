import type { Venture } from '@/components/content/ventures'
import { VentureArt } from './VentureArt'

export function VentureCard({ venture }: { venture: Venture }) {
  return (
    <figure className="venture-card reveal">
      <div className="venture-card-art">
        <VentureArt variant={venture.slug} />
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
}
