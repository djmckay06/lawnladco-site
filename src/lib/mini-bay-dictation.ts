// Minimal browser speech-recognition interface, including Safari's prefixed API.
type SpeechResult = { 0?: { transcript: string } }
type SpeechEvent = { results: ArrayLike<SpeechResult> }
type Recognition = {
  lang: string
  continuous: boolean
  interimResults: boolean
  maxAlternatives: number
  onstart: (() => void) | null
  onresult: ((event: SpeechEvent) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
  abort(): void
}
type RecognitionConstructor = new () => Recognition
export type SpeechHost = {
  SpeechRecognition?: RecognitionConstructor
  webkitSpeechRecognition?: RecognitionConstructor
}
export type VoicePhase = 'idle' | 'starting' | 'listening' | 'stopping'
export type VoiceState = { phase: VoicePhase; message: string }
export type VoiceSession = { start(): void; stop(): void; cancel(): void }

export const unsupportedVoiceMessage = "Voice input isn't available in this browser. Try your keyboard’s dictation microphone or type your question."

export function appendDictation(draft: string, results: ArrayLike<SpeechResult>) {
  const speech = Array.from(results, result => result[0]?.transcript ?? '').map(s => s.trim()).filter(Boolean).join(' ')
  return [draft.trimEnd(), speech].filter(Boolean).join(' ').slice(0, 500)
}

function voiceError(error: string) {
  if (error === 'not-allowed' || error === 'service-not-allowed') return 'Microphone access was denied. Allow microphone access in your browser settings, or type your question.'
  if (error === 'audio-capture') return 'No microphone is available. Connect a microphone or type your question.'
  if (error === 'no-speech') return 'No speech detected. Try the microphone again or type your question.'
  if (error === 'network') return 'Voice recognition is unavailable right now. Please try again or type your question.'
  return 'Voice input stopped. Try again or type your question.'
}

export function createDictationSession(
  host: SpeechHost,
  draft: string,
  onText: (text: string) => void,
  onState: (state: VoiceState) => void,
): VoiceSession | null {
  const Speech = host.SpeechRecognition ?? host.webkitSpeechRecognition
  if (!Speech) return null
  let recognition: Recognition
  try { recognition = new Speech() } catch { return null }
  recognition.lang = 'en-AU'
  recognition.continuous = false
  recognition.interimResults = true
  recognition.maxAlternatives = 1

  let phase: VoicePhase = 'idle'
  let finished = false
  let receivedSpeech = false
  let timer: ReturnType<typeof setTimeout> | undefined
  const clearTimer = () => { if (timer !== undefined) clearTimeout(timer); timer = undefined }
  function state(next: VoicePhase, message: string) { phase = next; onState({ phase: next, message }) }
  function detach() {
    clearTimer()
    recognition.onstart = null
    recognition.onresult = null
    recognition.onerror = null
    recognition.onend = null
  }
  function finish(message: string, abort = false) {
    if (finished) return
    finished = true
    detach()
    if (abort) { try { recognition.abort() } catch { /* Browser may have already stopped. */ } }
    state('idle', message)
  }
  function stop() {
    if (finished || phase === 'idle' || phase === 'stopping') return
    if (phase === 'starting') { finish('Voice input cancelled.', true); return }
    clearTimer()
    state('stopping', 'Finishing voice input…')
    timer = setTimeout(() => finish(receivedSpeech ? 'Review your question, then send.' : 'No speech detected. Try again or type.', true), 3000)
    try { recognition.stop() } catch { finish('Voice input stopped. Review your question or try again.', true) }
  }
  recognition.onstart = () => {
    if (finished || phase !== 'starting') return
    clearTimer()
    state('listening', 'Listening… tap the microphone again to stop.')
    timer = setTimeout(stop, 30000)
  }
  recognition.onresult = event => {
    if (finished) return
    const text = appendDictation(draft, event.results)
    if (text !== draft.trimEnd()) { receivedSpeech = true; onText(text) }
  }
  recognition.onerror = event => finish(voiceError(event.error), true)
  recognition.onend = () => finish(receivedSpeech ? 'Review your question, then send.' : 'No speech detected. Try again or type your question.')
  return {
    start() {
      if (finished || phase !== 'idle') return
      state('starting', 'Allow microphone access if prompted…')
      timer = setTimeout(() => finish('Voice input did not start. Try again or type your question.', true), 12000)
      try { recognition.start() } catch { finish('Could not start the microphone. Try again or type your question.', true) }
    },
    stop,
    cancel() {
      if (finished) return
      finished = true
      detach()
      try { recognition.abort() } catch { /* No active recording. */ }
    },
  }
}
