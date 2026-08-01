import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router'
import { cn } from '../../lib/cn'

type BackButtonProps = {
  fallbackTo: string
  className?: string
}

export function BackButton({ fallbackTo, className }: BackButtonProps) {
  const navigate = useNavigate()

  const goBack = () => {
    navigate(fallbackTo, { replace: true })
  }

  return (
    <button
      className={cn(
        'flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-[2px] border-2 border-yap-ink bg-transparent transition-colors hover:bg-yap-cyan focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none',
        className,
      )}
      type="button"
      aria-label="Go back to the previous screen"
      onClick={goBack}
    >
      <ArrowLeft className="size-6" strokeWidth={1.8} aria-hidden="true" />
    </button>
  )
}
