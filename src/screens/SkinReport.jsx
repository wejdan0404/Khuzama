import React from 'react'

// تقرير «تحليل بشرتي»: الصورة أداة استكشاف، والتفسير هو الأساس، والأرقام تفصيل ثانوي.
// كل الأرقام نسبية داخل التحليل نفسه (مقارنة مناطق الوجه ببعضها)، لا درجات شدة ولا نسب مئوية.

const ZONES = [
  // k, label, in-sentence name, shapes (viewBox 300x400)
  { k: 'fh', label: 'الجبهة', inName: 'الجبهة', shapes: [[160, 114, 46, 20]] },
  { k: 'ey', label: 'محيط العين', inName: 'محيط العين', shapes: [[123, 179, 20, 8], [198, 179, 20, 8]] },
  { k: 'ck', label: 'الخدّان', inName: 'الخدّين', shapes: [[106, 206, 21, 22], [214, 206, 21, 22]] },
  { k: 'ns', label: 'الأنف', inName: 'الأنف', shapes: [[159, 186, 13, 24]] },
  { k: 'ch', label: 'الذقن', inName: 'الذقن', shapes: [[159, 268, 24, 13]] },
]

const LAYERS = [
  { k: 'pores', name: 'المسام', col: '#8C8450', ic: 'M6 1a5 5 0 1 0 .001 0z', obs: 'تظهر المسام',
    how: 'نقاط صغيرة على مواقع الرصد',
    mean: 'المسام الظاهرة في الصورة تتأثر بالدهون والإضاءة وزاوية التصوير، وتكون أوضح عادةً في الأنف والخدّين.',
    care: ['تنظيف لطيف ومنتظم', 'غسول لطيف صباحًا ومساءً، ومرطّب خفيف ما يسدّ المسام.'], tint: '#F1EFE4', icn: '#i-wash' },
  { k: 'spots', name: 'البقع', col: '#A17C62', ic: 'M6 .5L11.5 6 6 11.5.5 6z', obs: 'تظهر البقع',
    how: 'حدود حول البقع المرئية',
    mean: 'البقع مناطق أغمق من لون الجلد حولها، وتتأثر كثيرًا بالشمس وبآثار الحبوب السابقة.',
    care: ['حماية يومية من الشمس', 'واقي شمس كل صباح، وجدّديه إذا طال وقتك برّا.'], tint: '#F5EEE9', icn: '#i-sun' },
  { k: 'red', name: 'الاحمرار', col: '#C9707E', ic: 'M1.5 1.5h9v9h-9z', obs: 'يظهر الاحمرار',
    how: 'تظليل وردي شفاف',
    mean: 'الاحمرار الظاهر قد يرتبط بحساسية من منتج أو حرارة أو فرك قوي، ويتأثر أيضًا بالإضاءة.',
    care: ['تهدئة البشرة', 'منتجات لطيفة بدون عطر، وخفّفي الفرك والماء الحار.'], tint: '#F7ECEE', icn: '#i-drop' },
  { k: 'tex', name: 'الملمس', col: '#77629A', ic: 'M6 1L11 10.5H1z', obs: 'يظهر عدم انتظام الملمس',
    how: 'تظليل المناطق غير المتجانسة',
    mean: 'عدم انتظام الملمس يعني أن سطح الجلد يعكس الضوء بشكل غير متساوٍ، وقد يتأثر بالجفاف أو تراكم الخلايا.',
    care: ['تحسين نعومة البشرة', 'ترطيب منتظم، وتقشير لطيف مرة أو مرتين بالأسبوع حسب تحمّلك.'], tint: '#EFEBF5', icn: '#i-jar' },
  { k: 'lines', name: 'الخطوط الدقيقة', col: '#4F6B62', ic: 'M4.5 1h3v3.5H11v3H7.5V11h-3V7.5H1v-3h3.5z', obs: 'تظهر الخطوط الدقيقة',
    how: 'خطوط رفيعة تتبع مواقعها',
    mean: 'الخطوط الرفيعة تظهر أوضح مع الجفاف وتعابير الوجه، وتختلف حسب زاوية الصورة.',
    care: ['ترطيب وحماية', 'مرطّب غني لمحيط العين، وواقي شمس يوميًا.'], tint: '#EAF0EE', icn: '#i-jar' },
  { k: 'shine', name: 'اللمعان', col: '#C29A3A', ic: 'M6 1a5 5 0 1 0 .001 0zM6 3.5a2.5 2.5 0 1 1-.001 0z', obs: 'يظهر اللمعان',
    how: 'خريطة تدرّج لوني شفافة',
    mean: 'اللمعان المرئي قد يتأثر بإفرازات البشرة أو المنتجات المستخدمة أو إضاءة التصوير.',
    care: ['موازنة اللمعان', 'غسول لطيف ومرطّب خفيف قوامه جل، وورق امتصاص خلال اليوم إذا احتجتي.'], tint: '#FBF3E3', icn: '#i-sparkle' },
]

