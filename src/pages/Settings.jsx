import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getState, resetAll, setState, useStore } from '../store/store.js'
import { clearRecordings } from '../store/idb.js'
import { playScript } from '../lib/audio.js'
import { Button, Card, Dialog, SectionTitle } from '../components/ui.jsx'
import { Info, RefreshCw } from 'lucide-react'
import { appVersion, applyUpdate, checkForUpdate, fmtBuild } from '../lib/update.js'

function AboutCard() {
  const [status, setStatus] = useState({ kind: 'idle' })

  const onCheck = async () => {
    setStatus({ kind: 'checking' })
    try {
      const { latest, hasUpdate } = await checkForUpdate()
      if (!hasUpdate) return setStatus({ kind: 'latest' })
      setStatus({ kind: 'updating', latest })
      setTimeout(() => applyUpdate(latest.id), 900)
    } catch {
      setStatus({ kind: 'error' })
    }
  }

  const busy = status.kind === 'checking' || status.kind === 'updating'
  return (
    <Card className="mt-4 space-y-3 p-6">
      <h2 className="flex items-center gap-2 font-semibold"><Info size={18} className="text-brand" /> Info aplikasi</h2>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt className="text-muted">Versi</dt><dd className="font-mono">{appVersion.id}</dd>
        <dt className="text-muted">Dirilis</dt><dd>{fmtBuild(appVersion.builtAt)}</dd>
      </dl>
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={onCheck} disabled={busy}>
          <RefreshCw size={16} className={busy ? 'animate-spin' : ''} />
          {status.kind === 'checking' ? 'Mengecek…' : status.kind === 'updating' ? 'Memperbarui…' : 'Cek update'}
        </Button>
        <span className="text-sm" role="status">
          {status.kind === 'latest' && <span className="text-emerald-700">Sudah versi terbaru.</span>}
          {status.kind === 'updating' && <>Versi baru ({fmtBuild(status.latest.builtAt)}) ditemukan, aplikasi dimuat ulang…</>}
          {status.kind === 'error' && <span className="text-red-700">Gagal mengecek. Pastikan internet tersambung, lalu coba lagi.</span>}
        </span>
      </div>
      <p className="text-xs text-muted">Skor, catatan, dan rekaman tetap aman saat aplikasi diperbarui.</p>
    </Card>
  )
}

export default function Settings() {
  const settings = useStore(s => s.settings)
  const [confirm, setConfirm] = useState(false)
  const [health, setHealth] = useState(null)
  const nav = useNavigate()
  const set = (patch) => setState(s => ({ settings: { ...s.settings, ...patch } }))

  const testApi = async () => {
    setHealth('…')
    try { const r = await fetch(`${settings.apiBase || ''}/api/health`); const j = await r.json(); setHealth(`OK · provider: ${j.provider}`) }
    catch { setHealth('Tidak terjangkau — evaluasi akan memakai mesin lokal di browser.') }
  }
  const exportData = () => {
    const blob = new Blob([JSON.stringify(getState(), null, 2)], { type: 'application/json' })
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'skorup-backup.json'; a.click()
  }

  return (
    <div className="max-w-2xl">
      <SectionTitle title="Pengaturan" />
      <Card className="space-y-4 p-6">
        <h2 className="font-semibold">Profil & target</h2>
        <p className="text-sm text-muted">Ubah tes, modul IELTS, atau target skor.</p>
        <Button variant="outline" onClick={() => nav('/onboarding')}>Ubah profil & target</Button>
        <Button variant="outline" className="ml-2" onClick={() => nav('/diagnostic')}>Ulangi tes diagnostik</Button>
      </Card>

      <Card className="mt-4 space-y-4 p-6">
        <h2 className="font-semibold">Audio</h2>
        <label className="block text-sm">Kecepatan suara (TTS): <b>{settings.voiceRate.toFixed(2)}×</b>
          <input type="range" min={0.75} max={1.15} step={0.05} value={settings.voiceRate} onChange={e => set({ voiceRate: Number(e.target.value) })} className="mt-1 block w-full accent-[#0f4c4a]" />
        </label>
        <Button variant="outline" size="sm" onClick={() => playScript([{ speaker: 'Narrator', text: 'This is a sound check. You should hear this clearly.' }])}>Tes suara</Button>
      </Card>

      <Card className="mt-4 space-y-3 p-6">
        <h2 className="font-semibold">Endpoint evaluasi AI</h2>
        <p className="text-sm text-muted">Kosongkan untuk memakai server bawaan (<code>/api/evaluate/writing</code>, <code>/api/evaluate/speaking</code>). Isi dengan base URL backend Anda sendiri jika sudah menghubungkan model AI.</p>
        <input value={settings.apiBase} onChange={e => set({ apiBase: e.target.value.replace(/\/$/, '') })} placeholder="https://api.contoh.com" className="h-10 w-full rounded-md border border-line px-3 text-sm outline-none focus:border-brand" />
        <div className="flex items-center gap-3"><Button variant="outline" size="sm" onClick={testApi}>Tes koneksi</Button>{health && <span className="text-sm">{health}</span>}</div>
      </Card>

      <AboutCard />

      <Card className="mt-4 space-y-3 p-6">
        <h2 className="font-semibold">Data</h2>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={exportData}>Ekspor cadangan (JSON)</Button>
          <Button variant="danger" onClick={() => setConfirm(true)}>Hapus semua data</Button>
        </div>
      </Card>

      <Dialog open={confirm} onClose={() => setConfirm(false)} title="Hapus semua data?"
        footer={<><Button variant="outline" onClick={() => setConfirm(false)}>Batal</Button><Button variant="danger" onClick={async () => { await clearRecordings().catch(() => {}); resetAll(); nav('/onboarding') }}>Hapus permanen</Button></>}>
        Profil, baseline, riwayat skor, progres modul, catatan, dan rekaman Speaking akan dihapus dari perangkat ini. Tindakan ini tidak bisa dibatalkan.
      </Dialog>
    </div>
  )
}
