// Shared exam chrome: headers (IELTS / TOEFL style), split pane, palette, waveform, chart.
import { useEffect, useRef, useState } from 'react'
import { Clock, EyeOff, Eye, Flag, Volume2, Wifi } from 'lucide-react'
import { setState, useStore } from '../../store/store.js'
import { mmss } from '../../lib/useCountdown.js'
import { cn } from '../ui.jsx'

export function VolumeControl({ dark }) {
  const volume = useStore(s => s.settings.volume ?? 1)
  return (
    <label className={cn('flex items-center gap-2 text-sm', dark ? 'text-white/90' : 'text-ink')}>
      <Volume2 size={16} aria-hidden />
      <span className="sr-only">Volume</span>
      <input type="range" min={0} max={1} step={0.05} value={volume}
        onChange={e => setState(s => ({ settings: { ...s.settings, volume: Number(e.target.value) } }))} className="w-20 accent-current" />
    </label>
  )
}

export function IeltsHeader({ candidate, title, secondsLeft, right, timerLabel = 'minutes left' }) {
  const [hidden, setHidden] = useState(false)
  const warn = secondsLeft != null && secondsLeft <= 300
  return (
    <header className="exam-font flex h-14 shrink-0 items-center gap-2 border-b border-gray-300 bg-white px-3 sm:gap-4 sm:px-4">
      <div className="flex items-center gap-3">
        <div className="rounded bg-ielts px-2 py-1 text-xs font-bold tracking-wider text-white">IELTS</div>
        <div className="hidden text-sm leading-tight sm:block">
          <div className="font-semibold">{candidate}</div>
          <div className="text-xs text-gray-500">{title}</div>
        </div>
      </div>
      <div className="flex flex-1 justify-center">
        {secondsLeft != null && (
          <div className={cn('flex items-center gap-2 text-sm font-semibold whitespace-nowrap', warn && 'text-bad')} aria-live="polite">
            <Clock size={16} />
            {hidden ? <span className="text-gray-400">Timer hidden</span> : <span className="tabular-nums">{Math.ceil(secondsLeft / 60)} {timerLabel}</span>}
            <button onClick={() => setHidden(h => !h)} className="ml-1 rounded p-1 text-gray-500 hover:bg-gray-100" aria-label={hidden ? 'Show timer' : 'Hide timer'}>{hidden ? <Eye size={15} /> : <EyeOff size={15} />}</button>
          </div>
        )}
      </div>
      <div className="flex items-center gap-3">
        <Wifi size={16} className="hidden text-gray-500 sm:block" aria-hidden />
        <div className="hidden sm:block"><VolumeControl /></div>
        {right}
      </div>
    </header>
  )
}

export function ToeflHeader({ section, label, secondsLeft, children, hideable = true }) {
  const [hidden, setHidden] = useState(false)
  return (
    <header className="exam-font flex shrink-0 flex-wrap items-center gap-3 bg-[#1f3b57] px-4 py-2 text-white">
      <div className="text-sm">
        <div className="font-bold tracking-wide">TOEFL iBT<span className="ml-2 font-normal opacity-80">| {section}</span></div>
        {label && <div className="text-xs opacity-75">{label}</div>}
      </div>
      <div className="ml-auto flex items-center gap-2">
        {children}
        <VolumeControl dark />
      </div>
      {secondsLeft != null && (
        <div className="flex w-full items-center justify-end gap-2 text-sm sm:w-auto">
          {hideable && <button onClick={() => setHidden(h => !h)} className="rounded border border-white/30 px-2 py-0.5 text-xs hover:bg-white/10">{hidden ? 'Show Time' : 'Hide Time'}</button>}
          {!hidden && <span className={cn('tabular-nums font-semibold', secondsLeft <= 60 && 'text-amber-300')}><Clock size={14} className="mr-1 inline" />{mmss(secondsLeft)}</span>}
        </div>
      )}
    </header>
  )
}

