// src/components/Contact.tsx
import { useState, type FormEvent } from 'react'
import { seedNotes, identity, type Note } from '@/data'
import { useLocalStorage } from '@/hooks'
import { copyText } from '@/graphics'
import { useApp } from '@/appContext'

export default function Contact() {
  const { chime, toast } = useApp()
  const [notes, setNotes] = useLocalStorage<Note[]>('aero-board', seedNotes)
  const [err, setErr] = useState(false)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim() || 'anonymous'
    const word = (form.elements.namedItem('word') as HTMLInputElement).value.trim()
    if (!word) {
      setErr(true); chime('bad')
      window.setTimeout(() => setErr(false), 500)
      toast('the board needs a word')
      return
    }
    const now = new Date()
    const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    setNotes((n) => [{ id: `${Date.now()}`, n: name, w: word, t }, ...n].slice(0, 40))
    form.reset()
    chime('good')
    toast('posted — the sky remembers')
  }

  const remove = (id: string) => {
    const gone = notes.find((n) => n.id === id)
    if (!gone) return
    setNotes((n) => n.filter((x) => x.id !== id))
    chime('pop')
    toast('note removed', { label: 'undo', run: () => { setNotes((n) => [gone, ...n]); chime('good') } })
  }

  const wipe = () => {
    if (notes.length === 0) return
    const snapshot = notes
    setNotes([])
    chime('pop')
    toast('board wiped', { label: 'undo', run: () => { setNotes(snapshot); chime('good') } })
  }

  const copy = async (text: string, msg: string) => {
    const ok = await copyText(text)
    chime(ok ? 'good' : 'bad')
    toast(ok ? msg : 'copy failed — select it manually')
  }

  return (
    <section id="contact" className="section">
      <div className="sec-head rv" data-reveal>
        <span className="sec-idx">04</span>
        <h2 className="sec-title">contact</h2>
        <span className="sec-meta">the message board</span>
      </div>
      <div className="contact-grid">
        <div className="glass book-card rv" data-reveal>
          <h3>say hello</h3>
          <p className="lede">
            bookings, collaborations, or a good cloud photograph — the board takes all
            three. replies go out between weather systems, damascus time.
          </p>
          <div className="email-row">
            <span className="email mono">{identity.email}</span>
            <button className="btn btn-ghost" onClick={() => void copy(identity.email, 'address copied — see you in the sky')}>copy</button>
            <a className="btn btn-primary" href={`mailto:${identity.email}?subject=hello%20from%20the%20sky`}>open mail</a>
          </div>
          <div className="email-row">
            <span className="email mono">{identity.phone}</span>
            <a className="btn btn-ghost" href={identity.phoneHref}>call</a>
            <a className="btn btn-ghost" href={identity.github} target="_blank" rel="noreferrer noopener" onClick={() => chime('open')}>{identity.githubLabel} ↗</a>
          </div>
          <p className="mono dim fine">response time · one weather system · utc+3</p>
        </div>

        <div className="glass book-card rv" data-reveal style={{ '--d': '.12s' } as React.CSSProperties}>
          <h3>sky board</h3>
          <div className="board" aria-live="polite">
            {notes.length === 0 && <p className="lede">quiet up here. be the first cloud.</p>}
            {notes.slice(0, 12).map((n) => (
              <div className="note" key={n.id}>
                <div className="note-head">
                  <span className="mono who">{n.n} <time className="dim">{n.t}</time></span>
                  <button className="note-del" aria-label={`remove note by ${n.n}`} onClick={() => remove(n.id)}>✕</button>
                </div>
                <p className="note-word">{n.w}</p>
              </div>
            ))}
          </div>
          <form className="note-form" onSubmit={submit}>
            <input name="name" maxLength={24} placeholder="name" autoComplete="nickname" aria-label="your name" />
            <input name="word" maxLength={90} placeholder="leave a word in the sky…" aria-label="your message" className={err ? 'err' : ''} />
            <button className="btn btn-primary" type="submit">post</button>
          </form>
          <div className="board-foot mono dim">
            <span>{notes.length} posted</span>
            <button className="link-btn" type="button" onClick={wipe}>wipe board</button>
          </div>
        </div>
      </div>
    </section>
  )
}
