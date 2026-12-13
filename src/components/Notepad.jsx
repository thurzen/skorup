import { NotebookPen, X } from 'lucide-react'
import { useState } from 'react'
import { setState, useStore } from '../store/store.js'
import { cn } from './ui.jsx'

// Persistent scratch notepad (saved to LocalStorage). `inline` renders it as a docked panel for exams.
export default function Notepad({ inline = false, storeKey = 'notepad', title = 'Notepad' }) {
  const text = useStore(s => (storeKey === 'notepad' ? s.notepad : s.examState?.__notes?.[storeKey]) || '')
  const [open, setOpen] = useState(false)
  const onChange = (v) => {
    if (storeKey === 'notepad') setState({ notepad: v })
    else setState(s => ({ examState: { ...s.examState, __notes: { ...(s.examState.__notes || {}), [storeKey]: v } } }))
  }

  const panel = (
    <div className={cn('flex flex-col overflow-hidden border border-line bg-[#fffdf5] shadow-lg', inline ? 'h-full rounded-none shadow-none' : 'h-80 w-80 rounded-xl')}>
      <div className="flex items-center justify-between border-b border-line bg-[#fff6d6] px-3 py-2 text-sm font-medium">
        <span className="flex items-center gap-2"><NotebookPen size={16} /> {title}</span>
        {!inline && <button onClick={() => setOpen(false)} aria-label="Tutup notepad" className="rounded p-0.5 hover:bg-black/5"><X size={16} /></button>}
      </div>
      <textarea value={text} onChange={e => onChange(e.target.value)} spellCheck={false}
        placeholder="Catatan tersimpan otomatis…"
        className="flex-1 resize-none bg-transparent p-3 font-mono text-sm leading-6 outline-none" aria-label={title} />
    </div>
  )

  if (inline) return panel
  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3">
      {open && panel}
      <button onClick={() => setOpen(o => !o)} aria-label="Notepad"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-ink shadow-lg hover:brightness-95">
        <NotebookPen size={20} />
      </button>
    </div>
  )
}
