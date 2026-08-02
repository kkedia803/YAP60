import { useCallback, useState, type CSSProperties } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { ScreenFrame } from '../components/layout/ScreenFrame'
import { VoiceRecorder } from '../components/session/VoiceRecorder'
import { BackButton } from '../components/ui/BackButton'
import { SoundToggle } from '../components/ui/SoundToggle'
import { Wordmark } from '../components/ui/Wordmark'
import { getCategory } from '../data/categories'
import { getTopicBank } from '../data/topicBanks'
import { playAudioCue, useLoopingSound } from '../hooks/useAudioCue'
import { useSound } from '../hooks/useSound'
import { useTimestampCountdown } from '../hooks/useTimestampCountdown'
import type { VoiceRecording } from '../types/voiceRecording'

const PREP_DURATION_SECONDS = 15
const SPEAKING_DURATION_SECONDS = 60
const SESSION_DURATION_SECONDS =
  PREP_DURATION_SECONDS + SPEAKING_DURATION_SECONDS
const CLOCK_WARNING_SECONDS = 5
const FAAH_SOUND_SRC = '/sounds/fahhh_KcgAXfs.mp3'
const COUNTDOWN_START_HUE = 142
const COUNTDOWN_END_HUE = 2
const COUNTDOWN_START_LIGHTNESS = 23
const COUNTDOWN_END_LIGHTNESS = 42

type SessionPhase = 'prep' | 'speaking' | 'complete'

function parseTopicIndex(value: string | undefined) {
  if (!value || !/^\d+$/.test(value)) {
    return null
  }

  return Number(value)
}

function getSpeakingCountdownColor(secondsRemaining: number) {
  const elapsedRatio =
    (SPEAKING_DURATION_SECONDS - secondsRemaining) / SPEAKING_DURATION_SECONDS
  const progress = Math.min(1, Math.max(0, elapsedRatio))
  const hue =
    COUNTDOWN_START_HUE -
    (COUNTDOWN_START_HUE - COUNTDOWN_END_HUE) * progress
  const lightness =
    COUNTDOWN_START_LIGHTNESS +
    (COUNTDOWN_END_LIGHTNESS - COUNTDOWN_START_LIGHTNESS) * progress

  return `hsl(${hue} 92% ${lightness}%)`
}

