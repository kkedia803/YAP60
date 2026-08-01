import { Volume2, VolumeX } from 'lucide-react'
import { useSound } from '../../hooks/useSound'
import { cn } from '../../lib/cn'

type SoundToggleProps = {
  transparent?: boolean
}

export function SoundToggle({ transparent = false }: SoundToggleProps) {
  const { isMuted, toggleSound } = useSound()

  return (
    <button
      className={cn(
        'flex h-[42px] w-[174px] shrink-0 cursor-pointer items-center gap-4 rounded-[2px] border-2 border-yap-ink px-[13px] text-[15px] leading-none font-bold uppercase transition-colors hover:bg-yap-lime focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none min-[600px]:w-[218px] min-[600px]:gap-[17px] min-[600px]:text-base',
        transparent ? 'bg-transparent' : 'bg-yap-cream',
      )}
      type="button"
      aria-pressed={isMuted}
      aria-label={isMuted ? 'Turn sound on' : 'Turn sound off'}
      onClick={toggleSound}
    >
      {isMuted ? (
        <VolumeX className="size-5 shrink-0 opacity-50" aria-hidden="true" />
      ) : (
        <Volume2 className="size-5 shrink-0" aria-hidden="true" />
      )}
      <span>{isMuted ? 'Sound off' : 'Sound on'}</span>
    </button>
  )
}
