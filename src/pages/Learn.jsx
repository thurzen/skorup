import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Clock } from 'lucide-react'
import { modules } from '../data/modules.js'
import { useStore } from '../store/store.js'
import { Badge, Card, SectionTitle, Segmented } from '../components/ui.jsx'
import { skillName } from '../data/catalog.js'

export default function Learn() {
  const profile = useStore(s => s.profile)
  const progress = useStore(s => s.moduleProgress)
  const [test, setTest] = useState(profile.test)
  const list = modules.filter(m => m.test === test)
  const bySkill = ['R', 'L', 'W', 'S'].map(k => ({ k, items: list.filter(m => m.skill === k) })).filter(g => g.items.length)

  return (
    <div>
      <SectionTitle eyebrow="Bite-sized learning" title="Modul Teori & Taktik"
        desc="Setiap modul: exam hacks, rumus/template, jebakan umum, contoh langkah demi langkah, dan drill singkat."
        right={<Segmented value={test} onChange={setTest} options={[{ value: 'IELTS', label: 'IELTS' }, { value: 'TOEFL', label: 'TOEFL iBT' }]} />} />
      <div className="space-y-8">
        {bySkill.map(g => (
          <section key={g.k}>
            <h2 className="mb-3 text-sm font-semibold tracking-wide text-muted uppercase">{skillName[g.k]}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {g.items.map(m => {
                const p = progress[m.id]
                return (
                  <Link key={m.id} to={`/learn/${m.id}`}>
                    <Card className="h-full p-5 transition-colors hover:border-brand">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1 text-xs text-muted"><Clock size={13} /> {m.minutes} menit</span>
                        {p?.done ? <Badge tone="ok"><CheckCircle2 size={12} /> Selesai{p.drillScore != null && ` · drill ${p.drillScore}%`}</Badge> : <Badge tone="accent">{m.impact}</Badge>}
                      </div>
                      <h3 className="font-semibold">{m.title}</h3>
                      <p className="mt-1 text-sm text-muted">{m.subtitle}</p>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
