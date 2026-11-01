const WORK = [
  { name: 'Brand films', note: 'Who you are, told properly.' },
  { name: 'Interviews & talking heads', note: 'Founders, experts, customers.' },
  { name: 'Social cuts', note: 'Hook-first edits for every feed.' },
  { name: 'Events', note: 'The day, captured and condensed.' },
  { name: 'Product & explainers', note: 'Show it working. Make it clear.' },
  { name: 'Podcasts & long-form', note: 'Multi-camera, cut for attention.' },
] as const

const RATIOS = [
  { label: '16:9', w: 16, h: 9, width: 100, use: 'YouTube · Web' },
  { label: '9:16', w: 9, h: 16, width: 56, use: 'Reels · TikTok · Shorts' },
  { label: '1:1', w: 1, h: 1, width: 80, use: 'Feed' },
  { label: '4:5', w: 4, h: 5, width: 70, use: 'Feed · Ads' },
] as const

export function Formats() {
  return (
    <section className="pd-section">
      <div className="pd-inner pd-formats">
        <div>
          <div className="t-label reveal" style={{ color: 'var(--text-4)', marginBottom: 20 }}>
            WHAT WE MAKE
          </div>
          <ul className="pd-work">
            {WORK.map((w, i) => (
              <li
                key={w.name}
                className="pd-work-item reveal"
                style={{ ['--stagger-index' as string]: i }}
              >
                <span className="pd-work-name">{w.name}</span>
                <span className="pd-work-note">{w.note}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="t-label reveal" style={{ color: 'var(--text-4)', marginBottom: 20 }}>
            ONE SHOOT · EVERY FORMAT
          </div>
          <div className="pd-ratios">
            {RATIOS.map((r, i) => (
              <div
                key={r.label}
                className="pd-ratio reveal"
                style={{ ['--stagger-index' as string]: i }}
              >
                <div className="pd-ratio-box-wrap">
                  <span
                    className="pd-ratio-box"
                    style={{ aspectRatio: `${r.w} / ${r.h}`, width: `${r.width}%` }}
                  >
                    <span className="mono">{r.label}</span>
                  </span>
                </div>
                <span className="t-label pd-ratio-use">{r.use}</span>
              </div>
            ))}
          </div>
          <p className="t-medium reveal" style={{ color: 'var(--text-2)', marginTop: 40 }}>
            Every project is mastered once and delivered in each shape you need,
            reframed shot by shot, never just cropped.
          </p>
        </div>
      </div>
    </section>
  )
}
