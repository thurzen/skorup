// shadcn/ui-style primitives (kept dependency-free).
import clsx from 'clsx'
import { X } from 'lucide-react'
import { useEffect } from 'react'

export const cn = (...a) => clsx(...a)

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-600 disabled:bg-brand/50',
  accent: 'bg-accent text-ink hover:brightness-95',
  outline: 'border border-line bg-white text-ink hover:bg-gray-50',
  ghost: 'text-ink hover:bg-black/5',
  danger: 'bg-bad text-white hover:brightness-110',
  exam: 'bg-[#1f3b57] text-white hover:bg-[#28496b] disabled:opacity-40',
}
const sizes = { sm: 'h-8 px-3 text-sm', md: 'h-10 px-4 text-sm', lg: 'h-12 px-6 text-base' }

export function Button({ variant = 'primary', size = 'md', className, ...p }) {
  return <button className={cn('inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors disabled:cursor-not-allowed', variants[variant], sizes[size], className)} {...p} />
}

export function Card({ className, ...p }) {
  return <div className={cn('rounded-xl border border-line bg-white', className)} {...p} />
}

export function Badge({ tone = 'gray', className, ...p }) {
  const tones = {
    gray: 'bg-gray-100 text-gray-700', brand: 'bg-brand-50 text-brand', accent: 'bg-accent-50 text-[#8a5a00]',
    ok: 'bg-green-50 text-ok', warn: 'bg-amber-50 text-warn', bad: 'bg-red-50 text-bad',
    ielts: 'bg-red-50 text-ielts', toefl: 'bg-blue-50 text-toefl',
  }
  return <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium', tones[tone], className)} {...p} />
}

export function Progress({ value = 0, max = 100, className, barClass = 'bg-brand' }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div className={cn('h-2 w-full overflow-hidden rounded-full bg-gray-100', className)} role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
      <div className={cn('h-full rounded-full transition-all', barClass)} style={{ width: `${pct}%` }} />
    </div>
  )
}

export function Dialog({ open, onClose, title, children, footer, dismissable = true, wide }) {
  useEffect(() => {
    if (!open || !dismissable) return
    const k = (e) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, dismissable, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className={cn('w-full rounded-xl bg-white shadow-xl', wide ? 'max-w-2xl' : 'max-w-md')}>
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <h2 className="font-semibold">{title}</h2>
          {dismissable && <button onClick={onClose} className="rounded p-1 hover:bg-gray-100" aria-label="Tutup"><X size={18} /></button>}
        </div>
        <div className="px-5 py-4 text-sm leading-relaxed">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-line px-5 py-3">{footer}</div>}
      </div>
    </div>
  )
}

export function Segmented({ options, value, onChange, className }) {
  return (
    <div className={cn('inline-flex rounded-lg border border-line bg-white p-1', className)} role="radiogroup">
      {options.map(o => (
        <button key={o.value} role="radio" aria-checked={value === o.value} onClick={() => onChange(o.value)}
          className={cn('rounded-md px-3 py-1.5 text-sm font-medium transition-colors', value === o.value ? 'bg-brand text-white' : 'text-muted hover:text-ink')}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function SectionTitle({ eyebrow, title, desc, right }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <div className="mb-1 text-xs font-semibold tracking-wide text-brand uppercase">{eyebrow}</div>}
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {desc && <p className="mt-1 max-w-2xl text-muted">{desc}</p>}
      </div>
      {right}
    </div>
  )
}
