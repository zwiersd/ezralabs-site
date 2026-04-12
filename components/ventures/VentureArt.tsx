import type { VentureSlug } from '@/components/content/ventures'

/**
 * Abstract CSS/SVG art per venture. One 16:10 composition each.
 * Pure server-rendered SVG + gradient backgrounds. No raster assets.
 */
export function VentureArt({ variant }: { variant: VentureSlug }) {
  switch (variant) {
    case 'transcryb':
      return <TranscrybArt />
    case 'everydaypb':
      return <EverydayPBArt />
    case 'uncltr':
      return <UncltrArt />
    case 'eezaly':
      return <EezalyArt />
  }
}

/* ------------------------------------------------------------------ */
/* Transcryb — audio waveform with a gradient thread                   */
/* ------------------------------------------------------------------ */

function TranscrybArt() {
  // Deterministic pseudo-random bar heights (seeded in code, no RNG).
  const bars = [
    14, 28, 42, 22, 56, 38, 68, 46, 30, 74, 52, 40, 88, 60, 44, 34, 62, 48, 72,
    58, 36, 24, 54, 80, 46, 30, 66, 50, 38, 70, 42, 26, 58, 44, 32, 64, 48,
  ]
  const gradientBars = new Set([12, 28]) // indexes to highlight

  return (
    <svg
      viewBox="0 0 800 500"
      className="venture-art"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="va-transcryb" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00e6b0" />
          <stop offset="50%" stopColor="#5db8fe" />
          <stop offset="100%" stopColor="#b06aff" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="#06060b" />

      {/* Waveform bars, vertically centred */}
      <g>
        {bars.map((h, i) => {
          const x = 40 + i * 20
          const y = 250 - h * 2
          const height = h * 4
          const isGrad = gradientBars.has(i)
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={6}
              height={height}
              rx={3}
              fill={isGrad ? 'url(#va-transcryb)' : '#1a1a1a'}
            />
          )
        })}
      </g>

      {/* Horizontal thread cutting through centre */}
      <line
        x1={0}
        y1={250}
        x2={800}
        y2={250}
        stroke="url(#va-transcryb)"
        strokeWidth={1}
        opacity={0.55}
      />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* EverydayPB — topographic contour lines                              */
/* ------------------------------------------------------------------ */

function EverydayPBArt() {
  // Hand-tuned irregular contours. One highlighted.
  const contours = [
    'M 60 250 C 140 180 260 160 380 200 S 620 310 740 240',
    'M 40 290 C 160 220 300 180 440 220 S 660 340 760 280',
    'M 70 210 C 180 150 320 140 420 170 S 640 260 740 210',
    'M 90 340 C 200 280 340 250 460 270 S 660 380 720 340',
    'M 120 180 C 220 130 340 130 440 150 S 620 210 700 180',
    'M 50 360 C 180 330 320 310 460 320 S 680 410 780 380',
  ]
  const highlightIndex = 2

  return (
    <svg
      viewBox="0 0 800 500"
      className="venture-art"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="800" height="500" fill="#06060b" />
      <g fill="none" strokeWidth={1.5}>
        {contours.map((d, i) => (
          <path
            key={i}
            d={d}
            stroke={i === highlightIndex ? '#00e6b0' : '#1a1a1a'}
            opacity={i === highlightIndex ? 1 : 0.9}
          />
        ))}
      </g>
      {/* Marker dot on highlight */}
      <circle cx={420} cy={170} r={4} fill="#00e6b0" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Uncltr — negative space + single geometric element                  */
/* ------------------------------------------------------------------ */

function UncltrArt() {
  return (
    <svg
      viewBox="0 0 800 500"
      className="venture-art"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="va-uncltr" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00e6b0" />
          <stop offset="50%" stopColor="#5db8fe" />
          <stop offset="100%" stopColor="#b06aff" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="#06060b" />
      {/* Single solid square, lower-right third */}
      <rect
        x={540}
        y={320}
        width={80}
        height={80}
        fill="url(#va-uncltr)"
        rx={2}
      />
      {/* Whisper of a hairline grid guide (nearly invisible) */}
      <line x1={540} y1={0} x2={540} y2={500} stroke="#111" strokeWidth={1} />
      <line x1={0} y1={320} x2={800} y2={320} stroke="#111" strokeWidth={1} />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Eezaly — architectural line composition                             */
/* ------------------------------------------------------------------ */

function EezalyArt() {
  const lines = [
    { x1: 80, y1: 420, x2: 520, y2: 80, stroke: '#333' },
    { x1: 140, y1: 80, x2: 620, y2: 400, stroke: '#333' },
    { x1: 40, y1: 260, x2: 760, y2: 260, stroke: '#333' },
    { x1: 300, y1: 40, x2: 300, y2: 460, stroke: '#333' },
    { x1: 500, y1: 60, x2: 500, y2: 440, stroke: '#333' },
    { x1: 180, y1: 140, x2: 680, y2: 380, stroke: '#5db8fe' }, // highlight
  ]

  return (
    <svg
      viewBox="0 0 800 500"
      className="venture-art"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="800" height="500" fill="#06060b" />
      <g strokeWidth={1} fill="none">
        {lines.map((l, i) => (
          <line
            key={i}
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            stroke={l.stroke}
            opacity={l.stroke === '#5db8fe' ? 1 : 0.7}
            strokeWidth={l.stroke === '#5db8fe' ? 1.5 : 1}
          />
        ))}
      </g>
      {/* Node markers at key intersections */}
      <circle cx={300} cy={260} r={3} fill="#5db8fe" />
      <circle cx={500} cy={260} r={3} fill="#5db8fe" />
    </svg>
  )
}
