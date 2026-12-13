// Rubric-based mock evaluator. Mirrors the public band descriptors:
//  IELTS Writing: Task Achievement/Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy
//  IELTS Speaking: Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, Pronunciation
//  TOEFL iBT Writing (0-5) and Speaking (0-4): Delivery / Language Use / Topic Development
// Replace with a real LLM by implementing the same response shape (see server/mockApi.js).

import { analyse, keywordCoverage, clamp, near } from './textStats.js'

const toBand = (s) => clamp(Math.round((3.5 + s * 5.5) * 1), 1, 9) // 0..1 -> whole band 4..9
export const roundIelts = (x) => Math.round(x * 2) / 2

const TASK_SPEC = {
  'ielts-task1': { min: 150, ideal: 190, type: 'report' },
  'ielts-task2': { min: 250, ideal: 290, type: 'essay' },
  'ielts-letter': { min: 150, ideal: 185, type: 'letter' },
  'toefl-integrated': { min: 150, ideal: 250, type: 'integrated' },
  'toefl-discussion': { min: 100, ideal: 140, type: 'discussion' },
  'diagnostic': { min: 80, ideal: 120, type: 'paragraph' },
}

function lengthScore(n, spec) {
  if (n >= spec.min) return clamp(0.85 + Math.min(n - spec.min, spec.ideal - spec.min) / (spec.ideal - spec.min) * 0.15)
  return clamp(n / spec.min) ** 1.4
}

