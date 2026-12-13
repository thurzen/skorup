import { useState } from 'react'
import { Dialog, Button } from '../components/ui.jsx'
import { grade, maxPoints, answerText, correctText } from '../components/exam/questions.jsx'
import { objectiveScore } from '../lib/scoring.js'

const TYPE_LABEL = { tfng: 'True / False / Not Given', ynng: 'Yes / No / Not Given', gap: 'Completion (gap-fill)', mcq: 'Multiple choice', multi: 'Multiple answers', match: 'Matching headings' }

export function buildObjectiveResult({ test, questions, answers }) {
  let earned = 0, max = 0
  const rows = questions.map(q => {
    const pts = grade(q, answers[q.id])
    earned += pts; max += maxPoints(q)
    return { id: q.id, text: q.text || q.sentence, your: answerText(q, answers[q.id]), correct: correctText(q), ok: pts === maxPoints(q), partial: pts > 0 && pts < maxPoints(q), explain: q.explain, category: q.category || TYPE_LABEL[q.type] || q.type, options: q.options }
  })
  return { scaled: objectiveScore(test, earned, max), score: { correct: earned, total: max }, details: { questions: rows } }
}

export function ConfirmSubmit({ open, onClose, onConfirm, unanswered = 0, flagged = 0, title = 'Submit section?' }) {
  return (
    <Dialog open={open} onClose={onClose} title={title}
      footer={<><Button variant="outline" onClick={onClose}>Kembali</Button><Button variant="exam" onClick={onConfirm}>Submit</Button></>}>
      <p>Setelah submit, Anda tidak bisa mengubah jawaban.</p>
      {(unanswered > 0 || flagged > 0) && (
        <ul className="mt-3 list-disc pl-5 text-warn">
          {unanswered > 0 && <li>{unanswered} soal belum dijawab.</li>}
          {flagged > 0 && <li>{flagged} soal masih ditandai Review.</li>}
        </ul>
      )}
    </Dialog>
  )
}

export function useFlags() {
  const [flagged, setFlagged] = useState(new Set())
  const toggle = (id) => setFlagged(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })
  return [flagged, toggle]
}

export function TimeUpOverlay({ show }) {
  if (!show) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="rounded-lg bg-white px-8 py-6 text-center shadow-xl">
        <div className="text-lg font-semibold">Time is up</div>
        <p className="text-sm text-gray-600">Jawaban Anda dikirim otomatis…</p>
      </div>
    </div>
  )
}
