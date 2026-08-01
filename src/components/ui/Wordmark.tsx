import { cn } from '../../lib/cn'

type WordmarkProps = {
  className?: string
  italic?: boolean
}

export function Wordmark({ className, italic = false }: WordmarkProps) {
  return (
    <span
      className={cn(
        'inline-block leading-none  tracking-normal',
        className,
      )}
    >
      <span className='italic mr-1 font-black'>YAP</span>
      <span className='font-medium'>60</span>
    </span>
  )
}
