// src/components/Background.tsx
import { Cloud } from '@/art'

const bubbles = [
  { l: 6, s: 14, d: 26, dl: 0 }, { l: 14, s: 8, d: 32, dl: 4 }, { l: 24, s: 18, d: 24, dl: 9 },
  { l: 36, s: 10, d: 36, dl: 2 }, { l: 48, s: 22, d: 28, dl: 12 }, { l: 58, s: 9, d: 34, dl: 6 },
  { l: 68, s: 16, d: 25, dl: 15 }, { l: 78, s: 11, d: 38, dl: 3 }, { l: 88, s: 20, d: 27, dl: 10 },
  { l: 94, s: 8, d: 33, dl: 18 },
]

export default function Background() {
  return (
    <>
      <div className="sky" aria-hidden="true">
        <div className="sun" />
        <div className="aurora a1" />
        <div className="aurora a2" />
        <div className="stars" />
        <div className="cloud c1"><Cloud className="cloud-svg drift-a" /></div>
        <div className="cloud c2"><Cloud className="cloud-svg drift-b" /></div>
        <div className="cloud c3"><Cloud className="cloud-svg drift-a slow" /></div>
        {bubbles.map((b, i) => (
          <span
            key={i}
            className="bubble"
            style={{
              left: `${b.l}%`, width: b.s, height: b.s,
              animationDuration: `${b.d}s`, animationDelay: `${b.dl}s`,
            }}
          />
        ))}
      </div>
      <div className="grain" aria-hidden="true" />
    </>
  )
}
