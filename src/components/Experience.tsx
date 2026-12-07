import { experience } from '@/data'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="sec-head rv" data-reveal>
        <span className="sec-idx">01</span>
        <h2 className="sec-title">experience</h2>
        <span className="sec-meta">the track record</span>
      </div>
      <div className="timeline">
        {experience.map((e, i) => (
          <div className="tl-item rv" data-reveal key={e.id} style={{ '--d': `${i * 0.12}s` } as React.CSSProperties}>
            <span className="tl-node" aria-hidden="true" />
            <article className="exp-card glass">
              <div className="exp-head">
                <h3 className="exp-role">{e.role}</h3>
                <span className="exp-org">{e.org} · {e.mode}</span>
                <span className="exp-period mono">{e.period}</span>
              </div>
              <div className="tags">{e.stack.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              <p className="exp-summary">{e.summary}</p>
              <div className="spec-list">
                {e.specs.map(([k, v]) => (
                  <div className="spec" key={k}>
                    <span className="mono spec-k">{k}</span>
                    <span className="spec-v">{v}</span>
                  </div>
                ))}
              </div>
              {e.footnote && <p className="exp-note">{e.footnote}</p>}
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}
