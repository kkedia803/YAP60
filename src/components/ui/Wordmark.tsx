import { cn } from '../../lib/cn'

type WordmarkProps = {
  className?: string
  italic?: boolean
}

export function Wordmark({ className, italic = false }: WordmarkProps) {
  return (
    <span
      className={cn(
        'inline-block leading-none font-extrabold tracking-normal',
        italic && 'italic',
        className,
      )}
    >
      YAP60
    </span>
  )
}
