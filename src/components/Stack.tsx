// src/components/Stack.tsx
import { skillGroups, services, toolbox } from '@/data'

export default function Stack() {
  return (
    <section id="stack" className="section">
      <div className="sec-head rv" data-reveal>
        <span className="sec-idx">03</span>
        <h2 className="sec-title">stack</h2>
        <span className="sec-meta">system properties · services.msc</span>
      </div>
      <div className="stack-grid">
        {skillGroups.map((g, gi) => (
          <div className="group glass rv" data-reveal key={g.title} style={{ '--d': `${gi * 0.1}s` } as React.CSSProperties}>
            <div className="group-head">
              <span className={`group-orb tone-${g.tone}`} aria-hidden="true" />
              <h3>{g.title}</h3>
              <span className="mono dim">{g.note}</span>
            </div>
            {g.skills.map((s) => (
              <div className="skill" key={s.name}>
                <div className="skill-top">
                  <span>{s.name}</span>
                  <span className="mono pct">{s.pct}%</span>
                </div>
                <div className="bar" role="img" aria-label={`${s.name} ${s.pct} percent`}>
                  <i className={`bar-fill tone-${g.tone}`} style={{ '--w': `${s.pct}%` } as React.CSSProperties} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="group glass services rv" data-reveal>
        <div className="group-head">
          <span className="group-orb tone-sky" aria-hidden="true" />
          <h3>system services</h3>
          <span className="mono dim">all running · startup type: automatic</span>
        </div>
        <div className="svc-cloud">
          {services.map((s) => (
            <span className="svc-chip" key={s}><i className="led ok" />{s}</span>
          ))}
        </div>
        <div className="group-head" style={{ marginTop: 8 }}>
          <span className="group-orb tone-aqua" aria-hidden="true" />
          <h3>also on the disk</h3>
        </div>
        <div className="svc-cloud">
          {toolbox.map((s) => (
            <span className="tag" key={s}>{s}</span>
          ))}
        </div>
      </div>

      <div className="legend rv" data-reveal>
        <span><i className="group-orb tone-sky" /> daily driver</span>
        <span><i className="group-orb tone-aqua" /> fluent</span>
        <span><i className="group-orb tone-amber" /> ship it</span>
      </div>
    </section>
  )
}