const lvl = (n, max) => {
  if (!n) return { t: 'لم نرصده', w: 0, c: '#B9AEC6' }
  const r = max ? n / max : 0
  if (r >= 0.67) return { t: 'ظهور ملحوظ', w: 3, c: '#3F2B4E' }
  if (r >= 0.34) return { t: 'ظهور متوسط', w: 2, c: '#77629A' }
  return { t: 'ظهور محدود', w: 1, c: '#A99BC0' }
}
const joinAr = (a) => (a.length <= 1 ? a.join('') : a.slice(0, -1).join('، ') + ' و' + a[a.length - 1])

// نقاط ثابتة داخل قطع ناقص (بذرة ثابتة حتى لا تتحرك بين العرضات)
function pts(cx, cy, rx, ry, n, seed) {
  const out = []
  let s = seed * 9301 + 49297
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 0.85
    out.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r, rnd()])
  }
  return out
}

// شبكة خفيفة على ملامح الوجه (مستوحاة من فكرة المسح، ليست نسخة)
const MP = { t: [160, 76], tl: [104, 100], tr: [222, 100], bl: [120, 148], br: [200, 148], nb: [160, 162], nt: [160, 208], cl: [98, 206], cr: [222, 206], ml: [140, 232], mr: [180, 232], jl: [114, 262], jr: [206, 262], c: [160, 292] }
const ME = [['t', 'tl'], ['t', 'tr'], ['t', 'nb'], ['tl', 'bl'], ['tr', 'br'], ['bl', 'nb'], ['br', 'nb'], ['bl', 'cl'], ['br', 'cr'], ['cl', 'nt'], ['cr', 'nt'], ['nb', 'nt'], ['cl', 'ml'], ['cr', 'mr'], ['nt', 'ml'], ['nt', 'mr'], ['cl', 'jl'], ['cr', 'jr'], ['ml', 'jl'], ['mr', 'jr'], ['ml', 'c'], ['mr', 'c'], ['jl', 'c'], ['jr', 'c'], ['tl', 'cl'], ['tr', 'cr']]

