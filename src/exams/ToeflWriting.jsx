import { useEffect, useState } from 'react'
import { UserRound } from 'lucide-react'
import { toeflWritingDiscussion as defaultDisc, toeflWritingIntegrated as defaultInteg } from '../data/toefl.js'
import { SplitPane, ToeflHeader } from '../components/exam/ExamChrome.jsx'
import { AudioStage } from '../components/exam/Media.jsx'
import Notepad from '../components/Notepad.jsx'
import { useCountdown, mmss } from '../lib/useCountdown.js'
import { beep } from '../lib/audio.js'
import { evaluateWriting } from '../api/client.js'
import { saveExamDraft, useStore } from '../store/store.js'
import { ConfirmSubmit, TimeUpOverlay } from './common.jsx'
import { countWords } from './IeltsWriting.jsx'

function Editor({ value, onChange, toolbar = true }) {
  const [clip, setClip] = useState('')
  const ta = (e) => e.target.closest('div').querySelector('textarea')
  // TOEFL's editor offers Cut / Paste / Undo / Redo instead of spellcheck.
  return (
    <div className="flex h-full flex-col p-4">
      {toolbar && (
        <div className="mb-2 flex items-center gap-1 text-sm">
          {['Cut', 'Paste', 'Undo', 'Redo'].map(b => (
            <button key={b} type="button" onClick={(e) => {
              const t = ta(e)
              if (b === 'Cut') { const s = t.value.slice(t.selectionStart, t.selectionEnd); setClip(s); onChange(t.value.slice(0, t.selectionStart) + t.value.slice(t.selectionEnd)) }
              if (b === 'Paste') onChange(t.value.slice(0, t.selectionStart) + clip + t.value.slice(t.selectionEnd))
              if (b === 'Undo' || b === 'Redo') { t.focus(); document.execCommand(b.toLowerCase()) }
            }} className="rounded border border-gray-300 px-2 py-0.5 hover:bg-gray-100">{b}</button>
          ))}
          <span className="ml-auto">Word Count: <b className="tabular-nums">{countWords(value)}</b></span>
        </div>
      )}
      <textarea value={value} onChange={e => onChange(e.target.value)} spellCheck={false} autoCorrect="off" aria-label="Your response"
        className="min-h-[45vh] flex-1 resize-none rounded border border-gray-400 p-3 leading-7 outline-none focus:border-[#1f3b57]" />
    </div>
  )
}

export function ToeflWritingIntegrated({ exam: integ = defaultInteg, strict, onFinish }) {
  const [phase, setPhase] = useState('read') // read | listen | write
  const draft = useStore(s => s.examState[integ.id]) || {}
  const [text, setText] = useState(draft.text || '')
  const [confirm, setConfirm] = useState(false)
  const [busy, setBusy] = useState(false)
  const [timeUp, setTimeUp] = useState(false)

  const readLeft = useCountdown(integ.readSeconds, { running: phase === 'read', onExpire: () => setPhase('listen') })
  async function submit() {
    setConfirm(false); setBusy(true)
    const ev = await evaluateWriting({ test: 'TOEFL', task: integ.evalTask, prompt: integ.prompt, text, sourcePoints: integ.sourcePoints })
    onFinish({ scaled: ev.scaled, details: { writing: [{ label: 'Integrated Writing', prompt: integ.prompt, text, eval: ev }], source: ev.source } })
  }
  const writeLeft = useCountdown(integ.writeMinutes * 60, { running: phase === 'write', onExpire: () => { if (strict) { setTimeUp(true); setTimeout(submit, 1000) } } })
  const lectureDone = async () => { await beep(1000, 450); setPhase('write') }
  const set = (v) => { setText(v); saveExamDraft(integ.id, { text: v }) }

  const readingView = (
    <div className="p-6">
      <h2 className="mb-3 text-lg font-bold">{integ.reading.title}</h2>
      {integ.reading.paragraphs.map((p, i) => <p key={i} className="mb-3 leading-7">{p}</p>)}
    </div>
  )

  return (
    <div className="exam-font flex h-dvh flex-col bg-white text-[15px] text-ink">
      <ToeflHeader section="Writing" label={phase === 'read' ? 'Integrated Writing — Reading' : phase === 'listen' ? 'Integrated Writing — Listening' : 'Integrated Writing — Response'} secondsLeft={phase === 'read' ? readLeft : phase === 'write' ? writeLeft : null}>
        {phase === 'read' && !strict && <button onClick={() => setPhase('listen')} className="rounded bg-white px-3 py-1 text-sm font-semibold text-[#1f3b57]">Next</button>}
        {phase === 'write' && <button onClick={() => setConfirm(true)} disabled={busy} className="rounded bg-accent px-4 py-1 text-sm font-semibold text-ink disabled:opacity-50">{busy ? 'Scoring…' : 'Submit'}</button>}
      </ToeflHeader>

      {phase === 'read' && (
        <div className="grid min-h-0 flex-1 md:grid-cols-[1fr_320px]">
          <div className="overflow-auto">
            <div className="mx-auto max-w-2xl">
              <p className="mx-6 mt-4 rounded bg-amber-50 p-2 text-sm text-warn">Anda punya {mmss(readLeft)} untuk membaca. Setelah itu teks akan disembunyikan selama lecture.</p>
              {readingView}
            </div>
          </div>
          <div className="border-l border-gray-300"><Notepad inline storeKey={integ.id} title="Notes" /></div>
        </div>
      )}
      {phase === 'listen' && (
        <div className="grid min-h-0 flex-1 md:grid-cols-[1fr_320px]">
          <div className="flex flex-col items-center justify-center gap-4 p-8">
            <div className="text-center text-sm text-gray-600">Reading text is hidden. Now listen to part of a lecture on the topic you just read about.</div>
            <div className="w-full max-w-lg"><AudioStage script={integ.lecture} accent="en-US" strict={strict} onEnded={lectureDone} label="Lecture is playing" /></div>
          </div>
          <div className="border-l border-gray-300"><Notepad inline storeKey={integ.id} title="Notes" /></div>
        </div>
      )}
      {phase === 'write' && (
        <>
          <div className="shrink-0 border-b border-gray-300 bg-[#f1f3f5] px-4 py-2 text-sm">
            <b>Directions:</b> You have 20 minutes to plan and write your response. Your response will be judged on the quality of your writing and on how well it presents the points in the lecture and their relationship to the reading. Typically, an effective response will be 150 to 225 words.
            <div className="mt-1 font-semibold">{integ.prompt}</div>
          </div>
          <SplitPane left={readingView} right={<Editor value={text} onChange={set} />} />
        </>
      )}
      <ConfirmSubmit open={confirm} onClose={() => setConfirm(false)} onConfirm={submit} title="Submit your response?" />
      <TimeUpOverlay show={timeUp} />
    </div>
  )
}

