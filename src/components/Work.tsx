// src/components/Work.tsx
import { useEffect, useRef, useState } from 'react'
import { projects, bench, type Project } from '@/data'
import { AeroPhoto, DragonFallback, BenchArt, Flare } from '@/art'
import { assetUrl, copyText } from '@/graphics'
import { useApp } from '@/appContext'

export default function Work() {
  const { chime, toast } = useApp()
  const [sel, setSel] = useState<Project | null>(null)
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const lastFocus = useRef<HTMLElement | null>(null)
  const featured = projects[0]

  useEffect(() => {
    if (!sel) return
    lastFocus.current = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setSel(null); chime('close') }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      lastFocus.current?.focus()
    }
  }, [sel, chime])

  const open = (p: Project) => { setSel(p); chime('open') }
  const runCopy = async (p: Project) => {
    const ok = await copyText(p.action.copy)
    chime(ok ? 'good' : 'bad')
    toast(ok ? p.action.toast : 'copy failed — select it manually')
  }

  return (
    <section id="work" className="section">
      <div className="sec-head rv" data-reveal>
        <span className="sec-idx">02</span>
        <h2 className="sec-title">work</h2>
        <span className="sec-meta">selected pressings · click to open</span>
      </div>

      <article className="proj featured glass rv" data-reveal tabIndex={0} role="button"
        aria-label={`open ${featured.title}`}
        onClick={() => open(featured)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(featured) } }}>
        <div className="proj-art featured-art">
          <AeroPhoto src={assetUrl('dragon.png')} alt="a chrome dragon above rippling water — gregport’s guardian" className="h-full w-full" fallback={<DragonFallback />} />
          <Flare className="flare-dragon" />
        </div>
        <div className="proj-info">
          <div className="proj-title">{featured.title}<small className="mono dim">{featured.year}</small></div>
          <p className="proj-line">{featured.tagline}</p>
          <div className="tags">{featured.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
          <span className="open-hint">open the spec sheet ↗</span>
        </div>
      </article>

      <a className="proj bench glass rv" data-reveal href={bench.url} target="_blank" rel="noreferrer noopener"
        onClick={() => chime('open')} style={{ '--d': '.12s' } as React.CSSProperties}>
        <div className="proj-art bench-art"><BenchArt /></div>
        <div className="proj-info">
          <div className="proj-title">{bench.title}<small className="mono dim">github</small></div>
          <p className="proj-line">{bench.line}</p>
          <div className="tags">{bench.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
          <span className="open-hint">open github ↗</span>
        </div>
      </a>

      {sel && (
        <div className="modal open" role="dialog" aria-modal="true" aria-labelledby="m-title">
          <div className="scrim" onClick={() => { setSel(null); chime('close') }} />
          <div className="panel glass">
            <button className="m-close" ref={closeRef} aria-label="close"
              onClick={() => { setSel(null); chime('close') }}>✕</button>
            <div className="m-art">
              <AeroPhoto src={assetUrl('dragon.png')} alt="chrome dragon — gregport’s guardian" className="h-full w-full" fallback={<DragonFallback />} />
            </div>
            <div className="m-body">
              <h3 id="m-title">{sel.title} — {sel.year}</h3>
              <div className="tags">{sel.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              <p className="m-desc">{sel.desc}</p>
              <div className="spec-list">
                {sel.specs.map(([k, v]) => (
                  <div className="spec" key={k}>
                    <span className="mono spec-k">{k}</span>
                    <span className="spec-v">{v}</span>
                  </div>
                ))}
              </div>
              <div className="credits mono">
                {sel.credits.map(([k, v]) => <div key={k}><b>{k}</b> {v}</div>)}
              </div>
              <div className="btn-row">
                {sel.repo && (
                  <a className="btn btn-primary" href={sel.repo} target="_blank" rel="noreferrer noopener" onClick={() => chime('open')}>
                    view source ↗
                  </a>
                )}
                <button className="btn btn-ghost" onClick={() => void runCopy(sel)}>{sel.action.label}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
