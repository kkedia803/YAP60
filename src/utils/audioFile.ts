const WAV_HEADER_BYTES = 44
const BYTES_PER_SAMPLE = 2

function writeAscii(view: DataView, offset: number, text: string) {
  for (let index = 0; index < text.length; index += 1) {
    view.setUint8(offset + index, text.charCodeAt(index))
  }
}

function interleaveChannels(audioBuffer: AudioBuffer) {
  const channels = Array.from(
    { length: audioBuffer.numberOfChannels },
    (_, channel) => audioBuffer.getChannelData(channel),
  )
  const interleaved = new Float32Array(
    audioBuffer.length * audioBuffer.numberOfChannels,
  )

  let writeIndex = 0
  for (let frame = 0; frame < audioBuffer.length; frame += 1) {
    for (const channel of channels) {
      interleaved[writeIndex] = channel[frame]
      writeIndex += 1
    }
  }

  return interleaved
}

function encodeWav(audioBuffer: AudioBuffer) {
  const samples = interleaveChannels(audioBuffer)
  const channelCount = audioBuffer.numberOfChannels
  const byteRate = audioBuffer.sampleRate * channelCount * BYTES_PER_SAMPLE
  const dataBytes = samples.length * BYTES_PER_SAMPLE
  const buffer = new ArrayBuffer(WAV_HEADER_BYTES + dataBytes)
  const view = new DataView(buffer)

  writeAscii(view, 0, 'RIFF')
  view.setUint32(4, 36 + dataBytes, true)
  writeAscii(view, 8, 'WAVE')
  writeAscii(view, 12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true) // PCM
  view.setUint16(22, channelCount, true)
  view.setUint32(24, audioBuffer.sampleRate, true)
  view.setUint32(28, byteRate, true)
  view.setUint16(32, channelCount * BYTES_PER_SAMPLE, true)
  view.setUint16(34, BYTES_PER_SAMPLE * 8, true)
  writeAscii(view, 36, 'data')
  view.setUint32(40, dataBytes, true)

  let offset = WAV_HEADER_BYTES
  for (const sample of samples) {
    const clamped = Math.max(-1, Math.min(1, sample))
    view.setInt16(offset, clamped * 0x7fff, true)
    offset += BYTES_PER_SAMPLE
  }

  return new Blob([buffer], { type: 'audio/wav' })
}

/**
 * Recordings are captured in whatever container the browser supports
 * (usually WebM/Opus), which many desktop and mobile players refuse to open.
 * Decoding to PCM and re-wrapping as WAV keeps downloads universally playable.
 */
export async function toDownloadableWav(recordingBlob: Blob) {
  const audioContext = new AudioContext()

  try {
    const audioBuffer = await audioContext.decodeAudioData(
      await recordingBlob.arrayBuffer(),
    )
    return encodeWav(audioBuffer)
  } finally {
    void audioContext.close()
  }
}
