export const ventures = [
  {
    slug: 'transcryb',
    name: 'Transcryb',
    tagline: 'Speech to structured text, in your pocket.',
    category: 'Audio · iOS',
  },
  {
    slug: 'everydaypb',
    name: 'EverydayPB',
    tagline: 'Running culture, quietly obsessed.',
    category: 'Media · Web',
  },
  {
    slug: 'uncltr',
    name: 'Uncltr',
    tagline: 'Writing that clears the clutter.',
    category: 'Publishing · Web',
  },
  {
    slug: 'eezaly',
    name: 'Eezaly',
    tagline: 'E-signatures without the friction.',
    category: 'SaaS · B2B',
  },
] as const

export type Venture = (typeof ventures)[number]
export type VentureSlug = Venture['slug']
