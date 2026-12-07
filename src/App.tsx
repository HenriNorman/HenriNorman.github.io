// src/App.tsx
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Background from '@/components/Background'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Work from '@/components/Work'
import Stack from '@/components/Stack'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import { AppContext, type ToastAction } from '@/appContext'
import { audio, type ChimeKind } from '@/audio'
import { sections, type SectionId } from '@/data'
import { useLocalStorage, prefersReducedMotion } from '@/hooks'
import Experience from '@/components/Experience'

interface Toast { id: number; msg: string; action?: ToastAction }

export default function App() {
  const [theme, setTheme] = useLocalStorage<'day' | 'dusk'>('aero-theme', 'day')
  const [muted, setMuted] = useLocalStorage<boolean>('aero-muted', false)
  const [active, setActive] = useState<SectionId>('sky')
  const [toastState, setToastState] = useState<Toast | null>(null)
  const toastTimer = useRef<number | null>(null)

  const chime = useCallback((k: ChimeKind) => audio.chime(k), [])

  const toast = useCallback((msg: string, action?: ToastAction) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    setToastState({ id: Date.now(), msg, action })
    toastTimer.current = window.setTimeout(() => setToastState(null), 4000)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'day' ? 'dusk' : 'day'))
    chime('tap')
  }, [setTheme, chime])

  const toggleMuted = useCallback(() => {
    setMuted((m) => {
      audio.setMuted(!m)
      if (m) void audio.resume()
      return !m
    })
  }, [setMuted])

  /* theme + section hue on the document */
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute('content', theme === 'day' ? '#7fd4ff' : '#0b1f3f')
  }, [theme])

  useEffect(() => {
    document.body.dataset.section = active
  }, [active])

  /* audio: on by default, unlocked by first gesture, paused when hidden */
  useEffect(() => {
    audio.muted = muted
    void audio.resume()
    const unlock = () => {
      if (!audio.muted) void audio.resume()
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
    }
    window.addEventListener('pointerdown', unlock)
    window.addEventListener('keydown', unlock)
    const vis = () => {
      if (document.hidden) audio.suspend()
      else if (!audio.muted) void audio.resume()
    }
    document.addEventListener('visibilitychange', vis)
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
      document.removeEventListener('visibilitychange', vis)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* reveals */
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      }),
      { threshold: 0.15 },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  /* active section */
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) setActive((e.target as HTMLElement).id as SectionId)
      }),
      { rootMargin: '-42% 0px -52% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  /* scroll progress + parallax vars (no react state per frame) */
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        const max = document.documentElement.scrollHeight - window.innerHeight
        const y = window.scrollY
        document.documentElement.style.setProperty('--scroll-p', max > 0 ? String(y / max) : '0')
        if (!prefersReducedMotion())
          document.documentElement.style.setProperty('--scroll-y', `${y}px`)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const ctx = useMemo(
    () => ({ theme, toggleTheme, muted, toggleMuted, toast, chime }),
    [theme, toggleTheme, muted, toggleMuted, toast, chime],
  )

  return (
    <AppContext.Provider value={ctx}>
      <Background />
      <Nav active={active} />
      <main className="wrap">
        <Hero />
        <Experience />
        <Work />
        <Stack />
        <Contact />
        <About />
      </main>
      <Footer />
      {toastState && (
        <div className="toast show" role="status" key={toastState.id}>
          <span>{toastState.msg}</span>
          {toastState.action && (
            <button
              className="toast-act"
              onClick={() => { toastState.action?.run(); setToastState(null) }}
            >
              {toastState.action.label}
            </button>
          )}
        </div>
      )}
    </AppContext.Provider>
  )
}