// Two-panel resizable split. Divider is draggable with mouse/touch and arrow keys.
export function SplitPane({ left, right, initial = 50, min = 25, max = 75 }) {
  const [pct, setPct] = useState(initial)
  const box = useRef(null)
  const drag = useRef(false)
  useEffect(() => {
    const move = (e) => {
      if (!drag.current || !box.current) return
      const x = e.touches ? e.touches[0].clientX : e.clientX
      const r = box.current.getBoundingClientRect()
      setPct(Math.min(max, Math.max(min, ((x - r.left) / r.width) * 100)))
    }
    const up = () => { drag.current = false; document.body.style.userSelect = '' }
    window.addEventListener('mousemove', move); window.addEventListener('touchmove', move)
    window.addEventListener('mouseup', up); window.addEventListener('touchend', up)
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('touchmove', move); window.removeEventListener('mouseup', up); window.removeEventListener('touchend', up) }
  }, [min, max])
  return (
    <div ref={box} className="flex min-h-0 flex-1 flex-col md:flex-row">
      <div className="min-h-0 overflow-auto md:h-auto" style={{ flexBasis: `${pct}%` }}>{left}</div>
      <div role="separator" aria-orientation="vertical" aria-valuenow={Math.round(pct)} aria-label="Geser pembatas" tabIndex={0}
        onMouseDown={() => { drag.current = true; document.body.style.userSelect = 'none' }}
        onTouchStart={() => { drag.current = true }}
        onKeyDown={e => { if (e.key === 'ArrowLeft') setPct(p => Math.max(min, p - 3)); if (e.key === 'ArrowRight') setPct(p => Math.min(max, p + 3)) }}
        className="group relative hidden w-2 shrink-0 cursor-col-resize items-center justify-center bg-gray-200 hover:bg-gray-300 md:flex">
        <div className="flex h-10 w-5 items-center justify-center rounded border border-gray-400 bg-white text-[10px] text-gray-500 shadow-sm">⇔</div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto border-t border-gray-300 md:border-t-0" style={{ flexBasis: `${100 - pct}%` }}>{right}</div>
    </div>
  )
}

