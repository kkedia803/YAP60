import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Download,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { Link, Navigate, useLocation, useParams } from 'react-router'
import { ScreenFrame } from '../components/layout/ScreenFrame'
import { BackButton } from '../components/ui/BackButton'
import { SoundToggle } from '../components/ui/SoundToggle'
import { Wordmark } from '../components/ui/Wordmark'
import { getCategory } from '../data/categories'
import { getTopicBank } from '../data/topicBanks'
import { useSound } from '../hooks/useSound'
import type { VoiceRecording } from '../types/voiceRecording'
import { toDownloadableWav } from '../utils/audioFile'

type CompletionLocationState = {
  recording?: VoiceRecording | null
}

type RecordingPlaybackProps = {
  recording: VoiceRecording | null
  isMuted: boolean
  downloadName: string
}

const stats = [
  { value: '60', label: 'Seconds spoken' },
  { value: '01', label: 'Take' },
  { value: 'OK', label: 'Done' },
]

function parseTopicIndex(value: string | undefined) {
  if (!value || !/^\d+$/.test(value)) {
    return null
  }

  return Number(value)
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) {
    return '0:00'
  }

  const wholeSeconds = Math.max(0, Math.floor(seconds))
  return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, '0')}`
}

function RecordingPlayback({
  recording,
  isMuted,
  downloadName,
}: RecordingPlaybackProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(recording?.durationSeconds ?? 0)
  const [isPreparingDownload, setIsPreparingDownload] = useState(false)

  useEffect(() => {
    if (!recording) {
      setAudioUrl(null)
      return
    }

    const nextAudioUrl = URL.createObjectURL(recording.blob)
    setAudioUrl(nextAudioUrl)
    setCurrentTime(0)
    setDuration(recording.durationSeconds)

    return () => URL.revokeObjectURL(nextAudioUrl)
  }, [recording])

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audioUrl || !audio) {
      return
    }

    if (audio.paused) {
      try {
        if (audio.ended) {
          audio.currentTime = 0
          setCurrentTime(0)
        }
        await audio.play()
      } catch {
        setIsPlaying(false)
      }
    } else {
      audio.pause()
    }
  }

  const downloadRecording = async () => {
    if (!recording || isPreparingDownload) {
      return
    }

    setIsPreparingDownload(true)
    let downloadUrl: string | null = null

    try {
      const wavBlob = await toDownloadableWav(recording.blob)
      downloadUrl = URL.createObjectURL(wavBlob)
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = `${downloadName}.wav`
      link.click()
    } catch {
      // Decoding can fail on exotic codecs; fall back to the raw recording.
      downloadUrl = URL.createObjectURL(recording.blob)
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = `${downloadName}.webm`
      link.click()
    } finally {
      if (downloadUrl) {
        const urlToRevoke = downloadUrl
        window.setTimeout(() => URL.revokeObjectURL(urlToRevoke), 60_000)
      }
      setIsPreparingDownload(false)
    }
  }

  const seek = (nextTime: number) => {
    if (!audioRef.current) {
      return
    }

    audioRef.current.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  if (!recording) {
    return (
      <div className="flex h-[54px] items-center border-2 border-yap-ink px-4 text-sm font-bold">
        Recording unavailable
      </div>
    )
  }

  return (
    <div className="flex h-[54px] items-center gap-3 border-2 border-yap-ink px-3">
      <button
        className="flex size-8 shrink-0 cursor-pointer items-center justify-center bg-yap-ink text-yap-cream transition-colors hover:bg-yap-purple focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-yap-purple motion-reduce:transition-none"
        type="button"
        aria-label={isPlaying ? 'Pause recording' : 'Play recording'}
        onClick={() => void togglePlayback()}
      >
        {isPlaying ? (
          <Pause className="size-4" fill="currentColor" aria-hidden="true" />
        ) : (
          <Play className="size-4" fill="currentColor" aria-hidden="true" />
        )}
      </button>

      <input
        className="h-1 min-w-0 flex-1 cursor-pointer accent-yap-purple"
        type="range"
        aria-label="Recording playback position"
        min="0"
        max={duration || 0}
        step="0.1"
        value={Math.min(currentTime, duration || 0)}
        onChange={(event) => seek(Number(event.target.value))}
      />

      <span className="shrink-0 font-mono text-xs tabular-nums">
        {formatTime(currentTime)} / {formatTime(duration)}
      </span>

      <button
        className="flex size-8 shrink-0 cursor-pointer items-center justify-center border-2 border-yap-ink transition-colors hover:bg-yap-cyan focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-yap-purple disabled:cursor-progress disabled:opacity-60 motion-reduce:transition-none"
        type="button"
        disabled={isPreparingDownload}
        aria-label="Download recording as WAV"
        title="Download recording (.wav)"
        onClick={() => void downloadRecording()}
      >
        <Download className="size-4" aria-hidden="true" />
      </button>

      <audio
        ref={audioRef}
        muted={isMuted}
        preload="metadata"
        src={audioUrl ?? undefined}
        onLoadedMetadata={(event) => {
          const nextDuration = event.currentTarget.duration
          if (Number.isFinite(nextDuration)) {
            setDuration(Math.max(recording.durationSeconds, nextDuration))
          }
        }}
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onTimeUpdate={(event) => {
          const audio = event.currentTarget
          setCurrentTime(audio.currentTime)
          if (!duration && Number.isFinite(audio.duration)) {
            setDuration(audio.duration)
          }
        }}
      />
    </div>
  )
}

export function CompletionPage() {
  const { isMuted, toggleSound } = useSound()
  const location = useLocation()
  const { categoryId, topicIndex: topicIndexParam } = useParams()
  const category = getCategory(categoryId)
  const topicBank = getTopicBank(categoryId)
  const topicIndex = parseTopicIndex(topicIndexParam)
  const locationState = location.state as CompletionLocationState | null
  const recording =
    locationState?.recording?.blob instanceof Blob
      ? locationState.recording
      : null

  if (
    !category ||
    !topicBank ||
    topicIndex === null ||
    topicIndex >= topicBank.topics.length
  ) {
    return <Navigate to="/flow" replace />
  }

  const nextTopicIndex = (topicIndex + 1) % topicBank.topics.length
  const sessionPath = `/flow/${category.id}/topics/${topicIndex}/session`
  const topicSlug =
    topicBank.topics[topicIndex]
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48) || 'topic'
  const downloadName = `yap60-${category.id}-${topicSlug}`

  return (
    <ScreenFrame
      className="flex flex-col overflow-x-hidden lg:h-svh lg:min-h-[760px] lg:overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #63D6D6 0%, #87F2ED 58%, #74E8E2 100%)',
      }}
      aria-labelledby="completion-title"
    >
      <header className="flex items-center justify-between px-6 pt-5 lg:px-[38px] lg:pt-[22px]">
        <div className="flex items-center gap-3">
          <BackButton fallbackTo={sessionPath} />
          <Wordmark className="text-[30px] lg:text-[34px]" italic />
        </div>
        <SoundToggle compactOnMobile transparent />
      </header>

      <section className="mt-14 grid flex-1 gap-12 px-6 pb-10 lg:mt-[64px] lg:min-h-0 lg:grid-cols-[minmax(0,582px)_446px] lg:justify-between lg:gap-[76px] lg:px-[47px] lg:pb-[107px]">
        <div className="flex min-w-0 flex-col">
          <p className="font-mono text-[15px] leading-none uppercase">Time.</p>
          <h1
            className="mt-9 text-[clamp(76px,10vw,112px)] leading-[0.82] font-extrabold tracking-[-0.055em]"
            id="completion-title"
          >
            Faaaah!
          </h1>

          <p className="mt-[70px] max-w-[560px] text-[clamp(22px,2.35vw,28px)] leading-[1.3]">
            You did the hard part: you started, stayed with it, and finished.
          </p>

          <div className="mt-16 grid grid-cols-1 gap-[18px] sm:grid-cols-3 lg:mt-auto">
            {stats.map((stat) => (
              <div
                className="flex min-h-[132px] flex-col justify-between rounded-[2px] border-2 border-yap-ink bg-yap-cream p-[24px_15px]"
                key={stat.label}
              >
                <strong className="text-[52px] leading-none font-extrabold tracking-[-0.05em]">
                  {stat.value}
                </strong>
                <span className="font-mono text-[14px] leading-none uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <aside className="flex min-h-[522px] flex-col rounded-[2px] border-2 border-yap-ink bg-yap-cream p-[29px]">
          <div className="grid h-20">
            <div
              className="col-start-1 row-start-1 translate-x-[6px] translate-y-[7px] rounded-[2px] bg-yap-ink"
              aria-hidden="true"
            />
            <Link
              className="relative col-start-1 row-start-1 flex h-20 items-center justify-between rounded-[2px] border-2 border-yap-ink bg-yap-lime px-5 text-[27px] font-bold transition-transform duration-150 ease-out hover:-translate-x-1 hover:-translate-y-1 focus-visible:-translate-x-1 focus-visible:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple active:translate-x-0 active:translate-y-0 motion-reduce:transition-none"
              to={`/flow/${category.id}/topics/${nextTopicIndex}/reveal`}
              replace
            >
              <span>New topic</span>
              <ArrowRight className="size-8" strokeWidth={1.7} aria-hidden="true" />
            </Link>
          </div>

          <Link
            className="mt-8 flex h-[52px] items-center rounded-[3px] border-2 border-yap-ink px-5 text-lg font-bold transition-colors hover:bg-yap-cyan focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none"
            to={sessionPath}
            replace
          >
            Try again
          </Link>

          <div className="mt-5">
            <p className="mb-2 font-mono text-xs uppercase text-yap-purple">
              Your recording
            </p>
            <RecordingPlayback
              recording={recording}
              isMuted={isMuted}
              downloadName={downloadName}
            />
          </div>

          <div className="mt-5 border-t-2 border-yap-ink pt-5">
            <p className="font-mono text-sm uppercase text-yap-purple">
              Momentum unlocked
            </p>
            <p className="mt-7 max-w-[330px] text-xl leading-[1.25] font-bold">
              Keep the streak going with one more.
            </p>
          </div>

          <button
            className="mt-auto flex h-[50px] cursor-pointer items-center gap-3 rounded-[3px] border-2 border-yap-ink px-5 text-base font-bold transition-colors hover:bg-yap-cyan focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none"
            type="button"
            aria-pressed={isMuted}
            onClick={toggleSound}
          >
            {isMuted ? (
              <VolumeX className="size-5" aria-hidden="true" />
            ) : (
              <Volume2 className="size-5" aria-hidden="true" />
            )}
            {isMuted ? 'Sound off' : 'Sound on'}
          </button>
        </aside>
      </section>
    </ScreenFrame>
  )
}
