import { ArrowRight, Asterisk } from 'lucide-react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { ScreenFrame } from '../components/layout/ScreenFrame'
import { BackButton } from '../components/ui/BackButton'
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

  const beginSession = () => {
    navigate(`/flow/${category.id}/topics/${topicIndex}/session`)
  }

  return (
    <ScreenFrame
      className="h-svh min-h-0 overflow-hidden lg:min-h-[760px]"
      style={{ backgroundColor: category.colorHex }}
      aria-labelledby="topic-reveal-title"
    >
      <header className="flex items-start justify-between px-6 pt-5 lg:px-[39px] lg:pt-[21px]">
        <div className="flex items-start gap-3">
          <BackButton fallbackTo={`/flow/${category.id}/topics`} />
          <Wordmark
            className="mt-1 text-[30px] lg:-ml-0.5 lg:text-[34px]"
            italic
          />
        </div>
        <SoundToggle compactOnMobile transparent />
      </header>

      <section className="mt-[clamp(18px,4dvh,34px)] flex min-h-0 flex-1 flex-col px-6 pb-[clamp(14px,3dvh,26px)] [@media(max-width:639px)_and_(max-height:640px)]:mt-3 [@media(max-width:639px)_and_(max-height:640px)]:pb-3 lg:mt-[53px] lg:px-[47px] lg:pb-[47px]">
        <div className="flex h-[clamp(36px,5.2dvh,44px)] w-full max-w-[359px] shrink-0 items-center rounded-[2px] bg-yap-ink font-mono text-[13px] leading-none text-yap-cyan uppercase sm:text-[15px] lg:h-11">
          <span className="min-w-0 flex-1 truncate px-[15px]">
            {topicBank.eyebrow}
          </span>
          <span className="flex aspect-square h-full shrink-0 items-center justify-center bg-yap-purple" aria-hidden="true">
            <Asterisk className="size-6 lg:size-7" strokeWidth={1.75} />
          </span>
        </div>

        <h1
          className="mt-[clamp(16px,2.8dvh,24px)] max-w-[1120px] text-[clamp(36px,10.8vw,50px)] leading-[0.9] font-extrabold tracking-[-0.043em] [@media(max-width:639px)_and_(max-height:640px)]:mt-3 [@media(max-width:639px)_and_(max-height:640px)]:text-[32px] [@media(max-width:639px)_and_(max-height:640px)]:leading-[0.9] lg:mt-[39px] lg:text-[80px] lg:leading-[72px]"
          id="topic-reveal-title"
        >
          {topic}
        </h1>

        <div className="mt-auto grid gap-[clamp(10px,2dvh,16px)] pt-[clamp(16px,3dvh,28px)] [@media(max-width:639px)_and_(max-height:640px)]:gap-2 [@media(max-width:639px)_and_(max-height:640px)]:pt-3 lg:grid-cols-[minmax(0,758px)_300px] lg:items-end lg:justify-between lg:gap-[36px] lg:pt-0">
          <div className="order-2 flex min-w-0 flex-col gap-3 [@media(max-width:639px)_and_(max-height:640px)]:gap-2 lg:order-1 lg:gap-7">
            <button
              className="flex h-[clamp(56px,8dvh,68px)] w-full cursor-pointer items-center justify-between rounded-[2px] border-2 border-yap-ink bg-yap-lime px-5 text-left text-[25px] leading-none font-bold shadow-[5px_6px_0_#141416] transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-yap-cream hover:shadow-[8px_9px_0_#141416] focus-visible:outline-3 focus-visible:outline-offset-[6px] focus-visible:outline-yap-purple active:translate-x-[5px] active:translate-y-[6px] active:shadow-none motion-reduce:transition-none [@media(max-width:639px)_and_(max-height:640px)]:h-[52px] [@media(max-width:639px)_and_(max-height:640px)]:text-[22px] lg:h-[84px] lg:px-[21px] lg:text-[34px]"
              type="button"
              onClick={beginSession}
            >
              <span>Begin session</span>
              <ArrowRight className="h-5 w-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <Link
              className="flex h-11 w-full max-w-[359px] items-center rounded-[3px] border-2 border-yap-ink bg-transparent px-5 text-[15px] leading-none font-bold transition-colors hover:bg-yap-cream focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none [@media(max-width:639px)_and_(max-height:640px)]:h-10 lg:h-[50px] lg:text-[17px]"
              to={`/flow/${category.id}/topics/${nextTopicIndex}/reveal`}
              aria-label="Show another topic"
            >
              Give me another topic
            </Link>
          </div>

          <aside className="order-1 hidden h-[204px] w-full shrink-0 border-2 border-yap-ink bg-yap-cream px-5 py-[21px] lg:order-2 lg:block" aria-label="Prompt guidance">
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
