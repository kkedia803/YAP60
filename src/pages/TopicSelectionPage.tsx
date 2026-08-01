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
      className="flex flex-col overflow-x-hidden lg:h-svh lg:min-h-[760px] lg:overflow-hidden"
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
        <SoundToggle />
      </header>

      <section className="mt-[52px] flex flex-1 flex-col px-6 pb-10 lg:min-h-0 lg:px-[46px] lg:pb-[61px]">
        <div className="grid items-start gap-8 lg:grid-cols-[556px_minmax(0,1fr)] lg:gap-[98px]">
          <div>
            <p className="font-mono text-sm leading-[17px] font-normal uppercase lg:text-[15px]">
              {topicBank.eyebrow}
            </p>
            <h1
              className="mt-[29px] max-w-[620px] text-[clamp(50px,14vw,72px)] leading-[0.89] font-extrabold tracking-[-0.04em] lg:text-[72px] lg:leading-[64px]"
              id="topic-selection-title"
            >
              {topicBank.title}
            </h1>
          </div>

          <p className="max-w-[440px] text-[20px] leading-[1.32] lg:mt-[79px] lg:text-[22px] lg:leading-[27px]">
            {topicBank.description}
          </p>
        </div>

        <div className="mt-16 lg:mt-auto">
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
