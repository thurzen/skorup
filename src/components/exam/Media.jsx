import { useEffect, useMemo, useRef, useState } from 'react'
import { Headphones, Mic, Pause, Play, RotateCcw, Square } from 'lucide-react'
import { beep, playScript, ttsSupported } from '../../lib/audio.js'
import { asrSupported, useRecorder } from '../../lib/useRecorder.js'
import { useCountdown } from '../../lib/useCountdown.js'
import { Progress, cn } from '../ui.jsx'
import { TimerDial, Waveform } from './ExamChrome.jsx'

/**
 * Plays a script automatically. In strict (exam) mode there are no pause/rewind controls.
 * In practice mode the learner gets pause / resume / replay.
 */
export function AudioStage({ script, accent = 'en-GB', strict = true, onEnded, label = 'Audio is playing', showTranscript = false, compact = false }) {
  const [progress, setProgress] = useState(0)
  const [line, setLine] = useState(-1)
  const [state, setStateA] = useState('playing') // playing | paused | ended
  const ctl = useRef(null)
  const endedCb = useRef(onEnded)
  endedCb.current = onEnded
  const [run, setRun] = useState(0)

  useEffect(() => {
    setProgress(0); setStateA('playing')
    const c = playScript(script, { accent, onProgress: setProgress, onLine: (i) => setLine(i) })
    ctl.current = c
    let cancelled = false
    c.promise.then(() => { if (!cancelled) { setStateA('ended'); endedCb.current?.() } })
    return () => { cancelled = true; c.stop() }
  }, [script, accent, run])

  return (
    <div className={cn('rounded-lg border border-gray-300 bg-white', compact ? 'p-3' : 'p-4')}>
      <div className="flex items-center gap-3">
        <div className={cn('flex h-10 w-10 items-center justify-center rounded-full', state === 'playing' ? 'bg-[#1f3b57] text-white' : 'bg-gray-200 text-gray-600')}>
          <Headphones size={18} />
        </div>
        <div className="flex-1">
          <div className="mb-1 text-sm font-semibold">{state === 'ended' ? 'Audio finished' : state === 'paused' ? 'Paused' : label}</div>
          <Progress value={progress} max={1} barClass="bg-[#1f3b57]" />
        </div>
        {!strict && (
          <div className="flex gap-1">
            {state === 'playing' && <button onClick={() => { ctl.current.pause(); setStateA('paused') }} className="rounded p-2 hover:bg-gray-100" aria-label="Pause"><Pause size={18} /></button>}
            {state === 'paused' && <button onClick={() => { ctl.current.resume(); setStateA('playing') }} className="rounded p-2 hover:bg-gray-100" aria-label="Resume"><Play size={18} /></button>}
            <button onClick={() => setRun(r => r + 1)} className="rounded p-2 hover:bg-gray-100" aria-label="Replay"><RotateCcw size={18} /></button>
          </div>
        )}
      </div>
      {strict && <p className="mt-2 text-xs text-gray-500">Mode simulasi: audio hanya diputar sekali — tidak ada tombol pause atau replay.</p>}
      {!ttsSupported() && <p className="mt-2 text-xs text-bad">Browser ini tidak mendukung Text-to-Speech. Transkrip ditampilkan sebagai pengganti.</p>}
      {(showTranscript || !ttsSupported()) && (
        <div className="mt-3 max-h-48 space-y-1 overflow-auto rounded bg-gray-50 p-2 text-sm">
          {script.map((l, i) => <p key={i} className={cn(i === line && 'bg-amber-100')}><b>{l.speaker}:</b> {l.text}</p>)}
        </div>
      )}
    </div>
  )
}

/**
 * Prep timer -> beep -> recording with response timer + waveform -> transcript review.
 * Calls onComplete({ transcript, blob, metrics }) when the learner confirms.
 */
