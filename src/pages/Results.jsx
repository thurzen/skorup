import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Info, RotateCcw, TriangleAlert, X } from 'lucide-react'
import { useStore } from '../store/store.js'
import { getRecording } from '../store/idb.js'
import { fmtScore, maxSkill } from '../lib/scoring.js'
import { modules } from '../data/modules.js'
import { skillName } from '../data/catalog.js'
import { Badge, Button, Card, Progress, cn } from '../components/ui.jsx'

function Recording({ id }) {
  const [url, setUrl] = useState(null)
  useEffect(() => {
    let u
    getRecording(id).then(b => { if (b) { u = URL.createObjectURL(b); setUrl(u) } }).catch(() => {})
    return () => u && URL.revokeObjectURL(u)
  }, [id])
  return url ? <audio controls src={url} className="mt-2 w-full" /> : null
}

function Criteria({ test, list, scale }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {list.map(c => (
        <div key={c.key} className="rounded-lg bg-paper p-3">
          <div className="flex justify-between text-sm"><span>{c.name}</span><b className="tabular-nums">{test === 'IELTS' ? c.band.toFixed(1) : `${c.band} / ${scale}`}</b></div>
          <Progress className="mt-2" value={c.band} max={test === 'IELTS' ? 9 : scale} />
        </div>
      ))}
    </div>
  )
}

