import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { getCategory } from '../../data/categories'
import {
  getRandomTopicSelection,
  getTopicBank,
  type TopicSelection,
} from '../../data/topicBanks'
import { useSound } from '../../hooks/useSound'
import { playReelLanding, playReelTick } from '../../lib/slotSound'

const REEL_ITEMS = 26
const SPIN_DURATION_MS = 3500
const LANDED_HOLD_MS = 900

type RandomTopicRouletteProps = {
  finalSelection: TopicSelection
  onComplete: (selection: TopicSelection) => void
}

function buildReel(finalSelection: TopicSelection) {
  const reel: TopicSelection[] = []

  while (reel.length < REEL_ITEMS - 1) {
    const candidate = getRandomTopicSelection()
    const previous = reel[reel.length - 1]

    if (
      previous &&
      previous.categoryId === candidate.categoryId &&
      previous.topicIndex === candidate.topicIndex
    ) {
      continue
    }

    reel.push(candidate)
  }

  reel.push(finalSelection)
  return reel
}

// Quintic ease-out: fast off the line, long tapering settle — the shape a real
// reel takes as friction bleeds off its momentum.
function easeOutQuint(progress: number) {
  return 1 - (1 - progress) ** 5
}

export function RandomTopicRoulette({
  finalSelection,
  onComplete,
}: RandomTopicRouletteProps) {
  const { isMuted } = useSound()
  const reel = useMemo(() => buildReel(finalSelection), [finalSelection])

  const viewportRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  const [itemHeight, setItemHeight] = useState(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const [hasLanded, setHasLanded] = useState(false)

  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete
  const isMutedRef = useRef(isMuted)
  isMutedRef.current = isMuted

  useLayoutEffect(() => {
    const viewport = viewportRef.current

    if (!viewport) {
      return
    }

    const measure = () => setItemHeight(viewport.clientHeight)
    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(viewport)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!itemHeight) {
      return
    }

    const strip = stripRef.current

    if (!strip) {
      return
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const lastIndex = reel.length - 1

    if (prefersReducedMotion) {
      strip.style.transform = `translate3d(0, ${-lastIndex * itemHeight}px, 0)`
      setActiveIndex(lastIndex)
      setHasLanded(true)

      const timeoutId = window.setTimeout(() => {
        onCompleteRef.current(finalSelection)
      }, 500)

      return () => window.clearTimeout(timeoutId)
    }

    const totalDistance = lastIndex * itemHeight
    let startTime: number | null = null
    let frameId = 0
    let holdTimeoutId = 0
    let lastTickedIndex = 0
    let lastOffset = 0

    const frame = (timestamp: number) => {
      startTime ??= timestamp

      const progress = Math.min((timestamp - startTime) / SPIN_DURATION_MS, 1)
      const offset = totalDistance * easeOutQuint(progress)

      // Motion blur scales with the reel's instantaneous speed, so the strip
      // smears while it is flying and sharpens as it settles.
      const speed = Math.abs(offset - lastOffset)
      lastOffset = offset

      strip.style.transform = `translate3d(0, ${-offset}px, 0)`
      strip.style.filter =
        speed > 6 ? `blur(${Math.min(speed / 14, 4).toFixed(2)}px)` : 'none'

      const index = Math.min(Math.round(offset / itemHeight), lastIndex)

      if (index !== lastTickedIndex) {
        lastTickedIndex = index
        setActiveIndex(index)

        if (!isMutedRef.current && progress < 1) {
          playReelTick(1 - progress * 0.55)
        }
      }

      if (progress < 1) {
        frameId = requestAnimationFrame(frame)
        return
      }

      strip.style.filter = 'none'
      setActiveIndex(lastIndex)
      setHasLanded(true)

      if (!isMutedRef.current) {
        playReelLanding()
      }

      holdTimeoutId = window.setTimeout(() => {
        onCompleteRef.current(finalSelection)
      }, LANDED_HOLD_MS)
    }

    frameId = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(frameId)
      window.clearTimeout(holdTimeoutId)
    }
  }, [finalSelection, itemHeight, reel])

  const activeCategory = getCategory(reel[activeIndex]?.categoryId)
  const landedTopic = getTopicBank(finalSelection.categoryId)?.topics[
    finalSelection.topicIndex
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 transition-colors duration-200 motion-reduce:transition-none"
      style={{ backgroundColor: activeCategory?.colorHex ?? '#fff9ee' }}
      role="status"
      aria-live="polite"
      aria-label={
        hasLanded ? `Your topic: ${landedTopic}` : 'Picking a random topic'
      }
    >
      <p className="font-mono text-xs leading-none uppercase sm:text-sm">
        {hasLanded ? 'Your topic' : 'Picking a topic…'}
      </p>

      <div
        className="relative mt-[clamp(16px,4dvh,32px)] h-[clamp(150px,28dvh,240px)] w-full max-w-[1000px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_18%,#000_82%,transparent)]"
        ref={viewportRef}
        aria-hidden="true"
      >
        <div
          className="will-change-transform"
          ref={stripRef}
          style={{ transform: 'translate3d(0, 0, 0)' }}
        >
          {reel.map((selection, index) => {
            const topicBank = getTopicBank(selection.categoryId)

            return (
              <div
                className="flex flex-col items-center justify-center px-2 text-center transition-opacity duration-200"
                key={`${selection.categoryId}-${selection.topicIndex}-${index}`}
                style={{
                  height: itemHeight || undefined,
                  opacity: index === activeIndex ? 1 : 0.55,
                }}
              >
                <p className="font-mono text-[11px] leading-none uppercase opacity-70 sm:text-xs">
                  {topicBank?.eyebrow}
                </p>
                <p
                  className="mt-3 text-[clamp(24px,5.6vw,50px)] leading-[0.95] font-extrabold tracking-[-0.04em]"
                  style={{
                    animation:
                      hasLanded && index === activeIndex
                        ? 'roulette-land 420ms cubic-bezier(0.18, 1.3, 0.4, 1) both'
                        : undefined,
                  }}
                >
                  {topicBank?.topics[selection.topicIndex]}
                </p>
              </div>
            )
          })}
        </div>
      </div>

    </div>
  )
}
