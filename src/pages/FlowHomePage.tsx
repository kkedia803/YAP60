import { ScreenFrame } from '../components/layout/ScreenFrame'
import { BackButton } from '../components/ui/BackButton'
import { CategoryCard } from '../components/ui/CategoryCard'
import { SoundToggle } from '../components/ui/SoundToggle'
import { Wordmark } from '../components/ui/Wordmark'
import { categories } from '../data/categories'

export function FlowHomePage() {
  return (
    <ScreenFrame
      className="flex flex-col overflow-x-hidden lg:h-svh lg:min-h-[760px] lg:overflow-hidden"
      aria-labelledby="flow-home-title"
    >
      <header className="flex items-start justify-between px-6 pt-5 lg:px-[39px] lg:pt-[21px]">
        <div className="flex items-start gap-3">
          <BackButton fallbackTo="/" />
          <Wordmark
            className="mt-1 text-[30px] lg:-ml-0.5 lg:text-[34px]"
            italic
          />
        </div>
        <SoundToggle />
      </header>

      <section className="mt-[53px] flex flex-1 flex-col px-6 pb-10 lg:min-h-0 lg:px-0 lg:pb-[61px]">
        <div className="lg:px-[46px]">
          <p className="font-mono text-sm leading-[17px] font-normal uppercase lg:text-[15px]">
            One topic. One minute. No overthinking.
          </p>

          <h1
            className="mt-[30px] max-w-[520px] text-[clamp(52px,15vw,72px)] leading-[0.9] font-extrabold lg:max-w-[540px] lg:text-[72px] lg:leading-[64px]"
            id="flow-home-title"
          >
            What will you
            <br />
            yap about?
          </h1>

          <p className="mt-[54px] max-w-[560px] text-[19px] leading-[1.35] lg:mt-[84px] lg:text-[20px] lg:leading-7">
            Pick a lane. We’ll give you a prompt and 15 seconds to get ready.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-auto lg:grid-cols-4 lg:gap-[22px] lg:pr-[55px] lg:pl-[46px]">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>
    </ScreenFrame>
  )
}