function Overlay({ L, row, max }) {
  const id = 'g-' + L.k
  return (
    <g className="srp-ov" key={L.k}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={L.k === 'shine' ? '#FFF4CF' : L.col} stopOpacity={L.k === 'shine' ? 0.95 : 0.75} />
          <stop offset="0.55" stopColor={L.k === 'shine' ? '#F2C96B' : L.col} stopOpacity={L.k === 'shine' ? 0.55 : 0.35} />
          <stop offset="1" stopColor={L.col} stopOpacity="0" />
        </radialGradient>
        <pattern id="srp-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
          <path d="M0 0v5" stroke="#77629A" strokeWidth="1.6" />
        </pattern>
      </defs>
      {ZONES.map((z, zi) => {
        const n = row[zi], t = max ? n / max : 0
        if (!n) return null
        return z.shapes.map(([cx, cy, rx, ry], si) => {
          const key = z.k + si
          if (L.k === 'red' || L.k === 'shine')
            return <ellipse key={key} cx={cx} cy={cy} rx={rx * 1.15} ry={ry * 1.15} fill={`url(#${id})`} opacity={L.k === 'shine' ? 0.2 + 0.55 * t : 0.3 + 0.7 * t} />
          if (L.k === 'tex')
            return <ellipse key={key} cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#srp-hatch)" opacity={0.25 + 0.55 * t} />
          if (L.k === 'pores')
            return <g key={key}>{pts(cx, cy, rx, ry, Math.round((2 + n * 1.6) / z.shapes.length), zi * 7 + si).map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={1.1 + r * 0.8} fill="#5E5636" fillOpacity=".55" stroke="#FFFFFF" strokeOpacity=".6" strokeWidth=".5" />)}</g>
          if (L.k === 'spots')
            return <g key={key}>{pts(cx, cy, rx, ry, Math.max(1, Math.round(n / 2 / z.shapes.length)), zi * 5 + si + 3).map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={3 + r * 3} fill="#A17C62" fillOpacity=".22" stroke="#FFFFFF" strokeWidth="1.3" strokeDasharray="2.5 2" />)}</g>
          if (L.k === 'lines') {
            const ns = z.k === 'ns'
            const k = Math.max(1, Math.min(ns ? 2 : 4, Math.round(n / 2.5)))
            return <g key={key} fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity=".95">{Array.from({ length: k }, (_, i) => {
              const y = ns ? cy - ry * 0.7 + i * 5 : cy - ry * 0.5 + (i * ry) / Math.max(1, k - 1 || 1) * 0.9
              return <path key={i} d={`M${cx - rx * 0.75} ${y} Q${cx} ${y - ry * 0.35} ${cx + rx * 0.75} ${y}`} style={{ filter: 'drop-shadow(0 0 1px rgba(63,43,78,.8))' }} />
            })}</g>
          }
          return null
        })
      })}
    </g>
  )
}

