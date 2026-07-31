import { createContext } from 'react'

export type SoundContextValue = {
  isMuted: boolean
  toggleSound: () => void
}

export const SoundContext = createContext<SoundContextValue | null>(null)