export function evaluateWriting({ test = 'IELTS', task = 'ielts-task2', text = '', keywords = [], sourcePoints = [] }) {
  const spec = TASK_SPEC[task] || TASK_SPEC['ielts-task2']
  const a = analyse(text)
  const cov = keywordCoverage(a.lower, keywords)
  const srcCov = keywordCoverage(a.lower, sourcePoints)
  const len = lengthScore(a.wordCount, spec)
  const has = (re) => re.test(a.lower)

  // Task achievement / response
  let task_ = 0.35 * cov.ratio + 0.35 * len
  if (spec.type === 'report') task_ += (has(/\b(overall|in general|it is clear|generally)\b/) ? 0.18 : 0) + clamp(a.numbers / 6) * 0.12
  if (spec.type === 'essay') task_ += (has(/\b(i believe|in my (view|opinion)|i (would )?argue|this essay|i (strongly )?(agree|disagree))\b/) ? 0.15 : 0) + (has(/\b(in conclusion|to conclude|to sum up|in summary)\b/) ? 0.15 : 0)
  if (spec.type === 'integrated') task_ = 0.25 * len + 0.5 * srcCov.ratio + (has(/\b(lecture|lecturer|professor|speaker)\b/) ? 0.12 : 0) + (has(/\b(reading|passage|article|author)\b/) ? 0.13 : 0)
  if (spec.type === 'discussion') task_ += (has(/\b(i (think|believe|agree|disagree)|in my (view|opinion)|from my perspective)\b/) ? 0.15 : 0) + (has(/\b(claire|andrew|kelly|paul|\w+ (mentions|argues|says|points out))\b/) ? 0.15 : 0)
  if (spec.type === 'paragraph') task_ += 0.3
  if (spec.type === 'letter') task_ += (has(/dear/) ? 0.1 : 0) + (has(/yours (faithfully|sincerely)/) ? 0.1 : 0) + (has(/(i am writing|i'm writing)/) ? 0.1 : 0)
  task_ = clamp(task_)

  // Coherence & cohesion
  const paraTarget = spec.type === 'report' ? 3 : spec.type === 'paragraph' ? 1 : spec.type === 'letter' ? 4 : 4
  const coh = clamp(
    0.35 * clamp(a.linkers.variety / 7) +
    0.25 * near(a.paragraphCount, paraTarget + 0.5, 3) +
    0.2 * near(a.avgSentenceLength, 19, 14) +
    0.2 * clamp(1 - Math.max(0, a.linkers.total / Math.max(1, a.sentenceCount) - 1.2))
  )

  // Lexical resource
  const lex = clamp(
    0.4 * clamp((a.uniqueRatio - 0.55) / 0.3) +
    0.3 * clamp(a.longWordRatio / 0.16) +
    0.3 * clamp(a.academicRatio / 0.035) -
    0.04 * a.basicWords.reduce((s, b) => s + b.count, 0) / Math.max(1, a.wordCount / 100)
  )

  // Grammar range & accuracy
  const gra = clamp(
    0.35 * clamp(a.subs.variety / 7) +
    0.2 * clamp(a.sentenceLengthSD / 8) +
    0.15 * clamp(a.passive / 2) +
    0.3 * clamp(1 - a.errorRate * 1.5) -
    (a.contractions > 2 ? 0.08 : 0)
  )

  const tooShort = a.wordCount < spec.min * 0.5
  const scale = tooShort ? 0.55 : 1
  const criteria = test === 'IELTS'
    ? [
        { key: 'TR', name: spec.type === 'report' ? 'Task Achievement' : 'Task Response', band: toBand(task_ * scale) },
        { key: 'CC', name: 'Coherence & Cohesion', band: toBand(coh * scale) },
        { key: 'LR', name: 'Lexical Resource', band: toBand(lex * scale) },
        { key: 'GRA', name: 'Grammatical Range & Accuracy', band: toBand(gra * scale) },
      ]
    : [
        { key: 'DEV', name: spec.type === 'integrated' ? 'Content Accuracy (source integration)' : 'Development & Relevance', band: Math.round(clamp(task_ * scale) * 5 * 2) / 2 },
        { key: 'ORG', name: 'Organization & Coherence', band: Math.round(clamp(coh * scale) * 5 * 2) / 2 },
        { key: 'LANG', name: 'Language Use (vocabulary & grammar)', band: Math.round(clamp((lex + gra) / 2 * scale) * 5 * 2) / 2 },
      ]

  // Near-empty responses cannot demonstrate any criterion (IELTS: under-length scripts are capped hard).
  if (a.wordCount < spec.min * 0.25) criteria.forEach(c => { c.band = Math.min(c.band, test === 'IELTS' ? (a.wordCount < 5 ? 0 : 3) : (a.wordCount < 5 ? 0 : 1)) })

  let overall, scaled
  if (test === 'IELTS') {
    overall = roundIelts(criteria.reduce((s, c) => s + c.band, 0) / criteria.length)
    scaled = overall
  } else {
    overall = Math.round(criteria.reduce((s, c) => s + c.band, 0) / criteria.length * 2) / 2 // 0..5
    scaled = Math.round(overall / 5 * 30)
  }

  const feedback = buildWritingFeedback({ a, spec, cov, srcCov, task_, coh, lex, gra, test })
  return {
    kind: 'writing', test, task, overall, scaled, criteria, feedback,
    stats: {
      wordCount: a.wordCount, paragraphs: a.paragraphCount, sentences: a.sentenceCount,
      avgSentenceLength: +a.avgSentenceLength.toFixed(1), lexicalDiversity: +a.uniqueRatio.toFixed(2),
      linkers: a.linkers.found, keywordHits: cov.hit, keywordMisses: cov.miss,
      sourceHits: srcCov.hit, sourceMisses: srcCov.miss,
    },
    upgrades: a.basicWords,
    errors: a.errors.slice(0, 8),
    engine: 'mock-rubric-v1',
  }
}

function buildWritingFeedback({ a, spec, cov, srcCov, task_, coh, lex, gra }) {
  const tips = []
  if (a.wordCount < spec.min) tips.push({ area: 'Task', level: 'warn', text: `Hanya ${a.wordCount} kata. Minimum ${spec.min} kata — di bawah itu skor Task otomatis dibatasi.` })
  if (spec.type === 'report' && !/\b(overall|in general|it is clear)\b/.test(a.lower)) tips.push({ area: 'Task', level: 'warn', text: 'Tidak ada OVERVIEW. Tanpa kalimat "Overall, ..." skor Task Achievement mentok di Band 5.' })
  if (spec.type === 'essay' && !/\b(in conclusion|to conclude|to sum up)\b/.test(a.lower)) tips.push({ area: 'Task', level: 'warn', text: 'Tidak ada kesimpulan yang jelas. Tutup dengan "In conclusion, ..." yang menegaskan ulang posisi Anda.' })
  if (spec.type === 'integrated' && srcCov.miss.length) tips.push({ area: 'Task', level: 'warn', text: `Poin lecture yang belum disebut: ${srcCov.miss.join(', ')}. Integrated Writing dinilai dari seberapa akurat Anda menghubungkan TIAP poin lecture dengan reading.` })
  if (cov.miss.length && spec.type !== 'integrated') tips.push({ area: 'Task', level: 'info', text: `Kata kunci topik yang belum muncul: ${cov.miss.slice(0, 4).join(', ')}.` })
  if (a.linkers.variety < 5) tips.push({ area: 'Coherence', level: 'warn', text: `Variasi kata penghubung rendah (${a.linkers.variety}). Tambahkan: however, consequently, in contrast, for instance.` })
  if (a.paragraphCount < (spec.type === 'paragraph' ? 1 : 3)) tips.push({ area: 'Coherence', level: 'warn', text: 'Paragraf terlalu sedikit. Struktur ideal: Intro – Body 1 – Body 2 – Conclusion.' })
  if (a.uniqueRatio < 0.62) tips.push({ area: 'Lexical', level: 'warn', text: 'Banyak pengulangan kata. Gunakan sinonim/parafrase.' })
  if (a.basicWords.length) tips.push({ area: 'Lexical', level: 'info', text: `Ganti kata dasar: ${a.basicWords.slice(0, 4).map(b => `${b.word} → ${b.alternatives[0]}`).join('; ')}.` })
  if (a.subs.variety < 4) tips.push({ area: 'Grammar', level: 'warn', text: 'Kalimat kompleks masih sedikit. Gunakan relative clause (which/who), conditional (if/unless), dan concession (although).' })
  if (a.errors.length) tips.push({ area: 'Grammar', level: 'warn', text: `${a.errors.length} potensi kesalahan terdeteksi (kapitalisasi, subject-verb agreement, run-on).` })
  if (a.contractions > 2) tips.push({ area: 'Grammar', level: 'info', text: "Hindari kontraksi (don't, it's) dalam tulisan akademik." })
  const weakest = [['Task', task_], ['Coherence', coh], ['Lexical', lex], ['Grammar', gra]].sort((x, y) => x[1] - y[1])[0][0]
  return { tips, weakest }
}

export function evaluateSpeaking({ test = 'IELTS', task = 'ielts-part2', transcript = '', durationSec = 60, silenceRatio = 0.3, confidence = null, keywords = [], sourcePoints = [], typed = false }) {
  const a = analyse(transcript)
  const minutes = Math.max(durationSec, 1) / 60
  const wpm = a.wordCount / minutes
  const fillerRate = a.fillers.total / Math.max(1, a.wordCount) * 100
  const cov = keywordCoverage(a.lower, keywords)
  const src = keywordCoverage(a.lower, sourcePoints)

  // Typed answers (no microphone) carry no timing evidence: tempo and pauses get a neutral score.
  const flu = typed
    ? clamp(0.6 * 0.6 + 0.4 * clamp(1 - fillerRate / 8))
    : clamp(0.45 * near(wpm, 140, 90) + 0.25 * clamp(1 - fillerRate / 8) + 0.3 * clamp(1 - Math.max(0, silenceRatio - 0.2) / 0.5))
  const coh = clamp(0.5 * clamp(a.linkers.variety / 5) + 0.5 * (sourcePoints.length ? src.ratio : cov.ratio))
  const lex = clamp(0.5 * clamp((a.uniqueRatio - 0.5) / 0.3) + 0.25 * clamp(a.longWordRatio / 0.12) + 0.25 * clamp(a.academicRatio / 0.02))
  const gra = clamp(0.6 * clamp(a.subs.variety / 5) + 0.4 * clamp(1 - a.errorRate))
  const pron = confidence != null ? clamp((confidence - 0.5) / 0.45) : clamp(0.55 + 0.25 * flu) // proxy when ASR confidence unavailable
  const empty = a.wordCount < 10
  const k = empty ? 0.3 : 1

  let criteria, overall, scaled
  if (test === 'IELTS') {
    criteria = [
      { key: 'FC', name: 'Fluency & Coherence', band: toBand(((flu + coh) / 2) * k) },
      { key: 'LR', name: 'Lexical Resource', band: toBand(lex * k) },
      { key: 'GRA', name: 'Grammatical Range & Accuracy', band: toBand(gra * k) },
      { key: 'P', name: 'Pronunciation (estimasi)', band: toBand(pron * k) },
    ]
    overall = roundIelts(criteria.reduce((s, c) => s + c.band, 0) / 4)
    scaled = overall
  } else {
    const q = (x) => Math.round(clamp(x * k) * 4 * 2) / 2
    criteria = [
      { key: 'DEL', name: 'Delivery', band: q((flu + pron) / 2) },
      { key: 'LU', name: 'Language Use', band: q((lex + gra) / 2) },
      { key: 'TD', name: 'Topic Development', band: q(coh) },
    ]
    overall = Math.round(criteria.reduce((s, c) => s + c.band, 0) / 3 * 2) / 2 // 0..4
    scaled = Math.round(overall / 4 * 30)
  }

  const tips = []
  if (empty) tips.push({ area: 'Fluency', level: 'warn', text: 'Transkrip hampir kosong. Pastikan mikrofon aktif, atau ketik ulang jawaban Anda di kolom transkrip.' })
  if (typed) tips.push({ area: 'Fluency', level: 'info', text: 'Jawaban diketik (tanpa audio): Fluency/Delivery dan Pronunciation hanya estimasi netral. Gunakan mikrofon untuk penilaian penuh.' })
  if (!typed && wpm < 100 && !empty) tips.push({ area: 'Fluency', level: 'warn', text: `Tempo ${Math.round(wpm)} kata/menit — terlalu lambat. Target 120–160 wpm.` })
  if (!typed && wpm > 185) tips.push({ area: 'Fluency', level: 'info', text: `Tempo ${Math.round(wpm)} wpm — terlalu cepat, artikulasi bisa kabur.` })
  if (fillerRate > 4) tips.push({ area: 'Fluency', level: 'warn', text: `Filler words (um, like, you know) ${fillerRate.toFixed(1)}% dari ucapan. Ganti jeda dengan frasa "buying time": "That's an interesting question…"` })
  if (!typed && silenceRatio > 0.4) tips.push({ area: 'Fluency', level: 'warn', text: `${Math.round(silenceRatio * 100)}% rekaman berupa diam. Jeda panjang menurunkan skor Fluency.` })
  if (a.linkers.variety < 3) tips.push({ area: 'Coherence', level: 'info', text: 'Gunakan signposting: "First of all… Another reason is… That\'s why…"' })
  if (sourcePoints.length && src.miss.length) tips.push({ area: 'Topic', level: 'warn', text: `Poin sumber yang terlewat: ${src.miss.join(', ')}.` })
  if (a.basicWords.length) tips.push({ area: 'Lexical', level: 'info', text: `Upgrade kosakata: ${a.basicWords.slice(0, 3).map(b => `${b.word} → ${b.alternatives[0]}`).join('; ')}.` })
  if (a.subs.variety < 3) tips.push({ area: 'Grammar', level: 'info', text: 'Tambahkan kalimat kompleks: "If I had more time, I would…", "…which is why…"' })

  return {
    kind: 'speaking', test, task, overall, scaled, criteria,
    feedback: { tips, weakest: criteria.slice().sort((x, y) => x.band - y.band)[0].name },
    stats: { wordCount: a.wordCount, wpm: typed ? null : Math.round(wpm), typed, fillerRate: +fillerRate.toFixed(1), silenceRatio: +silenceRatio.toFixed(2), lexicalDiversity: +a.uniqueRatio.toFixed(2), linkers: a.linkers.found },
    upgrades: a.basicWords,
    engine: 'mock-rubric-v1',
  }
}
