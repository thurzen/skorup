// Pure text analysis helpers shared by the browser fallback and the mock API server.

export const LINKERS = [
  'however', 'moreover', 'furthermore', 'in addition', 'additionally', 'therefore', 'consequently',
  'as a result', 'nevertheless', 'nonetheless', 'on the other hand', 'in contrast', 'whereas',
  'although', 'even though', 'for example', 'for instance', 'such as', 'in particular', 'similarly',
  'likewise', 'firstly', 'secondly', 'finally', 'in conclusion', 'to sum up', 'overall', 'thus',
  'hence', 'meanwhile', 'subsequently', 'by contrast', 'in other words', 'to illustrate', 'despite',
  'in spite of', 'not only', 'as well as', 'because', 'since', 'while', 'first', 'second',
  'that is why', "that's why", 'another reason', 'on top of that', 'in fact',
]

export const SUBORDINATORS = [
  'although', 'though', 'because', 'since', 'unless', 'whereas', 'while', 'which', 'who', 'whom',
  'whose', 'that', 'if', 'when', 'whenever', 'where', 'provided that', 'so that', 'in order to',
  'even if', 'as long as', 'once', 'until',
]

export const FILLERS = ['um', 'uh', 'erm', 'er', 'ah', 'like', 'you know', 'i mean', 'kind of', 'sort of', 'basically', 'actually']

// Basic word -> band-raising alternatives (used for "upgrade" suggestions).
export const UPGRADES = {
  good: ['beneficial', 'advantageous', 'favourable'],
  bad: ['detrimental', 'harmful', 'adverse'],
  big: ['substantial', 'considerable', 'significant'],
  small: ['marginal', 'modest', 'negligible'],
  show: ['illustrate', 'demonstrate', 'depict'],
  shows: ['illustrates', 'demonstrates', 'depicts'],
  'a lot of': ['a considerable number of', 'a significant proportion of'],
  'lots of': ['numerous', 'a wide range of'],
  very: ['remarkably', 'exceptionally', 'particularly'],
  think: ['contend', 'maintain', 'argue'],
  get: ['obtain', 'acquire', 'gain'],
  important: ['crucial', 'vital', 'pivotal'],
  thing: ['factor', 'aspect', 'element'],
  things: ['factors', 'aspects', 'elements'],
  'go up': ['rise', 'climb', 'surge'],
  'went up': ['rose', 'climbed', 'surged'],
  'go down': ['decline', 'drop', 'fall'],
  'went down': ['declined', 'dropped', 'fell'],
  help: ['facilitate', 'assist', 'support'],
  use: ['utilise', 'employ', 'harness'],
  problem: ['issue', 'challenge', 'drawback'],
  problems: ['issues', 'challenges', 'drawbacks'],
  'nowadays': ['in the contemporary era', 'at present'],
}

const ACADEMIC = new Set([
  'analyse', 'analyze', 'approach', 'assess', 'assume', 'authority', 'available', 'benefit', 'concept',
  'consistent', 'constitute', 'context', 'contract', 'create', 'data', 'define', 'derive', 'distribute',
  'economy', 'environment', 'establish', 'estimate', 'evident', 'export', 'factor', 'finance', 'formula',
  'function', 'identify', 'income', 'indicate', 'individual', 'interpret', 'involve', 'issue', 'labour',
  'legal', 'legislate', 'major', 'method', 'occur', 'percent', 'period', 'policy', 'principle', 'proceed',
  'process', 'require', 'research', 'respond', 'role', 'section', 'sector', 'significant', 'similar',
  'source', 'specific', 'structure', 'theory', 'vary', 'substantial', 'considerable', 'consequently',
  'furthermore', 'detrimental', 'beneficial', 'proportion', 'fluctuate', 'fluctuated', 'subsequently',
  'predominantly', 'whereas', 'nevertheless', 'contend', 'facilitate', 'implement', 'sustainable',
  'infrastructure', 'phenomenon', 'perspective', 'inevitable', 'crucial', 'mitigate', 'allocate',
  'emphasise', 'emphasize', 'comprehensive', 'fundamental', 'potential', 'relevant', 'adequate',
])

