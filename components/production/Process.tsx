const ACTS = [
  {
    act: 'ACT I',
    title: 'Production',
    accent: 'var(--emerald)',
    steps: [
      {
        tc: '00:00:01:00',
        name: 'Capture',
        body: 'We go out and film. High-quality picture and broadcast-grade sound, recorded clean at the source, because nothing in post can rescue what was never captured.',
      },
      {
        tc: '00:00:02:00',
        name: 'Organise',
        body: 'Every card comes home, gets backed up, logged, synced and labelled. Nothing lost, nothing guessed at.',
      },
      {
        tc: '00:00:03:00',
        name: 'Transcribe',
        body: 'Every word of every take, transcribed and timecoded. The whole shoot becomes searchable, line by line.',
      },
      {
        tc: '00:00:04:00',
        name: 'Analyse',
        body: 'We work through the rushes properly. The strongest takes, the sharpest moments, and the story hiding in the footage.',
      },
    ],
  },
  {
    act: 'ACT II',
    title: 'Post-production',
    accent: 'var(--neural)',
    steps: [
      {
        tc: '00:00:05:00',
        name: 'Clean',
        body: 'Voices cleaned up and balanced. Hum, hiss and room echo gone. Filler words and false starts cut out without a trace.',
      },
      {
        tc: '00:00:06:00',
        name: 'Cut',
        body: 'Edited to the brief, then refined until it is tight. Pace, structure and story, decided frame by frame.',
      },
      {
        tc: '00:00:07:00',
        name: 'Grade',
        body: 'Colour graded for a consistent, cinematic look that sits right with your brand.',
      },
      {
        tc: '00:00:08:00',
        name: 'Finish',
        body: 'Animated logo, titles, lower thirds, captions and outro. Mastered and delivered in every format you need.',
      },
    ],
  },
] as const

const TRACKS = [
  {
    id: 'V2',
    clips: [
      { left: 4, width: 14, label: 'TITLE', tone: 'neural' },
      { left: 46, width: 18, label: 'LOWER THIRD', tone: 'neural' },
      { left: 84, width: 12, label: 'OUTRO', tone: 'neural' },
    ],
  },
  {
    id: 'V1',
    clips: [
      { left: 0, width: 28, label: 'INTERVIEW · A-CAM', tone: 'circuit' },
      { left: 28, width: 12, label: 'B-ROLL', tone: 'horizon' },
      { left: 40, width: 30, label: 'INTERVIEW · B-CAM', tone: 'circuit' },
      { left: 70, width: 14, label: 'B-ROLL', tone: 'horizon' },
      { left: 84, width: 16, label: 'LOGO', tone: 'neural' },
    ],
  },
  {
    id: 'A1',
    clips: [
      { left: 0, width: 70, label: 'DIALOGUE · CLEANED', tone: 'emerald' },
    ],
  },
  {
    id: 'A2',
    clips: [{ left: 0, width: 100, label: 'MUSIC', tone: 'emerald-dim' }],
  },
] as const

function Timeline() {
  return (
    <div className="pd-tl reveal" aria-hidden="true">
      <div className="pd-tl-ruler">
        {Array.from({ length: 11 }, (_, i) => (
          <span key={i} className="pd-tl-tick" style={{ left: `${i * 10}%` }}>
            <span className="mono">00:00:{String(i * 6).padStart(2, '0')}</span>
          </span>
        ))}
      </div>
      {TRACKS.map((t) => (
        <div key={t.id} className="pd-tl-track">
          <span className="pd-tl-id t-label">{t.id}</span>
          <div className="pd-tl-lane">
            {t.clips.map((c, i) => (
              <span
                key={i}
                className={`pd-tl-clip pd-tone-${c.tone}`}
                style={{ left: `${c.left}%`, width: `${c.width}%` }}
              >
                <span className="pd-tl-clip-label">{c.label}</span>
              </span>
            ))}
          </div>
        </div>
      ))}
      <div className="pd-tl-head-wrap">
        <span className="pd-tl-head" />
      </div>
    </div>
  )
}

export function Process() {
  return (
    <section id="process" className="pd-section">
      <div className="pd-inner">
        <header className="pd-header">
          <div className="t-label reveal" style={{ color: 'var(--text-4)', marginBottom: 20 }}>
            THE PROCESS
          </div>
          <h2 className="t-large reveal">From the first frame to the final cut.</h2>
          <p className="t-medium reveal" style={{ color: 'var(--text-2)', marginTop: 24, maxWidth: 680 }}>
            Two acts, eight stages, no shortcuts. Every project runs the same
            disciplined line from the shoot to the master file.
          </p>
        </header>

        <Timeline />

        <div className="pd-acts">
          {ACTS.map((a) => (
            <div key={a.act} className="pd-act">
              <div className="pd-act-head reveal">
                <span className="t-label" style={{ color: a.accent }}>
                  {a.act}
                </span>
                <h3 className="pd-act-title">{a.title}</h3>
              </div>
              <ol className="pd-steps">
                {a.steps.map((s, i) => (
                  <li
                    key={s.name}
                    className="pd-step reveal"
                    style={{ ['--stagger-index' as string]: i }}
                  >
                    <span className="pd-step-tc mono" style={{ color: a.accent }}>
                      {s.tc}
                    </span>
                    <div>
                      <h4 className="pd-step-name">{s.name}</h4>
                      <p className="pd-step-body">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
