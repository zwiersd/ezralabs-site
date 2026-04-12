import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg width="140" height="140" viewBox="0 0 200 200">
          <defs>
            <linearGradient id="ai-g" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00e6b0" />
              <stop offset="50%" stopColor="#5db8fe" />
              <stop offset="100%" stopColor="#b06aff" />
            </linearGradient>
          </defs>
          <polygon
            points="100,28 176,172 24,172"
            fill="none"
            stroke="url(#ai-g)"
            strokeWidth={10}
          />
        </svg>
      </div>
    ),
    { ...size },
  )
}
