// Modular mock AI API, mounted into the Vite dev/preview server.
//
//   POST /api/evaluate/writing   { test, task, prompt, text, keywords?, sourcePoints? }
//   POST /api/evaluate/speaking  { test, task, prompt, transcript, durationSec, silenceRatio?, confidence?, keywords?, sourcePoints? }
//   GET  /api/health
//
// To plug in a real model (Claude, etc.), implement a provider with the same
// evaluateWriting / evaluateSpeaking signature and set EVAL_PROVIDER. The response
// shape (overall, scaled, criteria[], feedback.tips[], upgrades[]) must stay the same.

import { evaluateWriting, evaluateSpeaking } from '../src/lib/evaluator/index.js'

const providers = {
  mock: { evaluateWriting, evaluateSpeaking },
  // llm: await import('./providers/llm.js'),  // <- add your provider here
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on('data', (c) => { body += c; if (body.length > 2e6) reject(new Error('Payload too large')) })
    req.on('end', () => { try { resolve(body ? JSON.parse(body) : {}) } catch (e) { reject(e) } })
  })
}

function handler() {
  const provider = providers[process.env.EVAL_PROVIDER || 'mock']
  return async (req, res, next) => {
    if (!req.url?.startsWith('/api/')) return next()
    const send = (code, data) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(data)) }
    try {
      if (req.method === 'GET' && req.url === '/api/health') return send(200, { ok: true, provider: process.env.EVAL_PROVIDER || 'mock' })
      if (req.method === 'POST' && req.url === '/api/evaluate/writing') {
        const body = await readJson(req)
        if (typeof body.text !== 'string') return send(400, { error: 'text is required' })
        await new Promise(r => setTimeout(r, 600)) // simulate model latency
        return send(200, provider.evaluateWriting(body))
      }
      if (req.method === 'POST' && req.url === '/api/evaluate/speaking') {
        const body = await readJson(req)
        if (typeof body.transcript !== 'string') return send(400, { error: 'transcript is required' })
        await new Promise(r => setTimeout(r, 600))
        return send(200, provider.evaluateSpeaking(body))
      }
      return send(404, { error: 'Not found' })
    } catch (e) {
      return send(500, { error: e.message })
    }
  }
}

export function mockApiPlugin() {
  return {
    name: 'skorup-mock-api',
    configureServer(server) { server.middlewares.use(handler()) },
    configurePreviewServer(server) { server.middlewares.use(handler()) },
  }
}
