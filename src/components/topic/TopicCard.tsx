import { cn } from '../../lib/cn'

type TopicCardProps = {
  index: number
  topic: string
  accentColorClass: string
  isSelected: boolean
  onActivate: () => void
  onChoose: () => void
}

export function TopicCard({
  index,
  topic,
  accentColorClass,
  isSelected,
  onActivate,
  onChoose,
}: TopicCardProps) {
  const promptNumber = String(index + 1).padStart(2, '0')

  return (
    <div
      className="grid h-[clamp(210px,32dvh,260px)] shrink-0 snap-start max-sm:w-[72vw] sm:h-[282px] sm:w-[calc((100%_-_20px)/2)] lg:w-[348px]"
    >
      <div
        className="col-start-1 row-start-1 h-full w-full rounded-[2px] bg-yap-ink"
        aria-hidden="true"
      />

      <article
        className={cn(
          'col-start-1 row-start-1 flex h-full w-full flex-col rounded-[2px] border-2 border-yap-ink p-[16px_16px_14px] transition-transform duration-150 ease-out hover:-translate-x-[7px] hover:-translate-y-[7px] focus-within:-translate-x-[7px] focus-within:-translate-y-[7px] active:translate-x-0 active:translate-y-0 motion-reduce:transition-none sm:p-[18px_19px_16px]',
          index % 2 === 1 ? accentColorClass : 'bg-yap-cream',
          isSelected && '-translate-x-[7px] -translate-y-[7px]',
        )}
        aria-label={`Prompt ${promptNumber}${isSelected ? ', selected' : ''}`}
        onPointerDown={onActivate}
        onFocusCapture={onActivate}
      >
        <p className="font-mono text-sm leading-none font-normal uppercase">
          Prompt&nbsp; {promptNumber}
        </p>

        <h2 className="mt-[clamp(18px,3.5dvh,30px)] text-[clamp(19px,5.5vw,22px)] leading-[1.08] font-bold tracking-[-0.025em] sm:mt-[41px] sm:text-[25px]">
          {topic}
        </h2>

        <button
          className="mt-auto flex h-10 w-[136px] cursor-pointer items-center justify-center rounded-[2px] border-2 border-yap-ink bg-yap-lime text-sm leading-none font-bold transition-colors hover:bg-yap-cyan focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-yap-purple motion-reduce:transition-none sm:h-11 sm:w-[148px] sm:text-[15px]"
          type="button"
          aria-pressed={isSelected}
          onClick={onChoose}
        >
          {isSelected ? 'Topic chosen' : 'Choose topic'}
        </button>
      </article>
    </div>
  )
}
