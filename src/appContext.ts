// src/appContext.ts
import { createContext, useContext } from 'react'
import type { ChimeKind } from '@/audio'

export interface ToastAction { label: string; run: () => void }
export interface AppCtx {
  theme: 'day' | 'dusk'
  toggleTheme: () => void
  muted: boolean
  toggleMuted: () => void
  toast: (msg: string, action?: ToastAction) => void
  chime: (k: ChimeKind) => void
}
export const AppContext = createContext<AppCtx | null>(null)
export function useApp(): AppCtx {
  const c = useContext(AppContext)
  if (!c) throw new Error('useApp must be used inside AppContext.Provider')
  return c
}
