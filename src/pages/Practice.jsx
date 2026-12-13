import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Clock, Play } from 'lucide-react'
import { catalog, skillName } from '../data/catalog.js'
import { useStore } from '../store/store.js'
import { fmtScore } from '../lib/scoring.js'
import { Badge, Card, SectionTitle, Segmented } from '../components/ui.jsx'

export default function Practice() {
  const profile = useStore(s => s.profile)
  const attempts = useStore(s => s.attempts)
  const [test, setTest] = useState(profile.test)
  const list = catalog.filter(c => c.test === test)
  const groups = ['L', 'R', 'W', 'S'].map(k => ({ k, items: list.filter(c => c.skill === k) }))
  const done = list.filter(c => attempts.some(a => a.examId === c.id)).length

  return (
    <div>
      <SectionTitle eyebrow="Computer-delivered simulation" title="Simulasi Ujian"
        desc={test === 'IELTS'
          ? 'Antarmuka meniru IELTS on computer: split-screen, highlighter & notes, question palette dengan flag, Listening sekali putar + 2 menit review.'
          : 'Antarmuka meniru TOEFL iBT: navigasi linear, timer per section dengan auto-submit, integrated tasks, prep & response timer.'}
        right={<Segmented value={test} onChange={setTest} options={[{ value: 'IELTS', label: 'IELTS' }, { value: 'TOEFL', label: 'TOEFL iBT' }]} />} />
      <p className="-mt-3 mb-6 text-sm text-muted">{list.length} set tersedia · {done} sudah dikerjakan</p>
      <div className="space-y-8">
        {groups.map(g => (
          <section key={g.k}>
            <h2 className="mb-3 text-sm font-semibold tracking-wide text-muted uppercase">{skillName[g.k]}</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {g.items.map(c => {
                const last = attempts.find(a => a.examId === c.id)
                return (
                  <Card key={c.id} className="flex flex-col p-5">
                    <div className="mb-2 flex items-center gap-2">
                      <Badge tone={c.test === 'IELTS' ? 'ielts' : 'toefl'}>Set {c.set}</Badge>
                      <span className="flex items-center gap-1 text-xs text-muted"><Clock size={13} /> {c.duration}</span>
                      {last && <span className="ml-auto flex items-center gap-1 text-xs text-muted"><CheckCircle2 size={13} className="text-ok" /> Terakhir: <b className="text-ink">{fmtScore(c.test, last.scaled)}</b></span>}
                    </div>
                    <h3 className="font-semibold">{c.title}</h3>
                    <p className="text-sm font-medium text-brand">{c.topic}</p>
                    <p className="mt-1 flex-1 text-sm text-muted">{c.desc}</p>
                    <div className="mt-4 flex gap-2">
                      <Link to={`/exam/${c.id}`} className="inline-flex h-9 items-center gap-2 rounded-md bg-brand px-4 text-sm font-medium text-white hover:bg-brand-600"><Play size={14} /> Mulai</Link>
                      <Link to={`/exam/${c.id}?mode=practice`} className="inline-flex h-9 items-center rounded-md border border-line px-4 text-sm font-medium hover:bg-gray-50">Mode latihan</Link>
                    </div>
                  </Card>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
