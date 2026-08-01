import { cn } from '../../lib/cn'

type WordmarkProps = {
  className?: string
  italic?: boolean
}

export function Wordmark({ className }: WordmarkProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-[0.3em] leading-none tracking-normal',
        className,
      )}
    >
      <img
        className="size-[max(1.4em,54px)] shrink-0 rounded-[2px] object-cover"
        src="/icons/yap60.webp"
        alt=""
        aria-hidden="true"
        draggable="false"
      />
      <span className="whitespace-nowrap">
        <span className="mr-1 font-black italic">YAP</span>
        <span className="font-medium">60</span>
      </span>
    </span>
  )
}
