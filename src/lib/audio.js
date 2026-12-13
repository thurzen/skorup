// Audio layer: TTS playback of scripts (or real audio files when `src` is provided), beeps.
import { getState } from '../store/store.js'

let voicesCache = []
function loadVoices() {
  if (!('speechSynthesis' in window)) return []
  voicesCache = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang))
  return voicesCache
}
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices()
  speechSynthesis.onvoiceschanged = loadVoices
}

export const ttsSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window

// Pick distinct voices per speaker role so dialogues sound like different people.
function voiceFor(speaker = 'narrator', accent = 'en-GB') {
  const vs = voicesCache.length ? voicesCache : loadVoices()
  if (!vs.length) return null
  const pref = vs.filter(v => v.lang.replace('_', '-').startsWith(accent))
  const pool = pref.length ? pref : vs
  const female = pool.filter(v => /female|woman|samantha|serena|kate|libby|sonia|zira|hazel|susan|jenny|aria|google uk english female/i.test(v.name))
  const male = pool.filter(v => /male|man|daniel|george|ryan|david|mark|guy|google uk english male/i.test(v.name) && !/female/i.test(v.name))
  if (/^(woman|female|student f|receptionist|professor f|f)$/i.test(speaker) || speaker.endsWith('(F)')) return female[0] || pool[0]
  if (/^(man|male|student m|professor|lecturer|m)$/i.test(speaker) || speaker.endsWith('(M)')) return male[0] || pool[1] || pool[0]
  return pool[0]
}

/**
 * Plays a list of lines: [{ speaker, text, pauseAfter?, src? }].
 * Returns a controller { promise, pause, resume, stop, onProgress }.
 * In strict exam mode the UI simply never exposes pause/resume.
 */
export function playScript(lines, { accent = 'en-GB', onLine, onProgress } = {}) {
  let stopped = false, paused = false, idx = 0, currentAudio = null, resolveFn
  const rate = getState().settings.voiceRate || 0.95
  const volume = () => getState().settings.volume ?? 1
  const wc = (t) => (t?.match(/\S+/g) || []).length
  const totalWords = lines.reduce((s, l) => s + wc(l.text), 0) || 1
  let wordsDone = 0

  const promise = new Promise((resolve) => { resolveFn = resolve })
  const wait = (ms) => new Promise(r => setTimeout(r, ms))

  async function speakLine(line) {
    if (line.src) {
      currentAudio = new Audio(line.src)
      currentAudio.volume = volume()
      await new Promise((r) => { currentAudio.onended = r; currentAudio.onerror = r; currentAudio.play().catch(r) })
      return
    }
    // Chrome cuts utterances > ~15s; speak sentence chunks.
    const chunks = line.text.match(/[^.!?]+[.!?]*/g) || [line.text]
    for (const chunk of chunks) {
      if (stopped) return
      while (paused && !stopped) await wait(150)
      await new Promise((r) => {
        if (!ttsSupported()) return setTimeout(r, chunk.split(/\s+/).length * 380)
        const u = new SpeechSynthesisUtterance(chunk.trim())
        const v = voiceFor(line.speaker, accent)
        if (v) u.voice = v
        u.lang = v?.lang || accent
        u.rate = rate
        u.volume = volume()
        u.pitch = /(F)|woman|female|receptionist/i.test(line.speaker || '') && !v ? 1.25 : 1
        // Safety net: some engines never fire onend (headless, no voices).
        const guard = setTimeout(r, chunk.split(/\s+/).length * 600 / rate + 2500)
        u.onend = () => { clearTimeout(guard); r() }
        u.onerror = () => { clearTimeout(guard); r() }
        speechSynthesis.speak(u)
      })
      if (stopped) return
      wordsDone += wc(chunk)
      onProgress?.(Math.min(1, wordsDone / totalWords))
    }
  }

  ;(async () => {
    if (ttsSupported()) speechSynthesis.cancel()
    for (idx = 0; idx < lines.length; idx++) {
      if (stopped) break
      onLine?.(idx, lines[idx])
      await speakLine(lines[idx])
      if (lines[idx].pauseAfter) await wait(lines[idx].pauseAfter * 1000)
    }
    if (!stopped) onProgress?.(1)
    resolveFn()
  })()

  return {
    promise,
    pause() { paused = true; if (ttsSupported()) speechSynthesis.pause(); currentAudio?.pause() },
    resume() { paused = false; if (ttsSupported()) speechSynthesis.resume(); currentAudio?.play() },
    stop() { stopped = true; paused = false; if (ttsSupported()) speechSynthesis.cancel(); currentAudio?.pause(); resolveFn?.() },
  }
}

let ctx

// iOS Safari only allows speech and Web Audio after a tap. Call this inside a click handler
// (e.g. the "Start" button) so later automatic playback is permitted.
export function unlockAudio() {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)()
    if (ctx.state === 'suspended') ctx.resume()
    const b = ctx.createBuffer(1, 1, 22050), src = ctx.createBufferSource()
    src.buffer = b; src.connect(ctx.destination); src.start(0)
  } catch { /* ignore */ }
  if (ttsSupported()) {
    const u = new SpeechSynthesisUtterance(' ')
    u.volume = 0
    speechSynthesis.speak(u)
  }
}
export function beep(freq = 880, ms = 450) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)()
    if (ctx.state === 'suspended') ctx.resume()
    const o = ctx.createOscillator(), g = ctx.createGain()
    o.frequency.value = freq
    o.type = 'sine'
    g.gain.setValueAtTime(0.0001, ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.35 * (getState().settings.volume ?? 1) + 0.0001, ctx.currentTime + 0.02)
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ms / 1000)
    o.connect(g).connect(ctx.destination)
    o.start()
    o.stop(ctx.currentTime + ms / 1000 + 0.05)
  } catch { /* audio not available */ }
  return new Promise(r => setTimeout(r, ms))
}

export function speakOnce(text, speaker = 'Examiner', accent = 'en-GB') {
  return playScript([{ speaker, text }], { accent }) // { promise, stop, ... }
}
