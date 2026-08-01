import { cn } from '../../lib/cn'

type TimerDigitsProps = {
  value: number
  compact?: boolean
  accent?: boolean
  className?: string
}

export function TimerDigits({
  value,
  compact = false,
  accent = false,
  className,
}: TimerDigitsProps) {
  const digits = String(value).padStart(2, '0').slice(-2)

  return (
    <span
      className={cn('inline-flex gap-1', compact && 'gap-[3px]', className)}
      role="img"
      aria-label={`${value} seconds`}
    >
      {digits.split('').map((digit, index) => (
        <span
          className={cn(
            'flex items-center justify-center rounded-[4px] border-2 border-yap-ink bg-yap-cream leading-none font-extrabold tracking-[-0.09em] tabular-nums',
            compact
              ? 'h-[58px] w-[36px] text-[44px] min-[1200px]:h-[68px] min-[1200px]:w-[43px] min-[1200px]:text-[52px]'
              : 'h-[72px] w-[45px] text-[58px] min-[1200px]:h-[86px] min-[1200px]:w-[56px] min-[1200px]:text-[72px]',
            accent && 'bg-yap-cyan',
          )}
          key={`${digit}-${index}`}
          aria-hidden="true"
        >
          {digit}
        </span>
      ))}
    </span>
  )
}
