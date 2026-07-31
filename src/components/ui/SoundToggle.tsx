import { useSound } from '../../hooks/useSound'
import { cn } from '../../lib/cn'

export function SoundToggle() {
  const { isMuted, toggleSound } = useSound()

  return (
    <button
      className="flex h-[42px] w-[174px] shrink-0 cursor-pointer items-center gap-4 rounded-[2px] border-2 border-yap-ink bg-yap-cream px-[13px] text-[15px] leading-none font-bold uppercase transition-colors hover:bg-yap-lime focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yap-purple motion-reduce:transition-none min-[600px]:w-[218px] min-[600px]:gap-[17px] min-[600px]:text-base"
      type="button"
      aria-pressed={isMuted}
      aria-label={isMuted ? 'Turn sound on' : 'Turn sound off'}
      onClick={toggleSound}
    >
      <img
        className={cn('size-5 shrink-0', isMuted && 'opacity-40')}
        src="/icons/volume-on.svg"
        alt=""
        width="20"
        height="20"
      />
      <span>{isMuted ? 'Sound off' : 'Sound on'}</span>
    </button>
  )
}
