import { useState } from 'react'
import { toeflReading as defaultExam } from '../data/toefl.js'
import { SplitPane, ToeflHeader } from '../components/exam/ExamChrome.jsx'
import { Question, isAnswered } from '../components/exam/questions.jsx'
import { useCountdown } from '../lib/useCountdown.js'
import { buildObjectiveResult, ConfirmSubmit, TimeUpOverlay } from './common.jsx'
import { cn } from '../components/ui.jsx'

// Linear TOEFL reading: Back / Next / Review, section timer auto-submits at 00:00.
export default function ToeflReading({ exam = defaultExam, strict, onFinish }) {
  const qs = exam.questions
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState({})
  const [review, setReview] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [timeUp, setTimeUp] = useState(false)
  const q = qs[i]

  const submit = () => onFinish(buildObjectiveResult({ test: 'TOEFL', questions: qs, answers }))
  const left = useCountdown(exam.minutes * 60, { onExpire: () => { if (strict) { setTimeUp(true); setTimeout(submit, 1200) } } })

  // Render paragraph with optional insertion squares / highlighted vocabulary word.
  const renderPara = (text, pi) => {
    const isFocus = q.para === pi + 1
    let content = [text]
    if (q.type === 'insert' && isFocus) {
      content = text.split(/(\[[A-D]\])/).map((part, k) => {
        const m = part.match(/\[([A-D])\]/)
        if (!m) return part
        const idx = m[1].charCodeAt(0) - 65
        return (
          <button key={k} onClick={() => setAnswers(a => ({ ...a, [q.id]: idx }))} aria-label={`Insert at square ${m[1]}`}
            className={cn('mx-0.5 inline-flex items-center rounded px-1 align-baseline font-bold', answers[q.id] === idx ? 'bg-[#1f3b57] text-white' : 'text-[#1f3b57] hover:bg-blue-50')}>
            {answers[q.id] === idx ? <span className="font-semibold">{q.sentence}</span> : '■'}
          </button>
        )
      })
    } else {
      content = [text.replace(/\s?\[[A-D]\]/g, '')]
      if (q.highlight && isFocus) {
        const [a, ...rest] = content[0].split(q.highlight)
        content = [a, <mark key="h" className="bg-gray-300 px-0.5">{q.highlight}</mark>, rest.join(q.highlight)]
      }
    }
    return (
      <p key={pi} className={cn('mb-4 leading-7', isFocus && q.type !== 'summary' && 'border-l-4 border-[#1f3b57] pl-3')}>
        {isFocus && q.type !== 'summary' && <span className="mr-1 text-[#1f3b57]">➜</span>}{content}
      </p>
    )
  }

  const answeredCount = qs.filter(x => isAnswered(x, answers[x.id])).length

  return (
    <div className="exam-font flex h-dvh flex-col bg-white text-[15px] text-ink">
      <ToeflHeader section="Reading" label={`Question ${i + 1} of ${qs.length}`} secondsLeft={left}>
        <button onClick={() => setReview(r => !r)} className="rounded border border-white/40 px-3 py-1 text-sm hover:bg-white/10">{review ? 'Return' : 'Review'}</button>
        <button onClick={() => { setReview(false); setI(Math.max(0, i - 1)) }} disabled={i === 0} className="rounded bg-white/15 px-3 py-1 text-sm hover:bg-white/25 disabled:opacity-40">Back</button>
        {i < qs.length - 1
          ? <button onClick={() => { setReview(false); setI(i + 1) }} className="rounded bg-white px-4 py-1 text-sm font-semibold text-[#1f3b57] hover:bg-gray-100">Next</button>
          : <button onClick={() => setConfirm(true)} className="rounded bg-accent px-4 py-1 text-sm font-semibold text-ink">Submit</button>}
      </ToeflHeader>

      {review ? (
        <div className="mx-auto w-full max-w-2xl flex-1 overflow-auto p-6">
          <h2 className="mb-3 text-lg font-bold">Review Questions</h2>
          <table className="w-full text-sm">
            <thead><tr className="border-b text-left"><th className="py-2">#</th><th>Type</th><th>Status</th></tr></thead>
            <tbody>{qs.map((x, k) => (
              <tr key={x.id} className="cursor-pointer border-b hover:bg-gray-50" onClick={() => { setI(k); setReview(false) }}>
                <td className="py-2">{k + 1}</td><td>{x.category}</td>
                <td>{isAnswered(x, answers[x.id]) ? 'Answered' : <span className="font-semibold text-bad">Not answered</span>}</td>
              </tr>))}
            </tbody>
          </table>
        </div>
      ) : q.type === 'summary' ? (
        <div className="mx-auto w-full max-w-3xl flex-1 overflow-auto p-6">
          <Question q={q} variant="toefl" value={answers[q.id]} onChange={v => setAnswers(a => ({ ...a, [q.id]: v }))} />
          <p className="mt-4 text-xs text-gray-500">This question is worth 2 points.</p>
        </div>
      ) : (
        <SplitPane initial={45}
          left={<div className="p-6"><Question q={q} variant="toefl" value={answers[q.id]} onChange={v => setAnswers(a => ({ ...a, [q.id]: v }))} /></div>}
          right={<div className="p-6"><h2 className="mb-4 text-center text-lg font-bold">{exam.passage.title}</h2>{exam.passage.paragraphs.map(renderPara)}</div>}
        />
      )}
      <ConfirmSubmit open={confirm} onClose={() => setConfirm(false)} onConfirm={submit} unanswered={qs.length - answeredCount} title="Submit Reading section?" />
      <TimeUpOverlay show={timeUp} />
    </div>
  )
}
