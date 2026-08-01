import { AudioWaveform, MessageCircleMore } from 'lucide-react'
import { TimerDigits } from './TimerDigits'

const steps = [
  {
    number: '01',
    label: (
      <>
        Get a random
        <br />
        topic
      </>
    ),
    visual: <MessageCircleMore className="size-[70px]" strokeWidth={1.7} aria-hidden="true" />,
  },
  {
    number: '02',
    label: (
      <>
        Think for
        <br />
        15 seconds
      </>
    ),
    visual: <TimerDigits value={15} compact accent />,
  },
  {
    number: '03',
    label: (
      <>
        Speak for
        <br />
        60 seconds
      </>
    ),
    visual: (
      <span className="flex items-center gap-5">
        <TimerDigits value={60} compact accent />
        {/* <AudioWaveform className="h-12 w-[86px]" strokeWidth={1.8} aria-hidden="true" /> */}
      </span>
    ),
  },
]

export function HowItWorks() {
  return (
    <section className="home-how-it-works mt-20 border-t-2 border-yap-ink pt-8 min-[1200px]:mt-[94px] min-[1200px]:pt-[34px]" aria-labelledby="how-it-works-title">
      <div className="grid gap-8 min-[900px]:grid-cols-[260px_minmax(0,1fr)] min-[1200px]:grid-cols-[270px_minmax(0,1fr)]">
        <h2 className="text-[34px] leading-none font-extrabold tracking-[-0.035em] min-[1200px]:text-[36px]" id="how-it-works-title">
          The whole deal.
        </h2>

        <ol className="grid list-none gap-7 p-0 min-[700px]:grid-cols-3 min-[700px]:gap-0">
          {steps.map((step, index) => (
            <li
              className="flex min-w-0 items-center gap-5 min-[700px]:px-7 min-[700px]:first:pl-0 min-[700px]:not-first:border-l-2 min-[700px]:not-first:border-dotted min-[700px]:not-first:border-yap-ink min-[1200px]:gap-6 min-[1200px]:px-8"
              key={step.number}
            >
              <span className="flex size-[54px] shrink-0 items-center justify-center bg-yap-ink font-mono text-[25px] leading-none font-bold text-yap-cream">
                {step.number}
              </span>
              <span className="shrink-0 font-mono text-[14px] leading-[1.25] font-bold uppercase min-[1200px]:text-[15px]">
                {step.label}
              </span>
              <span className="ml-auto hidden min-[1400px]:block">
                {step.visual}
              </span>
              <span className="sr-only">Step {index + 1}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