export function ToeflWritingDiscussion({ exam: disc = defaultDisc, strict, onFinish }) {
  const draft = useStore(s => s.examState[disc.id]) || {}
  const [text, setText] = useState(draft.text || '')
  const [confirm, setConfirm] = useState(false)
  const [busy, setBusy] = useState(false)
  const [timeUp, setTimeUp] = useState(false)
  async function submit() {
    setConfirm(false); setBusy(true)
    const ev = await evaluateWriting({ test: 'TOEFL', task: disc.evalTask, prompt: disc.professor.text, text, keywords: disc.keywords })
    onFinish({ scaled: ev.scaled, details: { writing: [{ label: 'Academic Discussion', prompt: disc.professor.text, text, eval: ev }], source: ev.source } })
  }
  const left = useCountdown(disc.writeMinutes * 60, { onExpire: () => { if (strict) { setTimeUp(true); setTimeout(submit, 1000) } } })
  useEffect(() => { saveExamDraft(disc.id, { text }) }, [text])

  return (
    <div className="exam-font flex h-dvh flex-col bg-white text-[15px] text-ink">
      <ToeflHeader section="Writing" label="Writing for an Academic Discussion" secondsLeft={left}>
        <button onClick={() => setConfirm(true)} disabled={busy} className="rounded bg-accent px-4 py-1 text-sm font-semibold text-ink disabled:opacity-50">{busy ? 'Scoring…' : 'Submit'}</button>
      </ToeflHeader>
      <div className="shrink-0 border-b border-gray-300 bg-[#f1f3f5] px-4 py-2 text-sm">
        Your professor is teaching a class on {disc.subject || 'urban studies'}. Write a post responding to the professor's question. In your response, you should express and support your opinion and make a contribution to the discussion in your own words. An effective response will contain at least 100 words.
      </div>
      <SplitPane
        left={
          <div className="space-y-4 p-6">
            <div className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1f3b57] text-white"><UserRound size={18} /></div>
              <div><div className="font-semibold">{disc.professor.name}</div><p className="leading-7">{disc.professor.text}</p></div>
            </div>
            {disc.students.map(s => (
              <div key={s.name} className="ml-6 flex gap-3 rounded-lg bg-gray-50 p-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-300 text-sm font-semibold">{s.name[0]}</div>
                <div><div className="font-semibold">{s.name}</div><p className="leading-7">{s.text}</p></div>
              </div>
            ))}
          </div>
        }
        right={<Editor value={text} onChange={setText} />}
      />
      <ConfirmSubmit open={confirm} onClose={() => setConfirm(false)} onConfirm={submit} title="Submit your response?" />
      <TimeUpOverlay show={timeUp} />
    </div>
  )
}
