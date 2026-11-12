import { Timecode } from './Timecode'

const RUSH = 'mailto:hello@ezralabs.ai?subject=Rush%20job'

const DAY = [
  { at: 0, time: '08:00', name: 'Brief in', side: 'up', align: 'start' },
  { at: 10, time: '09:00', name: 'Shoot', side: 'down', align: 'center' },
  { at: 40, time: '12:00', name: 'First cut', side: 'up', align: 'center' },
  { at: 60, time: '14:00', name: 'Grade & captions', side: 'down', align: 'center' },
  { at: 90, time: '17:00', name: 'Delivered', side: 'up', align: 'end' },
] as const

const LINES = [
  { head: 'Shot at nine. Live by five.', note: 'Same-day turnaround, when the day demands it.' },
  { head: 'Highlights before the guests get home.', note: 'Event edits out while the room is still talking about it.' },
  { head: 'Brief tonight. Cut by breakfast.', note: 'Overnight edits for the jobs that land late.' },
] as const

const TICKS = Array.from({ length: 60 }, (_, i) => i)

function Stopwatch() {
  return (
    <svg className="pd-sw" viewBox="0 0 100 112" aria-hidden="true">
      <defs>
        <linearGradient id="pd-sw-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00e6b0" />
          <stop offset="0.5" stopColor="#5db8fe" />
          <stop offset="1" stopColor="#b06aff" />
        </linearGradient>
      </defs>
      <g className="pd-sw-crown">
        <rect x="42" y="2" width="16" height="7" rx="2" fill="url(#pd-sw-grad)" />
        <rect x="47" y="9" width="6" height="7" fill="#5db8fe" />
      </g>
      <rect className="pd-sw-side" x="80" y="20" width="8" height="12" rx="2" fill="#b06aff" transform="rotate(45 84 26)" />
      <circle cx="50" cy="64" r="42" fill="#050505" stroke="url(#pd-sw-grad)" strokeWidth="4" />
      {TICKS.map((i) => (
        <line
          key={i}
          x1="50"
          y1={i % 5 === 0 ? 27 : 29}
          x2="50"
          y2="32"
          stroke={i % 5 === 0 ? '#fff' : '#3a3a3a'}
          strokeWidth={i % 5 === 0 ? 1.6 : 0.8}
          transform={`rotate(${i * 6} 50 64)`}
        />
      ))}
      <circle className="pd-sw-trail" cx="50" cy="64" r="26" fill="none" stroke="url(#pd-sw-grad)" strokeWidth="3" />
      <circle cx="50" cy="80" r="7" fill="none" stroke="#2a2a2a" strokeWidth="1" />
      <line className="pd-sw-sub" x1="50" y1="80" x2="50" y2="75" stroke="#00e6b0" strokeWidth="1.2" strokeLinecap="round" />
      <line className="pd-sw-hand" x1="50" y1="70" x2="50" y2="28" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="50" cy="64" r="3.2" fill="#fff" />
      <circle cx="50" cy="64" r="1.4" fill="#b06aff" />
    </svg>
  )
}

function DayClock() {
  return (
    <div className="pd-rush-clock reveal" aria-hidden="true">
      <div className="pd-rush-clock-top">
        <Stopwatch />
        <div className="pd-rush-readout">
          <span className="t-label">
            <span className="pd-rush-live" /> CLOCK&apos;S RUNNING
          </span>
          <span className="pd-rush-tc">
            <Timecode start={8 * 3600 * 25} />
          </span>
        </div>
      </div>
      <div className="pd-rush-day">
        <div className="pd-rush-track">
          <span className="pd-rush-fill" />
        </div>
        {DAY.map((m, i) => (
          <span
            key={m.name}
            className={`pd-rush-mark pd-rush-mark-${m.side} pd-rush-align-${m.align} pd-rush-m${i}`}
            style={{ left: `${m.at}%` }}
          >
            <span className="pd-rush-dot" />
            <span className="pd-rush-label">
              <span className="mono">{m.time}</span>
              <span className="pd-rush-name">{m.name}</span>
            </span>
          </span>
        ))}
      </div>
      <div className="pd-rush-clock-foot t-label">ONE DAY · ONE FINISHED FILM</div>
    </div>
  )
}

export function Rush() {
  return (
    <section className="pd-section pd-rush">
      <div className="pd-inner">
        <div className="pd-rush-grid">
          <div>
            <div className="t-label reveal" style={{ color: 'var(--text-4)', marginBottom: 20 }}>
              RUSH JOBS
            </div>
            <h2 className="t-large reveal">
              Cutting it close?
              <br />
              <span className="gradient-text">We cut fast.</span>
            </h2>
            <p className="t-medium reveal" style={{ color: 'var(--text-2)', marginTop: 24, maxWidth: 560 }}>
              Last-minute shoot. Launch in the morning. A deadline that moved
              without asking. Bring it. We turn work around faster than you would
              think possible, and it still looks like we had all month.
            </p>
            <div className="pd-cta-row reveal">
              <a className="pd-cta" href={RUSH}>
                Book a rush job
              </a>
            </div>
          </div>
          <DayClock />
        </div>

        <ul className="pd-rush-lines">
          {LINES.map((l, i) => (
            <li key={l.head} className="pd-rush-line reveal" style={{ ['--stagger-index' as string]: i }}>
              <span className="pd-rush-line-head">{l.head}</span>
              <span className="pd-rush-line-note">{l.note}</span>
            </li>
          ))}
        </ul>

        <p className="pd-rush-promise t-label reveal">
          Fast is not a shortcut. Same sound, same grade, same polish. Just sooner.
        </p>
      </div>
    </section>
  )
}
