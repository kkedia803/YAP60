import type { HTMLAttributes, PropsWithChildren } from 'react'
import { cn } from '../../lib/cn'

type ScreenFrameProps = PropsWithChildren<HTMLAttributes<HTMLElement>>

export function ScreenFrame({
  children,
  className,
  ...props
}: ScreenFrameProps) {
  return (
    <main
      className={cn(
        'flex flex-col justify-between min-h-svh min-w-[320px] border-2 border-yap-ink bg-yap-cream font-sans text-yap-ink',
        className,
      )}
      {...props}
    >
      {children}
    </main>
  )
}