export function SkinReport({ v }) {
  const D = v.skRD
  const [lk, setLk] = React.useState('shine')
  const [zone, setZone] = React.useState(null)
  const [mesh, setMesh] = React.useState(true)
  const sheetRef = React.useRef(null)
  const lastFocus = React.useRef(null)

  React.useEffect(() => {
    if (!zone) return
    const onKey = (e) => { if (e.key === 'Escape') setZone(null) }
    document.addEventListener('keydown', onKey)
    const ov = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setTimeout(() => sheetRef.current && sheetRef.current.focus(), 30)
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ov; lastFocus.current && lastFocus.current.focus && lastFocus.current.focus() }
  }, [zone])

  if (!D) return null
  const li = LAYERS.findIndex((x) => x.k === lk)
  const L = LAYERS[li]
  const row = D.m[li]
  const max = Math.max(...row)
  const order = ZONES.map((z, zi) => ({ z, zi, n: row[zi] })).sort((a, b) => b.n - a.n)
  const top = order[0]
  const lows = order.slice(1).filter((o) => o.n > 0 && o.n <= top.n * 0.6).map((o) => o.z.inName)
  const none = order.filter((o) => o.n === 0).map((o) => o.z.inName)
  const observed = top.n
    ? `${L.obs} بشكل أوضح في ${top.z.inName}${lows.length ? `، مع ظهور أقل في ${joinAr(lows)}` : ''}.${none.length ? ` ولم نرصده في هذه الصورة في ${joinAr(none)}.` : ''}`
    : `لم نرصد ${L.name} في هذه الصورة.`

  // الملخص وأولويات العناية: ترتيب الطبقات بحسب ما ظهر منها في هذا التحليل
  const totals = LAYERS.map((x, i) => ({ x, i, tot: D.m[i].reduce((a, b) => a + b, 0), tz: ZONES[D.m[i].indexOf(Math.max(...D.m[i]))] }))
  const ranked = totals.slice().sort((a, b) => b.tot - a.tot)
  const pri = ranked.slice(0, 3)
  const tot = row.reduce((a, b) => a + b, 0)
  const ptot = D.pm ? D.pm[li].reduce((a, b) => a + b, 0) : null
  const cmpTxt = ptot === null ? '' : tot < ptot ? `ظهر ${L.name} أقل من تحليل ${D.prevDate}.` : tot > ptot ? `ظهر ${L.name} أكثر من تحليل ${D.prevDate}.` : `ظهر ${L.name} بنفس القدر تقريبًا مثل تحليل ${D.prevDate}.`

  const openZone = (zi, e) => { lastFocus.current = e && e.currentTarget; setZone(zi) }
  const Z = zone !== null ? ZONES[zone] : null
  const zRows = Z ? LAYERS.map((x, i) => { const r = D.m[i]; const n = r[zone]; return { x, n, l: lvl(n, Math.max(...r)) } }) : []
  const zTop = Z ? zRows.slice().sort((a, b) => b.l.w - a.l.w || b.n - a.n)[0] : null

  return (
    <div className="col srp" style={{ gap: '22px' }}>
      <header className="col" style={{ gap: '4px' }}>
        <h1 className="h" style={{ fontSize: '28px' }}>تقرير بشرتك</h1>
        <p style={{ color: '#675674' }}>{v.skRepDate}</p>
      </header>

      {/* 1) ملخص حالة البشرة */}
      <section className="srp-sum" aria-labelledby="srp-sum">
        <span className="srp-sum-ic" aria-hidden="true"><svg className="ic"><use href="#i-sparkle"></use></svg></span>
        <div className="col" style={{ gap: '6px', minWidth: 0 }}>
          <h2 id="srp-sum" className="h" style={{ fontSize: '18px' }}>ملخص بشرتك</h2>
          <p>أوضح ما ظهر في صورتك: {pri[0].tz.k === pri[1].tz.k ? `${pri[0].x.name} و${pri[1].x.name} في ${pri[0].tz.inName}` : joinAr(pri.slice(0, 2).map((p) => `${p.x.name} في ${p.tz.inName}`))}.</p>
          <div className="srp-tags">{pri.map((p) => <button key={p.x.k} type="button" className="srp-tag press" onClick={() => setLk(p.x.k)}><svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><path d={p.x.ic} fill={p.x.col} fillRule="evenodd" /></svg>{p.x.name}</button>)}</div>
        </div>
      </section>

      {/* 2) صورة الوجه التفاعلية + 3) اختيار نوع التحليل */}
      <section className="col" style={{ gap: '12px' }} aria-labelledby="srp-map">
        <div className="row" style={{ justifyContent: 'space-between', gap: '8px' }}>
          <h2 id="srp-map" className="h" style={{ fontSize: '20px' }}>خريطة وجهك</h2>
          <button type="button" className="bt press" style={{ fontSize: '15px', minHeight: '44px', paddingInline: '4px' }} aria-pressed={mesh} onClick={() => setMesh(!mesh)}>{mesh ? 'إخفاء الشبكة' : 'إظهار الشبكة'}</button>
        </div>
        <div className="srp-face">
          <img src={import.meta.env.BASE_URL + 'img/face-sample.jpg'} alt="صورة المودل المستخدمة في التحليل التوضيحي" />
          <svg className="srp-svg" viewBox="0 0 300 400" role="group" aria-label={'خريطة ' + L.name + ' على الوجه. اضغطي على منطقة لتفاصيلها'}>
            {mesh && <g className="srp-mesh" aria-hidden="true">{ME.map(([a, b], i) => <line key={i} x1={MP[a][0]} y1={MP[a][1]} x2={MP[b][0]} y2={MP[b][1]} />)}{Object.values(MP).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.8" />)}</g>}
            <Overlay key={L.k} L={L} row={row} max={max} />
            {ZONES.map((z, zi) => (
              <g key={z.k} className={'srp-hit' + (zone === zi ? ' on' : '') + (top.zi === zi && top.n ? ' top' : '')} role="button" tabIndex={0} aria-label={`${z.label}: ${lvl(row[zi], max).t}. اضغطي للتفاصيل`}
                onClick={(e) => openZone(zi, e)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openZone(zi, e) } }}>
                {z.shapes.map(([cx, cy, rx, ry], si) => <ellipse key={si} cx={cx} cy={cy} rx={rx} ry={ry} />)}
              </g>
            ))}
          </svg>
          {top.n > 0 && <span className="srp-pin" aria-hidden="true"><svg width="10" height="10" viewBox="0 0 12 12"><path d={L.ic} fill={L.col} fillRule="evenodd" /></svg>أوضح في {top.z.inName}</span>}
        </div>
        <p className="srp-hint"><svg className="ic sm" aria-hidden="true"><use href="#i-info"></use></svg>اضغطي على أي منطقة في الوجه لتشوفي تفاصيلها.</p>
        <div className="srp-chips" role="radiogroup" aria-label="نوع التحليل">
          {LAYERS.map((x) => (
            <button key={x.k} type="button" role="radio" aria-checked={x.k === lk} className="srp-chip press" onClick={() => setLk(x.k)}>
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d={x.ic} fill={x.col} fillRule="evenodd" /></svg>{x.name}
            </button>
          ))}
        </div>
      </section>

      {/* 4) تفسير نتيجة التحليل المختار */}
      <section className="srp-card col" aria-labelledby="srp-int" aria-live="polite">
        <div className="col" style={{ gap: '2px' }}>
          <span className="srp-eyebrow">تحليل {L.name}</span>
          <h2 id="srp-int" className="h" style={{ fontSize: '22px' }}>{top.n ? `أكثر ظهورًا في ${top.z.inName}` : `لم نرصد ${L.name} في هذه الصورة`}</h2>
        </div>
        <div className="srp-legend" aria-hidden="true"><span>ظهور أقل</span><i style={{ '--c': L.col }}></i><span>ظهور أكثر</span></div>
        <ul className="srp-bars" aria-label={'توزيع ' + L.name + ' على مناطق الوجه'}>
          {order.map(({ z, zi, n }) => (
            <li key={z.k}><button type="button" className="srp-bar press" onClick={(e) => openZone(zi, e)} aria-label={`${z.label}: ${lvl(n, max).t}، ${n} علامة`}>
              <span className="srp-bar-l">{z.label}</span>
              <span className="srp-bar-t"><i style={{ width: (max ? Math.max(4, (n / max) * 100) : 4) + '%', background: L.col }}></i></span>
              <span className="srp-bar-v">{lvl(n, max).t}</span>
            </button></li>
          ))}
        </ul>
        <div className="col" style={{ gap: '4px' }}>
          <h3 className="srp-q">ماذا لاحظنا؟</h3>
          <p>{observed}</p>
        </div>
        <div className="col" style={{ gap: '4px' }}>
          <h3 className="srp-q">ماذا يعني ذلك؟</h3>
          <p>{L.mean}</p>
        </div>
        <div className="srp-do">
          <span className="srp-do-ic" aria-hidden="true"><svg className="ic sm"><use href={L.icn}></use></svg></span>
          <div className="col" style={{ gap: '2px' }}><strong>{L.care[0]}</strong><span>{L.care[1]}</span></div>
        </div>
        <p className="srp-fine">طريقة العرض: {L.how}. الأرقام عدد العلامات المرصودة، والوصف مقارنة بين مناطق وجهك في هذا التحليل. «لم نرصده» يعني إن المنطقة واضحة وما ظهر فيها شي، أما المنطقة غير الواضحة فنقول عنها «تعذّر تقييمها». مثال توضيحي على صورة المودل، وليس نتيجة تحليل فعلية.</p>
      </section>

      {/* 5) تفاصيل كل منطقة */}
      <section className="col" style={{ gap: '10px' }} aria-labelledby="srp-zones">
        <h2 id="srp-zones" className="h" style={{ fontSize: '20px' }}>تفاصيل المناطق</h2>
        <div className="lst srp-zl">
          {ZONES.map((z, zi) => {
            const best = LAYERS.map((x, i) => ({ x, n: D.m[i][zi], w: lvl(D.m[i][zi], Math.max(...D.m[i])).w })).sort((a, b) => b.w - a.w || b.n - a.n)[0]
            return (
              <button key={z.k} type="button" className="srp-zr press" onClick={(e) => openZone(zi, e)}>
                <span className="col" style={{ gap: '2px', minWidth: 0 }}><strong>{z.label}</strong><span>أوضح ما ظهر: {best.x.name}</span></span>
                <svg className="ic sm" aria-hidden="true" style={{ transform: 'scaleX(-1)', color: '#675674' }}><use href="#i-chevron"></use></svg>
              </button>
            )
          })}
        </div>
      </section>

      {/* 6) أولويات العناية + 7) توصيات الروتين */}
      <section className="col" style={{ gap: '10px' }} aria-labelledby="srp-pri">
        <h2 id="srp-pri" className="h" style={{ fontSize: '20px' }}>أولويات العناية</h2>
        <div className="col" style={{ gap: '10px' }}>
          {pri.map((p, i) => (
            <div key={p.x.k} className="srp-pr" style={{ background: p.x.tint }}>
              <span className="srp-pr-n" aria-hidden="true">{i + 1}</span>
              <div className="col" style={{ gap: '2px', minWidth: 0 }}><strong>{p.x.care[0]}</strong><span>{p.x.name} أوضح في {p.tz.inName}. {p.x.care[1]}</span></div>
            </div>
          ))}
        </div>
        <div className="srp-two">
          <button type="button" className="btn bs press" onClick={() => v.skOpenB('routine')}>راجعي روتينك</button>
          <button type="button" className="btn bs press" onClick={() => v.skOpenB('needs')}>احتياجات عنايتك</button>
        </div>
        <div className="srp-guide">
          <div className="col" style={{ gap: '2px', minWidth: 0 }}>
            <strong>وش تبين تسوين بخصوص {L.name}؟</strong>
            <span>نعرض لك خيارات واضحة مع فايدة وقيد كل خيار، وتختارين أنتِ، أو نقترح لك ونقول ليش.</span>
          </div>
          <button type="button" className="btn bp press" onClick={() => v.skGuide(L.k, pri.map((p) => p.x.k))}>اختاري مسار عنايتك</button>
        </div>
      </section>

      {/* 8) المقارنة */}
      <section className="srp-card col" aria-labelledby="srp-cmp">
        <h2 id="srp-cmp" className="h" style={{ fontSize: '20px' }}>مقارنة مع تحليلاتك السابقة</h2>
        {D.pm ? (<>
          <p>{cmpTxt}</p>
          <div className="srp-cmp">
            {ZONES.map((z, zi) => { const a = D.pm[li][zi], b = row[zi]; return (
              <div key={z.k} className="srp-cr"><span>{z.label}</span><b className={b < a ? 'dn' : b > a ? 'up' : ''}>{b < a ? 'أقل' : b > a ? 'أكثر' : 'مثل السابق'}</b></div>) })}
          </div>
          <button type="button" className="btn bs press" onClick={v.skToCmp}>قارني بالتفصيل</button>
        </>) : (<>
          <p style={{ color: '#675674' }}>هذا أول تحليل لك. حلّلي مرة ثانية بعد أيام بنفس الإضاءة، ونوريك وش تغيّر.</p>
          <button type="button" className="btn bs press" onClick={v.skStart}>تحليل جديد</button>
        </>)}
      </section>

      {/* الإجراءات */}
      <div className="col" style={{ gap: '8px' }}>
        <div className="iact">
          <button className="iab press" aria-label="احفظي التقرير" title="احفظي" onClick={v.skSave}><svg className="ic" aria-hidden="true"><use href="#i-bookmark"></use></svg></button>
          <button className="iab press" aria-label="قارني بين تحليلين" title="قارني" onClick={v.skToCmp}><svg className="ic" aria-hidden="true"><use href="#i-swap"></use></svg></button>
          <button className="iab press" aria-label="صدّري أو شاركي التقرير" title="صدّري" onClick={v.skToExp}><svg className="ic" aria-hidden="true"><use href="#i-share"></use></svg></button>
          <button className="iab press" aria-label="احذفي هذا التحليل" title="احذفي" onClick={v.skAskDel}><svg className="ic" aria-hidden="true"><use href="#i-trash"></use></svg></button>
        </div>
        <p style={{ fontSize: '13px', color: '#675674', textAlign: 'center' }}>يحفظ التقرير الأرقام فقط، وليس صورتك.</p>
        {v.skDelOn && (
          <div className="card col" style={{ gap: '10px' }} role="alert">
            <strong style={{ fontWeight: 600 }}>تحذفين هذا التحليل؟</strong>
            <span style={{ fontSize: '15px', color: '#675674' }}>لا يمكن استرجاعه بعد الحذف.</span>
            <div className="row" style={{ gap: '8px', flexWrap: 'wrap' }}>
              <button className="btn bs sm press" onClick={v.skDel}>نعم، احذفيه</button>
              <button className="bt press" onClick={v.skNoDel}>تراجع</button>
            </div>
          </div>
        )}
      </div>

      <section className="col" style={{ gap: '10px' }} aria-labelledby="skmore">
        <h2 id="skmore" className="h" style={{ fontSize: '20px' }}>المزيد من تقريرك</h2>
        <div className="skm">{(v.skMore || []).map((x) => (
          <button key={x.k} className="skmi press" onClick={x.open}><span className="ibx"><svg className="ic sm" aria-hidden="true"><use href={x.ic}></use></svg></span><span>{x.t}</span></button>
        ))}</div>
      </section>

      {/* Bottom sheet: تفاصيل المنطقة */}
      {Z && (
        <div className="srp-scrim" onClick={() => setZone(null)}>
          <div className="srp-sheet" role="dialog" aria-modal="true" aria-labelledby="srp-sh-t" tabIndex={-1} ref={sheetRef} onClick={(e) => e.stopPropagation()}>
            <span className="srp-grab" aria-hidden="true"></span>
            <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
              <div className="col" style={{ gap: '2px' }}>
                <h2 id="srp-sh-t" className="h" style={{ fontSize: '24px' }}>{Z.label}</h2>
                <span style={{ fontSize: '14px', color: '#675674' }}>نتائج الرصد في هذه المنطقة — مثال توضيحي</span>
              </div>
              <button type="button" className="ib press" aria-label="إغلاق" onClick={() => setZone(null)}><svg className="ic" aria-hidden="true"><use href="#i-close"></use></svg></button>
            </div>
            <ul className="srp-zlv">
              {zRows.map(({ x, n, l }) => (
                <li key={x.k}>
                  <span className="row" style={{ gap: '8px' }}><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d={x.ic} fill={x.col} fillRule="evenodd" /></svg>{x.name}</span>
                  <span className="srp-lv" aria-label={`${l.t}، ${n} علامة`}><span className="srp-dots" aria-hidden="true">{[1, 2, 3].map((d) => <i key={d} style={{ background: d <= l.w ? l.c : '#E8E2EE' }}></i>)}</span>{l.t}</span>
                </li>
              ))}
            </ul>
            <div className="srp-card col" style={{ gap: '6px', padding: '14px 16px' }}>
              <h3 className="srp-q">تفسير خُزامى</h3>
              <p>{zTop && zTop.n ? `أوضح ما ظهر في ${Z.inName} هو ${zTop.x.name}، مقارنة بباقي مناطق وجهك. ${zTop.x.mean}` : `لم نرصد شي في ${Z.inName} في هذه الصورة.`}</p>
              <p className="srp-fine">دقة الرصد: نحدّد المنطقة كاملة، لا مواقع العلامات بالضبط. الإضاءة وزاوية التصوير تأثر على النتيجة.</p>
            </div>
            <div className="srp-two">
              <button type="button" className="btn bp press" onClick={() => { const k = Z.k; setZone(null); v.skOpenZoneK(k) }}>تفاصيل أكثر</button>
              <button type="button" className="btn bs press" onClick={() => setZone(null)}>تم</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
