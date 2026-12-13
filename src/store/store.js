// Tiny persistent store (LocalStorage) with a React hook.
import { useSyncExternalStore } from 'react'

const KEY = 'skorup:v1'
const initial = {
  profile: null, // { name, test: 'IELTS'|'TOEFL', ieltsModule, target: { overall, L, R, W, S }, examDate, createdAt }
  baseline: null, // { L, R, W, S, overall, date }
  attempts: [], // { id, examId, test, skill, title, date, mode, score, scaled, details }
  moduleProgress: {}, // { [moduleId]: { done, drillScore, date } }
  notepad: '',
  examState: {}, // in-progress exam drafts, keyed by examId
  settings: { apiBase: '', volume: 1, voiceRate: 0.95 },
}

let state = load()
const listeners = new Set()

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...initial, ...JSON.parse(raw), settings: { ...initial.settings, ...JSON.parse(raw).settings } } : initial
  } catch { return initial }
}

let saveTimer
function persist() {
  clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch (e) { console.warn('Storage full', e) }
  }, 150)
}

export const getState = () => state
export function setState(updater) {
  state = typeof updater === 'function' ? { ...state, ...updater(state) } : { ...state, ...updater }
  persist()
  listeners.forEach(l => l())
}
export const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l) }
export function useStore(selector = (s) => s) {
  return useSyncExternalStore(subscribe, () => selector(state))
}
export function resetAll() {
  state = initial
  localStorage.removeItem(KEY)
  listeners.forEach(l => l())
}

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)

export function addAttempt(attempt) {
  const a = { id: uid(), date: new Date().toISOString(), ...attempt }
  setState(s => ({ attempts: [a, ...s.attempts].slice(0, 300) }))
  return a
}

export function saveExamDraft(examId, patch) {
  setState(s => ({ examState: { ...s.examState, [examId]: { ...(s.examState[examId] || {}), ...patch } } }))
}
export function clearExamDraft(examId) {
  setState(s => { const e = { ...s.examState }; delete e[examId]; return { examState: e } })
}
