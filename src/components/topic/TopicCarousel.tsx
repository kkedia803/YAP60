import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { TopicCard } from './TopicCard'

type TopicCarouselProps = {
  topics: string[]
  categoryId: string
  categoryName: string
  accentColorClass: string
}

export function TopicCarousel({
  topics,
  categoryId,
  categoryName,
  accentColorClass,
}: TopicCarouselProps) {
  const navigate = useNavigate()
  const viewportRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Array<HTMLElement | null>>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const goToTopic = (nextIndex: number) => {
    const clampedIndex = Math.min(Math.max(nextIndex, 0), topics.length - 1)
    const viewport = viewportRef.current
    const card = cardRefs.current[clampedIndex]

    setActiveIndex(clampedIndex)

    if (viewport && card) {
      viewport.scrollTo({
        left: card.offsetLeft - viewport.offsetLeft,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section aria-label={`${categoryName} topic slider`}>
      <div className="mb-2 flex items-center justify-between gap-5 lg:mb-[10px]">
        <p className="font-mono text-xs leading-none uppercase" aria-live="polite">
          {String(activeIndex + 1).padStart(2, '0')} / {topics.length}
        </p>

        <div className="flex gap-2">
          <button
            className="h-9 cursor-pointer rounded-[2px] border-2 border-yap-ink bg-yap-cream px-4 font-mono text-xs uppercase transition-colors hover:bg-yap-cyan focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-yap-purple disabled:cursor-not-allowed disabled:opacity-35 motion-reduce:transition-none [@media(max-width:639px)_and_(max-height:640px)]:h-8"
            type="button"
            disabled={activeIndex === 0}
            onClick={() => goToTopic(activeIndex - 1)}
          >
            Previous
          </button>
          <button
            className="h-9 cursor-pointer rounded-[2px] border-2 border-yap-ink bg-yap-cream px-4 font-mono text-xs uppercase transition-colors hover:bg-yap-lime focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-yap-purple disabled:cursor-not-allowed disabled:opacity-35 motion-reduce:transition-none [@media(max-width:639px)_and_(max-height:640px)]:h-8"
            type="button"
            disabled={activeIndex === topics.length - 1}
            onClick={() => goToTopic(activeIndex + 1)}
          >
            Next
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden p-2 [scrollbar-color:#141416_#fff9ee] [scrollbar-width:thin] lg:gap-6 lg:pt-2 lg:pr-2 lg:pb-3 lg:pl-2"
      >
        {topics.map((topic, index) => (
          <div
            className="contents"
            key={`${index}-${topic}`}
            ref={(node) => {
              cardRefs.current[index] = node?.firstElementChild as HTMLElement | null
            }}
          >
            <TopicCard
              index={index}
              topic={topic}
              accentColorClass={accentColorClass}
              isSelected={index === selectedIndex}
              onActivate={() => setActiveIndex(index)}
              onChoose={() => {
                setActiveIndex(index)
                setSelectedIndex(index)
                navigate(`/flow/${categoryId}/topics/${index}/reveal`)
              }}
            />
          </div>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {selectedIndex === null
          ? 'No topic chosen'
          : `Topic ${selectedIndex + 1} chosen: ${topics[selectedIndex]}`}
      </p>
    </section>
  )
}
