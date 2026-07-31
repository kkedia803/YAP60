import { Link } from 'react-router'
import { ScreenFrame } from '../components/layout/ScreenFrame'
import { Wordmark } from '../components/ui/Wordmark'

const cover = {
  kicker: 'YAP60 / PRODUCT DESIGN / DIRECTION 01',
  title: (
    <>
      Speak before
      <br />
      you overthink.
    </>
  ),
  subtitle:
    'A fast, friendly speaking game built around one clear ritual: 15 seconds to prepare, 60 seconds to speak.',
  category: 'WEIRD & IMAGINATIVE',
  meta: ['DESKTOP 1440', 'MOBILE 390', 'PREP 15 SEC', 'SPEAK 60 SEC'],
}

export function CoverPage() {
  return (
    <ScreenFrame
      className="overflow-x-hidden min-[761px]:grid min-[761px]:h-svh min-[761px]:min-h-[720px] min-[761px]:grid-cols-[63.194444%_36.805556%] min-[761px]:overflow-hidden"
      aria-labelledby="cover-title"
    >
      <section
        className="flex min-h-[680px] min-w-0 flex-col bg-yap-cyan px-6 pt-[34px] pb-[42px] min-[761px]:grid min-[761px]:h-full min-[761px]:min-h-0 min-[761px]:grid-rows-[auto_minmax(0,88fr)_auto_minmax(0,176fr)_auto_minmax(0,102fr)_auto] min-[761px]:px-[7.49%] min-[761px]:pt-[76px] min-[761px]:pb-[92px]"
        aria-label="YAP60 introduction"
      >
        <p className="m-0 w-full overflow-hidden whitespace-nowrap font-mono text-xs leading-none font-normal min-[761px]:row-start-1 min-[761px]:overflow-visible min-[761px]:text-[clamp(14px,1.25vw,18px)]">
          {cover.kicker}
        </p>

        <h1
          className="mt-[76px] -ml-0.5 w-auto text-[clamp(49px,15vw,61px)] leading-[0.88] font-extrabold min-[761px]:row-start-3 min-[761px]:mt-0 min-[761px]:-ml-1 min-[761px]:w-[calc(100%+18px)] min-[761px]:max-w-[790px] min-[761px]:text-[clamp(72px,7.5vw,108px)] min-[761px]:leading-[0.87037]"
          id="cover-title"
        >
          {cover.title}
        </h1>

        <p className="mt-[72px] w-auto max-w-[330px] text-lg leading-[1.35] min-[761px]:row-start-5 min-[761px]:mt-0 min-[761px]:w-full min-[761px]:max-w-[700px] min-[761px]:text-[clamp(19px,1.666667vw,24px)] min-[761px]:leading-[1.333333]">
          {cover.subtitle}
        </p>

        <Link
          className="mt-auto flex h-[70px] w-full shrink-0 items-center rounded-sm border-2 border-yap-ink bg-yap-lime px-5 text-left text-[22px] leading-none font-bold uppercase shadow-[5px_5px_0_#141416] transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_#141416] focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-yap-purple active:translate-x-1.5 active:translate-y-1.5 active:shadow-none motion-reduce:transition-none min-[761px]:row-start-7 min-[761px]:mt-0 min-[761px]:h-[92px] min-[761px]:max-w-[640px] min-[761px]:px-6 min-[761px]:text-[28px] min-[761px]:shadow-[6px_6px_0_#141416]"
          to="/flow"
        >
          View the flow
        </Link>
      </section>

      <aside
        className="flex min-h-[570px] min-w-0 flex-col px-6 pt-11 pb-[54px] min-[761px]:grid min-[761px]:h-full min-[761px]:min-h-0 min-[761px]:grid-rows-[auto_minmax(0,92fr)_auto_minmax(0,52fr)_auto_minmax(0,68fr)_auto_minmax(0,46fr)_auto] min-[761px]:px-[16.98%] min-[761px]:pt-[90px] min-[761px]:pb-[222px]"
        aria-label="Product details"
      >
        <Wordmark className="m-0 w-auto text-[50px] min-[761px]:row-start-1 min-[761px]:ml-[10px] min-[761px]:w-full min-[761px]:text-[clamp(44px,3.75vw,54px)]" />

        <div className="mt-14 grid h-[52px] w-full shrink-0 grid-cols-[minmax(0,1fr)_52px] items-center border-2 border-yap-ink bg-yap-ink font-mono text-[17px] leading-none text-yap-cyan min-[761px]:row-start-3 min-[761px]:mt-0 min-[761px]:max-w-[330px]">
          <span className="min-w-0 whitespace-nowrap pl-4">
            {cover.category}
          </span>
          <img
            className="-my-0.5 -mr-0.5 block size-[52px] max-w-none"
            src="/brand-mark.svg"
            alt=""
            width="52"
            height="52"
          />
        </div>

        <ul
          className="mt-12 w-auto list-none p-0 font-mono text-xl leading-[1.590909] min-[761px]:row-start-5 min-[761px]:mt-0 min-[761px]:w-full min-[761px]:max-w-[330px] min-[761px]:text-[22px]"
          aria-label="Product specifications"
        >
          {cover.meta.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div
          className="mt-[42px] h-0.5 w-full shrink-0 bg-yap-ink min-[761px]:row-start-7 min-[761px]:mt-0 min-[761px]:max-w-[330px]"
          aria-hidden="true"
        />

        <p className="mt-[38px] w-auto text-[40px] leading-[0.928571] font-extrabold uppercase min-[761px]:row-start-9 min-[761px]:mt-0 min-[761px]:w-full min-[761px]:max-w-[330px] min-[761px]:text-[42px]">
          One take.
          <br />
          Just you.
        </p>
      </aside>
    </ScreenFrame>
  )
}
