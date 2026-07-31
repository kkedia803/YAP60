import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import { SoundContext } from './sound-context'

const STORAGE_KEY = 'yap60-sound-muted'

function getInitialMutedState() {
  return window.localStorage.getItem(STORAGE_KEY) === 'true'
}

export function SoundProvider({ children }: PropsWithChildren) {
  const [isMuted, setIsMuted] = useState(getInitialMutedState)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, String(isMuted))
  }, [isMuted])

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
