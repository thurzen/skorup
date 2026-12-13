// MediaRecorder + live analyser (waveform) + optional SpeechRecognition transcript.
import { useCallback, useEffect, useRef, useState } from 'react'

const SR = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null
export const asrSupported = !!SR

export function useRecorder() {
  const [status, setStatus] = useState('idle') // idle | requesting | recording | stopped | error
  const [error, setError] = useState(null)
  const [blob, setBlob] = useState(null)
  const [transcript, setTranscript] = useState('')
  const [interim, setInterim] = useState('')
  const analyserRef = useRef(null)
  const streamRef = useRef(null)
  const recRef = useRef(null)
  const asrRef = useRef(null)
  const chunks = useRef([])
  const silence = useRef({ total: 0, silent: 0, timer: null })
  const conf = useRef([])
  const startedAt = useRef(0)
  const [duration, setDuration] = useState(0)

  const cleanup = useCallback(() => {
    clearInterval(silence.current.timer)
    streamRef.current?.getTracks().forEach(t => t.stop())
    streamRef.current = null
    try { asrRef.current?.stop() } catch { /* ignore */ }
  }, [])

  useEffect(() => cleanup, [cleanup])

  const start = useCallback(async () => {
    setError(null); setBlob(null); setTranscript(''); setInterim('')
    chunks.current = []; conf.current = []
    silence.current = { total: 0, silent: 0, timer: null }
    setStatus('requesting')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      const ac = new (window.AudioContext || window.webkitAudioContext)()
      const src = ac.createMediaStreamSource(stream)
      const an = ac.createAnalyser()
      an.fftSize = 2048
      src.connect(an)
      analyserRef.current = an
      const buf = new Float32Array(an.fftSize)
      silence.current.timer = setInterval(() => {
        an.getFloatTimeDomainData(buf)
        const rms = Math.sqrt(buf.reduce((s, x) => s + x * x, 0) / buf.length)
        silence.current.total++
        if (rms < 0.012) silence.current.silent++
      }, 100)

      const mr = new MediaRecorder(stream)
      mr.ondataavailable = (e) => e.data.size && chunks.current.push(e.data)
      mr.onstop = () => {
        setBlob(new Blob(chunks.current, { type: mr.mimeType || 'audio/webm' }))
        setDuration((Date.now() - startedAt.current) / 1000)
        ac.close()
      }
      mr.start(250)
      recRef.current = mr

      if (SR) {
        const r = new SR()
        r.lang = 'en-US'; r.continuous = true; r.interimResults = true
        r.onresult = (e) => {
          let fin = '', tmp = ''
          for (let i = e.resultIndex; i < e.results.length; i++) {
            const res = e.results[i]
            if (res.isFinal) { fin += res[0].transcript + ' '; if (res[0].confidence) conf.current.push(res[0].confidence) }
            else tmp += res[0].transcript
          }
          if (fin) setTranscript(t => (t + ' ' + fin).replace(/\s+/g, ' ').trim())
          setInterim(tmp)
        }
        r.onend = () => { if (recRef.current?.state === 'recording') { try { r.start() } catch { /* ignore */ } } }
        r.onerror = () => {}
        try { r.start() } catch { /* ignore */ }
        asrRef.current = r
      }
      startedAt.current = Date.now()
      setStatus('recording')
      return true
    } catch (e) {
      setError(e.name === 'NotAllowedError' ? 'Izin mikrofon ditolak. Anda tetap bisa mengetik jawaban di kolom transkrip.' : 'Mikrofon tidak tersedia. Ketik jawaban Anda di kolom transkrip.')
      setStatus('error')
      return false
    }
  }, [])

  const stop = useCallback(() => {
    if (recRef.current?.state === 'recording') recRef.current.stop()
    const r = asrRef.current
    asrRef.current = null
    try { r?.stop() } catch { /* ignore */ }
    clearInterval(silence.current.timer)
    streamRef.current?.getTracks().forEach(t => t.stop())
    setInterim('')
    setStatus(s => (s === 'recording' ? 'stopped' : s))
  }, [])

  const metrics = () => ({
    silenceRatio: silence.current.total ? silence.current.silent / silence.current.total : 0.3,
    confidence: conf.current.length ? conf.current.reduce((a, b) => a + b, 0) / conf.current.length : null,
    durationSec: duration || (startedAt.current ? (Date.now() - startedAt.current) / 1000 : 0),
  })

  return { status, error, blob, transcript, setTranscript, interim, analyserRef, start, stop, metrics }
}
