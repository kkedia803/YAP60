import { Navigate, useParams } from 'react-router'
import { ScreenFrame } from '../components/layout/ScreenFrame'
import { TopicCarousel } from '../components/topic/TopicCarousel'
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
      className="flex flex-col overflow-x-hidden min-[900px]:h-svh min-[900px]:min-h-[760px] min-[900px]:overflow-hidden"
      aria-labelledby="topic-selection-title"
    >
      <header className="flex items-start justify-between px-6 pt-5 min-[900px]:px-[39px] min-[900px]:pt-[21px]">
        <Wordmark
          className="mt-1 text-[30px] min-[900px]:-ml-0.5 min-[900px]:text-[34px]"
          italic
        />
        <SoundToggle />
      </header>

      <section className="mt-[52px] flex flex-1 flex-col px-6 pb-10 min-[900px]:min-h-0 min-[900px]:px-[46px] min-[900px]:pb-[61px]">
        <div className="grid items-start gap-8 min-[900px]:grid-cols-[minmax(0,3fr)_minmax(280px,2fr)] min-[900px]:gap-[60px] min-[1000px]:grid-cols-[556px_minmax(0,1fr)] min-[1000px]:gap-[98px]">
          <div>
            <p className="font-mono text-sm leading-[17px] font-normal uppercase min-[900px]:text-[15px]">
              {topicBank.eyebrow}
            </p>
            <h1
              className="mt-[29px] max-w-[620px] text-[clamp(50px,14vw,72px)] leading-[0.89] font-extrabold tracking-[-0.04em] min-[900px]:text-[72px] min-[900px]:leading-[64px]"
              id="topic-selection-title"
            >
              {topicBank.title}
            </h1>
          </div>

          <p className="max-w-[440px] text-[20px] leading-[1.32] min-[900px]:mt-[79px] min-[900px]:text-[22px] min-[900px]:leading-[27px]">
            {topicBank.description}
          </p>
        </div>

        <div className="mt-16 min-[900px]:mt-auto">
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
