import { Link, Navigate, useParams } from 'react-router'
import { ScreenFrame } from '../components/layout/ScreenFrame'
import { SoundToggle } from '../components/ui/SoundToggle'
import { Wordmark } from '../components/ui/Wordmark'
import { getCategory } from '../data/categories'
import { getTopicBank } from '../data/topicBanks'
import { useTimestampCountdown } from '../hooks/useTimestampCountdown'

function parseTopicIndex(value: string | undefined) {
  if (!value || !/^\d+$/.test(value)) {
    return null
  }

  return Number(value)
}

export function PrepPage() {
  const { categoryId, topicIndex: topicIndexParam } = useParams()
  const category = getCategory(categoryId)
  const topicBank = getTopicBank(categoryId)
  const topicIndex = parseTopicIndex(topicIndexParam)
  const { secondsRemaining, status, pause, resume, restart } =
    useTimestampCountdown(15)

  if (
    !category ||
    !topicBank ||
    topicIndex === null ||
    topicIndex >= topicBank.topics.length
  ) {
    return <Navigate to="/flow" replace />
  }

  const topic = topicBank.topics[topicIndex]

  return (
    <ScreenFrame
      className="flex flex-col overflow-x-hidden min-[760px]:h-svh min-[760px]:min-h-[760px] min-[760px]:overflow-hidden"
      style={{ backgroundColor: '#d8ff55' }}
      aria-labelledby="prep-title"
    >
      <header className="flex items-start justify-between px-6 pt-5 min-[760px]:px-[39px] min-[760px]:pt-[21px]">
        <Wordmark
          className="mt-1 text-[30px] min-[760px]:-ml-0.5 min-[760px]:text-[34px]"
          italic
        />
        <SoundToggle transparent />
      </header>

      <section className="flex flex-1 flex-col px-6 pt-14 pb-10 min-[760px]:min-h-0 min-[760px]:px-[49px] min-[760px]:pt-[54px] min-[760px]:pb-[48px]">
        <p className="font-mono text-sm leading-none uppercase">
          Prep · {topicBank.eyebrow}
        </p>
        <h1
          className="mt-7 max-w-[960px] text-[clamp(34px,7vw,58px)] leading-[0.98] font-extrabold tracking-[-0.035em]"
          id="prep-title"
        >
          {topic}
        </h1>

        <div className="mt-12 flex flex-1 flex-col justify-end min-[760px]:mt-6 min-[760px]:items-end">
          <p
            className="text-[clamp(140px,38vw,300px)] leading-[0.75] font-extrabold tracking-[-0.08em]"
            aria-live="polite"
            aria-label={`${secondsRemaining} seconds remaining`}
          >
            {String(secondsRemaining).padStart(2, '0')}
          </p>

          <p className="mt-8 text-xl font-bold" aria-live="polite">
            {status === 'complete'
              ? 'Time. Start speaking.'
              : status === 'paused'
                ? 'Paused.'
                : 'Think fast. Keep it simple.'}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {status !== 'complete' && (
            <button
              className="h-[50px] min-w-[150px] cursor-pointer rounded-[2px] border-2 border-yap-ink bg-yap-cream px-5 text-base font-bold transition-colors hover:bg-yap-cyan focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none"
              type="button"
              onClick={status === 'running' ? pause : resume}
            >
              {status === 'running' ? 'Pause' : 'Resume'}
            </button>
          )}
          <button
            className="h-[50px] min-w-[150px] cursor-pointer rounded-[2px] border-2 border-yap-ink bg-transparent px-5 text-base font-bold transition-colors hover:bg-yap-cream focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none"
            type="button"
            onClick={restart}
          >
            Restart
          </button>
          <Link
            className="flex h-[50px] min-w-[150px] items-center justify-center rounded-[2px] border-2 border-yap-ink bg-transparent px-5 text-base font-bold transition-colors hover:bg-yap-cream focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none"
            to={`/flow/${category.id}/topics/${topicIndex}/reveal`}
          >
            Back to prompt
          </Link>
        </div>
      </section>
    </ScreenFrame>
  )
}
