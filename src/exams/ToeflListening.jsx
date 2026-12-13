import { useState } from 'react'
import { Headphones } from 'lucide-react'
import { toeflListening as defaultExam } from '../data/toefl.js'
import { ToeflHeader } from '../components/exam/ExamChrome.jsx'
import { AudioStage } from '../components/exam/Media.jsx'
import Notepad from '../components/Notepad.jsx'
import { Question, isAnswered } from '../components/exam/questions.jsx'
import { useCountdown } from '../lib/useCountdown.js'
import { playScript } from '../lib/audio.js'
import { buildObjectiveResult, ConfirmSubmit, TimeUpOverlay } from './common.jsx'

// Lecture plays once (notes allowed) -> one-way questions (Next + OK, no Back) with section timer.
export default function ToeflListening({ exam = defaultExam, strict, onFinish }) {
  const [phase, setPhase] = useState('lecture')
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState({})
  const [confirm, setConfirm] = useState(false)
  const [timeUp, setTimeUp] = useState(false)
  const [replayed, setReplayed] = useState({})
  const qs = exam.questions
  const q = qs[i]

  const submit = () => onFinish(buildObjectiveResult({ test: 'TOEFL', questions: qs, answers }))
  const left = useCountdown(exam.minutes * 60, { running: phase === 'questions', onExpire: () => { if (strict) { setTimeUp(true); setTimeout(submit, 1200) } } })

  const next = () => {
    if (!isAnswered(q, answers[q.id])) return
    if (i < qs.length - 1) setI(i + 1)
    else setConfirm(true)
  }

  return (
    <div className="exam-font flex h-dvh flex-col bg-white text-[15px] text-ink">
      <ToeflHeader section="Listening" label={phase === 'lecture' ? exam.context : `Question ${i + 1} of ${qs.length}`} secondsLeft={phase === 'questions' ? left : null}>
        {phase === 'questions' && (
          <button onClick={next} disabled={!isAnswered(q, answers[q.id])} className="rounded bg-white px-4 py-1 text-sm font-semibold text-[#1f3b57] hover:bg-gray-100 disabled:opacity-40">
            {i < qs.length - 1 ? 'Next' : 'Submit'}
          </button>
        )}
      </ToeflHeader>

      {phase === 'lecture' ? (
        <div className="grid min-h-0 flex-1 gap-0 md:grid-cols-[1fr_340px]">
          <div className="flex flex-col items-center justify-center gap-6 p-8">
            <div className="flex h-40 w-64 items-center justify-center rounded-lg bg-gradient-to-br from-[#1f3b57] to-[#0f4c4a] text-white">
              <div className="text-center"><Headphones size={40} className="mx-auto mb-2 opacity-90" /><div className="text-sm opacity-90">{exam.imageLabel || 'Lecture'}</div></div>
            </div>
            <div className="w-full max-w-lg"><AudioStage script={exam.script} accent={exam.accent} strict={strict} onEnded={() => setPhase('questions')} /></div>
            <p className="max-w-lg text-center text-sm text-gray-600">Anda boleh membuat catatan di panel kanan. Catatan tetap terlihat saat menjawab soal.</p>
          </div>
          <div className="min-h-64 border-l border-gray-300"><Notepad inline storeKey={exam.id} title="Notes" /></div>
        </div>
      ) : (
        <div className="grid min-h-0 flex-1 md:grid-cols-[1fr_300px]">
          <div className="overflow-auto p-8">
            <div className="mx-auto max-w-2xl">
              {q.replay && (
                <div className="mb-4 flex items-center gap-3 rounded border border-gray-300 bg-gray-50 p-3 text-sm">
                  <Headphones size={18} />
                  <span className="flex-1 italic">Listen again to part of the lecture.</span>
                  <button disabled={replayed[q.id]} onClick={() => { setReplayed(r => ({ ...r, [q.id]: true })); playScript([{ speaker: 'Professor (M)', text: q.replay }], { accent: exam.accent }) }}
                    className="rounded bg-[#1f3b57] px-3 py-1 text-white disabled:opacity-40">{replayed[q.id] ? 'Played' : 'Play excerpt'}</button>
                </div>
              )}
              <Question q={q} variant="toefl" value={answers[q.id]} onChange={v => setAnswers(a => ({ ...a, [q.id]: v }))} />
              <p className="mt-6 text-xs text-gray-500">Anda tidak dapat kembali ke soal sebelumnya setelah menekan Next.</p>
            </div>
          </div>
          <div className="border-l border-gray-300"><Notepad inline storeKey={exam.id} title="Your notes" /></div>
        </div>
      )}
      <ConfirmSubmit open={confirm} onClose={() => setConfirm(false)} onConfirm={submit} title="Submit Listening section?" />
      <TimeUpOverlay show={timeUp} />
    </div>
  )
}
