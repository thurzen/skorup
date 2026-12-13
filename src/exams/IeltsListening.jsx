import { useMemo, useState } from 'react'
import { ieltsListening as defaultExam } from '../data/ielts.js'
import { IeltsHeader, QuestionPalette } from '../components/exam/ExamChrome.jsx'
import { AudioStage } from '../components/exam/Media.jsx'
import { Question, isAnswered } from '../components/exam/questions.jsx'
import { useCountdown, mmss } from '../lib/useCountdown.js'
import { buildObjectiveResult, ConfirmSubmit, TimeUpOverlay, useFlags } from './common.jsx'

// Flow: [Part n: read questions -> audio plays once] ... -> 2-minute review -> auto-submit.
export default function IeltsListening({ exam = defaultExam, strict, candidate, onFinish }) {
  const [partIdx, setPartIdx] = useState(0)
  const [phase, setPhase] = useState('read') // read | play | review
  const [answers, setAnswers] = useState({})
  const [flagged, toggleFlag] = useFlags()
  const allQ = useMemo(() => exam.parts.flatMap(p => p.groups.flatMap(g => g.questions)), [])
  const [current, setCurrent] = useState(allQ[0].id)
  const [confirm, setConfirm] = useState(false)
  const [timeUp, setTimeUp] = useState(false)
  const part = exam.parts[partIdx]

  const submit = () => onFinish(buildObjectiveResult({ test: 'IELTS', questions: allQ, answers }))

  const readLeft = useCountdown(part.readSeconds, { running: phase === 'read', key: `r${partIdx}`, onExpire: () => setPhase('play') })
  const reviewLeft = useCountdown(exam.reviewSeconds, { running: phase === 'review', onExpire: () => { setTimeUp(true); setTimeout(submit, 1200) } })

  const audioEnded = () => {
    if (partIdx < exam.parts.length - 1) { setPartIdx(i => i + 1); setPhase('read') }
    else setPhase('review')
  }

  const answered = new Set(allQ.filter(q => isAnswered(q, answers[q.id])).map(q => q.id))
  const visibleParts = exam.parts.map((p, i) => ({ label: p.title, ids: p.groups.flatMap(g => g.questions.map(q => q.id)), i }))
  const jump = (id) => {
    const pi = visibleParts.findIndex(p => p.ids.includes(id))
    if (phase !== 'review' && pi !== partIdx) return // during audio, stay on the current part
    setCurrent(id)
    document.getElementById(`q-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
  const shownParts = phase === 'review' ? exam.parts : [part]
  const idx = allQ.findIndex(q => q.id === current)

  return (
    <div className="exam-font flex h-dvh flex-col bg-white text-[15px] text-ink">
      <IeltsHeader candidate={candidate} title="Listening" secondsLeft={phase === 'review' ? reviewLeft : null} />
      <div className="shrink-0 space-y-2 border-b border-gray-300 bg-[#f1f3f5] px-4 py-3">
        {phase === 'read' && (
          <div className="flex items-center justify-between gap-4">
            <div><div className="font-semibold">{part.title}</div><div className="text-sm">{part.intro}</div></div>
            <div className="text-right text-sm">Audio dimulai dalam <b className="tabular-nums">{readLeft}s</b>
              {!strict && <button onClick={() => setPhase('play')} className="ml-3 rounded border border-gray-400 px-2 py-0.5 text-xs">Mulai sekarang</button>}
            </div>
          </div>
        )}
        {phase === 'play' && <AudioStage key={partIdx} script={part.script} accent={part.accent} strict={strict} onEnded={audioEnded} label={`${part.title} — audio is playing`} compact />}
        {phase === 'review' && (
          <div className="flex items-center justify-between gap-4">
            <div><div className="font-semibold">Review time</div><div className="text-sm">You now have 2 minutes to check your answers.</div></div>
            <span className="rounded bg-[#1f3b57] px-3 py-1 font-semibold text-white tabular-nums">{mmss(reviewLeft)}</span>
          </div>
        )}
      </div>

      <div className="min-h-0 flex-1 overflow-auto">
        <div className="mx-auto max-w-3xl p-6">
          {shownParts.map(p => (
            <div key={p.title} className="mb-8">
              {phase === 'review' && <h2 className="mb-3 text-lg font-bold">{p.title}</h2>}
              {p.groups.map(g => (
                <section key={g.heading} className="mb-6">
                  <h3 className="font-bold">{g.heading}</h3>
                  <p className="mb-3 text-sm text-gray-700">{g.instructions}</p>
                  <div className={g.formTitle ? 'rounded border border-gray-300 p-4' : ''}>
                    {g.formTitle && <h4 className="mb-2 text-center font-bold">{g.formTitle}</h4>}
                    {g.questions.map(q => (
                      <div key={q.id} onFocus={() => setCurrent(q.id)}>
                        <Question q={q} value={answers[q.id]} onChange={v => setAnswers(a => ({ ...a, [q.id]: v }))} />
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ))}
        </div>
      </div>

      <QuestionPalette parts={visibleParts} current={current} answered={answered} flagged={flagged}
        onJump={jump} onToggleFlag={toggleFlag}
        onPrev={() => idx > 0 && jump(allQ[idx - 1].id)} onNext={() => idx < allQ.length - 1 && jump(allQ[idx + 1].id)}
        onSubmit={() => (phase === 'review' || !strict ? setConfirm(true) : null)}
        submitLabel={phase === 'review' || !strict ? 'Submit' : 'Submit (after audio)'} />
      <ConfirmSubmit open={confirm} onClose={() => setConfirm(false)} onConfirm={submit} unanswered={allQ.length - answered.size} flagged={flagged.size} />
      <TimeUpOverlay show={timeUp} />
    </div>
  )
}
