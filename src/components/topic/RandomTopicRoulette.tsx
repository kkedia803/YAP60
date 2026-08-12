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
const FALLBACK_BACKGROUND = '#fff9ee'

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

  const overlayRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  const [itemHeight, setItemHeight] = useState(0)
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

    // Fractional height, not clientHeight: under Windows display scaling
    // (125%/150%) the rounded integer drifts from the real layout box and the
    // reel stops slightly off-centre.
    const measure = () =>
      setItemHeight(viewport.getBoundingClientRect().height)
    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(viewport)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const strip = stripRef.current
    const viewport = viewportRef.current
    const overlay = overlayRef.current

    if (!itemHeight || !strip || !viewport || !overlay) {
      return
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const lastIndex = reel.length - 1
    const backgrounds = reel.map(
      (selection) =>
        getCategory(selection.categoryId)?.colorHex ?? FALLBACK_BACKGROUND,
    )

    if (prefersReducedMotion) {
      strip.style.transform = `translate3d(0, ${-lastIndex * itemHeight}px, 0)`
      overlay.style.backgroundColor = backgrounds[lastIndex]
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
    let currentIndex = 0
    let lastOffset = 0
    let lastBlur = -1
    let previousTimestamp: number | null = null
    let slowFrames = 0
    let blurEnabled = true

    const frame = (timestamp: number) => {
      startTime ??= timestamp

      const progress = Math.min((timestamp - startTime) / SPIN_DURATION_MS, 1)
      const offset = totalDistance * easeOutQuint(progress)

      strip.style.transform = `translate3d(0, ${-offset}px, 0)`

      // Motion blur is the most expensive thing here, and its cost scales with
      // the blurred layer's area. It goes on the clipped viewport (one screenful)
      // rather than the strip (26 screenfuls tall), is quantised to whole pixels
      // so the compositor is not handed a new filter value every frame, and
      // switches off entirely if the machine cannot keep up.
      if (blurEnabled) {
        if (previousTimestamp !== null && timestamp - previousTimestamp > 32) {
          slowFrames += 1

          if (slowFrames >= 6) {
            blurEnabled = false
            viewport.style.filter = ''
          }
        }

        const speed = Math.abs(offset - lastOffset)
        const blur = Math.min(Math.round(speed / 18), 3)

        if (blurEnabled && blur !== lastBlur) {
          lastBlur = blur
          viewport.style.filter = blur > 0 ? `blur(${blur}px)` : ''
        }
      }

      previousTimestamp = timestamp
      lastOffset = offset

      const index = Math.min(Math.round(offset / itemHeight), lastIndex)

      if (index !== currentIndex) {
        currentIndex = index
        overlay.style.backgroundColor = backgrounds[index]

        if (!isMutedRef.current && progress < 1) {
          playReelTick(1 - progress * 0.55)
        }
      }

      if (progress < 1) {
        frameId = requestAnimationFrame(frame)
        return
      }

      viewport.style.filter = ''
      overlay.style.backgroundColor = backgrounds[lastIndex]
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

  const landedTopic = getTopicBank(finalSelection.categoryId)?.topics[
    finalSelection.topicIndex
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6"
      ref={overlayRef}
      style={{
        backgroundColor:
          getCategory(reel[0]?.categoryId)?.colorHex ?? FALLBACK_BACKGROUND,
      }}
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
            const isLandedItem = hasLanded && index === reel.length - 1

            return (
              <div
                className="flex flex-col items-center justify-center px-2 text-center"
                key={`${selection.categoryId}-${selection.topicIndex}-${index}`}
                style={{
                  height: itemHeight || undefined,
                  opacity: hasLanded && !isLandedItem ? 0.5 : 1,
                }}
              >
                <p className="font-mono text-[11px] leading-none uppercase opacity-70 sm:text-xs">
                  {topicBank?.eyebrow}
                </p>
                <p
                  className="mt-3 text-[clamp(24px,5.6vw,50px)] leading-[0.95] font-extrabold tracking-[-0.04em]"
                  style={{
                    animation: isLandedItem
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
