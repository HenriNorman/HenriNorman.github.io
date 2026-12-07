// src/art.tsx  (nimbus/aqua sleeves retired; bench sleeve added)
import { useId, useState, type ReactNode } from 'react'

const uid = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '')

export function AeroPhoto({ src, alt, className, fallback }: {
  src: string; alt: string; className?: string; fallback: ReactNode
}) {
  const [state, setState] = useState<'loading' | 'ok' | 'err'>('loading')
  if (state === 'err') return <div className={className}>{fallback}</div>
  return (
    <div className={`relative ${className ?? ''}`}>
      {state === 'loading' && <div className="photo-shimmer absolute inset-0" aria-hidden="true" />}
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        style={{ opacity: state === 'ok' ? 1 : 0, transition: 'opacity .6s ease' }}
        onLoad={() => setState('ok')}
        onError={() => setState('err')}
        draggable={false}
      />
    </div>
  )
}

export function CastleFallback() {
  const id = uid(useId())
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="floating castle (illustrated fallback)">
      <defs>
        <linearGradient id={`cf${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffffff" /><stop offset="1" stop-color="#cfe8ff" />
        </linearGradient>
        <radialGradient id={`cg${id}`} cx=".5" cy=".35" r=".7">
          <stop offset="0" stop-color="#ffffff" stop-opacity=".9" /><stop offset="1" stop-color="#ffffff" stop-opacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="170" r="150" fill={`url(#cg${id})`} />
      <g fill={`url(#cf${id})`} stroke="#ffffff" strokeWidth="2">
        <rect x="150" y="150" width="100" height="110" rx="6" />
        <rect x="110" y="120" width="34" height="140" rx="6" />
        <rect x="256" y="120" width="34" height="140" rx="6" />
        <polygon points="127,60 104,124 150,124" /><polygon points="273,60 250,124 296,124" />
        <polygon points="200,40 168,150 232,150" />
        <rect x="186" y="210" width="28" height="50" rx="12" fill="#9cc8f2" />
      </g>
      <g fill="#ffffff">
        <ellipse cx="140" cy="278" rx="62" ry="30" /><ellipse cx="215" cy="290" rx="80" ry="34" />
        <ellipse cx="285" cy="276" rx="52" ry="26" /><ellipse cx="180" cy="266" rx="46" ry="24" />
      </g>
    </svg>
  )
}

export function DragonFallback() {
  const id = uid(useId())
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="chrome dragon (illustrated fallback)">
      <defs>
        <linearGradient id={`dg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffffff" /><stop offset=".5" stop-color="#b9d9f5" /><stop offset="1" stop-color="#5f8fc4" />
        </linearGradient>
        <radialGradient id={`db${id}`} cx=".7" cy=".2" r=".8">
          <stop offset="0" stop-color="#ffffff" stop-opacity=".95" /><stop offset="1" stop-color="#ffffff" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill="#7fd4ff" />
      <rect width="400" height="400" fill={`url(#db${id})`} />
      <path d="M200 250 C 120 210 90 120 130 60 C 150 130 190 160 210 170 C 230 120 280 90 330 90 C 290 140 280 180 260 200 C 300 210 330 240 340 280 C 290 260 250 260 230 270 C 220 310 200 340 160 350 C 180 320 190 290 200 250 Z"
        fill={`url(#dg${id})`} stroke="#ffffff" strokeWidth="3" />
      <ellipse cx="200" cy="360" rx="150" ry="18" fill="#ffffff" opacity=".5" />
      <ellipse cx="200" cy="360" rx="100" ry="10" fill="#ffffff" opacity=".6" />
    </svg>
  )
}

export function BenchArt() {
  const id = uid(useId())
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="the bench — github sleeve">
      <defs>
        <linearGradient id={`bg${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#cff3ff" /><stop offset=".55" stop-color="#3fa9f5" /><stop offset="1" stop-color="#0a58c2" />
        </linearGradient>
        <radialGradient id={`bs${id}`} cx=".8" cy=".15" r=".7">
          <stop offset="0" stop-color="#ffffff" stop-opacity=".9" /><stop offset="1" stop-color="#ffffff" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill={`url(#bg${id})`} />
      <rect width="400" height="400" fill={`url(#bs${id})`} />
      <g stroke="#ffffff" strokeWidth="5" fill="none" strokeLinecap="round">
        <path d="M110 90 V 300" />
        <path d="M110 150 C 110 190 200 170 200 210 V 260" />
        <path d="M110 230 C 110 260 290 240 290 280" />
      </g>
      <g fill="#ffffff" stroke="#0a58c2" strokeWidth="4">
        <circle cx="110" cy="90" r="14" /><circle cx="110" cy="150" r="14" />
        <circle cx="110" cy="230" r="14" /><circle cx="110" cy="300" r="14" />
        <circle cx="200" cy="260" r="14" /><circle cx="290" cy="280" r="14" />
      </g>
      <circle cx="290" cy="280" r="24" fill="none" stroke="#ffffff" strokeOpacity=".6" strokeWidth="3" />
      <text x="32" y="352" fontFamily="Quicksand, sans-serif" fontWeight="700" fontSize="40" fill="#ffffff">the bench</text>
      <text x="32" y="378" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#eaf7ff" letterSpacing="3">GITHUB.COM/HENRINORMAN</text>
    </svg>
  )
}

export function Cloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 80" className={className} aria-hidden="true">
      <g fill="#ffffff">
        <ellipse cx="60" cy="52" rx="50" ry="24" /><ellipse cx="110" cy="40" rx="45" ry="26" />
        <ellipse cx="155" cy="55" rx="42" ry="20" /><ellipse cx="100" cy="60" rx="70" ry="20" />
      </g>
    </svg>
  )
}

export function OrbLogo({ size = 26 }: { size?: number }) {
  const id = uid(useId())
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <radialGradient id={`ol${id}`} cx=".35" cy=".28" r=".9">
          <stop offset="0" stop-color="#ffffff" /><stop offset=".35" stop-color="#9fe0ff" />
          <stop offset=".75" stop-color="#2f9df0" /><stop offset="1" stop-color="#0a58c2" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill={`url(#ol${id})`} />
      <ellipse cx="26" cy="18" rx="16" ry="9" fill="#ffffff" opacity=".75" />
    </svg>
  )
}

export function Flare({ className }: { className?: string }) {
  return <div className={`flare ${className ?? ''}`} aria-hidden="true" />
}
