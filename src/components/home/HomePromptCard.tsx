import { AudioWaveform, Circle } from 'lucide-react'
import { TimerDigits } from './TimerDigits'

export function HomePromptCard() {
  return (
    <div className="home-prompt-shell relative min-h-[500px] min-w-0 pb-5 pr-5 min-[700px]:min-h-[560px] min-[1200px]:min-h-[614px]" aria-label="Example YAP60 prompt">
      <div className="home-prompt-layer absolute inset-x-5 top-5 bottom-0 rounded-[15px] border-2 border-yap-ink bg-yap-cyan shadow-[9px_10px_0_#141416]" aria-hidden="true" />

      <article className="home-prompt-card relative z-10 flex min-h-[500px] flex-col rounded-[15px] border-2 border-yap-ink bg-yap-cyan px-6 pt-8 pb-7 min-[700px]:min-h-[560px] min-[700px]:px-8 min-[1200px]:min-h-[594px] min-[1200px]:px-[30px] min-[1200px]:pt-[34px]">
        <p className="home-category-pill inline-flex min-h-[44px] w-fit items-center bg-yap-ink px-5 font-mono text-[16px] leading-none text-yap-cyan uppercase min-[700px]:text-[19px] min-[1200px]:text-[22px]">
          Internet &amp; Social Life
        </p>

        <h2 className="home-prompt-title mt-7 max-w-[620px] text-[clamp(40px,9vw,60px)] leading-[0.98] font-extrabold tracking-[-0.045em] min-[900px]:text-[clamp(42px,4.2vw,64px)] min-[1200px]:mt-[29px] min-[1200px]:text-[64px] min-[1200px]:leading-[1.08]">
          Would your life be better without notifications?
        </h2>

        <div className="home-prompt-timers mt-10 grid items-center gap-6 min-[1200px]:mt-[42px] min-[1200px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className="flex items-center gap-3 min-[1200px]:gap-4">
            <span className="flex flex-col items-center gap-2 font-mono text-[12px] leading-none text-yap-purple uppercase min-[1200px]:text-[14px]">
              <Circle className="size-4 fill-current" strokeWidth={0} aria-hidden="true" />
              <span className="whitespace-nowrap">Get ready</span>
            </span>
            <TimerDigits value={15} />
            <p className="font-mono text-[15px] leading-[1.05] font-bold uppercase min-[1200px]:text-[18px]">
              Sec
              <br />
              Think
            </p>
          </div>

          <div className="hidden h-[106px] border-l-2 border-dotted border-yap-ink min-[1200px]:block" aria-hidden="true" />

          <div className="flex items-center gap-3 min-[1200px]:justify-end min-[1200px]:gap-4">
            <TimerDigits value={60} />
            <p className="font-mono text-[15px] leading-[1.05] font-bold uppercase min-[1200px]:text-[18px]">
              Sec
              <br />
              Speak
            </p>
            <span className="flex flex-col items-center gap-2 font-mono text-[12px] leading-none text-yap-pink uppercase min-[1200px]:text-[14px]">
              <Circle className="size-4 fill-current" strokeWidth={0} aria-hidden="true" />
              <span className="whitespace-nowrap">On air</span>
            </span>
          </div>
        </div>

        <AudioWaveform className="home-waveform mx-auto mt-auto h-[70px] w-[72%] min-w-[250px]" strokeWidth={1.8} aria-label="Audio waveform" />
      </article>
    </div>
  )
}
