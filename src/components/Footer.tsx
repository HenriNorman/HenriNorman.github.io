// src/components/Footer.tsx
import { AeroPhoto, CastleFallback } from '@/art'
import { assetUrl } from '@/graphics'
import { useApp } from '@/appContext'
import { prefersReducedMotion } from '@/hooks'

export default function Footer() {
  const { chime } = useApp()
  return (
    <footer className="footer">
      <div className="water" aria-hidden="true" />
      <div className="foot-orb">
        <AeroPhoto src={assetUrl('castle.png')} alt="" className="foot-castle" fallback={<CastleFallback />} />
      </div>
      <p className="foot-line">odai dhiab — pressed in glass &amp; sky</p>
      <p className="foot-meta mono">
        © 2026 · damascus (utc+3) · go / django / laravel · react 19 / vite 8 / tailwind 4<br />
        gloss is optional. optimism is not.
      </p>
      <button
        className="btn btn-ghost top-btn"
        onClick={() => {
          chime('tap')
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
        }}
      >
        ↑ back to the sky
      </button>
    </footer>
  )
}
