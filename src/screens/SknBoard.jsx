import React from 'react'

// يعرض لوحة «تحليل بشرتي» الثابتة (من تصميم Skn*.dc.html) ويوصّل أزرارها بالتدفّق عبر onAct(نص الزر).
// محتوى اللوحات (~140KB) يُحمَّل عند أول فتح فقط، لا مع التطبيق.
let BOARDS = null
let loading = null
const loadBoards = () => (loading ||= import('./sknBoards.js').then((m) => { BOARDS = m.BOARDS; return BOARDS }))

export function SknBoard({ id, onAct }) {
  const [ready, setReady] = React.useState(!!BOARDS)
  const [failed, setFailed] = React.useState(false)
  React.useEffect(() => { if (!BOARDS) loadBoards().then(() => setReady(true), () => { loading = null; setFailed(true) }) }, [])
  const today = new Date().toLocaleDateString('ar', { day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn' })
  const html = React.useMemo(() => (ready && BOARDS ? (BOARDS[id] || '') : '').replaceAll('__BASE__', import.meta.env.BASE_URL).replaceAll('28 نوفمبر 2026', today), [id, today, ready])
  const click = (e) => {
    const b = e.target.closest('button')
    if (!b) return
    const label = (b.getAttribute('aria-label') || b.textContent || '').trim()
    if (b.hasAttribute('aria-pressed')) {
      const seg = b.closest('.seg')
      if (seg) seg.querySelectorAll('[aria-pressed]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'))
      else b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true')
    }
    onAct(b.classList.contains('bk') ? 'رجوع' : (b.textContent || '').trim() || label)
  }
  if (failed) return (
    <div className="card col" role="alert" style={{ gap: '10px', alignItems: 'flex-start' }}>
      <strong>تعذّر تحميل الشاشة</strong>
      <span style={{ color: '#675674' }}>تحقّقي من الاتصال وحاولي مرة أخرى.</span>
      <button className="btn bs press" onClick={() => { setFailed(false); loadBoards().then(() => setReady(true), () => { loading = null; setFailed(true) }) }}>حاولي مرة أخرى</button>
    </div>
  )
  if (!ready) return <div className="col" role="status" aria-label="جاري التحميل" style={{ gap: '12px' }}><div className="sk" style={{ height: '28px', width: '60%' }}></div><div className="sk" style={{ height: '220px' }}></div><div className="sk" style={{ height: '48px' }}></div></div>
  return <div className="skb col" style={{ gap: '14px' }} onClick={click} dangerouslySetInnerHTML={{ __html: html }} />
}
