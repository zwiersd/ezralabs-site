export type TileAccent =
  | 'emerald'
  | 'circuit'
  | 'neural'
  | 'caution'
  | 'horizon'
  | 'alert'

export type CapabilityTile = {
  title: string
  accent: TileAccent
  body: string
}

export const CAPABILITY_TILES: readonly CapabilityTile[] = [
  {
    title: 'Write anything',
    accent: 'emerald',
    body: 'Discover → research → draft → fact-check → edit → personalise → ship. Any topic, any format, any voice.',
  },
  {
    title: 'Trade anything',
    accent: 'circuit',
    body: 'Stocks, crypto, spread bet, sports betting. Regime → analysis → bull/bear debate → judge → execute. Four domains, one logic.',
  },
  {
    title: 'Build anything',
    accent: 'neural',
    body: 'Architect → design → code → review → test → pentest → perform → deploy. A complete engineering team that ships.',
  },
  {
    title: 'Audit anything',
    accent: 'caution',
    body: 'Legal risk, regulatory compliance, security pentests, code reviews, trade audits, creative quality gates. Called in when the stakes demand a second brain.',
  },
  {
    title: 'Run 24/7',
    accent: 'horizon',
    body: 'Mechanical executors and cron agents that do not sleep. Scanners, scorers, monitors, watchers. The parts of the enterprise that never clock out.',
  },
  {
    title: 'Research anything',
    accent: 'emerald',
    body: 'Deep dives, competitive intel, market studies, technical analyses. Sources verified, claims cited, briefs delivered.',
  },
  {
    title: 'Analyse anything',
    accent: 'circuit',
    body: 'Data, costs, usage, performance, market behaviour. Structured output. Patterns surfaced. Decisions supported.',
  },
  {
    title: 'Design anything',
    accent: 'neural',
    body: "UI, UX, component systems, responsive strategy, accessibility, user flows. Implementable specs, not mockups. Held to a creative director's taste filter.",
  },
  {
    title: 'Distribute anything',
    accent: 'caution',
    body: 'SEO, social captions, publishing, cross-platform syndication. Not just shipped — placed, framed, and found.',
  },
  {
    title: 'Learn continuously',
    accent: 'horizon',
    body: 'Every signal scored. Every pipeline run analysed. Every outcome feeds the next decision. The machine gets sharper with use, not duller.',
  },
  {
    title: 'Create media',
    accent: 'neural',
    body: 'Hero imagery, category art, brand visuals, social assets. Generated on-brand, on-spec, on-deadline.',
  },
  {
    title: 'Handle PR',
    accent: 'caution',
    body: 'Narrative shaping, press briefings, announcement drafting, crisis messaging, reputation monitoring. The brand voice at full pressure.',
  },
  {
    title: 'Compose new capabilities',
    accent: 'alert',
    body: 'Any existing pipeline can be remixed. A sports-betting pipeline is a trading pipeline with different data. A design review is a code review with different rubrics. Patterns, not products.',
  },
] as const

export const ACCENT_COLOR: Record<TileAccent, string> = {
  emerald: 'var(--emerald)',
  circuit: 'var(--circuit)',
  neural: 'var(--neural)',
  caution: 'var(--caution)',
  horizon: 'var(--horizon)',
  alert: 'var(--alert)',
}
