import { useContext } from 'react'
import { SoundContext } from '../context/sound-context'

export function useSound() {
  const context = useContext(SoundContext)

  if (!context) {
    throw new Error('useSound must be used within SoundProvider')
  }

  return context
}
