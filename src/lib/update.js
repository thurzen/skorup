/* global __APP_VERSION__ */
export const appVersion = __APP_VERSION__

const base = import.meta.env.BASE_URL

export async function checkForUpdate() {
  const r = await fetch(`${base}version.json?t=${Date.now()}`, { cache: 'no-store' })
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  const latest = await r.json()
  return { latest, hasUpdate: latest.id !== appVersion.id }
}

// The query string makes Safari (including home-screen apps) fetch a fresh index.html instead of a cached one.
export function applyUpdate(id) {
  window.location.replace(`${base}?v=${encodeURIComponent(id)}`)
}

export function fmtBuild(iso) {
  return new Date(iso).toLocaleString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}
