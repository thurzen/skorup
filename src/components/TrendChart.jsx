import { useState } from 'react'
import { maxSkill, fmtScore } from '../lib/scoring.js'

const COLORS = { L: '#1d4e89', R: '#0f4c4a', W: '#e0a526', S: '#b3261e' }
const NAMES = { L: 'Listening', R: 'Reading', W: 'Writing', S: 'Speaking' }

// Per-skill score trend; one line per skill, oldest -> newest.
export default function TrendChart({ test, attempts, baseline }) {
  const [hover, setHover] = useState(null)
  const W = 640, H = 220, pad = { l: 34, r: 12, t: 12, b: 26 }
  const max = maxSkill(test)
  const points = [...attempts].reverse()
  if (baseline) points.unshift(...['L', 'R', 'W', 'S'].filter(k => baseline[k] != null).map(k => ({ id: `b${k}`, skill: k, scaled: baseline[k], date: baseline.date, baseline: true })))
  if (points.length < 2) return <p className="py-10 text-center text-sm text-muted">Grafik muncul setelah ada minimal 2 skor.</p>

  const t0 = new Date(points[0].date).getTime(), t1 = new Date(points[points.length - 1].date).getTime()
  const x = (d) => pad.l + (t1 === t0 ? 0.5 : (new Date(d).getTime() - t0) / (t1 - t0)) * (W - pad.l - pad.r)
  const y = (v) => H - pad.b - (v / max) * (H - pad.t - pad.b)
  const ticks = test === 'IELTS' ? [0, 3, 6, 9] : [0, 10, 20, 30]

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Grafik perkembangan skor per skill">
        {ticks.map(t => <g key={t}><line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#eef0f2" /><text x={pad.l - 6} y={y(t) + 4} textAnchor="end" fontSize="10" fill="#5b6672">{t}</text></g>)}
        {['L', 'R', 'W', 'S'].map(k => {
          const ps = points.filter(p => p.skill === k)
          if (!ps.length) return null
          return (
            <g key={k}>
              <polyline fill="none" stroke={COLORS[k]} strokeWidth="2" points={ps.map(p => `${x(p.date)},${y(p.scaled)}`).join(' ')} />
              {ps.map(p => (
                <circle key={p.id} cx={x(p.date)} cy={y(p.scaled)} r={hover?.id === p.id ? 5 : 3.5} fill={p.baseline ? '#fff' : COLORS[k]} stroke={COLORS[k]} strokeWidth="2"
                  onMouseEnter={() => setHover(p)} onMouseLeave={() => setHover(null)} />
              ))}
            </g>
          )
        })}
      </svg>
      {hover && (
        <div className="pointer-events-none absolute rounded-md border border-line bg-white px-2 py-1 text-xs shadow" style={{ left: `${(x(hover.date) / W) * 100}%`, top: `${(y(hover.scaled) / H) * 100 - 18}%`, transform: 'translate(-50%,-100%)' }}>
          <b>{NAMES[hover.skill]}</b> {fmtScore(test, hover.scaled)}{hover.baseline ? ' (baseline)' : ''} · {new Date(hover.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
        </div>
      )}
      <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted">
        {Object.entries(NAMES).map(([k, n]) => <span key={k} className="flex items-center gap-1"><span className="h-2 w-4 rounded" style={{ background: COLORS[k] }} />{n}</span>)}
        {baseline && <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full border-2 border-gray-500 bg-white" />baseline</span>}
      </div>
    </div>
  )
}
