import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, ArrowRight, Calculator, CheckCircle2, Lightbulb, ListChecks, Zap } from 'lucide-react'
import { moduleById } from '../data/modules.js'
import { setState, useStore } from '../store/store.js'
import { Question, grade } from '../components/exam/questions.jsx'
import { Badge, Button, Card } from '../components/ui.jsx'
import { nextSet, skillName } from '../data/catalog.js'

export default function ModulePage() {
  const { moduleId } = useParams()
  const m = moduleById(moduleId)
  const progress = useStore(s => s.moduleProgress[moduleId])
  const attempts = useStore(s => s.attempts)
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState(false)
  if (!m) return <p>Modul tidak ditemukan. <Link to="/learn" className="text-brand underline">Kembali</Link></p>

  const correct = m.drill.filter(q => grade(q, answers[q.id]) > 0).length
  const pct = Math.round((correct / m.drill.length) * 100)
  const check = () => {
    setChecked(true)
    setState(s => ({ moduleProgress: { ...s.moduleProgress, [m.id]: { done: true, drillScore: pct, date: new Date().toISOString() } } }))
  }
  const exam = nextSet(m.test, m.skill, attempts)

  return (
    <div className="mx-auto max-w-3xl">
      <Link to="/learn" className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-ink"><ArrowLeft size={16} /> Semua modul</Link>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <Badge tone={m.test === 'IELTS' ? 'ielts' : 'toefl'}>{m.test}</Badge>
        <Badge>{skillName[m.skill]}</Badge>
        <Badge tone="accent">{m.impact}</Badge>
        {progress?.done && <Badge tone="ok"><CheckCircle2 size={12} /> Selesai</Badge>}
      </div>
      <h1 className="text-3xl font-semibold tracking-tight">{m.title}</h1>
      <p className="mt-1 text-lg text-muted">{m.subtitle}</p>

      <Card className="mt-6 p-6">
        <h2 className="mb-3 flex items-center gap-2 font-semibold"><Zap size={18} className="text-accent" /> Tactical Exam Hacks</h2>
        <ol className="space-y-3">
          {m.hacks.map((h, i) => (
            <li key={i} className="flex gap-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand">{i + 1}</span><span className="leading-relaxed">{h}</span></li>
          ))}
        </ol>
      </Card>

      <Card className="mt-4 overflow-hidden">
        <h2 className="flex items-center gap-2 border-b border-line px-6 py-3 font-semibold"><Calculator size={18} className="text-brand" /> {m.formula.title}</h2>
        <pre className="overflow-x-auto bg-[#10201f] p-5 text-[13px] leading-6 text-[#d9f0ec]">{m.formula.lines.join('\n')}</pre>
      </Card>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <h2 className="mb-3 flex items-center gap-2 font-semibold"><AlertTriangle size={18} className="text-warn" /> Jebakan umum</h2>
          <ul className="space-y-2 text-sm">{m.traps.map(t => <li key={t} className="flex gap-2"><span className="text-warn">✕</span>{t}</li>)}</ul>
        </Card>
        <Card className="p-6">
          <h2 className="mb-3 flex items-center gap-2 font-semibold"><Lightbulb size={18} className="text-accent" /> Contoh</h2>
          <p className="mb-3 rounded bg-paper p-3 text-sm italic">{m.example.text}</p>
          <dl className="space-y-2 text-sm">{m.example.walkthrough.map(([a, b]) => <div key={a}><dt className="font-medium">{a}</dt><dd className="text-muted">{b}</dd></div>)}</dl>
        </Card>
      </div>

      <Card className="mt-4 p-6">
        <h2 className="mb-1 flex items-center gap-2 font-semibold"><ListChecks size={18} className="text-brand" /> Drill cepat</h2>
        <p className="mb-4 text-sm text-muted">Terapkan taktik di atas. Pembahasan muncul setelah Anda cek jawaban.</p>
        <div className="exam-font space-y-4">
          {m.drill.map((q, i) => (
            <div key={q.id} className="rounded-lg border border-line p-4">
              {q.context && <p className="mb-2 rounded bg-paper p-2 text-sm">{q.context}</p>}
              <Question q={q} number={i + 1} value={answers[q.id]} onChange={v => !checked && setAnswers(a => ({ ...a, [q.id]: v }))} showResult={checked} disabled={checked} />
              {checked && <p className="mt-2 text-sm text-muted"><b className={grade(q, answers[q.id]) ? 'text-ok' : 'text-bad'}>{grade(q, answers[q.id]) ? 'Benar.' : 'Kurang tepat.'}</b> {q.explain}</p>}
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {!checked ? <Button onClick={check}>Cek jawaban</Button> : (
            <>
              <span className="font-semibold">{correct}/{m.drill.length} benar</span>
              <Button variant="outline" onClick={() => { setChecked(false); setAnswers({}) }}>Ulangi</Button>
            </>
          )}
          {exam && <Link to={`/exam/${exam.id}`} className="ml-auto"><Button variant="accent">Terapkan di simulasi <ArrowRight size={16} /></Button></Link>}
        </div>
      </Card>
    </div>
  )
}
