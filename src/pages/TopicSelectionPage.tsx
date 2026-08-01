import { Navigate, useParams } from 'react-router'
import { ScreenFrame } from '../components/layout/ScreenFrame'
import { TopicCarousel } from '../components/topic/TopicCarousel'
import { BackButton } from '../components/ui/BackButton'
import { SoundToggle } from '../components/ui/SoundToggle'
import { Wordmark } from '../components/ui/Wordmark'
import { getCategory } from '../data/categories'
import { getTopicBank } from '../data/topicBanks'

export function TopicSelectionPage() {
  const { categoryId } = useParams()
  const topicBank = getTopicBank(categoryId)
  const category = getCategory(categoryId)

  if (!topicBank || !category) {
    return <Navigate to="/flow" replace />
  }

  return (
    <ScreenFrame
      className="h-svh min-h-0 overflow-hidden lg:min-h-[760px]"
      aria-labelledby="topic-selection-title"
    >
      <header className="flex items-start justify-between px-6 pt-5 lg:px-[39px] lg:pt-[21px]">
        <div className="flex items-start gap-3">
          <BackButton fallbackTo="/flow" />
          <Wordmark
            className="mt-1 text-[30px] lg:-ml-0.5 lg:text-[34px]"
            italic
          />
        </div>
        <SoundToggle compactOnMobile />
      </header>

      <section className="mt-[clamp(18px,4dvh,34px)] flex min-h-0 flex-1 flex-col px-6 pb-[clamp(14px,3dvh,26px)] [@media(max-width:639px)_and_(max-height:640px)]:mt-3 [@media(max-width:639px)_and_(max-height:640px)]:pb-3 lg:mt-[52px] lg:px-[46px] lg:pb-[61px]">
        <div className="grid items-start gap-[clamp(10px,2dvh,16px)] lg:grid-cols-[556px_minmax(0,1fr)] lg:gap-[98px]">
          <div>
            <p className="font-mono text-sm leading-[17px] font-normal uppercase lg:text-[15px]">
              {topicBank.eyebrow}
            </p>
            <h1
              className="mt-[clamp(8px,1.5dvh,12px)] max-w-[620px] text-[clamp(36px,10.8vw,48px)] leading-[0.9] font-extrabold tracking-[-0.04em] [@media(max-width:639px)_and_(max-height:640px)]:text-[32px] lg:mt-[29px] lg:text-[72px] lg:leading-[64px]"
              id="topic-selection-title"
            >
              {topicBank.title}
            </h1>
          </div>

          <p className="max-w-[440px] text-base leading-[22px] [@media(max-width:639px)_and_(max-height:640px)]:text-sm [@media(max-width:639px)_and_(max-height:640px)]:leading-[18px] lg:mt-[79px] lg:text-[22px] lg:leading-[27px]">
            {topicBank.description}
          </p>
        </div>

        <div className="mt-auto min-h-0 pt-[clamp(10px,2.5dvh,22px)] [@media(max-width:639px)_and_(max-height:640px)]:pt-2 lg:pt-0">
          <TopicCarousel
            topics={topicBank.topics}
            categoryId={category.id}
            categoryName={topicBank.eyebrow}
            accentColorClass={category.colorClass}
          />
        </div>
      </section>
    </ScreenFrame>
  )
}
