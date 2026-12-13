import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { mockApiPlugin } from './server/mockApi.js'

export default defineConfig({
  plugins: [react(), tailwindcss(), mockApiPlugin()],
  server: { port: 5180 },
})
