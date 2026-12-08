import React from 'react'
import { BOARDS } from './sknBoards.js'

// يعرض لوحة «تحليل بشرتي» الثابتة (من تصميم Skn*.dc.html) ويوصّل أزرارها بالتدفّق عبر onAct(نص الزر).
// عناصر العرض (الشرائح، الطبقات…) تبدّل حالتها محليًا فقط ولا تفعل شيئًا حقيقيًا.
export function SknBoard({ id, onAct }) {
  const today = new Date().toLocaleDateString('ar', { day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn' })
  // تاريخ التحليل الحالي في اللوحات ثابت في التصميم؛ يُستبدل بتاريخ اليوم
  const html = React.useMemo(() => (BOARDS[id] || '').replaceAll('__BASE__', import.meta.env.BASE_URL).replaceAll('28 نوفمبر 2026', today), [id, today])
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
  return <div className="skb col" style={{ gap: '14px' }} onClick={click} dangerouslySetInnerHTML={{ __html: html }} />
}