// Bottom question palette (IELTS CD style): parts + numbered buttons with answered/flag states.
export function QuestionPalette({ parts, current, answered, flagged, onJump, onToggleFlag, onPrev, onNext, onSubmit, submitLabel = 'Submit' }) {
  return (
    <footer className="exam-font shrink-0 border-t border-gray-300 bg-white">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-3 py-2">
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input type="checkbox" checked={flagged.has(current)} onChange={() => onToggleFlag(current)} className="h-4 w-4 accent-amber-500" />
          <Flag size={14} className="text-amber-600" /> Review
        </label>
        {parts.map(part => (
          <div key={part.label} className="flex flex-wrap items-center gap-1">
            <span className="mr-1 text-sm font-semibold">{part.label}</span>
            {part.ids.map(id => (
              <button key={id} onClick={() => onJump(id)} aria-label={`Question ${id}${answered.has(id) ? ', answered' : ''}${flagged.has(id) ? ', flagged' : ''}`}
                className={cn('relative h-7 w-7 rounded-sm border text-xs font-semibold tabular-nums transition-colors',
                  answered.has(id) ? 'border-[#1f3b57] bg-[#1f3b57] text-white' : 'border-gray-400 bg-white text-ink hover:bg-gray-100',
                  current === id && 'ring-2 ring-accent ring-offset-1',
                  flagged.has(id) && 'rounded-full')}>
                {id}
                {flagged.has(id) && <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full border border-white bg-amber-500" />}
              </button>
            ))}
            <span className="ml-1 text-xs text-gray-500">{part.ids.filter(i => answered.has(i)).length} of {part.ids.length}</span>
          </div>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <button onClick={onPrev} className="h-8 w-10 rounded bg-gray-700 text-white hover:bg-gray-800" aria-label="Previous question">←</button>
          <button onClick={onNext} className="h-8 w-10 rounded bg-gray-700 text-white hover:bg-gray-800" aria-label="Next question">→</button>
          <button onClick={onSubmit} className="h-8 rounded bg-[#1f3b57] px-4 text-sm font-semibold text-white hover:bg-[#28496b]">{submitLabel}</button>
        </div>
      </div>
      <div className="flex gap-4 border-t border-gray-100 px-3 py-1 text-[11px] text-gray-500">
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-sm bg-[#1f3b57]" /> Answered</span>
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-sm border border-gray-400" /> Unanswered</span>
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-full border border-gray-400 bg-amber-500" /> Flagged for review</span>
      </div>
    </footer>
  )
}

// Live audio waveform from an AnalyserNode.
export function Waveform({ analyserRef, active, height = 72 }) {
  const canvas = useRef(null)
  useEffect(() => {
    let raf
    const draw = () => {
      const c = canvas.current
      if (!c) return
      const ctx = c.getContext('2d')
      const w = c.width = c.clientWidth * devicePixelRatio
      const h = c.height = height * devicePixelRatio
      ctx.clearRect(0, 0, w, h)
      const an = analyserRef?.current
      ctx.strokeStyle = active ? '#0f4c4a' : '#c5ccd3'
      ctx.lineWidth = 2 * devicePixelRatio
      ctx.beginPath()
      if (an && active) {
        const buf = new Uint8Array(an.fftSize)
        an.getByteTimeDomainData(buf)
        const step = w / buf.length
        buf.forEach((v, i) => { const y = (v / 255) * h; i ? ctx.lineTo(i * step, y) : ctx.moveTo(0, y) })
      } else { ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2) }
      ctx.stroke()
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(raf)
  }, [analyserRef, active, height])
  return <canvas ref={canvas} style={{ height }} className="w-full rounded-md bg-gray-50" aria-label="Audio waveform" />
}

// Circular countdown dial used for prep/response timers.
export function TimerDial({ seconds, total, label, tone = 'brand' }) {
  const r = 44, c = 2 * Math.PI * r
  const frac = total ? seconds / total : 0
  const color = tone === 'rec' ? '#b42318' : '#0f4c4a'
  return (
    <div className="flex flex-col items-center gap-1">
      <svg width="110" height="110" viewBox="0 0 110 110" role="timer" aria-label={`${label} ${seconds} seconds`}>
        <circle cx="55" cy="55" r={r} fill="none" stroke="#e5e7eb" strokeWidth="8" />
        <circle cx="55" cy="55" r={r} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - frac)} transform="rotate(-90 55 55)" style={{ transition: 'stroke-dashoffset .25s linear' }} />
        <text x="55" y="62" textAnchor="middle" fontSize="22" fontWeight="600" fill="#16202a" className="tabular-nums">{mmss(seconds)}</text>
      </svg>
      <span className="text-xs font-semibold tracking-wide text-gray-600 uppercase">{label}</span>
    </div>
  )
}

export function BarChart({ data }) {
  const W = 560, H = 300, pad = { l: 40, r: 10, t: 30, b: 50 }
  const colors = ['#1d4e89', '#e0a526', '#b3261e', '#2f855a']
  const max = data.max || 50
  const groupW = (W - pad.l - pad.r) / data.series.length
  const barW = (groupW - 20) / data.years.length
  const y = (v) => H - pad.b - (v / max) * (H - pad.t - pad.b)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-xl" role="img" aria-label={data.title}>
      <text x={W / 2} y="16" textAnchor="middle" fontSize="13" fontWeight="600">{data.title}</text>
      {Array.from({ length: 6 }, (_, i) => (max / 5) * i).map(t => (
        <g key={t}><line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#e5e7eb" /><text x={pad.l - 6} y={y(t) + 4} fontSize="10" textAnchor="end" fill="#555">{t}</text></g>
      ))}
      {data.series.map((s, i) => (
        <g key={s.name}>
          {s.values.map((v, j) => (
            <g key={j}>
              <rect x={pad.l + i * groupW + 10 + j * barW} y={y(v)} width={barW - 3} height={H - pad.b - y(v)} fill={colors[j]} />
              <text x={pad.l + i * groupW + 10 + j * barW + (barW - 3) / 2} y={y(v) - 3} fontSize="9" textAnchor="middle" fill="#333">{v}</text>
            </g>
          ))}
          <text x={pad.l + i * groupW + groupW / 2} y={H - pad.b + 16} fontSize="11" textAnchor="middle">{s.name}</text>
        </g>
      ))}
      {data.years.map((yr, j) => (
        <g key={yr} transform={`translate(${W / 2 - 90 + j * 65}, ${H - 18})`}><rect width="10" height="10" fill={colors[j]} /><text x="14" y="9" fontSize="10">{yr}</text></g>
      ))}
    </svg>
  )
}

export function LineChart({ data }) {
  const W = 560, H = 300, pad = { l: 46, r: 16, t: 30, b: 50 }
  const colors = ['#1d4e89', '#e0a526', '#b3261e', '#2f855a']
  const max = data.max || 100
  const n = data.years.length
  const x = (i) => pad.l + (i / (n - 1)) * (W - pad.l - pad.r)
  const y = (v) => H - pad.b - (v / max) * (H - pad.t - pad.b)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-xl" role="img" aria-label={data.title}>
      <text x={W / 2} y="16" textAnchor="middle" fontSize="13" fontWeight="600">{data.title}</text>
      {Array.from({ length: 6 }, (_, i) => (max / 5) * i).map(t => (
        <g key={t}><line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#e5e7eb" /><text x={pad.l - 6} y={y(t) + 4} fontSize="10" textAnchor="end" fill="#555">{t}</text></g>
      ))}
      {data.years.map((yr, i) => <text key={yr} x={x(i)} y={H - pad.b + 16} fontSize="10" textAnchor="middle">{yr}</text>)}
      {data.yLabel && <text x={12} y={H / 2} fontSize="10" textAnchor="middle" transform={`rotate(-90 12 ${H / 2})`} fill="#555">{data.yLabel}</text>}
      {data.series.map((s, k) => (
        <g key={s.name}>
          <polyline fill="none" stroke={colors[k]} strokeWidth="2.5" points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')} />
          {s.values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="3" fill={colors[k]} />)}
        </g>
      ))}
      {data.series.map((s, k) => (
        <g key={s.name} transform={`translate(${pad.l + k * 150}, ${H - 18})`}><rect width="14" height="4" y="3" fill={colors[k]} /><text x="18" y="9" fontSize="10">{s.name}</text></g>
      ))}
    </svg>
  )
}

export const Chart = ({ data }) => (data.type === 'line' ? <LineChart data={data} /> : <BarChart data={data} />)
