import { useEffect, useState } from 'react'
import { UserRound } from 'lucide-react'
import { ieltsSpeaking as defaultExam } from '../data/ielts.js'
import { IeltsHeader } from '../components/exam/ExamChrome.jsx'
import { SpeakingResponse } from '../components/exam/Media.jsx'
import { speakOnce } from '../lib/audio.js'
import { evaluateSpeaking } from '../api/client.js'
import { roundIelts } from '../lib/evaluator/index.js'
import { putRecording } from '../store/idb.js'
import { uid } from '../store/store.js'

export default function IeltsSpeaking({ exam = defaultExam, candidate, onFinish }) {
  const [step, setStep] = useState(0)
  const [phase, setPhase] = useState('ask') // ask | answer | scoring
  const [responses, setResponses] = useState([])
  const s = exam.steps[step]

  useEffect(() => {
    if (phase !== 'ask') return
    let cancel = false
    const c = speakOnce(s.question, 'Examiner (M)')
    c.promise.then(() => { if (!cancel) setPhase('answer') })
    return () => { cancel = true; c.stop() }
  }, [step, phase, s])

  async function done(res) {
    const recId = res.blob ? uid() : null
    if (recId) await putRecording(recId, res.blob).catch(() => {})
    const all = [...responses, { ...res, recId, step: s }]
    setResponses(all)
    if (step < exam.steps.length - 1) { setStep(step + 1); setPhase('ask'); return }
    setPhase('scoring')
    const evals = await Promise.all(all.map(r => evaluateSpeaking({ test: 'IELTS', task: r.step.task, prompt: r.step.question, transcript: r.transcript, ...r.metrics, keywords: r.step.keywords })))
    // Part 2 (long turn) is weighted double, mirroring how examiners rely on it for fluency evidence.
    const weights = all.map(r => (r.step.part === 'Part 2' ? 2 : 1))
    const band = roundIelts(evals.reduce((sum, e, i) => sum + e.overall * weights[i], 0) / weights.reduce((a, b) => a + b, 0))
    const keys = evals[0].criteria.map(c => c.key)
    const criteria = keys.map((k, ci) => ({ ...evals[0].criteria[ci], band: roundIelts(evals.reduce((sum, e) => sum + e.criteria[ci].band, 0) / evals.length) }))
    onFinish({
      scaled: band,
      details: {
        speaking: all.map((r, i) => ({ label: `${r.step.part}`, prompt: r.step.cueCard ? r.step.cueCard.title : r.step.question, transcript: r.transcript, recId: r.recId, eval: evals[i] })),
        criteria,
        source: evals[0].source,
      },
    })
  }

  return (
    <div className="exam-font flex min-h-dvh flex-col bg-[#f4f5f7] text-ink">
      <IeltsHeader candidate={candidate} title={`Speaking — ${s.part}`} secondsLeft={null} />
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-4 p-6">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span className="font-semibold text-ink">{s.part}</span>
          <span>Question {step + 1} of {exam.steps.length}</span>
        </div>
        <div className="flex gap-4 rounded-lg border border-gray-300 bg-white p-5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1f3b57] text-white"><UserRound size={22} /></div>
          <div>
            <div className="mb-1 text-xs font-semibold text-gray-500 uppercase">Examiner {phase === 'ask' && '· speaking…'}</div>
            <p className="text-lg leading-relaxed">{s.question}</p>
          </div>
        </div>

        {s.cueCard && (
          <div className="rounded-lg border-2 border-gray-800 bg-white p-5">
            <p className="mb-2 font-bold">{s.cueCard.title}</p>
            <p className="text-sm">You should say:</p>
            <ul className="mb-2 ml-6 list-disc text-sm">{s.cueCard.points.map(p => <li key={p}>{p}</li>)}</ul>
            <p className="text-sm">{s.cueCard.explain}</p>
            {phase === 'answer' && (
              <textarea rows={3} placeholder="Notes (kata kunci, bukan kalimat penuh)…" className="mt-3 w-full rounded border border-gray-300 bg-[#fffdf5] p-2 font-mono text-sm outline-none" aria-label="Preparation notes" />
            )}
          </div>
        )}

        {phase === 'answer' && (
          <SpeakingResponse key={step} prep={s.prep} respond={s.respond} onComplete={done} confirmLabel={step < exam.steps.length - 1 ? 'Next question' : 'Finish test'} />
        )}
        {phase === 'scoring' && <div className="rounded-lg bg-white p-6 text-center">Menilai jawaban Anda berdasarkan 4 kriteria IELTS…</div>}
      </main>
    </div>
  )
}