export function words(text) {
  return (text.toLowerCase().match(/[a-z']+/g) || []).filter(Boolean)
}

export function sentences(text) {
  return text.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => s.length > 1)
}

export function paragraphs(text) {
  return text.split(/\n\s*\n|\n/).map(p => p.trim()).filter(p => p.length > 0)
}

function countPhrases(lower, list) {
  let total = 0
  const found = new Set()
  for (const p of list) {
    const re = new RegExp(`\\b${p.replace(/ /g, '\\s+')}\\b`, 'g')
    const m = lower.match(re)
    if (m) { total += m.length; found.add(p) }
  }
  return { total, variety: found.size, found: [...found] }
}

// Moving-average type-token ratio over 40-word windows; stable for short and long texts.
function mattr(ws, win = 40) {
  if (ws.length === 0) return 0
  if (ws.length <= win) return new Set(ws).size / ws.length
  let sum = 0, n = 0
  for (let i = 0; i + win <= ws.length; i += 5) {
    sum += new Set(ws.slice(i, i + win)).size / win
    n++
  }
  return sum / n
}

export function analyse(text) {
  const lower = ` ${text.toLowerCase()} `
  const ws = words(text)
  const ss = sentences(text)
  const ps = paragraphs(text)
  const lens = ss.map(s => words(s).length)
  const avgLen = lens.length ? lens.reduce((a, b) => a + b, 0) / lens.length : 0
  const sd = lens.length ? Math.sqrt(lens.reduce((a, b) => a + (b - avgLen) ** 2, 0) / lens.length) : 0
  const linkers = countPhrases(lower, LINKERS)
  const subs = countPhrases(lower, SUBORDINATORS)
  const fillers = countPhrases(lower, FILLERS)
  const longWords = ws.filter(w => w.length >= 8).length
  const academic = ws.filter(w => ACADEMIC.has(w)).length
  const passive = (lower.match(/\b(is|are|was|were|be|been|being)\s+\w+ed\b/g) || []).length
  const numbers = (text.match(/\d+(\.\d+)?\s*(%|percent|per cent)?/g) || []).length

  // Lightweight error heuristics (an LLM endpoint replaces these in production).
  const errors = []
  ss.forEach(s => { if (/^[a-z]/.test(s)) errors.push({ type: 'capital', text: s.slice(0, 40) }) })
  const iLower = (text.match(/(^|\s)i(\s|')/g) || []).length
  if (iLower) errors.push({ type: 'pronoun', text: `"i" huruf kecil ×${iLower}` })
  const dup = text.match(/\b(\w+)\s+\1\b/gi) || []
  dup.forEach(d => errors.push({ type: 'repeat', text: d }))
  lens.forEach((l, i) => { if (l > 45) errors.push({ type: 'run-on', text: ss[i].slice(0, 50) + '…' }) })
  const contractions = (text.match(/\b\w+'(t|re|ll|ve|d|m)\b/gi) || []).length
  const agreement = (lower.match(/\b(he|she|it) (have|do|are|were)\b|\b(they|we|i|you) (has|does|is|was)\b|\b(people|children) (is|was|has)\b/g) || [])
  agreement.forEach(a => errors.push({ type: 'agreement', text: a.trim() }))

  const basicWords = []
  for (const key of Object.keys(UPGRADES)) {
    const re = new RegExp(`\\b${key}\\b`, 'gi')
    const m = text.match(re)
    if (m) basicWords.push({ word: key, count: m.length, alternatives: UPGRADES[key] })
  }

  return {
    wordCount: ws.length,
    uniqueRatio: mattr(ws),
    sentenceCount: ss.length,
    paragraphCount: ps.length,
    avgSentenceLength: avgLen,
    sentenceLengthSD: sd,
    linkers, subs, fillers,
    longWordRatio: ws.length ? longWords / ws.length : 0,
    academicRatio: ws.length ? academic / ws.length : 0,
    passive, numbers, contractions,
    errors,
    errorRate: ws.length ? errors.length / Math.max(1, ss.length) : 1,
    basicWords,
    lower,
  }
}

export function keywordCoverage(lower, keywords = []) {
  if (!keywords.length) return { ratio: 0.7, hit: [], miss: [] }
  const hit = [], miss = []
  for (const k of keywords) {
    const alts = Array.isArray(k) ? k : [k]
    const ok = alts.some(a => lower.includes(a.toLowerCase()))
    ;(ok ? hit : miss).push(alts[0])
  }
  return { ratio: hit.length / keywords.length, hit, miss }
}

export const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x))
// Bell-shaped closeness score: 1 at ideal, falls off with distance.
export const near = (x, ideal, spread) => clamp(1 - Math.abs(x - ideal) / spread)
