import { cn } from '../ui.jsx'

export const roman = (i) => ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii'][i] || String(i + 1)

const norm = (s) => String(s ?? '').toLowerCase().replace(/[.,;:!?"']/g, '').replace(/\s+/g, ' ').trim()

export function maxPoints(q) { return q.points || 1 }

export function grade(q, ans) {
  if (ans == null || ans === '' || (Array.isArray(ans) && !ans.length)) return 0
  switch (q.type) {
    case 'tfng': case 'ynng': return ans === q.answer ? 1 : 0
    case 'mcq': case 'insert': case 'match': return ans === q.answer ? 1 : 0
    case 'gap': return q.answer.some(a => norm(a) === norm(ans)) ? 1 : 0
    case 'multi': {
      const ok = ans.filter(a => q.answer.includes(a)).length
      return ok === q.answer.length && ans.length === q.answer.length ? 1 : 0
    }
    case 'summary': {
      const ok = ans.filter(a => q.answer.includes(a)).length
      return ok === 3 ? 2 : ok === 2 ? 1 : 0
    }
    default: return 0
  }
}

export function isAnswered(q, ans) {
  if (ans == null || ans === '') return false
  if (Array.isArray(ans)) return ans.length > 0
  return true
}

export function answerText(q, a) {
  if (a == null || a === '' || (Array.isArray(a) && !a.length)) return '—'
  if (q.type === 'gap' || q.type === 'tfng' || q.type === 'ynng') return String(a)
  if (q.type === 'match') return roman(a)
  if (Array.isArray(a)) return a.map(i => String.fromCharCode(65 + i)).join(', ')
  return String.fromCharCode(65 + a)
}
export function correctText(q) {
  if (q.type === 'gap') return q.answer.join(' / ')
  if (q.type === 'tfng' || q.type === 'ynng') return q.answer
  if (q.type === 'match') return roman(q.answer)
  if (Array.isArray(q.answer)) return q.answer.map(i => String.fromCharCode(65 + i)).join(', ')
  return String.fromCharCode(65 + q.answer)
}

// Renders one question in exam style. `variant`: 'ielts' | 'toefl'
export function Question({ q, value, onChange, number, variant = 'ielts', showResult = false, disabled }) {
  const correct = showResult ? grade(q, value) === maxPoints(q) : null
  const choiceCls = (selected, isRight) => cn(
    'flex w-full items-start gap-3 rounded-md border px-3 py-2 text-left text-[15px] transition-colors',
    selected ? 'border-[#1f3b57] bg-[#eaf1f8]' : 'border-transparent hover:bg-gray-50',
    showResult && isRight && 'border-ok bg-green-50',
    showResult && selected && !isRight && 'border-bad bg-red-50',
  )

  if (q.type === 'tfng' || q.type === 'ynng') {
    const opts = q.type === 'tfng' ? ['TRUE', 'FALSE', 'NOT GIVEN'] : ['YES', 'NO', 'NOT GIVEN']
    return (
      <div className="py-2" id={`q-${q.id}`}>
        <p className="mb-2"><b className="mr-2">{number ?? q.id}</b>{q.text}</p>
        <div className="flex flex-wrap gap-2 pl-6" role="radiogroup" aria-label={`Question ${number ?? q.id}`}>
          {opts.map(o => (
            <label key={o} className={cn('cursor-pointer rounded-md border px-3 py-1.5 text-sm', value === o ? 'border-[#1f3b57] bg-[#eaf1f8] font-semibold' : 'border-line bg-white hover:bg-gray-50',
              showResult && o === q.answer && 'border-ok bg-green-50', showResult && value === o && o !== q.answer && 'border-bad bg-red-50')}>
              <input type="radio" className="sr-only" name={`q${q.id}`} checked={value === o} disabled={disabled} onChange={() => onChange(o)} />{o}
            </label>
          ))}
        </div>
      </div>
    )
  }

  if (q.type === 'match') {
    return (
      <div className="flex flex-wrap items-center gap-3 py-2" id={`q-${q.id}`}>
        <b>{number ?? q.id}</b><span>{q.text}</span>
        <select value={value ?? ''} disabled={disabled} onChange={e => onChange(e.target.value === '' ? null : Number(e.target.value))} aria-label={`Answer ${number ?? q.id}`}
          className={cn('rounded border border-gray-400 bg-white px-2 py-1 outline-none focus:border-[#1f3b57]', showResult && (correct ? 'border-ok bg-green-50' : 'border-bad bg-red-50'))}>
          <option value="">—</option>
          {q.options.map((_, i) => <option key={i} value={i}>{roman(i)}</option>)}
        </select>
        {showResult && !correct && <span className="text-sm text-ok">✓ {roman(q.answer)}</span>}
      </div>
    )
  }

  if (q.type === 'gap') {
    const parts = q.text.split('____')
    return (
      <div className="py-2 leading-9" id={`q-${q.id}`}>
        <b className="mr-2">{number ?? q.id}</b>
        {parts[0]}
        <input value={value || ''} disabled={disabled} onChange={e => onChange(e.target.value)} aria-label={`Answer ${number ?? q.id}`}
          spellCheck={false} autoComplete="off"
          className={cn('mx-1 inline-block w-40 rounded border border-gray-400 px-2 py-0.5 text-center align-baseline outline-none focus:border-[#1f3b57] focus:ring-2 focus:ring-[#1f3b57]/20',
            showResult && (correct ? 'border-ok bg-green-50' : 'border-bad bg-red-50'))}
          placeholder={String(number ?? q.id)} />
        {parts[1]}
        {showResult && !correct && <span className="ml-2 text-sm text-ok">✓ {q.answer[0]}</span>}
      </div>
    )
  }

  if (q.type === 'mcq' || q.type === 'insert') {
    return (
      <div className="py-2" id={`q-${q.id}`}>
        {variant === 'ielts' && <p className="mb-2"><b className="mr-2">{number ?? q.id}</b>{q.text}</p>}
        {variant === 'toefl' && q.type === 'insert' && <p className="mb-3 rounded border border-line bg-gray-50 p-3 font-semibold">{q.sentence}</p>}
        {variant === 'toefl' && <p className="mb-3 font-medium">{q.text}</p>}
        <div className="space-y-1" role="radiogroup">
          {q.options.map((o, i) => (
            <button key={i} type="button" disabled={disabled} role="radio" aria-checked={value === i} onClick={() => onChange(i)} className={choiceCls(value === i, i === q.answer)}>
              <span className={cn('mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs', value === i ? 'border-[#1f3b57] bg-[#1f3b57] text-white' : 'border-gray-400')}>{variant === 'ielts' ? String.fromCharCode(65 + i) : ''}</span>
              <span>{o}</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (q.type === 'multi' || q.type === 'summary') {
    const sel = value || []
    const limit = q.choose || 3
    const toggle = (i) => {
      if (sel.includes(i)) onChange(sel.filter(x => x !== i))
      else if (sel.length < limit) onChange([...sel, i])
    }
    return (
      <div className="py-2" id={`q-${q.id}`}>
        <p className="mb-3 font-medium">{q.text}</p>
        {q.intro && <p className="mb-3 rounded border border-line bg-gray-50 p-3 font-semibold">{q.intro}</p>}
        <p className="mb-2 text-xs text-muted">Dipilih {sel.length} / {limit}</p>
        <div className="space-y-1">
          {q.options.map((o, i) => (
            <button key={i} type="button" disabled={disabled} aria-pressed={sel.includes(i)} onClick={() => toggle(i)} className={choiceCls(sel.includes(i), q.answer.includes(i))}>
              <span className={cn('mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border text-xs', sel.includes(i) ? 'border-[#1f3b57] bg-[#1f3b57] text-white' : 'border-gray-400')}>{sel.includes(i) ? '✓' : ''}</span>
              <span>{o}</span>
            </button>
          ))}
        </div>
      </div>
    )
  }
  return null
}
