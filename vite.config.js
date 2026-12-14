import { execSync } from 'node:child_process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { mockApiPlugin } from './server/mockApi.js'

function gitSha() {
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA.slice(0, 7)
  try { return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() }
  catch { return 'local' }
}

const builtAt = new Date().toISOString()
const version = { id: `${gitSha()}-${Date.parse(builtAt).toString(36)}`, builtAt }

// Writes version.json next to index.html; the app compares it with its own build id to detect updates.
function versionPlugin() {
  const body = JSON.stringify(version)
  return {
    name: 'skorup-version',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url?.split('?')[0].endsWith('/version.json')) return next()
        res.setHeader('Content-Type', 'application/json')
        res.end(body)
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'version.json', source: body })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), mockApiPlugin(), versionPlugin()],
  base: process.env.BASE_PATH || '/',
  define: { __APP_VERSION__: JSON.stringify(version) },
  server: { port: 5180 },
})
