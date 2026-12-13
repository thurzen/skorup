import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { setState, useStore } from '../store/store.js'
import { defaultTargets } from '../lib/scoring.js'
import { Button, Card, Segmented, cn } from '../components/ui.jsx'
import { Logo } from '../components/Layout.jsx'

const IELTS_TARGETS = [5.5, 6, 6.5, 7, 7.5, 8, 8.5]
const TOEFL_TARGETS = [60, 72, 80, 90, 100, 105, 110]

export default function Onboarding() {
  const existing = useStore(s => s.profile)
  const [step, setStep] = useState(0)
  const [name, setName] = useState(existing?.name || '')
  const [test, setTest] = useState(existing?.test || 'IELTS')
  const [ieltsModule, setModule] = useState(existing?.ieltsModule || 'Academic')
  const [target, setTarget] = useState(existing?.target?.overall || 7)
  const [examDate, setExamDate] = useState(existing?.examDate || '')
  const nav = useNavigate()

  const chooseTest = (t) => { setTest(t); setTarget(t === 'IELTS' ? 7 : 100) }

  function finish(goDiagnostic) {
    setState({ profile: { name: name.trim() || 'Candidate', test, ieltsModule, target: defaultTargets(test, target), examDate, createdAt: new Date().toISOString() } })
    nav(goDiagnostic ? '/diagnostic' : '/')
  }

  return (
    <div className="min-h-dvh bg-paper">
      <div className="mx-auto max-w-xl px-4 py-10">
        <div className="mb-8 flex items-center justify-between"><Logo /><span className="text-sm text-muted">Langkah {step + 1} dari 3</span></div>

        {step === 0 && (
          <Card className="p-6 sm:p-8">
            <h1 className="text-2xl font-semibold tracking-tight">Tes apa yang sedang Anda persiapkan?</h1>
            <p className="mt-1 text-muted">Simulasi, materi, dan skala skor akan disesuaikan.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { v: 'IELTS', title: 'IELTS', sub: 'Band 0–9 · Computer-delivered', color: 'border-ielts' },
                { v: 'TOEFL', title: 'TOEFL iBT', sub: 'Skor 0–120 · 4 section', color: 'border-toefl' },
              ].map(o => (
                <button key={o.v} onClick={() => chooseTest(o.v)} className={cn('relative rounded-xl border-2 bg-white p-5 text-left transition-colors', test === o.v ? o.color : 'border-line hover:border-gray-300')}>
                  {test === o.v && <Check size={18} className="absolute top-3 right-3 text-brand" />}
                  <div className="text-lg font-semibold">{o.title}</div>
                  <div className="text-sm text-muted">{o.sub}</div>
                </button>
              ))}
            </div>
            {test === 'IELTS' && (
              <div className="mt-5">
                <div className="mb-2 text-sm font-medium">Modul</div>
                <Segmented value={ieltsModule} onChange={setModule} options={[{ value: 'Academic', label: 'Academic' }, { value: 'General', label: 'General Training' }]} />
              </div>
            )}
            <label className="mt-5 block text-sm font-medium">Nama (ditampilkan di layar ujian)
              <input value={name} onChange={e => setName(e.target.value)} placeholder="mis. Andi" className="mt-1 h-10 w-full rounded-md border border-line px-3 outline-none focus:border-brand" />
            </label>
            <Button className="mt-6 w-full" onClick={() => setStep(1)}>Lanjut <ArrowRight size={16} /></Button>
          </Card>
        )}

        {step === 1 && (
          <Card className="p-6 sm:p-8">
            <h1 className="text-2xl font-semibold tracking-tight">Berapa target skor Anda?</h1>
            <p className="mt-1 text-muted">{test === 'IELTS' ? 'Kebanyakan universitas meminta Band 6.5–7.5.' : 'Universitas top umumnya meminta 100–110.'}</p>
            <div className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-7">
              {(test === 'IELTS' ? IELTS_TARGETS : TOEFL_TARGETS).map(t => (
                <button key={t} onClick={() => setTarget(t)} className={cn('h-14 rounded-lg border-2 text-lg font-semibold tabular-nums transition-colors', target === t ? 'border-brand bg-brand-50 text-brand' : 'border-line bg-white hover:border-gray-300')}>
                  {test === 'IELTS' ? t.toFixed(1) : `${t}${t >= 105 ? '+' : ''}`}
                </button>
              ))}
            </div>
            <label className="mt-6 block text-sm font-medium">Tanggal ujian (opsional)
              <input type="date" value={examDate} onChange={e => setExamDate(e.target.value)} className="mt-1 h-10 w-full rounded-md border border-line px-3 outline-none focus:border-brand" />
            </label>
            <div className="mt-6 flex gap-2">
              <Button variant="outline" onClick={() => setStep(0)}>Kembali</Button>
              <Button className="flex-1" onClick={() => setStep(2)}>Lanjut <ArrowRight size={16} /></Button>
            </div>
          </Card>
        )}

        {step === 2 && (
          <Card className="p-6 sm:p-8">
            <h1 className="text-2xl font-semibold tracking-tight">Tes diagnostik 15 menit</h1>
            <p className="mt-1 text-muted">Kami memetakan skor awal Anda di 4 skill agar rencana belajar fokus ke bagian yang paling cepat menaikkan skor.</p>
            <ol className="mt-5 space-y-3 text-sm">
              {[['Listening', '3 menit · 4 soal'], ['Reading', '5 menit · 5 soal'], ['Writing', '5 menit · 1 paragraf'], ['Speaking', '1 menit · 1 pertanyaan (mikrofon)']].map(([s, d], i) => (
                <li key={s} className="flex items-center gap-3"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-50 text-sm font-semibold text-brand">{i + 1}</span><b>{s}</b><span className="text-muted">{d}</span></li>
              ))}
            </ol>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Button variant="outline" onClick={() => finish(false)}>Lewati dulu</Button>
              <Button className="flex-1" onClick={() => finish(true)}>Mulai diagnostik <ArrowRight size={16} /></Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