export function SessionPage() {
  const [sessionId, setSessionId] = useState(0)
  const navigate = useNavigate()
  const { isMuted } = useSound()
  const { categoryId, topicIndex: topicIndexParam } = useParams()
  const category = getCategory(categoryId)
  const topicBank = getTopicBank(categoryId)
  const topicIndex = parseTopicIndex(topicIndexParam)
  const {
    secondsRemaining: sessionSecondsRemaining,
    status,
    pause,
    resume,
    restart,
  } = useTimestampCountdown(SESSION_DURATION_SECONDS)
  const phase: SessionPhase =
    sessionSecondsRemaining > SPEAKING_DURATION_SECONDS
      ? 'prep'
      : sessionSecondsRemaining > 0
        ? 'speaking'
        : 'complete'
  const secondsRemaining =
    phase === 'prep'
      ? sessionSecondsRemaining - SPEAKING_DURATION_SECONDS
      : sessionSecondsRemaining
  const countdownStyle: CSSProperties | undefined =
    phase === 'speaking'
      ? {
          color: getSpeakingCountdownColor(secondsRemaining),
        }
      : undefined

  useLoopingSound({
    enabled:
      !isMuted &&
      status === 'running' &&
      phase !== 'complete' &&
      secondsRemaining > 0 &&
      secondsRemaining <= CLOCK_WARNING_SECONDS,
    src: '/sounds/clock-ticking.ogg',
    volume: 0.32,
  })

  const completeSession = useCallback(
    (recording: VoiceRecording | null) => {
      if (!categoryId || topicIndex === null) {
        return
      }

      if (!isMuted) {
        playAudioCue(FAAH_SOUND_SRC, 0.85)
      }

      navigate(
        `/flow/${categoryId}/topics/${topicIndex}/completion`,
        {
          replace: true,
          state: { recording },
        },
      )
    },
    [categoryId, isMuted, navigate, topicIndex],
  )

  if (
    !category ||
    !topicBank ||
    topicIndex === null ||
    topicIndex >= topicBank.topics.length
  ) {
    return <Navigate to="/flow" replace />
  }

  const topic = topicBank.topics[topicIndex]
  const phaseLabel =
    phase === 'prep'
      ? 'Prep'
      : phase === 'speaking'
        ? 'Speaking'
        : 'Complete'
  const statusMessage =
    phase === 'complete'
      ? 'Done. Nice work.'
      : status === 'paused'
        ? `${phaseLabel} paused.`
        : phase === 'speaking'
          ? 'Keep talking. Fill the minute.'
          : 'Think fast. Keep it simple.'

  const restartSession = () => {
    setSessionId((currentId) => currentId + 1)
    restart()
  }

  return (
    <ScreenFrame
      className="h-svh min-h-0 overflow-hidden"
      style={{ backgroundColor: category.colorHex }}
      aria-labelledby="session-title"
    >
      <header className="flex items-center justify-between px-6 pt-5 md:px-[39px] md:pt-[21px]">
        <div className="flex items-center gap-3">
          <BackButton
            fallbackTo={`/flow/${category.id}/topics/${topicIndex}/reveal`}
          />
          <Wordmark
            className="text-[30px] md:-ml-0.5 md:text-[34px]"
            italic
          />
        </div>
        <SoundToggle compactOnMobile transparent />
      </header>

      <section className="flex min-h-0 flex-1 flex-col px-6 pt-[clamp(18px,3.6dvh,30px)] pb-[clamp(14px,3dvh,24px)] md:px-[49px] md:pt-[54px] md:pb-[48px]">
        <p className="font-mono text-sm leading-none uppercase">
          {phaseLabel} · {topicBank.eyebrow}
        </p>
        <h1
          className="mt-[clamp(8px,1.8dvh,15px)] max-w-[960px] text-[clamp(30px,8.7vw,42px)] leading-[0.94] font-extrabold tracking-[-0.035em] md:mt-7 md:text-[clamp(34px,7vw,58px)] md:leading-[0.98]"
          id="session-title"
        >
          {topic}
        </h1>

        <div className="mt-[clamp(14px,3dvh,25px)] grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] items-center gap-[clamp(12px,4vw,24px)] md:mt-9 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12 lg:gap-16">
          <VoiceRecorder
            phase={phase}
            countdownStatus={status}
            sessionId={sessionId}
            onRecordingComplete={completeSession}
          />

          <div className="flex min-w-0 flex-col items-end">
            <p
              className="w-full text-right text-[clamp(72px,24vw,128px)] leading-[0.75] font-extrabold tracking-[-0.08em] tabular-nums transition-colors duration-500 ease-linear motion-reduce:transition-none md:w-auto md:text-[clamp(140px,38vw,300px)]"
              style={countdownStyle}
              aria-live="polite"
              aria-label={`${secondsRemaining} seconds remaining in ${phaseLabel.toLowerCase()}`}
            >
              {String(secondsRemaining).padStart(2, '0')}
            </p>

            <p className="mt-3 text-right text-sm leading-[18px] font-bold md:mt-8 md:text-xl md:leading-normal" aria-live="polite">
              {statusMessage}
            </p>
          </div>
        </div>

        <div className="mt-[clamp(10px,2dvh,16px)] flex shrink-0 gap-3 md:mt-10 md:flex-wrap">
          {status !== 'complete' && (
            <button
              className="h-11 min-w-0 flex-1 cursor-pointer rounded-[2px] border-2 border-yap-ink bg-yap-cream px-4 text-sm font-bold transition-colors hover:bg-yap-cyan focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none md:h-[50px] md:min-w-[150px] md:flex-none md:px-5 md:text-base"
              type="button"
              onClick={status === 'running' ? pause : resume}
            >
              {status === 'running' ? 'Pause' : 'Resume'}
            </button>
          )}
          <button
            className="h-11 min-w-0 flex-1 cursor-pointer rounded-[2px] border-2 border-yap-ink bg-transparent px-4 text-sm font-bold transition-colors hover:bg-yap-cream focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none md:h-[50px] md:min-w-[150px] md:flex-none md:px-5 md:text-base"
            type="button"
            onClick={restartSession}
          >
            Restart
          </button>
          <Link
            className="hidden h-[50px] min-w-[150px] items-center justify-center rounded-[2px] border-2 border-yap-ink bg-transparent px-5 text-base font-bold transition-colors hover:bg-yap-cream focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none md:flex"
            to={`/flow/${category.id}/topics/${topicIndex}/reveal`}
          >
            Back to prompt
          </Link>
        </div>
      </section>
    </ScreenFrame>
  )
}
