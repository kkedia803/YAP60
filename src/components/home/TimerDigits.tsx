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
              ? 'h-[58px] w-[36px] text-[44px] xl:h-[68px] xl:w-[43px] xl:text-[52px]'
              : 'h-[72px] w-[45px] text-[58px] xl:h-[86px] xl:w-[56px] xl:text-[72px]',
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
