import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, ClipboardCheck, Sparkles, TrendingUp } from 'lucide-react'
import { useStore } from '../store/store.js'
import { currentEstimate, fmtScore, maxSkill, SKILLS } from '../lib/scoring.js'
import { modules } from '../data/modules.js'
import { nextSet, skillName } from '../data/catalog.js'
import { Badge, Button, Card, Progress, SectionTitle } from '../components/ui.jsx'
import TrendChart from '../components/TrendChart.jsx'

export default function Dashboard() {
  const { profile, baseline, attempts, moduleProgress } = useStore(s => s)
  const test = profile.test
  const mine = attempts.filter(a => a.test === test)
  const est = currentEstimate(test, mine, baseline)
  const target = profile.target
  const daysLeft = profile.examDate ? Math.ceil((new Date(profile.examDate) - new Date()) / 86400000) : null

  // Priority = biggest gap relative to the scale (unknown skills come first).
  const gaps = SKILLS.map(s => ({ ...s, cur: est[s.key], tgt: target[s.key], gap: est[s.key] == null ? Infinity : (target[s.key] - est[s.key]) / maxSkill(test) }))
    .sort((a, b) => b.gap - a.gap)
  const focus = gaps[0]
  const focusModules = modules.filter(m => m.test === test && m.skill === focus.key)
  const nextModule = focusModules.find(m => !moduleProgress[m.id]?.done) || focusModules[0]
  const focusExam = nextSet(test, focus.key, mine)
  const testModules = modules.filter(m => m.test === test)
  const doneCount = testModules.filter(m => moduleProgress[m.id]?.done).length

  return (
    <div>
      <SectionTitle eyebrow={test === 'IELTS' ? `IELTS ${profile.ieltsModule}` : 'TOEFL iBT'} title={`Halo, ${profile.name}`}
        desc="Ringkasan skor dan langkah berikutnya yang paling berdampak."
        right={!baseline && <Link to="/diagnostic"><Button variant="accent"><Sparkles size={16} /> Ambil tes diagnostik</Button></Link>} />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-sm text-muted">Prediksi skor saat ini</div>
              <div className="mt-1 flex items-baseline gap-3">
                <span className="text-5xl font-semibold tabular-nums">{fmtScore(test, est.overall)}</span>
                <span className="text-muted">/ target <b className="text-ink">{fmtScore(test, target.overall)}</b></span>
              </div>
              {est.overall != null && (
                <div className="mt-2 text-sm">
                  {est.overall >= target.overall
                    ? <Badge tone="ok">Target tercapai — pertahankan konsistensi</Badge>
                    : <Badge tone="accent">Butuh +{test === 'IELTS' ? (target.overall - est.overall).toFixed(1) : target.overall - est.overall} poin</Badge>}
                </div>
              )}
            </div>
            <div className="flex gap-6 text-sm">
              {daysLeft != null && <div><div className="flex items-center gap-1 text-muted"><CalendarDays size={14} /> Hari menuju ujian</div><div className="text-2xl font-semibold tabular-nums">{daysLeft > 0 ? daysLeft : '—'}</div></div>}
              <div><div className="flex items-center gap-1 text-muted"><ClipboardCheck size={14} /> Simulasi</div><div className="text-2xl font-semibold tabular-nums">{mine.length}</div></div>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {SKILLS.map(s => (
              <div key={s.key}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium">{s.name}</span>
                  <span className="tabular-nums"><b>{fmtScore(test, est[s.key])}</b><span className="text-muted"> / {fmtScore(test, target[s.key])}</span></span>
                </div>
                <div className="relative">
                  <Progress value={est[s.key] || 0} max={maxSkill(test)} barClass={est[s.key] >= target[s.key] ? 'bg-ok' : 'bg-brand'} />
                  <div className="absolute -top-1 h-4 w-0.5 bg-accent" style={{ left: `${(target[s.key] / maxSkill(test)) * 100}%` }} title="Target" />
                </div>
              </div>
            ))}
          </div>
          {!baseline && mine.length === 0 && <p className="mt-6 rounded-lg bg-paper p-3 text-sm text-muted">Belum ada data skor. Mulai dengan tes diagnostik 15 menit atau satu simulasi section.</p>}
        </Card>

        <Card className="flex flex-col p-6">
          <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-brand"><TrendingUp size={16} /> Fokus berikutnya</div>
          <h2 className="text-xl font-semibold">{focus.name}</h2>
          <p className="mt-1 text-sm text-muted">
            {focus.cur == null ? `Belum ada skor ${focus.name}. Ukur dulu agar rencana akurat.` : `Selisih terbesar terhadap target (${fmtScore(test, focus.cur)} → ${fmtScore(test, focus.tgt)}).`}
          </p>
          <div className="mt-4 space-y-2">
            {nextModule && (
              <Link to={`/learn/${nextModule.id}`} className="block rounded-lg border border-line p-3 hover:border-brand">
                <div className="text-xs text-muted">Pelajari · {nextModule.minutes} menit</div>
                <div className="font-medium">{nextModule.title}</div>
              </Link>
            )}
            {focusExam && (
              <Link to={`/exam/${focusExam.id}`} className="block rounded-lg border border-line p-3 hover:border-brand">
                <div className="text-xs text-muted">Simulasi · Set {focusExam.set} · {focusExam.duration}</div>
                <div className="font-medium">{focusExam.title}</div>
              </Link>
            )}
          </div>
          <div className="mt-auto pt-4">
            <div className="mb-1 flex justify-between text-sm"><span className="text-muted">Modul selesai</span><span className="tabular-nums">{doneCount}/{testModules.length}</span></div>
            <Progress value={doneCount} max={testModules.length} barClass="bg-accent" />
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <h2 className="mb-4 font-semibold">Perkembangan skor</h2>
          <TrendChart test={test} attempts={mine} baseline={baseline} />
        </Card>
        <Card className="p-6">
          <div className="mb-3 flex items-center justify-between"><h2 className="font-semibold">Terakhir</h2><Link to="/history" className="text-sm text-brand hover:underline">Semua</Link></div>
          {mine.length === 0 ? <p className="text-sm text-muted">Belum ada simulasi.</p> : (
            <ul className="divide-y divide-line">
              {mine.slice(0, 5).map(a => (
                <li key={a.id}>
                  <Link to={`/results/${a.id}`} className="flex items-center justify-between py-2.5 text-sm hover:text-brand">
                    <span><span className="font-medium">{skillName[a.skill]}</span><span className="ml-2 text-xs text-muted">{new Date(a.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</span></span>
                    <span className="font-semibold tabular-nums">{fmtScore(test, a.scaled)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link to="/practice"><Button variant="outline" className="mt-4 w-full">Simulasi baru <ArrowRight size={16} /></Button></Link>
        </Card>
      </div>
    </div>
  )
}
