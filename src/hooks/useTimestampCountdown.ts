import { useCallback, useEffect, useRef, useState } from 'react'

type CountdownStatus = 'running' | 'paused' | 'complete'

export function useTimestampCountdown(initialSeconds: number) {
  const durationMs = initialSeconds * 1000
  const remainingRef = useRef(durationMs)
  const deadlineRef = useRef(Date.now() + durationMs)
  const [remainingMs, setRemainingMs] = useState(durationMs)
  const [status, setStatus] = useState<CountdownStatus>('running')

  const syncRemainingTime = useCallback(() => {
    const nextRemaining = Math.max(0, deadlineRef.current - Date.now())
    remainingRef.current = nextRemaining
    setRemainingMs(nextRemaining)

    if (nextRemaining === 0) {
      setStatus('complete')
    }
  }, [])

  useEffect(() => {
    if (status !== 'running') {
      return
    }

    deadlineRef.current = Date.now() + remainingRef.current
    syncRemainingTime()
    const intervalId = window.setInterval(syncRemainingTime, 100)

    return () => window.clearInterval(intervalId)
  }, [status, syncRemainingTime])

  const pause = useCallback(() => {
    if (status !== 'running') {
      return
    }

    const nextRemaining = Math.max(0, deadlineRef.current - Date.now())
    remainingRef.current = nextRemaining
    setRemainingMs(nextRemaining)
    setStatus(nextRemaining === 0 ? 'complete' : 'paused')
  }, [status])

  const resume = useCallback(() => {
    if (status === 'paused' && remainingRef.current > 0) {
      setStatus('running')
    }
  }, [status])

  const restart = useCallback(() => {
    remainingRef.current = durationMs
    deadlineRef.current = Date.now() + durationMs
    setRemainingMs(durationMs)
    setStatus('running')
  }, [durationMs])

  return {
    secondsRemaining: Math.ceil(remainingMs / 1000),
    status,
    pause,
    resume,
    restart,
  }
}
