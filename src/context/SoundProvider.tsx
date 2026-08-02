import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import { primeAudio } from '../hooks/useAudioCue'
import { SoundContext } from './sound-context'

const STORAGE_KEY = 'yap60-sound-muted'
const SOUND_ASSETS = ['/sounds/clock-ticking.ogg', '/sounds/fahhh_KcgAXfs.mp3']

function getInitialMutedState() {
  return window.localStorage.getItem(STORAGE_KEY) === 'true'
}

export function SoundProvider({ children }: PropsWithChildren) {
  const [isMuted, setIsMuted] = useState(getInitialMutedState)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, String(isMuted))
  }, [isMuted])

  useEffect(() => primeAudio(SOUND_ASSETS), [])

  const toggleSound = useCallback(() => {
    setIsMuted((currentValue) => !currentValue)
  }, [])

  const value = useMemo(
    () => ({ isMuted, toggleSound }),
    [isMuted, toggleSound],
  )

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  )
}
