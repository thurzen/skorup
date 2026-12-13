// Minimal IndexedDB wrapper for speaking recordings (blobs are too big for LocalStorage).
const DB = 'skorup-media', STORE = 'recordings'

function open() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

export async function putRecording(id, blob) {
  const db = await open()
  return new Promise((res, rej) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).put(blob, id)
    tx.oncomplete = () => res(id)
    tx.onerror = () => rej(tx.error)
  })
}

export async function getRecording(id) {
  const db = await open()
  return new Promise((res, rej) => {
    const r = db.transaction(STORE).objectStore(STORE).get(id)
    r.onsuccess = () => res(r.result || null)
    r.onerror = () => rej(r.error)
  })
}

export async function clearRecordings() {
  const db = await open()
  return new Promise((res) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).clear()
    tx.oncomplete = () => res()
  })
}
