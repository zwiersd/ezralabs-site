/**
 * Domains — the fields Ezra Labs operates in, or is about to.
 * Kept intentionally abstract. Specific products stay behind the scenes.
 */
export const ventures = [
  {
    slug: 'audio',
    name: 'Audio & voice',
    tagline: 'Speech, transcription, synthesis, understanding.',
    category: 'Consumer · iOS',
    status: 'active',
  },
  {
    slug: 'finance',
    name: 'Finance & markets',
    tagline: 'Algorithmic trading, signal generation, risk systems.',
    category: 'Fintech · Proprietary',
    status: 'active',
  },
  {
    slug: 'media',
    name: 'Media & production',
    tagline: 'Video production, editorial content, owned audiences.',
    category: 'Film · Content',
    status: 'active',
    href: '/production',
  },
  {
    slug: 'productivity',
    name: 'SaaS & productivity',
    tagline: 'Business tooling, contracts, workflow automation.',
    category: 'B2B · Web',
    status: 'active',
  },
  {
    slug: 'prediction',
    name: 'Prediction & exchange',
    tagline: 'Sports modelling, exchange-based automation, arbitrage.',
    category: 'Exchange · Quant',
    status: 'next',
  },
  {
    slug: 'health',
    name: 'Health & performance',
    tagline: 'Training data, physiological modelling, endurance.',
    category: 'Consumer · Data',
    status: 'next',
  },
] as const

export type Venture = (typeof ventures)[number]
export type VentureSlug = Venture['slug']
