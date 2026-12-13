import { useState } from 'react'
import { ieltsWriting as defaultExam, ieltsWritingChart, ieltsWritingGeneralTask1 } from '../data/ielts.js'
import { Chart, IeltsHeader, SplitPane } from '../components/exam/ExamChrome.jsx'
import { useCountdown } from '../lib/useCountdown.js'
import { saveExamDraft, useStore } from '../store/store.js'
import { evaluateWriting } from '../api/client.js'
import { roundIelts } from '../lib/evaluator/index.js'
import { ConfirmSubmit, TimeUpOverlay } from './common.jsx'
import { cn } from '../components/ui.jsx'

export const countWords = (t) => (t.trim().match(/\S+/g) || []).length

export default function IeltsWriting({ exam = defaultExam, strict, candidate, onFinish, ieltsModule = 'Academic' }) {
  const tasks = ieltsModule === 'General' ? [exam.generalTask1 || ieltsWritingGeneralTask1, exam.tasks[1]] : exam.tasks
  const draft = useStore(s => s.examState[exam.id]) || {}
  const [texts, setTexts] = useState(draft.texts || { task1: '', task2: '' })
  const [tab, setTab] = useState(0)
  const [confirm, setConfirm] = useState(false)
  const [busy, setBusy] = useState(false)
  const [timeUp, setTimeUp] = useState(false)

  async function submit() {
    setConfirm(false); setBusy(true)
    const evals = await Promise.all(tasks.map(t => evaluateWriting({ test: 'IELTS', task: t.evalTask, prompt: t.prompt, text: texts[t.key], keywords: t.keywords })))
    // Task 2 counts twice as much as Task 1 in the official Writing band.
    const band = roundIelts((evals[0].overall + 2 * evals[1].overall) / 3)
    onFinish({
      scaled: band,
      details: {
        writing: tasks.map((t, i) => ({ label: t.label === 'Part 1' ? 'Task 1' : 'Task 2', prompt: t.prompt, text: texts[t.key], eval: evals[i] })),
        source: evals[0].source,
      },
    })
  }
  const left = useCountdown(exam.minutes * 60, { onExpire: () => { if (strict) { setTimeUp(true); setTimeout(submit, 1000) } } })

  const set = (key, v) => {
    const next = { ...texts, [key]: v }
    setTexts(next)
    saveExamDraft(exam.id, { texts: next })
  }
  const t = tasks[tab]
  const wc = countWords(texts[t.key])

  return (
    <div className="exam-font flex h-dvh flex-col bg-white text-[15px] text-ink">
      <IeltsHeader candidate={candidate} title="Writing" secondsLeft={left} />
      <div className="shrink-0 border-b border-gray-300 bg-[#f1f3f5] px-4 py-2">
        <div className="font-semibold">{t.label}</div>
        <div className="text-sm">You should spend about {t.suggestedMinutes} minutes on this task. Write at least {t.minWords} words.</div>
      </div>
      <SplitPane
        left={
          <div className="space-y-4 p-6">
            <p className="whitespace-pre-line">{t.prompt}</p>
            {t.chart && <Chart data={exam.chart || ieltsWritingChart} />}
          </div>
        }
        right={
          <div className="flex h-full flex-col p-4">
            <textarea value={texts[t.key]} onChange={e => set(t.key, e.target.value)} spellCheck={false} autoCorrect="off" autoCapitalize="off"
              aria-label={`${t.label} response`}
              className="min-h-[50vh] flex-1 resize-none rounded border border-gray-400 p-3 leading-7 outline-none focus:border-[#1f3b57]" />
            <div className={cn('mt-2 text-right text-sm', wc < t.minWords ? 'text-gray-600' : 'text-ok')}>Word count: <b className="tabular-nums">{wc}</b></div>
          </div>
        }
      />
      <footer className="flex shrink-0 items-center gap-2 border-t border-gray-300 bg-white px-3 py-2">
        {tasks.map((task, i) => (
          <button key={task.key} onClick={() => setTab(i)} className={cn('rounded px-3 py-1.5 text-sm font-semibold', tab === i ? 'bg-[#1f3b57] text-white' : 'border border-gray-400 hover:bg-gray-100')}>
            {task.label} <span className="ml-1 font-normal opacity-80">{countWords(texts[task.key])} words</span>
          </button>
        ))}
        <button onClick={() => setConfirm(true)} disabled={busy} className="ml-auto h-8 rounded bg-[#1f3b57] px-4 text-sm font-semibold text-white hover:bg-[#28496b] disabled:opacity-50">{busy ? 'Menilai esai…' : 'Submit'}</button>
      </footer>
      <ConfirmSubmit open={confirm} onClose={() => setConfirm(false)} onConfirm={submit} unanswered={tasks.filter(x => countWords(texts[x.key]) < 20).length} />
      <TimeUpOverlay show={timeUp} />
    </div>
  )
}
