// src/components/Nav.tsx  
import { useEffect, useRef } from 'react'
import { OrbLogo } from '@/art'
import { useApp } from '@/appContext'
import { audio } from '@/audio'
import { sections, type SectionId } from '@/data'
import { prefersReducedMotion } from '@/hooks'

export default function Nav({ active }: { active: SectionId }) {
  const { theme, toggleTheme, muted, toggleMuted, chime } = useApp()
  const bars = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    let raf = 0
    const reduced = prefersReducedMotion()
    const loop = () => {
      const lv = audio.levels()
      bars.current.forEach((el, i) => {
        if (el) el.style.transform = `scaleY(${reduced ? 0.2 : (0.18 + lv[i] * 0.82).toFixed(3)})`
      })
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <>
      <header className="nav">
        <div className="nav-in">
          <a className="brand" href="#sky" onClick={() => chime('tap')}>
            <OrbLogo /> odai
          </a>
          <nav className="links" aria-label="sections">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-current={active === s.id ? 'true' : undefined}
                onClick={() => chime('tap')}
              >
                {s.label}
              </a>
            ))}
          </nav>
          <div className="ctrl">
            <div className="viz" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <i key={i} ref={(el) => { bars.current[i] = el }} />
              ))}
            </div>
            <button className="pill" onClick={toggleMuted} aria-pressed={!muted}>
              {muted ? 'sound off' : 'sound on'}
            </button>
            <button className="pill" onClick={toggleTheme} title="switch the sky">
              <span className="hide-sm">sky:&nbsp;</span>{theme === 'day' ? 'dusk' : 'day'}
            </button>
          </div>
        </div>
      </header>
      <div className="progress" aria-hidden="true" />
    </>
  )
}
