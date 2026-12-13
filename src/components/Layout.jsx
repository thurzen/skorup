import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { BookOpen, ClipboardList, History, LayoutDashboard, Menu, Settings, Target } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useStore } from '../store/store.js'
import { Badge, cn } from './ui.jsx'
import Notepad from './Notepad.jsx'

const nav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/learn', label: 'Belajar', icon: BookOpen },
  { to: '/practice', label: 'Simulasi Ujian', icon: ClipboardList },
  { to: '/history', label: 'Riwayat Skor', icon: History },
  { to: '/settings', label: 'Pengaturan', icon: Settings },
]

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" className="h-7 w-7" />
      <span className="text-lg font-semibold tracking-tight">SkorUp</span>
    </div>
  )
}

export default function Layout() {
  const profile = useStore(s => s.profile)
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => setOpen(false), [loc.pathname])

  const side = (
    <nav className="flex h-full flex-col gap-1 p-4">
      <div className="mb-6 px-2"><Logo /></div>
      {nav.map(({ to, label, icon: Icon, end }) => (
        <NavLink key={to} to={to} end={end}
          className={({ isActive }) => cn('flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors', isActive ? 'bg-brand text-white' : 'text-muted hover:bg-black/5 hover:text-ink')}>
          <Icon size={18} /> {label}
        </NavLink>
      ))}
      <div className="mt-auto rounded-lg border border-line bg-paper p-3 text-sm">
        <div className="mb-1 flex items-center gap-2 font-medium"><Target size={16} className="text-brand" /> Target</div>
        <div className="flex items-center gap-2">
          <Badge tone={profile.test === 'IELTS' ? 'ielts' : 'toefl'}>{profile.test === 'IELTS' ? `IELTS ${profile.ieltsModule}` : 'TOEFL iBT'}</Badge>
          <span className="font-semibold">{profile.test === 'IELTS' ? `Band ${Number(profile.target.overall).toFixed(1)}` : `${profile.target.overall}+`}</span>
        </div>
        {profile.examDate && <div className="mt-1 text-xs text-muted">Ujian: {new Date(profile.examDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</div>}
      </div>
    </nav>
  )

  return (
    <div className="flex min-h-full">
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 border-r border-line bg-white lg:block">{side}</aside>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setOpen(false)}>
          <div className="absolute inset-0 bg-black/30" />
          <aside className="absolute inset-y-0 left-0 w-64 bg-white" onClick={e => e.stopPropagation()}>{side}</aside>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-line bg-white px-4 py-3 lg:hidden">
          <button onClick={() => setOpen(true)} aria-label="Buka menu" className="rounded p-1 hover:bg-gray-100"><Menu size={22} /></button>
          <Logo />
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-10">
          <Outlet />
        </main>
      </div>
      <Notepad />
    </div>
  )
}
