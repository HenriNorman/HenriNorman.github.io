// src/components/Hero.tsx
import { useEffect, useRef } from 'react'
import { AeroPhoto, CastleFallback, Flare } from '@/art'
import { assetUrl } from '@/graphics'
import { useApp } from '@/appContext'
import { prefersReducedMotion } from '@/hooks'

const chips = [
  { label: 'golang', deg: -30 },
  { label: 'postgresql', deg: 60 },
  { label: 'redis', deg: 150 },
  { label: 'docker', deg: 240 },
]

export default function Hero() {
  const { chime } = useApp()
  const wrap = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = wrap.current
    if (!el || prefersReducedMotion()) return
    let tx = 0, ty = 0, px = 0, py = 0, raf = 0
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width - 0.5) * 20
      ty = ((e.clientY - r.top) / r.height - 0.5) * 14
    }
    const loop = () => {
      px += (tx - px) * 0.06
      py += (ty - py) * 0.06
      el.style.setProperty('--px', `${px.toFixed(2)}px`)
      el.style.setProperty('--py', `${py.toFixed(2)}px`)
      raf = requestAnimationFrame(loop)
    }
    el.addEventListener('pointermove', move)
    raf = requestAnimationFrame(loop)
    return () => { el.removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section id="sky" className="section hero-section">
      <div className="hero">
        <div className="hero-copy">
          <p className="kicker rv" data-reveal>damascus · utc+3 · <b>4 yrs in production</b></p>
          <h1 className="hero-title rv" data-reveal style={{ '--d': '.1s' } as React.CSSProperties}>odai</h1>
          <p className="hero-tag rv" data-reveal style={{ '--d': '.2s' } as React.CSSProperties}>
            senior backend / full-stack developer
          </p>
          <p className="hero-sub rv" data-reveal style={{ '--d': '.3s' } as React.CSSProperties}>
            2 years of go, django &amp; laravel — scalable, secure, cloud-native backends
            with a glossy sky on top. team lead with fullstack reach; the chrome dragon
            below guards exactly-once side effects.
          </p>
          <div className="cta-row rv" data-reveal style={{ '--d': '.4s' } as React.CSSProperties}>
            <a className="btn btn-primary" href="#work" onClick={() => chime('tap')}>see the work ↓</a>
            <a className="btn btn-ghost" href="#contact" onClick={() => chime('tap')}>say hello</a>
            <span className="status"><i className="led ok" /> open to work</span>
          </div>
        </div>

        <div className="castle-wrap rv" data-reveal style={{ '--d': '.25s' } as React.CSSProperties} ref={wrap}>
          <div className="castle-float">
            <AeroPhoto
              src={assetUrl('castle.png')}
              alt="a white castle floating on a cloud in a blue sky"
              className="castle-img"
              fallback={<CastleFallback />}
            />
            <Flare className="flare-castle" />
          </div>
          <div className="orbit" aria-hidden="true">
            {chips.map((c) => (
              <span key={c.label} className="orbit-chip" style={{ transform: `rotate(${c.deg}deg) translate(var(--r)) rotate(${-c.deg}deg)` }}>
                <span className="orbit-chip-in">{c.label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
      <a className="cue" href="#experience" onClick={() => chime('tap')}>↓ experience</a>
    </section>
  )
}
