import { useEffect, useRef, useState } from 'react'

// Wall-clock based countdown (survives tab throttling). Calls onExpire once at 0.
// Resets whenever `seconds` or `key` change; pausing (running=false) keeps the remaining time.
export function useCountdown(seconds, { running = true, onExpire, key } = {}) {
  const ident = `${seconds}|${key}`
  const [left, setLeft] = useState(seconds)
  const [prevIdent, setPrevIdent] = useState(ident)
  const leftRef = useRef(seconds)
  const fired = useRef(false)
  const cb = useRef(onExpire)
  cb.current = onExpire

  if (prevIdent !== ident) {
    // Derived-state reset during render, so the new value is used immediately.
    setPrevIdent(ident)
    setLeft(seconds)
    leftRef.current = seconds
    fired.current = false
  }

  useEffect(() => {
    if (!running || seconds == null) return
    const endAt = Date.now() + leftRef.current * 1000
    const t = setInterval(() => {
      const l = Math.max(0, Math.round((endAt - Date.now()) / 1000))
      leftRef.current = l
      setLeft(l)
      if (l === 0 && !fired.current) { fired.current = true; clearInterval(t); cb.current?.() }
    }, 250)
    return () => clearInterval(t)
  }, [running, ident, seconds])

  return prevIdent !== ident ? seconds : left
}

export const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
