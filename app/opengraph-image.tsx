import { ImageResponse } from 'next/og'

export const alt = 'Ezra Labs · Technology, built properly'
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
        {/* Hairline inset border */}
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

        {/* EZRA LABS 2026 eyebrow */}
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 80,
            fontSize: 18,
            fontWeight: 500,
            letterSpacing: '0.2em',
            color: '#7a7a7a',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            display: 'flex',
          }}
        >
          EZRA LABS · 2026
        </div>

        {/* Statement — left column, vertically centred-ish */}
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 180,
            display: 'flex',
            flexDirection: 'column',
            fontWeight: 900,
            fontSize: 96,
            letterSpacing: '-0.02em',
            lineHeight: 0.95,
            color: '#fff',
            maxWidth: 720,
          }}
        >
          <span>Technology,</span>
          <span style={{ display: 'flex', gap: 24 }}>
            <span>built</span>
            <span
              style={{
                background: 'linear-gradient(90deg,#00e6b0,#5db8fe,#b06aff)',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              properly.
            </span>
          </span>
          <span
            style={{
              marginTop: 28,
              fontSize: 28,
              fontWeight: 300,
              color: '#999',
              letterSpacing: 0,
            }}
          >
            Quietly shipping ventures.
          </span>
        </div>

        {/* Triangle — right side */}
        <div
          style={{
            position: 'absolute',
            right: 120,
            top: 175,
            width: 280,
            height: 280,
            display: 'flex',
          }}
        >
          <svg width="280" height="280" viewBox="0 0 200 200">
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

        {/* Footer left: ezralabs.ai mono */}
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 558,
            fontSize: 18,
            fontWeight: 500,
            color: '#444',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            letterSpacing: '0.15em',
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
            top: 558,
            fontSize: 18,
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
