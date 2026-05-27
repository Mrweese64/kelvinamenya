const masterGain = 0.15

let audioContext
let humOscillator
let humGain

function getAudioContext() {
  if (!audioContext) {
    const AudioContext = window.AudioContext || window.webkitAudioContext
    audioContext = new AudioContext()
  }

  if (audioContext.state === 'suspended') {
    audioContext.resume()
  }

  return audioContext
}

function playTone({ duration = 0.12, frequency = 440, start = 0, type = 'sine', volume = 1 }) {
  const context = getAudioContext()
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  const startTime = context.currentTime + start
  const endTime = startTime + duration

  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, startTime)
  gain.gain.setValueAtTime(0, startTime)
  gain.gain.linearRampToValueAtTime(masterGain * volume, startTime + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, endTime)

  oscillator.connect(gain)
  gain.connect(context.destination)
  oscillator.start(startTime)
  oscillator.stop(endTime + 0.02)
}

export function playWindowOpenSound(enabled) {
  if (!enabled) return
  playTone({ frequency: 660, duration: 0.08, type: 'triangle', volume: 0.75 })
  playTone({ frequency: 880, duration: 0.1, start: 0.08, type: 'triangle', volume: 0.75 })
}

export function playWindowCloseSound(enabled) {
  if (!enabled) return
  playTone({ frequency: 520, duration: 0.08, type: 'triangle', volume: 0.65 })
  playTone({ frequency: 330, duration: 0.11, start: 0.08, type: 'triangle', volume: 0.65 })
}

export function playStartClickSound(enabled) {
  if (!enabled) return
  playTone({ frequency: 240, duration: 0.035, type: 'square', volume: 0.35 })
}

export function playErrorSound(enabled) {
  if (!enabled) return
  playTone({ frequency: 220, duration: 0.08, type: 'square', volume: 0.55 })
  playTone({ frequency: 220, duration: 0.08, start: 0.14, type: 'square', volume: 0.55 })
}

export function startBootHum(enabled) {
  if (!enabled || humOscillator) return

  const context = getAudioContext()
  humOscillator = context.createOscillator()
  humGain = context.createGain()

  humOscillator.type = 'sine'
  humOscillator.frequency.setValueAtTime(58, context.currentTime)
  humGain.gain.setValueAtTime(0.0001, context.currentTime)
  humGain.gain.linearRampToValueAtTime(masterGain * 0.22, context.currentTime + 0.8)

  humOscillator.connect(humGain)
  humGain.connect(context.destination)
  humOscillator.start()
}

export function stopBootHum() {
  if (!audioContext || !humOscillator || !humGain) return

  const stopTime = audioContext.currentTime + 0.35
  humGain.gain.cancelScheduledValues(audioContext.currentTime)
  humGain.gain.setValueAtTime(humGain.gain.value || 0.0001, audioContext.currentTime)
  humGain.gain.linearRampToValueAtTime(0.0001, stopTime)
  humOscillator.stop(stopTime + 0.02)
  humOscillator = null
  humGain = null
}
