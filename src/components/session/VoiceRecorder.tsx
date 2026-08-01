import { Mic, MicOff } from 'lucide-react'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import type { VoiceRecording } from '../../types/voiceRecording'

const WAVEFORM_BAR_COUNT = 32
const IDLE_LEVELS = Array.from(
  { length: WAVEFORM_BAR_COUNT },
  (_, index) => 0.12 + (index % 5) * 0.025,
)

type SessionPhase = 'prep' | 'speaking' | 'complete'
type CountdownStatus = 'running' | 'paused' | 'complete'
type RecorderStatus =
  | 'idle'
  | 'requesting'
  | 'ready'
  | 'recording'
  | 'paused'
  | 'complete'
  | 'denied'
  | 'unsupported'
  | 'error'

type VoiceRecorderProps = {
  phase: SessionPhase
  countdownStatus: CountdownStatus
  sessionId: number
  onRecordingComplete: (recording: VoiceRecording | null) => void
}

function getSupportedMimeType() {
  const preferredTypes = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
  ]

  return preferredTypes.find((type) => MediaRecorder.isTypeSupported(type))
}

export function VoiceRecorder({
  phase,
  countdownStatus,
  sessionId,
  onRecordingComplete,
}: VoiceRecorderProps) {
  const [recorderStatus, setRecorderStatus] =
    useState<RecorderStatus>('idle')
  const [levels, setLevels] = useState(IDLE_LEVELS)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const analyserRef = useRef<AnalyserNode | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null)
  const animationFrameRef = useRef<number | null>(null)
  const lastFrameTimeRef = useRef(0)
  const requestPromiseRef = useRef<Promise<MediaStream> | null>(null)
  const mountedRef = useRef(true)
  const sessionIdRef = useRef(sessionId)
  const previousSessionIdRef = useRef(sessionId)
  const finalizedSessionIdRef = useRef<number | null>(null)
  const recordedDurationMsRef = useRef(0)
  const activeSegmentStartedAtRef = useRef<number | null>(null)

  sessionIdRef.current = sessionId

  const stopVisualization = useCallback(() => {
    if (animationFrameRef.current !== null) {
      window.cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }

    setLevels(IDLE_LEVELS)
  }, [])

  const releaseInput = useCallback(() => {
    stopVisualization()
    sourceRef.current?.disconnect()
    sourceRef.current = null
    analyserRef.current = null
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null

    const audioContext = audioContextRef.current
    audioContextRef.current = null
    if (audioContext && audioContext.state !== 'closed') {
      void audioContext.close()
    }
  }, [stopVisualization])

  const commitActiveRecordingTime = useCallback(() => {
    if (activeSegmentStartedAtRef.current === null) {
      return
    }

    recordedDurationMsRef.current +=
      performance.now() - activeSegmentStartedAtRef.current
    activeSegmentStartedAtRef.current = null
  }, [])

  const startVisualization = useCallback(() => {
    const analyser = analyserRef.current
    if (
      !analyser ||
      animationFrameRef.current !== null ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const frequencyData = new Uint8Array(analyser.frequencyBinCount)

    const renderFrame = (timestamp: number) => {
      if (timestamp - lastFrameTimeRef.current >= 32) {
        analyser.getByteFrequencyData(frequencyData)
        const nextLevels = Array.from(
          { length: WAVEFORM_BAR_COUNT },
          (_, index) => {
            const frequencyIndex = Math.floor(
              (index / WAVEFORM_BAR_COUNT) * frequencyData.length * 0.72,
            )
            return Math.min(
              1,
              Math.max(0.08, (frequencyData[frequencyIndex] - 8) / 200),
            )
          },
        )

        if (mountedRef.current) {
          setLevels(nextLevels)
        }
        lastFrameTimeRef.current = timestamp
      }

      animationFrameRef.current = window.requestAnimationFrame(renderFrame)
    }

    animationFrameRef.current = window.requestAnimationFrame(renderFrame)
  }, [])

  const prepareMicrophone = useCallback(async () => {
    if (streamRef.current) {
      return
    }

    if (
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setRecorderStatus('unsupported')
      setErrorMessage('Voice recording is not supported in this browser.')
      return
    }

    if (requestPromiseRef.current) {
      return
    }

    setRecorderStatus('requesting')
    setErrorMessage(null)
    const request = navigator.mediaDevices.getUserMedia({
      audio: {
        autoGainControl: true,
        echoCancellation: true,
        noiseSuppression: true,
      },
    })
    requestPromiseRef.current = request

    try {
      const stream = await request
      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }

      streamRef.current = stream

      if (window.AudioContext) {
        try {
          const audioContext = new AudioContext()
          const analyser = audioContext.createAnalyser()
          analyser.fftSize = 256
          analyser.smoothingTimeConstant = 0.64
          const source = audioContext.createMediaStreamSource(stream)
          source.connect(analyser)
          audioContextRef.current = audioContext
          analyserRef.current = analyser
          sourceRef.current = source
          void audioContext.resume()
          startVisualization()
        } catch {
          // Recording can continue even when a live analyser is unavailable.
        }
      }

      setRecorderStatus('ready')
    } catch (error) {
      const permissionDenied =
        error instanceof DOMException &&
        (error.name === 'NotAllowedError' || error.name === 'SecurityError')
      setRecorderStatus(permissionDenied ? 'denied' : 'error')
      setErrorMessage(
        permissionDenied
          ? 'Microphone access is needed to record your speaking minute.'
          : 'The microphone could not be started. Check your input device and try again.',
      )
    } finally {
      requestPromiseRef.current = null
    }
  }, [startVisualization])

  const startOrResumeRecording = useCallback(() => {
    const existingRecorder = recorderRef.current
    if (existingRecorder?.state === 'paused') {
      existingRecorder.resume()
      activeSegmentStartedAtRef.current = performance.now()
      setRecorderStatus('recording')
      return
    }

    if (existingRecorder?.state === 'recording' || !streamRef.current) {
      return
    }

    const supportedMimeType = getSupportedMimeType()
    const recorder = supportedMimeType
      ? new MediaRecorder(streamRef.current, { mimeType: supportedMimeType })
      : new MediaRecorder(streamRef.current)
    const recordingSessionId = sessionIdRef.current
    chunksRef.current = []
    recordedDurationMsRef.current = 0
    activeSegmentStartedAtRef.current = performance.now()
    recorderRef.current = recorder

    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunksRef.current.push(event.data)
      }
    }
    recorder.onerror = () => {
      if (mountedRef.current) {
        setRecorderStatus('error')
        setErrorMessage('Recording stopped because the microphone failed.')
      }
    }
    recorder.onstop = () => {
      if (
        mountedRef.current &&
        recordingSessionId === sessionIdRef.current &&
        finalizedSessionIdRef.current !== recordingSessionId
      ) {
        commitActiveRecordingTime()
        const recordingBlob =
          chunksRef.current.length > 0
            ? new Blob(chunksRef.current, {
                type: recorder.mimeType || 'audio/webm',
              })
            : null
        const recording = recordingBlob
          ? {
              blob: recordingBlob,
              durationSeconds: Math.max(
                1,
                Math.round(recordedDurationMsRef.current / 1000),
              ),
            }
          : null
        finalizedSessionIdRef.current = recordingSessionId
        setRecorderStatus('complete')
        onRecordingComplete(recording)
      }
      releaseInput()
    }

    recorder.start(250)
    setRecorderStatus('recording')
  }, [commitActiveRecordingTime, onRecordingComplete, releaseInput])

  const pauseRecording = useCallback(() => {
    if (recorderRef.current?.state === 'recording') {
      commitActiveRecordingTime()
      recorderRef.current.pause()
      setRecorderStatus('paused')
    }
  }, [commitActiveRecordingTime])

  const finishRecording = useCallback(() => {
    const recorder = recorderRef.current
    if (recorder && recorder.state !== 'inactive') {
      commitActiveRecordingTime()
      recorder.stop()
      return
    }

    releaseInput()
    if (finalizedSessionIdRef.current !== sessionIdRef.current) {
      finalizedSessionIdRef.current = sessionIdRef.current
      onRecordingComplete(null)
    }
  }, [commitActiveRecordingTime, onRecordingComplete, releaseInput])

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
      const recorder = recorderRef.current
      if (recorder && recorder.state !== 'inactive') {
        recorder.onstop = null
        recorder.stop()
      }
      releaseInput()
    }
  }, [releaseInput])

  useEffect(() => {
    if (previousSessionIdRef.current === sessionId) {
      return
    }

    previousSessionIdRef.current = sessionId
    const recorder = recorderRef.current
    if (recorder && recorder.state !== 'inactive') {
      recorder.onstop = null
      recorder.stop()
    }
    recorderRef.current = null
    chunksRef.current = []
    recordedDurationMsRef.current = 0
    activeSegmentStartedAtRef.current = null
    finalizedSessionIdRef.current = null
    releaseInput()
    setErrorMessage(null)
    setRecorderStatus('idle')
  }, [releaseInput, sessionId])

  useEffect(() => {
    if (phase === 'complete') {
      finishRecording()
      return
    }

    if (
      !streamRef.current &&
      (recorderStatus === 'idle' || recorderStatus === 'ready')
    ) {
      void prepareMicrophone()
      return
    }

    if (phase !== 'speaking') {
      return
    }

    if (countdownStatus === 'paused') {
      pauseRecording()
    } else if (countdownStatus === 'running') {
      startOrResumeRecording()
    }
  }, [
    countdownStatus,
    finishRecording,
    pauseRecording,
    phase,
    prepareMicrophone,
    recorderStatus,
    sessionId,
    startOrResumeRecording,
  ])

  const isActivelyRecording = recorderStatus === 'recording'
  const canRetry =
    recorderStatus === 'denied' ||
    recorderStatus === 'error' ||
    recorderStatus === 'idle'
  const recorderLabel =
    recorderStatus === 'requesting'
      ? 'Requesting microphone…'
      : recorderStatus === 'recording'
        ? 'Recording your voice'
        : recorderStatus === 'paused'
          ? 'Recording paused'
          : recorderStatus === 'complete'
            ? 'Recording complete'
            : recorderStatus === 'ready'
              ? phase === 'prep'
                ? 'Microphone ready'
                : 'Starting recording…'
              : recorderStatus === 'denied'
                ? 'Microphone blocked'
                : recorderStatus === 'unsupported'
                  ? 'Recording unavailable'
                  : recorderStatus === 'error'
                    ? 'Microphone unavailable'
                    : 'Preparing microphone…'

  return (
    <section
      className="w-full min-w-0"
      aria-label="Voice recording"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 md:gap-4">
        <p className="flex items-center gap-2 font-mono text-xs leading-4 font-bold uppercase sm:text-base md:gap-3">
          <span
            className={`size-3 shrink-0 rounded-full md:size-4 ${
              isActivelyRecording
                ? 'animate-pulse bg-red-500 motion-reduce:animate-none'
                : 'bg-yap-ink'
            }`}
            aria-hidden="true"
          />
          {recorderLabel}
        </p>

        {canRetry && phase !== 'complete' && (
          <button
            className="flex h-9 cursor-pointer items-center gap-2 border-2 border-yap-ink bg-yap-cream px-2 text-xs font-bold transition-colors hover:bg-yap-cyan focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-yap-purple motion-reduce:transition-none md:h-11 md:px-4 md:text-base"
            type="button"
            onClick={() => void prepareMicrophone()}
          >
            {recorderStatus === 'denied' ? (
              <MicOff className="size-4" aria-hidden="true" />
            ) : (
              <Mic className="size-4" aria-hidden="true" />
            )}
            Enable microphone
          </button>
        )}
      </div>

      <div
        className="mt-3 flex h-[clamp(64px,12dvh,96px)] items-center justify-center gap-1 overflow-hidden px-1 md:mt-5 md:h-32 md:gap-2"
        aria-hidden="true"
      >
        {levels.map((level, index) => (
          <span
            className={`w-full max-w-3 rounded-full transition-[height,background-color] duration-100 ease-out motion-reduce:transition-none ${
              isActivelyRecording ? 'bg-yap-purple' : 'bg-yap-ink'
            }`}
            // The bars are positional and do not have stable domain identifiers.
            key={index}
            style={{ height: `${Math.max(6, level * 112)}px` }}
          />
        ))}
      </div>

      <div className="mt-2 md:mt-4">
        <p className="text-xs leading-4 font-medium md:text-base md:leading-normal">
          {errorMessage ??
            (phase === 'prep'
              ? 'Your recording starts automatically when the speaking minute begins.'
              : phase === 'speaking'
                ? 'Speak naturally and keep going until the timer ends.'
                : 'Your recording stays on this device and is not uploaded.')}
        </p>
      </div>
    </section>
  )
}
