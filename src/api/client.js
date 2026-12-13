// API client. Calls the backend endpoint; falls back to the in-browser rubric engine
// when no server is reachable (e.g. static hosting), so the app always works offline.
import { evaluateWriting as localWriting, evaluateSpeaking as localSpeaking } from '../lib/evaluator/index.js'
import { getState } from '../store/store.js'

async function post(path, body, fallback) {
  const base = getState().settings?.apiBase ?? ''
  try {
    const r = await fetch(`${base}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    if (!r.ok) throw new Error(`HTTP ${r.status}`)
    const data = await r.json()
    return { ...data, source: 'api' }
  } catch {
    return { ...fallback(body), source: 'local' }
  }
}

export const evaluateWriting = (payload) => post('/api/evaluate/writing', payload, localWriting)
export const evaluateSpeaking = (payload) => post('/api/evaluate/speaking', payload, localSpeaking)
