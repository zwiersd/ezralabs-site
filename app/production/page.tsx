import type { Metadata } from 'next'
import './production.css'
import { ProductionHero } from '@/components/production/ProductionHero'
import { Process } from '@/components/production/Process'
import { Craft } from '@/components/production/Craft'
import { Formats } from '@/components/production/Formats'
import { Rush } from '@/components/production/Rush'
import { ProductionCloser } from '@/components/production/ProductionCloser'
import { Marquee } from '@/components/sections/Marquee'

const TITLE = 'Production Department · Ezra Labs'
const DESCRIPTION =
  'Video production and post-production. Filmed in high quality, then edited, colour graded, cleaned up, captioned and finished to the brief.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/production' },
  openGraph: {
    type: 'website',
    url: '/production',
    title: TITLE,
    description: DESCRIPTION,
    siteName: 'Ezra Labs',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
}

const VERBS = ['SHOOT', 'RECORD', 'LOG', 'TRANSCRIBE', 'CUT', 'CLEAN', 'GRADE', 'CAPTION', 'ANIMATE', 'DELIVER']

export default function ProductionPage() {
  return (
    <main id="main">
      <ProductionHero />
      <section className="statement-section">
        <h2 className="statement-headline t-giant">
          <span className="statement-line reveal">Most video is filmed.</span>
          <span
            className="statement-line statement-line-dim reveal"
            style={{ ['--stagger-index' as string]: 3 }}
          >
            Ours is produced.
          </span>
        </h2>
      </section>
      <Process />
      <Marquee verbs={VERBS} gradient={['CUT', 'GRADE']} heading="What the Production Department does" />
      <Craft />
      <Formats />
      <Rush />
      <ProductionCloser />
    </main>
  )
}
