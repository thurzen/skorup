import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Headphones, Mic, ShieldCheck, Timer } from 'lucide-react'
import { catalogById, skillName } from '../data/catalog.js'
import { unlockAudio } from '../lib/audio.js'
import { addAttempt, clearExamDraft, useStore } from '../store/store.js'
import { Badge, Button, Card, Segmented } from '../components/ui.jsx'
import IeltsReading from '../exams/IeltsReading.jsx'
import IeltsListening from '../exams/IeltsListening.jsx'
import IeltsWriting from '../exams/IeltsWriting.jsx'
import IeltsSpeaking from '../exams/IeltsSpeaking.jsx'
import ToeflReading from '../exams/ToeflReading.jsx'
import ToeflListening from '../exams/ToeflListening.jsx'
import { ToeflWritingDiscussion, ToeflWritingIntegrated } from '../exams/ToeflWriting.jsx'
import ToeflSpeaking from '../exams/ToeflSpeaking.jsx'

const RUNNERS = {
  'ielts-reading': IeltsReading,
  'ielts-listening': IeltsListening,
  'ielts-writing': IeltsWriting,
  'ielts-speaking': IeltsSpeaking,
  'toefl-reading': ToeflReading,
  'toefl-listening': ToeflListening,
  'toefl-writing-integrated': ToeflWritingIntegrated,
  'toefl-writing-discussion': ToeflWritingDiscussion,
  'toefl-speaking': ToeflSpeaking,
}

const RULES = {
  L: ['Audio diputar otomatis satu kali. Tidak ada tombol pause atau rewind.', 'Gunakan headphone dan atur volume sebelum mulai.'],
  R: ['Timer berjalan mundur dan jawaban dikirim otomatis saat 00:00.', 'Anda bisa menandai soal (Review/Flag) dan kembali sebelum submit.'],
  W: ['Tidak ada spell-check atau autocorrect, sama seperti ujian asli.', 'Draf disimpan otomatis di perangkat Anda.'],
  S: ['Izinkan akses mikrofon. Rekaman dimulai otomatis setelah bunyi beep.', 'Transkrip otomatis membutuhkan Chrome/Edge; jika tidak tersedia, Anda bisa mengetik jawaban.'],
}

export default function ExamRunner() {
  const { examId } = useParams()
  const [params] = useSearchParams()
  const meta = catalogById(examId)
  const profile = useStore(s => s.profile)
  const [mode, setMode] = useState(params.get('mode') === 'practice' ? 'practice' : 'exam')
  const [started, setStarted] = useState(false)
  const nav = useNavigate()
  const Runner = meta && RUNNERS[meta.runner]

  if (!meta || !Runner) return <div className="p-10">Ujian tidak ditemukan. <Link className="text-brand underline" to="/practice">Kembali</Link></div>

  async function onFinish(result) {
    const attempt = addAttempt({ examId, test: meta.test, skill: meta.skill, title: `${meta.title} · Set ${meta.set}`, mode, ...result })
    clearExamDraft(examId)
    nav(`/results/${attempt.id}`, { replace: true })
  }

  if (started) {
    return <Runner exam={meta.data} strict={mode === 'exam'} candidate={profile.name || 'Candidate'} ieltsModule={profile.ieltsModule} onFinish={onFinish} />
  }

  return (
    <div className="min-h-dvh bg-paper">
      <div className="mx-auto max-w-2xl px-4 py-10">
        <Link to="/practice" className="mb-6 inline-flex items-center gap-1 text-sm text-muted hover:text-ink"><ArrowLeft size={16} /> Simulasi Ujian</Link>
        <Card className="p-6 sm:p-8">
          <div className="mb-2 flex items-center gap-2">
            <Badge tone={meta.test === 'IELTS' ? 'ielts' : 'toefl'}>{meta.test === 'IELTS' ? 'IELTS' : 'TOEFL iBT'}</Badge>
            <Badge>{skillName[meta.skill]}</Badge>
            <Badge tone="accent">Set {meta.set}</Badge>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">{meta.title}</h1>
          <p className="mt-1 text-sm font-medium">{meta.topic}</p>
          <p className="mt-1 text-muted">{meta.desc}</p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm">
            <span className="flex items-center gap-2"><Timer size={16} className="text-brand" /> {meta.duration}</span>
            <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-brand" /> {meta.questions} {meta.skill === 'W' || meta.skill === 'S' ? 'tugas' : 'soal'}</span>
            {meta.skill === 'L' && <span className="flex items-center gap-2"><Headphones size={16} className="text-brand" /> Gunakan headphone</span>}
            {meta.skill === 'S' && <span className="flex items-center gap-2"><Mic size={16} className="text-brand" /> Butuh mikrofon</span>}
          </div>

          <div className="mt-6">
            <div className="mb-2 text-sm font-medium">Mode</div>
            <Segmented value={mode} onChange={setMode} options={[{ value: 'exam', label: 'Simulasi ujian (ketat)' }, { value: 'practice', label: 'Latihan (fleksibel)' }]} />
            <p className="mt-2 text-sm text-muted">
              {mode === 'exam'
                ? 'Aturan resmi: timer auto-submit, audio sekali putar tanpa pause/rewind, navigasi sesuai format ujian.'
                : 'Mode latihan: audio bisa di-pause/replay dan tidak ada auto-submit. Cocok untuk mempelajari pola soal.'}
            </p>
          </div>

          <ul className="mt-6 space-y-2 rounded-lg bg-paper p-4 text-sm">
            {RULES[meta.skill].map(r => <li key={r} className="flex gap-2"><span className="text-brand">•</span>{r}</li>)}
          </ul>

          <Button size="lg" className="mt-6 w-full" onClick={() => { unlockAudio(); setStarted(true) }}>Mulai {mode === 'exam' ? 'simulasi' : 'latihan'}</Button>
        </Card>
      </div>
    </div>
  )
}
