// Passage with official-style text highlighting and sticky notes.
// Select text -> choose a colour or "Note". Click a highlight to view/edit its note or clear it.
import { useEffect, useRef, useState } from 'react'
import { Eraser, Highlighter, StickyNote, Trash2 } from 'lucide-react'
import { uid } from '../../store/store.js'
import { cn } from '../ui.jsx'

const COLORS = ['yellow', 'green', 'blue']
const SWATCH = { yellow: '#fde68a', green: '#bbf7d0', blue: '#bfdbfe' }

function offsetIn(root, node, off) {
  const r = document.createRange()
  r.setStart(root, 0)
  r.setEnd(node, off)
  return r.toString().length
}

export default function HighlightText({ paragraphs, highlights = [], onChange, renderPara }) {
  const box = useRef(null)
  const [menu, setMenu] = useState(null) // { x, y, ranges } for new selection
  const [active, setActive] = useState(null) // { x, y, id } for existing highlight
  const [noteDraft, setNoteDraft] = useState('')
  const [editingNote, setEditingNote] = useState(false)

  useEffect(() => {
    const close = (e) => {
      if (e.target.closest?.('[data-hl-menu]')) return
      setMenu(null); setActive(null); setEditingNote(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  // Touch devices (iPhone/iPad) select text by long-press and never fire mouseup on the passage:
  // show the highlight menu once the selection settles.
  useEffect(() => {
    if (!('ontouchstart' in window)) return
    let t
    const onSel = () => {
      clearTimeout(t)
      t = setTimeout(() => {
        const s = captureSelection()
        if (s) { setMenu(s); setActive(null); setEditingNote(false) }
      }, 450)
    }
    document.addEventListener('selectionchange', onSel)
    return () => { clearTimeout(t); document.removeEventListener('selectionchange', onSel) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function captureSelection() {
    const sel = window.getSelection()
    if (!sel || sel.isCollapsed || !box.current) return null
    const range = sel.getRangeAt(0)
    if (!box.current.contains(range.commonAncestorContainer)) return null
    const roots = [...box.current.querySelectorAll('[data-ptext]')]
    const pOf = (n) => (n.nodeType === 1 ? n : n.parentElement).closest('[data-ptext]')
    let sp = pOf(range.startContainer), ep = pOf(range.endContainer)
    if (!sp && !ep) return null
    let si = sp ? roots.indexOf(sp) : 0, ei = ep ? roots.indexOf(ep) : roots.length - 1
    const ranges = []
    for (let i = si; i <= ei; i++) {
      const root = roots[i]
      const len = root.textContent.length
      const start = i === si && sp ? offsetIn(root, range.startContainer, range.startOffset) : 0
      const end = i === ei && ep ? offsetIn(root, range.endContainer, range.endOffset) : len
      if (end > start) ranges.push({ p: Number(root.dataset.ptext), start, end })
    }
    const rect = range.getBoundingClientRect()
    return ranges.length ? { ranges, x: rect.left + rect.width / 2, y: rect.bottom + 6 } : null
  }

  function onMouseUp(e) {
    if (e.target.closest?.('[data-hl-menu]')) return
    const s = captureSelection()
    if (s) { setMenu(s); setActive(null); setEditingNote(false); setNoteDraft('') }
  }
  function onContextMenu(e) {
    const s = captureSelection()
    if (s) { e.preventDefault(); setMenu({ ...s, x: e.clientX, y: e.clientY }) }
  }

  const overlaps = (h, r) => h.p === r.p && h.start < r.end && r.start < h.end

  function apply(color, note = '') {
    if (!menu) return
    let next = highlights.filter(h => !menu.ranges.some(r => overlaps(h, r)))
    const groupId = uid()
    next = [...next, ...menu.ranges.map((r, i) => ({ id: `${groupId}-${i}`, group: groupId, ...r, color, note: i === 0 ? note : '' }))]
    onChange(next)
    setMenu(null)
    window.getSelection()?.removeAllRanges()
  }
  function clearSelection() {
    onChange(highlights.filter(h => !menu.ranges.some(r => overlaps(h, r))))
    setMenu(null)
    window.getSelection()?.removeAllRanges()
  }

  const activeH = active && highlights.find(h => h.id === active.id)
  function saveNote() {
    onChange(highlights.map(h => (h.id === active.id ? { ...h, note: noteDraft.trim() } : h)))
    setEditingNote(false)
    setActive(null)
  }
  function removeActive() {
    const g = activeH?.group
    onChange(highlights.filter(h => (g ? h.group !== g : h.id !== active.id)))
    setActive(null)
  }

  function renderText(text, p) {
    const hs = highlights.filter(h => h.p === p).sort((a, b) => a.start - b.start)
    const out = []
    let pos = 0
    hs.forEach(h => {
      if (h.start > pos) out.push(text.slice(pos, h.start))
      out.push(
        <mark key={h.id} data-hid={h.id}
          className={cn('hl', `hl-${h.color}`, h.note && 'has-note')}
          title={h.note || undefined}
          onClick={(e) => {
            if (!window.getSelection()?.isCollapsed) return
            const r = e.currentTarget.getBoundingClientRect()
            setActive({ id: h.id, x: r.left + r.width / 2, y: r.bottom + 6 })
            setNoteDraft(h.note || '')
            setEditingNote(false)
            setMenu(null)
          }}>
          {text.slice(Math.max(pos, h.start), h.end)}
        </mark>,
      )
      pos = Math.max(pos, h.end)
    })
    if (pos < text.length) out.push(text.slice(pos))
    return out
  }

  const notes = highlights.filter(h => h.note)

  return (
    <div ref={box} onMouseUp={onMouseUp} onContextMenu={onContextMenu} className="relative">
      {paragraphs.map((para, p) => (
        renderPara
          ? renderPara(para, p, <span data-ptext={p}>{renderText(para.text, p)}</span>)
          : (
            <p key={p} className="mb-4 leading-7">
              {para.label && <b className="mr-2 select-none">{para.label}</b>}
              <span data-ptext={p}>{renderText(para.text, p)}</span>
            </p>
          )
      ))}

      {notes.length > 0 && (
        <div className="mt-6 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm">
          <div className="mb-1 flex items-center gap-1 font-semibold text-warn"><StickyNote size={14} /> Notes ({notes.length})</div>
          <ul className="space-y-1">
            {notes.map(n => (
              <li key={n.id}><span className="mr-1 rounded px-1" style={{ background: SWATCH[n.color] }}>“{paragraphs[n.p].text.slice(n.start, Math.min(n.end, n.start + 40))}{n.end - n.start > 40 ? '…' : ''}”</span> {n.note}</li>
            ))}
          </ul>
        </div>
      )}

      {menu && (
        <div data-hl-menu className="fixed z-50 flex -translate-x-1/2 items-center gap-1 rounded-lg border border-line bg-white p-1 text-sm shadow-lg" style={{ left: menu.x, top: menu.y }}>
          <span className="px-1 text-muted"><Highlighter size={15} /></span>
          {COLORS.map(c => (
            <button key={c} aria-label={`Highlight ${c}`} onClick={() => apply(c)} className="h-6 w-6 rounded border border-black/10" style={{ background: SWATCH[c] }} />
          ))}
          <button onClick={() => {
            const groupId = uid()
            const next = [...highlights.filter(h => !menu.ranges.some(r => overlaps(h, r))), ...menu.ranges.map((r, i) => ({ id: `${groupId}-${i}`, group: groupId, ...r, color: 'yellow', note: '' }))]
            onChange(next)
            setActive({ id: `${groupId}-0`, x: menu.x, y: menu.y })
            setNoteDraft(''); setEditingNote(true); setMenu(null)
            window.getSelection()?.removeAllRanges()
          }} className="flex items-center gap-1 rounded px-2 py-1 hover:bg-gray-100"><StickyNote size={14} /> Note</button>
          {highlights.some(h => menu.ranges.some(r => overlaps(h, r))) && (
            <button onClick={clearSelection} className="flex items-center gap-1 rounded px-2 py-1 hover:bg-gray-100"><Eraser size={14} /> Clear</button>
          )}
        </div>
      )}

      {activeH && (
        <div data-hl-menu className="fixed z-50 w-72 -translate-x-1/2 rounded-lg border border-line bg-white p-3 text-sm shadow-lg" style={{ left: active.x, top: active.y }}>
          {editingNote ? (
            <>
              <textarea autoFocus value={noteDraft} onChange={e => setNoteDraft(e.target.value)} rows={3} placeholder="Tulis catatan…" className="w-full rounded border border-line p-2 outline-none focus:border-[#1f3b57]" />
              <div className="mt-2 flex justify-end gap-2">
                <button onClick={() => setEditingNote(false)} className="rounded px-2 py-1 hover:bg-gray-100">Batal</button>
                <button onClick={saveNote} className="rounded bg-[#1f3b57] px-3 py-1 text-white">Simpan</button>
              </div>
            </>
          ) : (
            <>
              {activeH.note ? <p className="mb-2 whitespace-pre-wrap">{activeH.note}</p> : <p className="mb-2 text-muted">Belum ada catatan.</p>}
              <div className="flex items-center gap-1">
                {COLORS.map(c => (
                  <button key={c} aria-label={`Ubah ke ${c}`} onClick={() => onChange(highlights.map(h => (h.group && h.group === activeH.group) || h.id === activeH.id ? { ...h, color: c } : h))} className="h-6 w-6 rounded border border-black/10" style={{ background: SWATCH[c] }} />
                ))}
                <button onClick={() => setEditingNote(true)} className="ml-auto flex items-center gap-1 rounded px-2 py-1 hover:bg-gray-100"><StickyNote size={14} /> {activeH.note ? 'Edit' : 'Note'}</button>
                <button onClick={removeActive} className="flex items-center gap-1 rounded px-2 py-1 text-bad hover:bg-red-50"><Trash2 size={14} /> Clear</button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
