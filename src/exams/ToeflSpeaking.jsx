import { useEffect, useState } from 'react'
import { toeflSpeaking as defaultExam } from '../data/toefl.js'
import { ToeflHeader } from '../components/exam/ExamChrome.jsx'
import { AudioStage, SpeakingResponse } from '../components/exam/Media.jsx'
import Notepad from '../components/Notepad.jsx'
import { speakOnce } from '../lib/audio.js'
import { useCountdown } from '../lib/useCountdown.js'
import { evaluateSpeaking } from '../api/client.js'
import { putRecording } from '../store/idb.js'
import { uid } from '../store/store.js'

// Each task: [read 45s -> text disappears] -> [listen] -> question read aloud -> beep -> prep -> beep -> respond.
export default function ToeflSpeaking({ exam = defaultExam, strict, onFinish }) {
  const [ti, setTi] = useState(0)
  const t = exam.tasks[ti]
  const firstPhase = (task) => (task.reading ? 'read' : task.conversation ? 'listen' : 'question')
  const [phase, setPhase] = useState(firstPhase(t))
  const [results, setResults] = useState([])

  const readLeft = useCountdown(t.reading?.seconds || 0, { running: phase === 'read', key: ti, onExpire: () => setPhase('listen') })

  useEffect(() => {
    if (phase !== 'question') return
    let cancel = false
    const c = speakOnce(t.question, 'Narrator', 'en-US')
    c.promise.then(() => { if (!cancel) setPhase('respond') })
    return () => { cancel = true; c.stop() }
  }, [phase, t])

  async function done(res) {
    const recId = res.blob ? uid() : null
    if (recId) await putRecording(recId, res.blob).catch(() => {})
    const all = [...results, { ...res, recId, task: t }]
    setResults(all)
    if (ti < exam.tasks.length - 1) {
      const nt = exam.tasks[ti + 1]
      setTi(ti + 1); setPhase(firstPhase(nt)); return
    }
    setPhase('scoring')
    const evals = await Promise.all(all.map(r => evaluateSpeaking({ test: 'TOEFL', task: r.task.evalTask, prompt: r.task.question, transcript: r.transcript, ...r.metrics, keywords: r.task.keywords || [], sourcePoints: r.task.sourcePoints || [] })))
    const avg = evals.reduce((s, e) => s + e.overall, 0) / evals.length // 0..4
    onFinish({
      scaled: Math.round(avg / 4 * 30),
      details: {
        speaking: all.map((r, i) => ({ label: r.task.name, prompt: r.task.question, transcript: r.transcript, recId: r.recId, eval: evals[i] })),
        source: evals[0].source,
      },
    })
  }

  return (
    <div className="exam-font flex min-h-dvh flex-col bg-white text-[15px] text-ink">
      <ToeflHeader section="Speaking" label={`${t.label} · ${t.name}`} secondsLeft={phase === 'read' ? readLeft : null} hideable={false} />
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-4 p-6">
        {phase === 'read' && (
          <div className="rounded-lg border border-gray-300 p-6">
            <div className="mb-2 text-sm text-gray-600">Reading Time: {readLeft} seconds</div>
            <h2 className="mb-3 text-center text-lg font-bold">{t.reading.title}</h2>
            <p className="leading-7">{t.reading.text}</p>
            {!strict && <button onClick={() => setPhase('listen')} className="mt-4 rounded bg-[#1f3b57] px-3 py-1 text-sm text-white">Selesai membaca</button>}
          </div>
        )}
        {phase === 'listen' && (
          <div className="grid gap-4 md:grid-cols-[1fr_280px]">
            <div className="space-y-3">
              {t.reading && <p className="rounded bg-gray-50 p-3 text-sm text-gray-600">The reading passage is no longer available. Now listen.</p>}
              <AudioStage key={ti} script={t.conversation} accent="en-US" strict={strict} onEnded={() => setPhase('question')} />
            </div>
            <div className="h-72 rounded border border-gray-300"><Notepad inline storeKey={`${exam.id}-${ti}`} title="Notes" /></div>
          </div>
        )}
        {(phase === 'question' || phase === 'respond') && (
          <div className="rounded-lg border border-gray-300 bg-gray-50 p-5">
            <div className="mb-1 text-xs font-semibold text-gray-500 uppercase">{t.label}</div>
            <p className="text-lg leading-relaxed">{t.question}</p>
          </div>
        )}
        {phase === 'respond' && (
          <SpeakingResponse key={ti} prep={t.prep} respond={t.respond} onComplete={done} confirmLabel={ti < exam.tasks.length - 1 ? 'Next' : 'Finish section'} />
        )}
        {phase === 'scoring' && <div className="rounded-lg border border-gray-300 p-6 text-center">Menilai Delivery, Language Use & Topic Development…</div>}
      </main>
    </div>
  )
}
