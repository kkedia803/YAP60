import { ArrowRight, Asterisk } from 'lucide-react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { ScreenFrame } from '../components/layout/ScreenFrame'
import { SoundToggle } from '../components/ui/SoundToggle'
import { Wordmark } from '../components/ui/Wordmark'
import { getCategory } from '../data/categories'
import { getTopicBank } from '../data/topicBanks'

function parseTopicIndex(value: string | undefined) {
  if (!value || !/^\d+$/.test(value)) {
    return null
  }

  return Number(value)
}

export function TopicRevealPage() {
  const navigate = useNavigate()
  const { categoryId, topicIndex: topicIndexParam } = useParams()
  const category = getCategory(categoryId)
  const topicBank = getTopicBank(categoryId)
  const topicIndex = parseTopicIndex(topicIndexParam)

  if (
    !category ||
    !topicBank ||
    topicIndex === null ||
    topicIndex >= topicBank.topics.length
  ) {
    return <Navigate to="/flow" replace />
  }

  const topic = topicBank.topics[topicIndex]
  const nextTopicIndex = (topicIndex + 1) % topicBank.topics.length

  const beginPrep = () => {
    navigate(`/flow/${category.id}/topics/${topicIndex}/prep`)
  }

  return (
    <ScreenFrame
      className="flex flex-col overflow-x-hidden min-[900px]:h-svh min-[900px]:min-h-[760px] min-[900px]:overflow-hidden"
      style={{ backgroundColor: category.colorHex }}
      aria-labelledby="topic-reveal-title"
    >
      <header className="flex items-start justify-between px-6 pt-5 min-[900px]:px-[39px] min-[900px]:pt-[21px]">
        <Wordmark
          className="mt-1 text-[30px] min-[900px]:-ml-0.5 min-[900px]:text-[34px]"
          italic
        />
        <SoundToggle transparent />
      </header>

      <section className="mt-[52px] flex flex-1 flex-col px-6 pb-10 min-[900px]:mt-[53px] min-[900px]:min-h-0 min-[900px]:px-[47px] min-[900px]:pb-[47px]">
        <div className="flex h-11 w-full max-w-[359px] items-center rounded-[2px] bg-yap-ink font-mono text-[13px] leading-none text-yap-cyan uppercase min-[420px]:text-[15px]">
          <span className="min-w-0 flex-1 truncate px-[15px]">
            {topicBank.eyebrow}
          </span>
          <span className="flex size-[46px] shrink-0 items-center justify-center bg-yap-purple" aria-hidden="true">
            <Asterisk className="size-7" strokeWidth={1.75} />
          </span>
        </div>

        <h1
          className="mt-[39px] max-w-[1080px] text-[clamp(44px,12vw,70px)] leading-[0.92] font-extrabold tracking-[-0.043em] min-[900px]:text-[70px] min-[900px]:leading-[64px]"
          id="topic-reveal-title"
        >
          {topic}
        </h1>

        <div className="mt-16 grid gap-8 min-[900px]:mt-auto min-[900px]:grid-cols-[minmax(0,758px)_300px] min-[900px]:items-end min-[900px]:justify-between min-[900px]:gap-[36px]">
          <div className="order-2 flex min-w-0 flex-col gap-7 min-[900px]:order-1">
            <button
              className="flex h-[76px] w-full cursor-pointer items-center justify-between rounded-[2px] border-2 border-yap-ink bg-yap-lime px-5 text-left text-[29px] leading-none font-bold shadow-[5px_6px_0_#141416] transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-yap-cream hover:shadow-[8px_9px_0_#141416] focus-visible:outline-3 focus-visible:outline-offset-[6px] focus-visible:outline-yap-purple active:translate-x-[5px] active:translate-y-[6px] active:shadow-none motion-reduce:transition-none min-[900px]:h-[84px] min-[900px]:px-[21px] min-[900px]:text-[34px]"
              type="button"
              onClick={beginPrep}
            >
              <span>Begin prep</span>
              <ArrowRight className="h-5 w-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <Link
              className="flex h-[50px] w-full max-w-[359px] items-center rounded-[3px] border-2 border-yap-ink bg-transparent px-5 text-[17px] leading-none font-bold transition-colors hover:bg-yap-cream focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none"
              to={`/flow/${category.id}/topics/${nextTopicIndex}/reveal`}
              aria-label="Show another topic"
            >
              Give me another topic
            </Link>
          </div>

          <aside className="order-1 min-h-[180px] w-full border-2 border-yap-ink bg-yap-cream px-5 py-[21px] min-[900px]:order-2 min-[900px]:h-[204px] min-[900px]:min-h-0" aria-label="Prompt guidance">
            <p className="font-mono text-xs leading-none uppercase">
              Your prompt
            </p>
            <p className="mt-[35px] text-[17px] leading-[23px] font-bold">
              Read it once.
              <br />
              Trust your first thought.
              <br />
              Start before it gets polished.
            </p>
          </aside>
        </div>
      </section>
    </ScreenFrame>
  )
}
