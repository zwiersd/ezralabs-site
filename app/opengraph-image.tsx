import { ImageResponse } from 'next/og'

export const alt = 'Ezra Labs — Agentic AI Enterprise'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#000',
          display: 'flex',
          position: 'relative',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Inner hairline border */}
        <div
          style={{
            position: 'absolute',
            top: 32,
            right: 32,
            bottom: 32,
            left: 32,
            border: '1px solid #1a1a1a',
          }}
        />

        {/* Triangle at x:120, vertical centre, 180px */}
        <div
          style={{
            position: 'absolute',
            left: 120,
            top: 315 - 90,
            width: 180,
            height: 180,
            display: 'flex',
          }}
        >
          <svg width="180" height="180" viewBox="0 0 200 200">
            <defs>
              <linearGradient id="og-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00e6b0" />
                <stop offset="50%" stopColor="#5db8fe" />
                <stop offset="100%" stopColor="#b06aff" />
              </linearGradient>
            </defs>
            <polygon
              points="100,16 184,176 16,176"
              fill="none"
              stroke="url(#og-grad)"
              strokeWidth={4}
            />
          </svg>
        </div>

        {/* EZRA wordmark at x:360, baseline y:310 */}
        <div
          style={{
            position: 'absolute',
            left: 360,
            top: 170,
            fontSize: 140,
            fontWeight: 900,
            letterSpacing: '0.08em',
            lineHeight: 1,
            background: 'linear-gradient(90deg,#00e6b0,#5db8fe,#b06aff)',
            backgroundClip: 'text',
            color: 'transparent',
            display: 'flex',
          }}
        >
          EZRA
        </div>

        {/* LABS. at y:370 */}
        <div
          style={{
            position: 'absolute',
            left: 360,
            top: 370,
            fontSize: 32,
            fontWeight: 400,
            letterSpacing: '0.5em',
            color: '#7a7a7a',
            display: 'flex',
            alignItems: 'baseline',
          }}
        >
          <span>LABS</span>
          <span style={{ color: '#00e6b0', marginLeft: '0.1em' }}>.</span>
        </div>

        {/* Footer left: ezralabs.ai mono */}
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 570,
            fontSize: 20,
            fontWeight: 500,
            color: '#444',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            display: 'flex',
          }}
        >
          ezralabs.ai
        </div>

        {/* Footer right: tagline */}
        <div
          style={{
            position: 'absolute',
            right: 80,
            top: 570,
            fontSize: 20,
            fontWeight: 300,
            color: '#888',
            display: 'flex',
          }}
        >
          Powerful. Responsible. Truthful.
        </div>
      </div>
    ),
    { ...size },
  )
}
