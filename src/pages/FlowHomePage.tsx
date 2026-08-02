import { Shuffle } from 'lucide-react'
import { useNavigate } from 'react-router'
import { ScreenFrame } from '../components/layout/ScreenFrame'
import { BackButton } from '../components/ui/BackButton'
import { CategoryCard } from '../components/ui/CategoryCard'
import { SoundToggle } from '../components/ui/SoundToggle'
import { Wordmark } from '../components/ui/Wordmark'
import { categories } from '../data/categories'
import { getRandomTopicSelection } from '../data/topicBanks'

export function FlowHomePage() {
  const navigate = useNavigate()

  const chooseRandomTopic = () => {
    const { categoryId, topicIndex } = getRandomTopicSelection()

    navigate(`/flow/${categoryId}/topics/${topicIndex}/reveal`)
  }

  return (
    <ScreenFrame
      className="h-svh min-h-0 overflow-hidden lg:min-h-[760px]"
      aria-labelledby="flow-home-title"
    >
      <header className="flex items-center justify-between pt-[15px] pr-[19px] pl-[22px] lg:px-[39px] lg:pt-[21px]">
        <div className="flex items-center gap-0 lg:gap-3">
          <BackButton className="hidden lg:flex" fallbackTo="/" />
          <Wordmark
            className="text-[25px] lg:-ml-0.5 lg:text-[34px]"
            italic
          />
        </div>
        <SoundToggle compactOnMobile />
      </header>

      <section className="mt-[clamp(36px,7.58dvh,64px)] flex min-h-0 flex-1 flex-col px-[21px] pb-[clamp(24px,11.26dvh,95px)] lg:mt-[53px] lg:px-0 lg:pb-[61px]">
        <div className="lg:px-[46px]">
          <p className="font-mono text-xs leading-[17px] font-normal uppercase lg:hidden">
            No overthinking.
          </p>
          <p className="hidden font-mono text-sm leading-[17px] font-normal uppercase lg:block lg:text-[15px]">
            One topic. One minute. No overthinking.
          </p>

          <h1
            className="mt-[6px] text-[52px] leading-none font-extrabold lg:mt-[30px] lg:max-w-[540px] lg:text-[72px] lg:leading-[64px]"
            id="flow-home-title"
          >
            <span className="lg:hidden">Pick a lane.</span>
            <span className="hidden lg:inline">
              What will you
              <br />
              yap about?
            </span>
          </h1>

          <p className="mt-[45px] max-w-[330px] text-lg leading-[26px] lg:hidden">
            We’ll give you a topic and 15 seconds to get ready.
          </p>
          <p className="hidden max-w-[560px] text-[19px] leading-[1.35] lg:mt-[84px] lg:block lg:text-[20px] lg:leading-7">
            Pick a lane. We’ll give you a prompt and 15 seconds to get ready.
          </p>
        </div>

        <div className="mt-auto flex flex-col gap-[clamp(12px,2.6dvh,22px)] lg:px-[46px] lg:pr-[55px]">
          <div className="flex justify-stretch lg:justify-end">
            <button
              className="flex h-12 w-full cursor-pointer items-center justify-between rounded-[2px] border-2 border-yap-ink bg-yap-ink px-4 text-left text-base leading-none font-bold text-yap-cream transition-colors hover:bg-yap-purple focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none sm:max-w-[320px] lg:h-[54px] lg:px-5 lg:text-[17px]"
              type="button"
              onClick={chooseRandomTopic}
            >
              <span>Choose random</span>
              <Shuffle className="size-5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-[clamp(10px,2.13dvh,18px)] sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-[22px]">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>
    </ScreenFrame>
  )
}
