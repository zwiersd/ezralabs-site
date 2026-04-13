import type { VentureSlug } from '@/components/content/ventures'

/**
 * Abstract CSS/SVG art per domain. One 16:10 composition each.
 * Pure server-rendered SVG + gradient backgrounds. No raster assets.
 */
export function VentureArt({ variant }: { variant: VentureSlug }) {
  switch (variant) {
    case 'audio':
      return <AudioArt />
    case 'finance':
      return <FinanceArt />
    case 'media':
      return <MediaArt />
    case 'productivity':
      return <ProductivityArt />
    case 'prediction':
      return <PredictionArt />
    case 'health':
      return <HealthArt />
  }
}

/* ------------------------------------------------------------------ */
/* Audio — waveform with a gradient thread                             */
/* ------------------------------------------------------------------ */

function AudioArt() {
  const bars = [
    14, 28, 42, 22, 56, 38, 68, 46, 30, 74, 52, 40, 88, 60, 44, 34, 62, 48, 72,
    58, 36, 24, 54, 80, 46, 30, 66, 50, 38, 70, 42, 26, 58, 44, 32, 64, 48,
  ]
  const gradientBars = new Set([12, 28])

  return (
    <svg
      viewBox="0 0 800 500"
      className="venture-art"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="va-audio" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00e6b0" />
          <stop offset="50%" stopColor="#5db8fe" />
          <stop offset="100%" stopColor="#b06aff" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="#06060b" />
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
              fill={isGrad ? 'url(#va-audio)' : '#1a1a1a'}
            />
          )
        })}
      </g>
      <line
        x1={0}
        y1={250}
        x2={800}
        y2={250}
        stroke="url(#va-audio)"
        strokeWidth={1}
        opacity={0.55}
      />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Finance — abstract candlestick composition + trend line             */
/* ------------------------------------------------------------------ */

