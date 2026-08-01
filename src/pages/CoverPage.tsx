import { useState } from 'react'
import { ArrowRight, Settings } from 'lucide-react'
import { Link } from 'react-router'
import { HomePromptCard } from '../components/home/HomePromptCard'
import { HowItWorks } from '../components/home/HowItWorks'
import { ScreenFrame } from '../components/layout/ScreenFrame'
import { SoundToggle } from '../components/ui/SoundToggle'
import { Wordmark } from '../components/ui/Wordmark'

export function CoverPage() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  return (
    <ScreenFrame
      className="home-screen relative overflow-x-hidden bg-yap-cream px-5 pt-5 pb-10 md:px-8 md:pt-6 xl:h-svh xl:overflow-hidden xl:px-[42px] xl:pt-[26px] xl:pb-[34px]"
      aria-labelledby="home-title"
    >
      <header className="flex items-center justify-between">
        <Wordmark
          className="text-[38px] md:text-[48px] xl:text-[54px]"
          italic
        />

        <div className="relative">
          <button
            className="flex size-[52px] cursor-pointer items-center justify-center border-2 border-yap-ink bg-yap-cream transition-colors hover:bg-yap-cyan focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none xl:size-[58px]"
            type="button"
            aria-expanded={isSettingsOpen}
            aria-controls="home-settings-panel"
            aria-label={isSettingsOpen ? 'Close settings' : 'Open settings'}
            onClick={() => setIsSettingsOpen((current) => !current)}
          >
            <Settings className="size-7 xl:size-8" strokeWidth={1.8} aria-hidden="true" />
          </button>

          {isSettingsOpen && (
            <div
              className="absolute top-[calc(100%+10px)] right-0 z-20 w-[238px] border-2 border-yap-ink bg-yap-cream p-2 shadow-[5px_5px_0_#141416]"
              id="home-settings-panel"
            >
              <SoundToggle />
            </div>
          )}
        </div>
      </header>

      <section className="home-hero mt-16 grid items-start gap-14 lg:grid-cols-[minmax(0,0.94fr)_minmax(500px,1.06fr)] lg:gap-8 xl:mt-[45px] xl:grid-cols-[minmax(0,0.98fr)_minmax(0,1.02fr)] xl:gap-[40px]" aria-label="YAP60 introduction">
        <div className="home-hero-copy min-w-0 xl:pt-[18px]">
          <p className="home-kicker inline-flex h-[45px] items-center bg-yap-ink px-5 font-mono text-[16px] leading-none text-yap-cyan uppercase md:text-[20px] xl:text-[23px]">
            Speak for one minute
          </p>

          <h1
            className="home-headline mt-8 max-w-[700px] text-[clamp(49px,14vw,72px)] leading-[1.02] font-extrabold tracking-[-0.045em] lg:text-[clamp(54px,5.25vw,80px)] xl:mt-[30px] xl:text-[80px] xl:leading-[1.08]"
            id="home-title"
          >
            One random topic.
            <br />
            One minute.
            <br />
            Just keep talking.
          </h1>

          <p className="home-description mt-7 max-w-[600px] text-[19px] leading-[1.45] md:text-[22px] xl:mt-[24px] xl:text-[23px] xl:leading-[1.48]">
            Get a topic, take 15 seconds to think and speak for one full minute.
            No account, no scoring and no pressure.
          </p>

          <Link
            className="home-cta mt-8 flex h-[76px] w-full max-w-[470px] items-center justify-between rounded-[3px] border-2 border-yap-ink bg-yap-lime px-6 text-[30px] leading-none font-bold shadow-[8px_9px_0_#141416] transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-yap-cyan hover:shadow-[11px_12px_0_#141416] focus-visible:outline-3 focus-visible:outline-offset-[7px] focus-visible:outline-yap-purple active:translate-x-2 active:translate-y-2 active:shadow-none motion-reduce:transition-none md:h-[92px] md:text-[40px] xl:mt-[30px] xl:h-[100px] xl:px-8 xl:text-[44px]"
            to="/flow"
          >
            <span>Start yapping</span>
            <ArrowRight className="size-9 shrink-0 md:size-11" strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>

        <HomePromptCard />
      </section>

      <HowItWorks />
    </ScreenFrame>
  )
}
