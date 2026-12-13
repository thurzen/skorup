import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { diagnostic as D } from '../data/diagnostic.js'
import { setState, useStore } from '../store/store.js'
import { AudioStage, SpeakingResponse } from '../components/exam/Media.jsx'
import { Question, grade } from '../components/exam/questions.jsx'
import { unlockAudio } from '../lib/audio.js'
import { useCountdown, mmss } from '../lib/useCountdown.js'
import { evaluateSpeaking, evaluateWriting } from '../api/client.js'
import { currentEstimate, fmtScore, objectiveScore, SKILLS, maxSkill } from '../lib/scoring.js'
import { countWords } from '../exams/IeltsWriting.jsx'
import { Button, Card, Progress } from '../components/ui.jsx'
import { Logo } from '../components/Layout.jsx'

const STEPS = ['intro', 'listening', 'reading', 'writing', 'speaking', 'scoring', 'done']

export default function Diagnostic() {
  const profile = useStore(s => s.profile)
  const test = profile.test
  const [step, setStep] = useState('intro')
  const [answers, setAnswers] = useState({})
  const [audioDone, setAudioDone] = useState(false)
  const [essay, setEssay] = useState('')
  const [result, setResult] = useState(null)
  const nav = useNavigate()
  const go = (s) => { setStep(s); window.scrollTo(0, 0) }

  const lLeft = useCountdown(D.listening.seconds, { running: step === 'listening' && audioDone, onExpire: () => go('reading') })
  const rLeft = useCountdown(D.reading.seconds, { running: step === 'reading', onExpire: () => go('writing') })
  const wLeft = useCountdown(D.writing.seconds, { running: step === 'writing', onExpire: () => go('speaking') })

  const setA = (id, v) => setAnswers(a => ({ ...a, [id]: v }))
  const ratio = (qs) => qs.reduce((s, q) => s + grade(q, answers[q.id]), 0) / qs.length

  async function score(speech) {
    go('scoring')
    const [w, s] = await Promise.all([
      evaluateWriting({ test, task: D.writing.evalTask, prompt: D.writing.prompt, text: essay, keywords: D.writing.keywords }),
      evaluateSpeaking({ test, task: 'diagnostic', prompt: D.speaking.question, transcript: speech.transcript, ...speech.metrics, keywords: D.speaking.keywords }),
    ])
    const base = {
      L: objectiveScore(test, ratio(D.listening.questions) * D.listening.questions.length, D.listening.questions.length),
      R: objectiveScore(test, ratio(D.reading.questions) * D.reading.questions.length, D.reading.questions.length),
      W: w.scaled, S: s.scaled, date: new Date().toISOString(),
    }
    base.overall = currentEstimate(test, [], base).overall
    setState({ baseline: base })
    setResult(base)
    go('done')
  }

  const idx = STEPS.indexOf(step)
  return (
    <div className="min-h-dvh bg-paper">
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="mb-4 flex items-center justify-between"><Logo /><span className="text-sm text-muted">Tes Diagnostik</span></div>
        <Progress value={idx} max={STEPS.length - 1} className="mb-6" />

        {step === 'intro' && (
          <Card className="p-6 sm:p-8">
            <h1 className="text-2xl font-semibold tracking-tight">Siap memetakan skor awal?</h1>
            <p className="mt-2 text-muted">Kerjakan tanpa kamus. Hasilnya menjadi baseline untuk mengukur kenaikan skor Anda. Pastikan audio & mikrofon menyala.</p>
            <Button className="mt-6" onClick={() => { unlockAudio(); go('listening') }}>Mulai — Listening <ArrowRight size={16} /></Button>
          </Card>
        )}

        {step === 'listening' && (
          <Card className="space-y-4 p-6">
            <div className="flex items-center justify-between"><h2 className="text-lg font-semibold">1 · Listening</h2>{audioDone && <span className="text-sm tabular-nums text-muted">{mmss(lLeft)}</span>}</div>
            <p className="text-sm text-muted">{D.listening.intro}</p>
            <AudioStage script={D.listening.script} strict onEnded={() => setAudioDone(true)} />
            <div className="exam-font">{D.listening.questions.map((q, i) => <Question key={q.id} q={q} number={i + 1} value={answers[q.id]} onChange={v => setA(q.id, v)} />)}</div>
            <Button disabled={!audioDone} onClick={() => go('reading')}>Lanjut — Reading <ArrowRight size={16} /></Button>
          </Card>
        )}

        {step === 'reading' && (
          <Card className="space-y-4 p-6">
            <div className="flex items-center justify-between"><h2 className="text-lg font-semibold">2 · Reading</h2><span className="text-sm tabular-nums text-muted">{mmss(rLeft)}</span></div>
            <div className="exam-font rounded-lg bg-paper p-4 leading-7"><h3 className="mb-2 font-bold">{D.reading.title}</h3>{D.reading.text.map((p, i) => <p key={i} className="mb-2">{p}</p>)}</div>
            <div className="exam-font">{D.reading.questions.map((q, i) => <Question key={q.id} q={q} number={i + 1} value={answers[q.id]} onChange={v => setA(q.id, v)} />)}</div>
            <Button onClick={() => go('writing')}>Lanjut — Writing <ArrowRight size={16} /></Button>
          </Card>
        )}

        {step === 'writing' && (
          <Card className="space-y-4 p-6">
            <div className="flex items-center justify-between"><h2 className="text-lg font-semibold">3 · Writing</h2><span className="text-sm tabular-nums text-muted">{mmss(wLeft)}</span></div>
            <p className="font-medium">{D.writing.prompt}</p>
            <textarea value={essay} onChange={e => setEssay(e.target.value)} rows={9} spellCheck={false} aria-label="Writing response" className="exam-font w-full rounded-md border border-line p-3 leading-7 outline-none focus:border-brand" />
            <div className="flex items-center justify-between"><span className="text-sm text-muted">{countWords(essay)} kata</span><Button onClick={() => go('speaking')}>Lanjut — Speaking <ArrowRight size={16} /></Button></div>
          </Card>
        )}

        {step === 'speaking' && (
          <Card className="space-y-4 p-6">
            <h2 className="text-lg font-semibold">4 · Speaking</h2>
            <SpeakingResponse prep={D.speaking.prep} respond={D.speaking.respond} autoStart={false} onComplete={score} confirmLabel="Lihat hasil">
              <p className="rounded-lg bg-paper p-4 text-lg">{D.speaking.question}</p>
            </SpeakingResponse>
          </Card>
        )}

        {step === 'scoring' && <Card className="p-8 text-center">Menghitung baseline Anda…</Card>}

        {step === 'done' && result && (
          <Card className="p-6 sm:p-8">
            <h1 className="text-2xl font-semibold tracking-tight">Baseline Anda</h1>
            <p className="mt-1 text-muted">Estimasi dari sampel singkat — akan makin akurat setelah Anda mengerjakan simulasi penuh.</p>
            <div className="mt-6 flex items-end gap-3">
              <div className="text-5xl font-semibold tabular-nums">{fmtScore(test, result.overall)}</div>
              <div className="pb-2 text-muted">→ target {fmtScore(test, profile.target.overall)}</div>
            </div>
            <div className="mt-6 space-y-3">
              {SKILLS.map(s => (
                <div key={s.key}>
                  <div className="mb-1 flex justify-between text-sm"><span>{s.name}</span><span className="tabular-nums font-medium">{fmtScore(test, result[s.key])} / {fmtScore(test, profile.target[s.key])}</span></div>
                  <Progress value={result[s.key]} max={maxSkill(test)} />
                </div>
              ))}
            </div>
            <Button className="mt-8 w-full" onClick={() => nav('/')}>Lihat rencana belajar <ArrowRight size={16} /></Button>
          </Card>
        )}
      </div>
    </div>
  )
}
