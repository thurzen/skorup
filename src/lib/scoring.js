// Score conversions and progress math.

// IELTS Listening raw (/40) -> band (published approximate conversion).
const IELTS_TABLE = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1], [0, 0]]

export function ieltsBandFromRatio(ratio) {
  const raw = Math.round(ratio * 40)
  for (const [min, band] of IELTS_TABLE) if (raw >= min) return band
  return 0
}

export const toeflSectionFromRatio = (ratio) => Math.round(ratio * 30)

export function objectiveScore(test, correct, total) {
  const ratio = total ? correct / total : 0
  return test === 'IELTS' ? ieltsBandFromRatio(ratio) : toeflSectionFromRatio(ratio)
}

export const ieltsOverall = (bands) => {
  const v = bands.filter(b => b != null)
  if (!v.length) return null
  return Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 2) / 2
}
export const toeflTotal = (secs) => {
  const v = secs.filter(b => b != null)
  if (v.length < 4) return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length * 4) : null
  return v.reduce((a, b) => a + b, 0)
}

export const SKILLS = [
  { key: 'L', name: 'Listening' },
  { key: 'R', name: 'Reading' },
  { key: 'W', name: 'Writing' },
  { key: 'S', name: 'Speaking' },
]

// Current skill estimate: weighted mean of the last 3 attempts per skill (recent weighs more),
// falling back to the diagnostic baseline.
export function currentEstimate(test, attempts, baseline) {
  const out = {}
  for (const { key } of SKILLS) {
    const xs = attempts.filter(a => a.test === test && a.skill === key && a.scaled != null).slice(0, 3)
    if (xs.length) {
      const w = [0.5, 0.3, 0.2].slice(0, xs.length)
      const ws = w.reduce((a, b) => a + b, 0)
      const v = xs.reduce((s, a, i) => s + a.scaled * w[i], 0) / ws
      out[key] = test === 'IELTS' ? Math.round(v * 2) / 2 : Math.round(v)
    } else out[key] = baseline?.[key] ?? null
  }
  out.overall = test === 'IELTS' ? ieltsOverall(SKILLS.map(s => out[s.key])) : toeflTotal(SKILLS.map(s => out[s.key]))
  return out
}

export const fmtScore = (test, v) => v == null ? '—' : test === 'IELTS' ? Number(v).toFixed(1) : String(v)
export const maxSkill = (test) => test === 'IELTS' ? 9 : 30
export const maxOverall = (test) => test === 'IELTS' ? 9 : 120

export function defaultTargets(test, overall) {
  if (test === 'IELTS') return { overall, L: overall, R: overall, W: Math.max(5, overall - 0.5), S: overall }
  const per = Math.min(30, Math.round(overall / 4))
  return { overall, L: per, R: per, W: per, S: per }
}