export function SpeakingResponse({ prep, respond, onComplete, children, autoStart = true, confirmLabel = 'Continue' }) {
  const [phase, setPhase] = useState(autoStart ? (prep ? 'prep' : 'beep') : 'ready') // ready | prep | beep | rec | review
  const rec = useRecorder()
  const prepLeft = useCountdown(prep || 0, { running: phase === 'prep', onExpire: () => setPhase('beep') })
  const respLeft = useCountdown(respond, { running: phase === 'rec', onExpire: () => { rec.stop(); beep(660, 300); setPhase('review') } })

  useEffect(() => { if (phase === 'prep') beep(800, 300) }, [phase])

  useEffect(() => {
    if (phase !== 'beep') return
    let cancel = false
    beep(1000, 450).then(async () => {
      if (cancel) return
      await rec.start()
      if (!cancel) setPhase('rec')
    })
    return () => { cancel = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  const blobUrl = useMemo(() => (rec.blob ? URL.createObjectURL(rec.blob) : null), [rec.blob])
  const finish = () => {
    const m = rec.metrics()
    // Without a microphone we still know how long the response window was open.
    if (!rec.blob) { m.typed = true; m.durationSec = respond }
    onComplete({ transcript: rec.transcript, blob: rec.blob, metrics: m })
  }

  return (
    <div className="space-y-4">
      {children}
      <div className="flex flex-wrap items-center justify-center gap-8 rounded-lg border border-gray-300 bg-white p-4">
        {prep > 0 && <TimerDial seconds={phase === 'prep' ? prepLeft : phase === 'ready' ? prep : 0} total={prep} label="Preparation Time" />}
        <TimerDial seconds={phase === 'rec' ? respLeft : phase === 'review' ? 0 : respond} total={respond} label="Response Time" tone="rec" />
        <div className="min-w-56 flex-1">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
            {phase === 'ready' && <span>Siap ketika Anda siap.</span>}
            {phase === 'prep' && <span>Prepare your response</span>}
            {phase === 'beep' && <span>Begin speaking after the beep…</span>}
            {phase === 'rec' && (rec.status === 'recording' ? <><span className="rec-dot h-2.5 w-2.5 rounded-full bg-bad" /> Recording</> : <span className="text-warn">Mikrofon tidak aktif — ketik jawaban Anda di bawah</span>)}
            {phase === 'review' && <span>Response recorded</span>}
          </div>
          <Waveform analyserRef={rec.analyserRef} active={phase === 'rec'} />
          {phase === 'ready' && <button onClick={() => setPhase(prep ? 'prep' : 'beep')} className="mt-3 inline-flex items-center gap-2 rounded bg-[#1f3b57] px-4 py-2 text-sm text-white"><Mic size={16} /> Start</button>}
          {phase === 'prep' && <button onClick={() => setPhase('beep')} className="mt-3 text-xs text-gray-500 underline">Saya sudah siap — mulai bicara</button>}
          {phase === 'rec' && <button onClick={() => { rec.stop(); setPhase('review') }} className="mt-3 inline-flex items-center gap-2 rounded border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50"><Square size={14} /> Stop early</button>}
        </div>
      </div>

      {rec.error && <p className="rounded bg-amber-50 p-3 text-sm text-warn">{rec.error}</p>}
      {(phase === 'rec' || phase === 'review') && (
        <div className="rounded-lg border border-gray-300 bg-white p-4">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-semibold">Transkrip {asrSupported && rec.status !== 'error' ? '(otomatis — bisa dikoreksi)' : '(ketik jawaban Anda)'}</span>
            {!asrSupported && <span className="text-xs text-gray-500">Speech recognition tidak tersedia di browser ini</span>}
          </div>
          <textarea value={rec.transcript + (rec.interim ? ' ' + rec.interim : '')} onChange={e => rec.setTranscript(e.target.value)} disabled={phase === 'rec' && asrSupported && rec.status === 'recording'} rows={4}
            className="w-full rounded border border-gray-300 p-2 text-sm outline-none focus:border-[#1f3b57]" placeholder={asrSupported ? 'Transkrip muncul saat Anda bicara…' : 'Ketik apa yang Anda ucapkan…'} />
          {phase === 'review' && blobUrl && <audio controls src={blobUrl} className="mt-2 w-full" />}
          {phase === 'review' && (
            <div className="mt-3 flex justify-end">
              <button onClick={finish} className="rounded bg-[#1f3b57] px-5 py-2 text-sm font-semibold text-white hover:bg-[#28496b]">{confirmLabel}</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
