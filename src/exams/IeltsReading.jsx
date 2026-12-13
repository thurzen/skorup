import { useMemo, useRef, useState } from 'react'
import { ieltsReading as defaultExam } from '../data/ielts.js'
import { IeltsHeader, QuestionPalette, SplitPane } from '../components/exam/ExamChrome.jsx'
import HighlightText from '../components/exam/HighlightText.jsx'
import { Question, isAnswered, roman } from '../components/exam/questions.jsx'
import { useCountdown } from '../lib/useCountdown.js'
import { saveExamDraft, useStore } from '../store/store.js'
import { buildObjectiveResult, ConfirmSubmit, TimeUpOverlay, useFlags } from './common.jsx'

export default function IeltsReading({ exam = defaultExam, strict, candidate, onFinish }) {
  const draft = useStore(s => s.examState[exam.id]) || {}
  const [answers, setAnswers] = useState(draft.answers || {})
  const [highlights, setHighlights] = useState(draft.highlights || [])
  const [flagged, toggleFlag] = useFlags()
  const allQ = useMemo(() => exam.groups.flatMap(g => g.questions), [])
  const [current, setCurrent] = useState(allQ[0].id)
  const [confirm, setConfirm] = useState(false)
  const [timeUp, setTimeUp] = useState(false)
  const qPane = useRef(null)

  const submit = () => onFinish({ ...buildObjectiveResult({ test: 'IELTS', questions: allQ, answers }), extra: { highlights: highlights.length } })
  const left = useCountdown(exam.minutes * 60, { onExpire: () => { if (strict) { setTimeUp(true); setTimeout(submit, 1200) } } })

  const setAns = (id, v) => {
    setAnswers(prev => {
      const next = { ...prev, [id]: v }
      saveExamDraft(exam.id, { answers: next })
      return next
    })
  }
  const setHl = (h) => { setHighlights(h); saveExamDraft(exam.id, { highlights: h }) }

  const jump = (id) => {
    setCurrent(id)
    const el = document.getElementById(`q-${id}`)
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setTimeout(() => el?.querySelector('input,button')?.focus({ preventScroll: true }), 300)
  }
  const idx = allQ.findIndex(q => q.id === current)
  const answered = new Set(allQ.filter(q => isAnswered(q, answers[q.id])).map(q => q.id))
  const passage = exam.passages[0]

  return (
    <div className="exam-font flex h-dvh flex-col bg-white text-[15px] text-ink">
      <IeltsHeader candidate={candidate} title="Reading" secondsLeft={left} />
      <div className="shrink-0 border-b border-gray-300 bg-[#f1f3f5] px-4 py-2">
        <div className="font-semibold">Part 1</div>
        <div className="text-sm">Read the text and answer questions 1–13.</div>
      </div>
      <SplitPane
        left={
          <div className="p-6">
            <h2 className="mb-1 text-xl font-bold">{passage.title}</h2>
            <p className="mb-4 text-xs text-gray-500">Tip: blok teks (di HP: tekan lama) untuk highlight atau menambah catatan.</p>
            <HighlightText paragraphs={passage.paragraphs} highlights={highlights} onChange={setHl} />
          </div>
        }
        right={
          <div ref={qPane} className="p-6">
            {exam.groups.map(g => (
              <section key={g.heading} className="mb-8">
                <h3 className="font-bold">{g.heading}</h3>
                <p className="mb-3 text-sm whitespace-pre-line text-gray-700">{g.instructions}</p>
                {g.type === 'tfng' && (
                  <table className="mb-3 text-sm"><tbody>
                    <tr><td className="pr-4 font-bold">TRUE</td><td>if the statement agrees with the information</td></tr>
                    <tr><td className="pr-4 font-bold">FALSE</td><td>if the statement contradicts the information</td></tr>
                    <tr><td className="pr-4 font-bold">NOT GIVEN</td><td>if there is no information on this</td></tr>
                  </tbody></table>
                )}
                {g.type === 'ynng' && (
                  <table className="mb-3 text-sm"><tbody>
                    <tr><td className="pr-4 font-bold">YES</td><td>if the statement agrees with the views of the writer</td></tr>
                    <tr><td className="pr-4 font-bold">NO</td><td>if the statement contradicts the views of the writer</td></tr>
                    <tr><td className="pr-4 font-bold">NOT GIVEN</td><td>if it is impossible to say what the writer thinks about this</td></tr>
                  </tbody></table>
                )}
                {g.type === 'match' && (
                  <div className="mb-3 rounded border border-gray-300 p-3 text-sm">
                    <div className="mb-1 font-bold">List of Headings</div>
                    <ol>{g.options.map((o, i) => <li key={i} className="flex gap-3"><span className="w-8 font-semibold">{roman(i)}</span>{o}</li>)}</ol>
                  </div>
                )}
                {g.questions.map(q => (
                  <div key={q.id} onFocus={() => setCurrent(q.id)} onClick={() => setCurrent(q.id)}
                    className={current === q.id ? 'rounded-md bg-[#f7fafc] ring-1 ring-[#1f3b57]/20' : ''}>
                    <Question q={q} value={answers[q.id]} onChange={v => setAns(q.id, v)} />
                  </div>
                ))}
              </section>
            ))}
          </div>
        }
      />
      <QuestionPalette
        parts={[{ label: 'Part 1', ids: allQ.map(q => q.id) }]}
        current={current} answered={answered} flagged={flagged}
        onJump={jump} onToggleFlag={toggleFlag}
        onPrev={() => idx > 0 && jump(allQ[idx - 1].id)}
        onNext={() => idx < allQ.length - 1 && jump(allQ[idx + 1].id)}
        onSubmit={() => setConfirm(true)}
      />
      <ConfirmSubmit open={confirm} onClose={() => setConfirm(false)} onConfirm={submit} unanswered={allQ.length - answered.size} flagged={flagged.size} />
      <TimeUpOverlay show={timeUp} />
    </div>
  )
}