function Tips({ tips }) {
  if (!tips?.length) return <p className="text-sm text-ok">Tidak ada masalah besar terdeteksi.</p>
  return (
    <ul className="space-y-2 text-sm">
      {tips.map((t, i) => (
        <li key={i} className="flex gap-2">
          {t.level === 'warn' ? <TriangleAlert size={16} className="mt-0.5 shrink-0 text-warn" /> : <Info size={16} className="mt-0.5 shrink-0 text-toefl" />}
          <span><b className="mr-1">{t.area}:</b>{t.text}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Results() {
  const { attemptId } = useParams()
  const a = useStore(s => s.attempts.find(x => x.id === attemptId))
  const profile = useStore(s => s.profile)
  if (!a) return <p>Hasil tidak ditemukan. <Link to="/history" className="text-brand underline">Riwayat</Link></p>
  const test = a.test
  const target = profile.test === test ? profile.target[a.skill] : null
  const qs = a.details?.questions
  const byCat = qs && Object.values(qs.reduce((m, q) => {
    const k = q.category
    m[k] = m[k] || { cat: k, ok: 0, n: 0 }
    m[k].n++; if (q.ok) m[k].ok++
    return m
  }, {}))
  const weakCats = byCat?.filter(c => c.ok / c.n < 0.67).map(c => c.cat) || []
  const recs = modules.filter(m => m.test === test && m.skill === a.skill)

  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/history" className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-ink"><ArrowLeft size={16} /> Riwayat</Link>
      <Card className="p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={test === 'IELTS' ? 'ielts' : 'toefl'}>{test === 'IELTS' ? 'IELTS' : 'TOEFL iBT'}</Badge>
          <Badge>{skillName[a.skill]}</Badge>
          <Badge tone={a.mode === 'exam' ? 'brand' : 'gray'}>{a.mode === 'exam' ? 'Simulasi ketat' : 'Latihan'}</Badge>
          <span className="ml-auto text-sm text-muted">{new Date(a.date).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</span>
        </div>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">{a.title}</h1>
        <div className="mt-4 flex flex-wrap items-end gap-8">
          <div>
            <div className="text-sm text-muted">{test === 'IELTS' ? 'Band' : 'Section score'}</div>
            <div className="text-5xl font-semibold tabular-nums">{fmtScore(test, a.scaled)}<span className="text-xl text-muted"> / {maxSkill(test)}</span></div>
          </div>
          {a.score && <div><div className="text-sm text-muted">Benar</div><div className="text-2xl font-semibold tabular-nums">{a.score.correct} / {a.score.total}</div></div>}
          {target != null && (
            <div><div className="text-sm text-muted">Target</div><div className="text-2xl font-semibold tabular-nums">{fmtScore(test, target)}</div>
              <div className={cn('text-sm', a.scaled >= target ? 'text-ok' : 'text-warn')}>{a.scaled >= target ? 'Tercapai' : `Kurang ${test === 'IELTS' ? (target - a.scaled).toFixed(1) : target - a.scaled}`}</div></div>
          )}
        </div>
        {a.details?.source && (
          <p className="mt-4 text-xs text-muted">Dinilai oleh mesin rubrik {a.details.source === 'api' ? 'via endpoint /api/evaluate' : 'lokal (offline)'} — estimasi berbasis band descriptor resmi; hubungkan model AI pada server/mockApi.js untuk penilaian penuh.</p>
        )}
      </Card>

      {byCat && (
        <Card className="mt-4 p-6">
          <h2 className="mb-3 font-semibold">Akurasi per tipe soal</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {byCat.map(c => (
              <div key={c.cat}>
                <div className="mb-1 flex justify-between text-sm"><span>{c.cat}</span><span className="tabular-nums">{c.ok}/{c.n}</span></div>
                <Progress value={c.ok} max={c.n} barClass={c.ok / c.n >= 0.67 ? 'bg-ok' : 'bg-warn'} />
              </div>
            ))}
          </div>
          {weakCats.length > 0 && <p className="mt-4 text-sm">Prioritas perbaikan: <b>{weakCats.join(', ')}</b>.</p>}
        </Card>
      )}

      {qs && (
        <Card className="mt-4 overflow-hidden">
          <h2 className="border-b border-line px-6 py-3 font-semibold">Pembahasan</h2>
          <ul className="divide-y divide-line">
            {qs.map(q => (
              <li key={q.id} className="flex gap-3 px-6 py-3 text-sm">
                <span className={cn('mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full', q.ok ? 'bg-green-100 text-ok' : q.partial ? 'bg-amber-100 text-warn' : 'bg-red-100 text-bad')}>{q.ok ? <Check size={14} /> : <X size={14} />}</span>
                <div className="min-w-0 flex-1">
                  <p><b className="mr-1">{q.id}.</b>{q.text}</p>
                  <p className="mt-1 text-muted">Jawaban Anda: <b className={q.ok ? 'text-ok' : 'text-bad'}>{q.your}</b> · Kunci: <b className="text-ink">{q.correct}</b></p>
                  {q.explain && <p className="mt-1 text-muted">{q.explain}</p>}
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {a.details?.writing?.map((w, i) => (
        <Card key={i} className="mt-4 p-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-semibold">{w.label}</h2>
            <span className="text-lg font-semibold tabular-nums">{test === 'IELTS' ? w.eval.overall.toFixed(1) : `${w.eval.overall} / 5`}</span>
          </div>
          <Criteria test={test} list={w.eval.criteria} scale={5} />
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div><h3 className="mb-2 text-sm font-semibold">Masukan</h3><Tips tips={w.eval.feedback.tips} /></div>
            <div>
              <h3 className="mb-2 text-sm font-semibold">Statistik</h3>
              <dl className="grid grid-cols-2 gap-1 text-sm">
                <dt className="text-muted">Kata</dt><dd className="tabular-nums">{w.eval.stats.wordCount}</dd>
                <dt className="text-muted">Paragraf</dt><dd className="tabular-nums">{w.eval.stats.paragraphs}</dd>
                <dt className="text-muted">Rata-rata kata/kalimat</dt><dd className="tabular-nums">{w.eval.stats.avgSentenceLength}</dd>
                <dt className="text-muted">Keragaman leksikal</dt><dd className="tabular-nums">{w.eval.stats.lexicalDiversity}</dd>
              </dl>
              {w.eval.upgrades?.length > 0 && (
                <>
                  <h3 className="mt-3 mb-1 text-sm font-semibold">Upgrade kosakata</h3>
                  <ul className="space-y-1 text-sm">{w.eval.upgrades.slice(0, 6).map(u => <li key={u.word}><s className="text-muted">{u.word}</s> → {u.alternatives.join(', ')}</li>)}</ul>
                </>
              )}
            </div>
          </div>
          <details className="mt-4"><summary className="cursor-pointer text-sm font-medium text-brand">Lihat soal & jawaban Anda</summary>
            <p className="mt-2 rounded bg-paper p-3 text-sm whitespace-pre-line">{w.prompt}</p>
            <p className="exam-font mt-2 rounded border border-line p-3 text-sm leading-7 whitespace-pre-wrap">{w.text || <i className="text-muted">(kosong)</i>}</p>
          </details>
        </Card>
      ))}

      {a.details?.criteria && test === 'IELTS' && (
        <Card className="mt-4 p-6"><h2 className="mb-3 font-semibold">Rata-rata kriteria Speaking</h2><Criteria test={test} list={a.details.criteria} /></Card>
      )}
      {a.details?.speaking?.map((sp, i) => (
        <Card key={i} className="mt-4 p-6">
          <div className="mb-1 flex items-center justify-between">
            <h2 className="font-semibold">{sp.label}</h2>
            <span className="font-semibold tabular-nums">{test === 'IELTS' ? sp.eval.overall.toFixed(1) : `${sp.eval.overall} / 4`}</span>
          </div>
          <p className="mb-3 text-sm text-muted">{sp.prompt}</p>
          <Criteria test={test} list={sp.eval.criteria} scale={4} />
          <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted">
            <span>{sp.eval.stats.wordCount} kata</span>{sp.eval.stats.wpm != null ? <span>{sp.eval.stats.wpm} wpm</span> : <span>diketik (tanpa audio)</span>}<span>filler {sp.eval.stats.fillerRate}%</span>{!sp.eval.stats.typed && <span>diam {Math.round(sp.eval.stats.silenceRatio * 100)}%</span>}
          </div>
          {sp.recId && <Recording id={sp.recId} />}
          <p className="exam-font mt-3 rounded bg-paper p-3 text-sm italic">{sp.transcript || '(tidak ada transkrip)'}</p>
          <div className="mt-3"><Tips tips={sp.eval.feedback.tips} /></div>
        </Card>
      ))}

      <Card className="mt-4 p-6">
        <h2 className="mb-3 font-semibold">Langkah berikutnya</h2>
        <div className="flex flex-wrap gap-2">
          {recs.map(m => <Link key={m.id} to={`/learn/${m.id}`}><Button variant="outline" size="sm">{m.title}</Button></Link>)}
          <Link to={`/exam/${a.examId}`}><Button size="sm"><RotateCcw size={14} /> Ulangi simulasi</Button></Link>
        </div>
      </Card>
    </div>
  )
}
