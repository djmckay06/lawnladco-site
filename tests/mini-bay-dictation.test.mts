import assert from 'node:assert/strict'
import test from 'node:test'
import { appendDictation, createDictationSession, type VoiceState } from '../src/lib/mini-bay-dictation.ts'
class FakeSpeech {
  static latest: FakeSpeech
  lang = ''
  continuous = true
  interimResults = false
  maxAlternatives = 0
  onstart: (() => void) | null = null
  onresult: ((e: {results: ArrayLike<{0?: {transcript: string}}>}) => void) | null = null
  onerror: ((e: {error: string}) => void) | null = null
  onend: (() => void) | null = null
  started = 0
  stopped = 0
  aborted = 0
  constructor() { FakeSpeech.latest = this }
  start() { this.started++ }
  stop() { this.stopped++ }
  abort() { this.aborted++ }
}
test('unsupported browser safely falls back to typing', () => {
  assert.equal(createDictationSession({}, '', () => assert.fail(), () => assert.fail()), null)
})
test('dictation preserves existing text and limits input length', () => {
  assert.equal(appendDictation('My lawn is ', [{0:{transcript:' looking'}},{0:{transcript:'patchy'}}]), 'My lawn is looking patchy')
  assert.equal(appendDictation('x'.repeat(499), [{0:{transcript:'test'}}]).length, 500)
})
test('prefixed browser recognition starts on explicit action and stops after transcription', () => {
  const texts: string[] = []
  const states: VoiceState[] = []
  const session = createDictationSession({webkitSpeechRecognition: FakeSpeech}, 'How', t => texts.push(t), s => states.push(s))!
  const speech = FakeSpeech.latest
  assert.equal(speech.started, 0)
  assert.equal(speech.lang, 'en-AU')
  assert.equal(speech.continuous, false)
  assert.equal(speech.interimResults, true)
  session.start()
  assert.equal(speech.started, 1)
  speech.onstart!()
  speech.onresult!({results:[{0:{transcript:'do I mow'}}]})
  speech.onresult!({results:[{0:{transcript:'do I mow buffalo?'}}]})
  session.stop()
  assert.equal(speech.stopped, 1)
  speech.onend!()
  assert.deepEqual(texts, ['How do I mow','How do I mow buffalo?'])
  assert.deepEqual(states.map(s=>s.phase), ['starting','listening','stopping','idle'])
  assert.match(states.at(-1)!.message, /Review/)
})
test('permission denial and unavailable microphone recover to editable mode', () => {
  for (const error of ['not-allowed','audio-capture','network','no-speech']) {
    const states: VoiceState[] = []
    const session = createDictationSession({SpeechRecognition: FakeSpeech}, '', () => assert.fail(), s => states.push(s))!
    session.start()
    FakeSpeech.latest.onerror!({error})
    assert.equal(states.at(-1)!.phase,'idle')
    assert.match(states.at(-1)!.message,/microphone|speech|recognition/i)
    assert.equal(FakeSpeech.latest.aborted, 1)
  }
})
test('cancel stops capture and ignores late transcript events', () => {
  const texts: string[] = []
  const session = createDictationSession({SpeechRecognition: FakeSpeech}, '', t => texts.push(t), () => {})!
  session.start()
  FakeSpeech.latest.onstart!()
  const lateResult = FakeSpeech.latest.onresult!
  session.cancel()
  lateResult({results:[{0:{transcript:'discard this'}}]})
  assert.deepEqual(texts, [])
  assert.equal(FakeSpeech.latest.aborted, 1)
  assert.equal(FakeSpeech.latest.onresult, null)
})
