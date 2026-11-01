import type { ReactNode } from 'react'

// Deterministic waveform so server and client render the same bars.
const WAVE = Array.from({ length: 48 }, (_, i) => {
  const v =
    Math.abs(Math.sin(i * 0.42) * 0.6 + Math.sin(i * 1.3) * 0.3) * 0.9 + 0.1
  return Math.round(v * 100)
})

function FillerDemo() {
  return (
    <div className="pd-demo pd-demo-filler">
      <p className="pd-filler">
        So, <s>um,</s> what we <s>basically</s> built, <s>you know,</s> is a
        better way to work.
      </p>
    </div>
  )
}

function VoiceDemo() {
  return (
    <div className="pd-demo pd-demo-voice">
      <div className="pd-wave pd-wave-raw">
        {WAVE.map((h, i) => (
          <span key={i} style={{ height: `${Math.min(100, h * 0.55 + ((i * 37) % 45))}%` }} />
        ))}
      </div>
      <div className="pd-wave pd-wave-clean">
        {WAVE.map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} />
        ))}
      </div>
      <span className="pd-demo-tag pd-voice-raw t-label">RAW</span>
      <span className="pd-demo-tag pd-voice-clean t-label">CLEANED</span>
    </div>
  )
}

function Scene({ className }: { className?: string }) {
  return (
    <div className={`pd-scene ${className ?? ''}`}>
      <span className="pd-scene-sun" />
      <span className="pd-scene-hill pd-scene-hill-back" />
      <span className="pd-scene-hill pd-scene-hill-front" />
    </div>
  )
}

function GradeDemo() {
  return (
    <div className="pd-demo pd-demo-grade">
      <Scene className="pd-scene-log" />
      <Scene className="pd-scene-graded" />
      <span className="pd-grade-split" />
      <span className="pd-demo-tag pd-grade-l t-label">LOG</span>
      <span className="pd-demo-tag pd-grade-r t-label">GRADED</span>
    </div>
  )
}

function LowerThirdDemo() {
  return (
    <div className="pd-demo pd-demo-l3">
      <span className="pd-l3-subject" />
      <div className="pd-l3">
        <span className="pd-l3-line" />
        <div className="pd-l3-text">
          <span className="pd-l3-name">Alex Morgan</span>
          <span className="pd-l3-role t-label">Founder · Northfield Studio</span>
        </div>
      </div>
    </div>
  )
}

function CaptionDemo() {
  return (
    <div className="pd-demo pd-demo-cap">
      <p className="pd-cap">
        <span>Every</span> <span>word,</span> <span>perfectly</span>{' '}
        <span>timed.</span>
      </p>
    </div>
  )
}

function LogoDemo() {
  return (
    <div className="pd-demo pd-demo-logo">
      <span className="pd-logo-aura" />
      <span className="pd-logo-flare" />
      <span className="pd-logo-burst" />
      <div className="pd-logo-stage">
        <svg viewBox="0 0 200 200" className="pd-logo-mark">
          <defs>
            <linearGradient id="triangle-gradient-craft" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00e6b0" />
              <stop offset="50%" stopColor="#5db8fe" />
              <stop offset="100%" stopColor="#b06aff" />
            </linearGradient>
          </defs>
          <polygon
            className="pd-logo-bloom"
            points="100,16 184,176 16,176"
            fill="none"
            stroke="url(#triangle-gradient-craft)"
            strokeWidth={12}
            strokeLinejoin="miter"
          />
          <polygon
            points="100,16 184,176 16,176"
            fill="none"
            stroke="url(#triangle-gradient-craft)"
            strokeWidth={12}
            strokeLinejoin="miter"
          />
        </svg>
        <div className="pd-logo-reveal">
          <span className="pd-logo-rule" />
          <div className="pd-logo-words">
            <span className="pd-logo-word">
              EZRA LABS<span className="pd-logo-dot">.</span>
            </span>
            <span className="pd-logo-dept">PRODUCTION DEPARTMENT</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const TILES: { n: string; name: string; body: string; demo: ReactNode }[] = [
  {
    n: '01',
    name: 'Filler words, gone',
    body: 'Ums, ahs and false starts removed so every speaker sounds sharp and sure.',
    demo: <FillerDemo />,
  },
  {
    n: '02',
    name: 'Voice cleanup',
    body: 'Noise, hum and echo stripped out. Levels balanced to broadcast standard.',
    demo: <VoiceDemo />,
  },
  {
    n: '03',
    name: 'Colour grading',
    body: 'From flat log footage to a rich, consistent look across every shot.',
    demo: <GradeDemo />,
  },
  {
    n: '04',
    name: 'Animated lower thirds',
    body: 'Names and titles that glide in cleanly, styled to your brand.',
    demo: <LowerThirdDemo />,
  },
  {
    n: '05',
    name: 'Captions & titles',
    body: 'Word-perfect captions, timed to the frame, built for sound-off viewing.',
    demo: <CaptionDemo />,
  },
  {
    n: '06',
    name: 'Logo animation & outro',
    body: 'Your mark brought to life to open and close every film.',
    demo: <LogoDemo />,
  },
]

export function Craft() {
  return (
    <section className="pd-section">
      <div className="pd-inner">
        <header className="pd-header">
          <div className="t-label reveal" style={{ color: 'var(--text-4)', marginBottom: 20 }}>
            THE FINISH
          </div>
          <h2 className="t-large reveal">The difference is in the detail.</h2>
          <p className="t-medium reveal" style={{ color: 'var(--text-2)', marginTop: 24, maxWidth: 680 }}>
            Post-production is where good footage becomes a film people watch
            to the end.
          </p>
        </header>
        <div className="pd-craft-grid">
          {TILES.map((t, i) => (
            <figure
              key={t.n}
              className="pd-craft reveal"
              style={{ ['--stagger-index' as string]: i % 3 }}
            >
              <div aria-hidden="true">{t.demo}</div>
              <figcaption className="pd-craft-meta">
                <span className="t-label" style={{ color: 'var(--text-4)' }}>
                  {t.n}
                </span>
                <span className="pd-craft-name">{t.name}</span>
                <p className="pd-craft-body">{t.body}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
