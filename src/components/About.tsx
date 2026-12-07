// src/components/About.tsx
import { useState } from 'react'
import { principles, identity, locale } from '@/data'
import { useApp } from '@/appContext'
import { useClock } from '@/hooks'

export default function About() {
  const { chime } = useApp()
  const [open, setOpen] = useState<number | null>(0)
  const clock = useClock(identity.timeZone)

  return (
    <section id="about" className="section">
      <div className="about-grid">
        <div className="side">
          <div className="sec-head rv" data-reveal>
            <span className="sec-idx">05</span>
            <h2 className="sec-title">about</h2>
            <span className="sec-meta">the resident</span>
          </div>
          <p className="side-note rv" data-reveal style={{ '--d': '.1s' } as React.CSSProperties}>
            recorded in damascus<br />mixed in go<br />mastered for production
          </p>
          <div className="now-card glass rv" data-reveal style={{ '--d': '.18s' } as React.CSSProperties}>
            <div className="now-row"><span className="mono dim">damascus time</span><span className="mono">{clock}</span></div>
            <div className="now-row"><span className="mono dim">status</span><span className="mono"><i className="led ok" /> open to work</span></div>
            <div className="now-row"><span className="mono dim">location</span><span className="mono">{identity.location}</span></div>
          </div>
          <div className="now-card glass rv" data-reveal style={{ '--d': '.26s' } as React.CSSProperties}>
            <div className="now-row"><span className="mono dim">education</span></div>
            <p className="edu">{identity.education}</p>
            <p className="edu dim">{identity.gpa}</p>
            <div className="now-row" style={{ marginTop: 6 }}><span className="mono dim">locale</span><span className="mono dim">regional settings</span></div>
            <div className="now-card glass rv" data-reveal style={{ '--d': '.34s' } as React.CSSProperties}>
              <div className="now-row"><span className="mono dim">freelance</span><span className="mono">2023 → 2025</span></div>
              <p className="edu">{identity.freelance.line}</p>
              <p className="edu dim">{identity.freelance.note}</p>
            </div>
            {locale.map((l) => (
              <div className="skill" key={l.name}>
                <div className="skill-top"><span>{l.name}</span><span className="mono pct">{l.label}</span></div>
                <div className="bar" role="img" aria-label={`${l.name}: ${l.label}`}>
                  <i className="bar-fill tone-aqua" style={{ '--w': `${l.pct}%` } as React.CSSProperties} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="prose">
          <p className="rv" data-reveal>
            i’m odai — a <strong>senior backend developer</strong> who builds scalable, secure,
            cloud-native systems in go, django and laravel, with strong sql underneath.
            rest apis with clean layered architecture, caching that invalidates correctly,
            background jobs that survive retries, and observability that tells the truth at 3 a.m.
          </p>
          <p className="rv" data-reveal style={{ '--d': '.1s' } as React.CSSProperties}>
            team lead with fullstack reach. this page wears a frutiger-aero skin because
            optimism is a feature — underneath, the same twelve-factor discipline i ship
            to production: docker, redis, s3-style storage, ci/cd, and tests against real
            infrastructure. four principles, pressed below.
          </p>

          <div className="acc rv" data-reveal style={{ '--d': '.18s' } as React.CSSProperties}>
            {principles.map((p, i) => (
              <div className="acc-item" key={p.title}>
                <button
                  className="acc-btn"
                  aria-expanded={open === i}
                  onClick={() => { setOpen(open === i ? null : i); chime(open === i ? 'close' : 'open') }}
                >
                  <span className="mono dim">{String(i + 1).padStart(2, '0')}</span>
                  <span className="acc-title">{p.title}</span>
                  <span className="mono dur">{p.dur}</span>
                  <span className="chev">▸</span>
                </button>
                <div className="acc-panel" style={{ maxHeight: open === i ? 280 : 0 }}>
                  <p>{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