function FinanceArt() {
  // [x, openHighLowClose, isUp] — 14 abstract candles
  const candles = [
    { x: 60, o: 260, h: 220, l: 290, c: 240, up: true },
    { x: 110, o: 240, h: 210, l: 270, c: 220, up: true },
    { x: 160, o: 220, h: 195, l: 250, c: 245, up: false },
    { x: 210, o: 245, h: 225, l: 275, c: 235, up: true },
    { x: 260, o: 235, h: 190, l: 250, c: 200, up: true },
    { x: 310, o: 200, h: 175, l: 225, c: 215, up: false },
    { x: 360, o: 215, h: 190, l: 230, c: 205, up: true },
    { x: 410, o: 205, h: 160, l: 220, c: 175, up: true },
    { x: 460, o: 175, h: 155, l: 195, c: 190, up: false },
    { x: 510, o: 190, h: 140, l: 205, c: 155, up: true },
    { x: 560, o: 155, h: 125, l: 175, c: 170, up: false },
    { x: 610, o: 170, h: 110, l: 190, c: 130, up: true },
    { x: 660, o: 130, h: 100, l: 150, c: 145, up: false },
    { x: 710, o: 145, h: 80, l: 160, c: 105, up: true },
  ]

  return (
    <svg
      viewBox="0 0 800 500"
      className="venture-art"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="va-finance" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00e6b0" />
          <stop offset="100%" stopColor="#5db8fe" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="#06060b" />

      {/* Horizontal grid guides */}
      {[120, 220, 320, 420].map((y) => (
        <line key={y} x1={40} y1={y} x2={760} y2={y} stroke="#0c0c14" strokeWidth={1} />
      ))}

      {/* Candles — wicks + bodies */}
      <g>
        {candles.map((c, i) => {
          const colour = c.up ? '#1a1a1a' : '#2a1a28'
          const bodyTop = Math.min(c.o, c.c)
          const bodyH = Math.abs(c.o - c.c)
          return (
            <g key={i}>
              <line
                x1={c.x}
                y1={c.h}
                x2={c.x}
                y2={c.l}
                stroke={colour}
                strokeWidth={1}
              />
              <rect
                x={c.x - 6}
                y={bodyTop}
                width={12}
                height={Math.max(bodyH, 2)}
                fill={colour}
                stroke={c.up ? '#333' : '#3a2030'}
                strokeWidth={1}
              />
            </g>
          )
        })}
      </g>

      {/* Trend line following closes */}
      <polyline
        points={candles.map((c) => `${c.x},${c.c}`).join(' ')}
        fill="none"
        stroke="url(#va-finance)"
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {/* Final node */}
      <circle cx={710} cy={105} r={4} fill="#00e6b0" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Media — editorial column composition                                */
/* ------------------------------------------------------------------ */

function MediaArt() {
  // Three columns of "text lines" abstract. One column highlighted.
  const columns = [80, 320, 560]
  const highlightCol = 1 // middle column gets the accent

  const lines = (colX: number, colIdx: number) => {
    const rowLengths = [
      180, 160, 200, 140, 200, 170, 150, 200, 180, 130, 160, 200, 170, 150,
    ]
    return rowLengths.map((len, i) => {
      const y = 80 + i * 28
      const isAccentLine = colIdx === highlightCol && (i === 0 || i === 5)
      return (
        <rect
          key={i}
          x={colX}
          y={y}
          width={Math.min(len, 200)}
          height={isAccentLine ? 3 : 2}
          fill={isAccentLine ? 'url(#va-media)' : '#1a1a1a'}
          opacity={isAccentLine ? 1 : 0.9}
          rx={1}
        />
      )
    })
  }

  return (
    <svg
      viewBox="0 0 800 500"
      className="venture-art"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="va-media" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00e6b0" />
          <stop offset="100%" stopColor="#5db8fe" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="#06060b" />

      {/* Column separators */}
      <line x1={300} y1={40} x2={300} y2={460} stroke="#0c0c14" strokeWidth={1} />
      <line x1={540} y1={40} x2={540} y2={460} stroke="#0c0c14" strokeWidth={1} />

      {columns.map((x, i) => (
        <g key={i}>{lines(x, i)}</g>
      ))}

      {/* Headline indicator block on highlight column */}
      <rect x={320} y={52} width={120} height={8} fill="url(#va-media)" rx={1} />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Productivity — architectural line composition                       */
/* ------------------------------------------------------------------ */

function ProductivityArt() {
  const lines = [
    { x1: 80, y1: 420, x2: 520, y2: 80, stroke: '#333' },
    { x1: 140, y1: 80, x2: 620, y2: 400, stroke: '#333' },
    { x1: 40, y1: 260, x2: 760, y2: 260, stroke: '#333' },
    { x1: 300, y1: 40, x2: 300, y2: 460, stroke: '#333' },
    { x1: 500, y1: 60, x2: 500, y2: 440, stroke: '#333' },
    { x1: 180, y1: 140, x2: 680, y2: 380, stroke: '#5db8fe' },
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
      <circle cx={300} cy={260} r={3} fill="#5db8fe" />
      <circle cx={500} cy={260} r={3} fill="#5db8fe" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Prediction — probability scatter composition                        */
/* ------------------------------------------------------------------ */

function PredictionArt() {
  // Bell-curve-biased scatter points — most cluster around the middle.
  const dots = [
    { x: 120, y: 340, r: 2 },
    { x: 160, y: 310, r: 2 },
    { x: 200, y: 290, r: 2 },
    { x: 240, y: 270, r: 3 },
    { x: 280, y: 240, r: 3 },
    { x: 320, y: 210, r: 3 },
    { x: 360, y: 180, r: 4 },
    { x: 400, y: 160, r: 5, accent: true }, // peak
    { x: 440, y: 180, r: 4 },
    { x: 480, y: 210, r: 3 },
    { x: 520, y: 240, r: 3 },
    { x: 560, y: 270, r: 3 },
    { x: 600, y: 290, r: 2 },
    { x: 640, y: 310, r: 2 },
    { x: 680, y: 340, r: 2 },
    // scattered noise
    { x: 180, y: 260, r: 1 },
    { x: 260, y: 330, r: 1 },
    { x: 340, y: 230, r: 1 },
    { x: 460, y: 250, r: 1 },
    { x: 540, y: 200, r: 1 },
    { x: 620, y: 260, r: 1 },
    { x: 700, y: 310, r: 1 },
    { x: 140, y: 370, r: 1 },
  ]

  return (
    <svg
      viewBox="0 0 800 500"
      className="venture-art"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="va-prediction" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00e6b0" />
          <stop offset="50%" stopColor="#5db8fe" />
          <stop offset="100%" stopColor="#b06aff" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="#06060b" />

      {/* X-axis */}
      <line x1={80} y1={400} x2={720} y2={400} stroke="#111" strokeWidth={1} />

      {/* Curve through the mean points */}
      <path
        d="M 80 380 Q 400 120 720 380"
        fill="none"
        stroke="url(#va-prediction)"
        strokeWidth={1}
        opacity={0.4}
      />

      {/* Scatter dots */}
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill={d.accent ? '#00e6b0' : '#333'}
          opacity={d.accent ? 1 : 0.8}
        />
      ))}
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Health — topographic contour lines                                  */
/* ------------------------------------------------------------------ */

function HealthArt() {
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
      <circle cx={420} cy={170} r={4} fill="#00e6b0" />
    </svg>
  )
}
