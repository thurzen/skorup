import { Link } from 'react-router-dom'
import { useStore } from '../store/store.js'
import { fmtScore } from '../lib/scoring.js'
import { skillName } from '../data/catalog.js'
import { Badge, Card, SectionTitle } from '../components/ui.jsx'

export default function History() {
  const attempts = useStore(s => s.attempts)
  const baseline = useStore(s => s.baseline)
  const profile = useStore(s => s.profile)
  return (
    <div>
      <SectionTitle title="Riwayat Skor" desc="Semua simulasi tersimpan di perangkat ini (LocalStorage + IndexedDB untuk rekaman)." />
      {baseline && (
        <Card className="mb-4 flex flex-wrap items-center gap-6 p-5 text-sm">
          <span className="font-semibold">Baseline diagnostik</span>
          {['L', 'R', 'W', 'S'].map(k => <span key={k}>{skillName[k]} <b className="tabular-nums">{fmtScore(profile.test, baseline[k])}</b></span>)}
          <span className="ml-auto text-muted">{new Date(baseline.date).toLocaleDateString('id-ID')}</span>
        </Card>
      )}
      <Card className="overflow-x-auto">
        {attempts.length === 0 ? <p className="p-8 text-center text-muted">Belum ada riwayat. <Link to="/practice" className="text-brand underline">Mulai simulasi</Link></p> : (
          <table className="w-full text-sm">
            <thead className="border-b border-line text-left text-muted">
              <tr><th className="px-5 py-3 font-medium">Tanggal</th><th className="font-medium">Tes</th><th className="font-medium">Section</th><th className="font-medium">Mode</th><th className="px-5 text-right font-medium">Skor</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {attempts.map(a => (
                <tr key={a.id} className="hover:bg-paper">
                  <td className="px-5 py-3 whitespace-nowrap"><Link to={`/results/${a.id}`} className="hover:text-brand">{new Date(a.date).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</Link></td>
                  <td><Badge tone={a.test === 'IELTS' ? 'ielts' : 'toefl'}>{a.test}</Badge></td>
                  <td><Link to={`/results/${a.id}`} className="hover:text-brand">{a.title}</Link></td>
                  <td className="text-muted">{a.mode === 'exam' ? 'Ketat' : 'Latihan'}</td>
                  <td className="px-5 text-right font-semibold tabular-nums">{fmtScore(a.test, a.scaled)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  )
}
