import { Volume2, VolumeX } from 'lucide-react'
import { useSound } from '../../hooks/useSound'
import { cn } from '../../lib/cn'

type SoundToggleProps = {
  compactOnMobile?: boolean
  transparent?: boolean
}

export function SoundToggle({
  compactOnMobile = false,
  transparent = false,
}: SoundToggleProps) {
  const { isMuted, toggleSound } = useSound()

  return (
    <button
      className={cn(
        'flex shrink-0 cursor-pointer items-center rounded-[2px] border-2 border-yap-ink leading-none font-bold uppercase transition-colors hover:bg-yap-lime focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none',
        compactOnMobile
          ? 'h-9 w-[60px] justify-center px-0 text-[15px] sm:h-[42px] sm:w-[218px] sm:justify-start sm:gap-[17px] sm:px-[13px] sm:text-base'
          : 'h-[42px] w-[174px] gap-4 px-[13px] text-[15px] sm:w-[218px] sm:gap-[17px] sm:text-base',
        transparent ? 'bg-transparent' : 'bg-yap-cream',
      )}
      type="button"
      aria-pressed={isMuted}
      aria-label={isMuted ? 'Turn sound on' : 'Turn sound off'}
      onClick={toggleSound}
    >
      {isMuted ? (
        <VolumeX
          className={cn(
            'shrink-0 opacity-50',
            compactOnMobile ? 'size-[18px] sm:size-5' : 'size-5',
          )}
          aria-hidden="true"
        />
      ) : (
        <Volume2
          className={cn(
            'shrink-0',
            compactOnMobile ? 'size-[18px] sm:size-5' : 'size-5',
          )}
          aria-hidden="true"
        />
      )}
      <span className={cn(compactOnMobile && 'hidden sm:inline')}>
        {isMuted ? 'Sound off' : 'Sound on'}
      </span>
    </button>
  )
}
