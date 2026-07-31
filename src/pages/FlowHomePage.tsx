import { ScreenFrame } from '../components/layout/ScreenFrame'
import { CategoryCard } from '../components/ui/CategoryCard'
import { SoundToggle } from '../components/ui/SoundToggle'
import { Wordmark } from '../components/ui/Wordmark'
import { categories } from '../data/categories'

export function FlowHomePage() {
  return (
    <ScreenFrame
      className="flex flex-col overflow-x-hidden min-[900px]:h-svh min-[900px]:min-h-[760px] min-[900px]:overflow-hidden"
      aria-labelledby="flow-home-title"
    >
      <header className="flex items-start justify-between px-6 pt-5 min-[900px]:px-[39px] min-[900px]:pt-[21px]">
        <Wordmark
          className="mt-1 text-[30px] min-[900px]:-ml-0.5 min-[900px]:text-[34px]"
          italic
        />
        <SoundToggle />
      </header>

      <section className="mt-[53px] flex flex-1 flex-col px-6 pb-10 min-[900px]:min-h-0 min-[900px]:px-0 min-[900px]:pb-[61px]">
        <div className="min-[900px]:px-[46px]">
          <p className="font-mono text-sm leading-[17px] font-normal uppercase min-[900px]:text-[15px]">
            One topic. One minute. No overthinking.
          </p>

          <h1
            className="mt-[30px] max-w-[520px] text-[clamp(52px,15vw,72px)] leading-[0.9] font-extrabold min-[900px]:max-w-[540px] min-[900px]:text-[72px] min-[900px]:leading-[64px]"
            id="flow-home-title"
          >
            What will you
            <br />
            yap about?
          </h1>

          <p className="mt-[54px] max-w-[560px] text-[19px] leading-[1.35] min-[900px]:mt-[84px] min-[900px]:text-[20px] min-[900px]:leading-7">
            Pick a lane. We’ll give you a prompt and 15 seconds to get ready.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 min-[620px]:grid-cols-2 min-[900px]:mt-auto min-[900px]:grid-cols-4 min-[900px]:gap-[22px] min-[900px]:pr-[55px] min-[900px]:pl-[46px]">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>
    </ScreenFrame>
  )
}
