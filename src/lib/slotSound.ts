let audioContext: AudioContext | null = null

function getAudioContext() {
  if (typeof window === 'undefined') {
    return null
  }

  if (!audioContext) {
    const AudioContextClass =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext

    if (!AudioContextClass) {
      return null
    }

    audioContext = new AudioContextClass()
  }

  if (audioContext.state === 'suspended') {
    void audioContext.resume()
  }

  return audioContext
}

// Call this from the click that starts a spin: the first tick fires a few
// hundred ms later, by which point the browser may no longer treat the page as
// user-activated and would leave the context suspended.
export function primeSlotAudio() {
  getAudioContext()
}

// A short filtered blip — the mechanical "tick" of a reel passing a detent.
export function playReelTick(intensity = 1) {
  const context = getAudioContext()

  if (!context) {
    return
  }

  const now = context.currentTime
  const oscillator = context.createOscillator()
  const bandpass = context.createBiquadFilter()
  const gain = context.createGain()

  oscillator.type = 'square'
  oscillator.frequency.setValueAtTime(1300 + 420 * intensity, now)
  oscillator.frequency.exponentialRampToValueAtTime(620, now + 0.035)

  bandpass.type = 'bandpass'
  bandpass.frequency.value = 1800
  bandpass.Q.value = 1.4

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.16 * intensity + 0.03, now + 0.004)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045)

  oscillator.connect(bandpass).connect(gain).connect(context.destination)
  oscillator.start(now)
  oscillator.stop(now + 0.06)
}

// Two-note chime for the moment the reel locks onto the winning topic.
export function playReelLanding() {
  const context = getAudioContext()

  if (!context) {
    return
  }

  const now = context.currentTime

  const thud = context.createOscillator()
  const thudGain = context.createGain()
  thud.type = 'sine'
  thud.frequency.setValueAtTime(180, now)
  thud.frequency.exponentialRampToValueAtTime(70, now + 0.16)
  thudGain.gain.setValueAtTime(0.28, now)
  thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2)
  thud.connect(thudGain).connect(context.destination)
  thud.start(now)
  thud.stop(now + 0.22)

  const notes = [
    { frequency: 784, startOffset: 0.02 },
    { frequency: 1175, startOffset: 0.11 },
  ]

  notes.forEach(({ frequency, startOffset }) => {
    const startTime = now + startOffset
    const oscillator = context.createOscillator()
    const gain = context.createGain()

    oscillator.type = 'triangle'
    oscillator.frequency.value = frequency

    gain.gain.setValueAtTime(0.0001, startTime)
    gain.gain.exponentialRampToValueAtTime(0.2, startTime + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.42)

    oscillator.connect(gain).connect(context.destination)
    oscillator.start(startTime)
    oscillator.stop(startTime + 0.45)
  })
}
