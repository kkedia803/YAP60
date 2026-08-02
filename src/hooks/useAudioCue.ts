import { useEffect, useRef } from 'react'

const audioElements = new Map<string, HTMLAudioElement>()
const primedAudioSources = new Set<string>()

type LoopingSoundOptions = {
  enabled: boolean
  src: string
  volume?: number
}

type OneShotSoundOptions = {
  enabled: boolean
  maxDurationMs?: number
  playKey: string | number
  src: string
  volume?: number
}

function getAudioElement(src: string) {
  const existingAudio = audioElements.get(src)

  if (existingAudio) {
    return existingAudio
  }

  const audio = new Audio(src)
  audio.preload = 'auto'
  audioElements.set(src, audio)
  return audio
}

export function playAudioCue(src: string, volume = 1) {
  const audio = getAudioElement(src)
  audio.loop = false
  audio.volume = volume
  audio.pause()
  audio.currentTime = 0

  void audio.play().catch(() => {
    audio.pause()
  })
}

export function primeAudio(srcs: string[]) {
  const prime = () => {
    srcs.forEach((src) => {
      if (primedAudioSources.has(src)) {
        return
      }

      const audio = getAudioElement(src)
      const previousMuted = audio.muted
      const previousVolume = audio.volume

      audio.muted = false
      audio.volume = 0
      void audio
        .play()
        .then(() => {
          audio.pause()
          audio.currentTime = 0
          primedAudioSources.add(src)
        })
        .catch(() => {
          audio.load()
        })
        .finally(() => {
          audio.muted = previousMuted
          audio.volume = previousVolume

          if (srcs.every((source) => primedAudioSources.has(source))) {
            window.removeEventListener('pointerdown', prime)
            window.removeEventListener('keydown', prime)
          }
        })
    })
  }

  window.addEventListener('pointerdown', prime)
  window.addEventListener('keydown', prime)

  return () => {
    window.removeEventListener('pointerdown', prime)
    window.removeEventListener('keydown', prime)
  }
}

export function useLoopingSound({
  enabled,
  src,
  volume = 1,
}: LoopingSoundOptions) {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = getAudioElement(src)
    if (audioRef.current && audioRef.current !== audio) {
      audioRef.current.pause()
    }
    audioRef.current = audio
    audio.loop = true
    audio.volume = volume

    if (!enabled) {
      audio.pause()
      audio.currentTime = 0
      return
    }

    void audio.play().catch(() => {
      audio.pause()
    })
  }, [enabled, src, volume])

  useEffect(() => {
    const audio = audioRef.current

    return () => {
      audio?.pause()
    }
  }, [])
}

export function useOneShotSound({
  enabled,
  maxDurationMs,
  playKey,
  src,
  volume = 1,
}: OneShotSoundOptions) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }

    const audio = getAudioElement(src)
    if (audioRef.current && audioRef.current !== audio) {
      audioRef.current.pause()
    }
    audioRef.current = audio
    audio.loop = false
    audio.volume = volume
    audio.pause()
    audio.currentTime = 0

    if (!enabled) {
      return
    }

    void audio.play().catch(() => {
      audio.pause()
    })

    if (maxDurationMs) {
      timeoutRef.current = window.setTimeout(() => {
        audio.pause()
        audio.currentTime = 0
      }, maxDurationMs)
    }
  }, [enabled, maxDurationMs, playKey, src, volume])

  useEffect(() => {
    const audio = audioRef.current

    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current)
      }
      audio?.pause()
    }
  }, [])
}
