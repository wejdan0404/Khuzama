// منطق تقرير البشرة بدون واجهة: ناتج الفحص (مصفوفة العدّ) ثابت، واختيار المؤشر مجرد عرض له.
// m[layer][zone] = عدد العلامات المرصودة. لا يُعدَّل هنا أبدًا.

export const ZONE_IN = ['الجبهة', 'محيط العين', 'الخدّين', 'الأنف', 'الذقن']

export const joinAr = (a) => (a.length <= 1 ? a.join('') : a.slice(0, -1).join('، ') + ' و' + a[a.length - 1])

// مستوى نسبي داخل نفس التحليل (مقارنة مناطق الوجه ببعضها)، لا درجة شدة
export function level(n, max) {
  if (!n) return { t: 'لم نرصده', w: 0 }
  const r = max ? n / max : 0
  if (r >= 0.67) return { t: 'ظهور ملحوظ', w: 3 }
  if (r >= 0.34) return { t: 'ظهور متوسط', w: 2 }
  return { t: 'ظهور محدود', w: 1 }
}

// وصف مؤشر واحد من ناتج الفحص. obs: الفعل والاسم بصيغة الماضي (ظهر اللمعان)
export function describeLayer(m, li, { name, obs }) {
  const row = m[li]
  const max = Math.max(...row)
  const order = row.map((n, zi) => ({ zi, n })).sort((a, b) => b.n - a.n || a.zi - b.zi)
  const top = order[0]
  const lows = order.slice(1).filter((o) => o.n > 0 && o.n <= top.n * 0.6).map((o) => ZONE_IN[o.zi])
  const none = order.filter((o) => o.n === 0).map((o) => ZONE_IN[o.zi])
  const observed = top.n
    ? `${obs} أوضح في ${ZONE_IN[top.zi]} في هالصورة${lows.length ? `، وأقل في ${joinAr(lows)}` : ''}.${none.length ? ` ولم نرصده في ${joinAr(none)}.` : ''}`
    : `لم نرصد ${name} في هالصورة.`
  return { max, order, top, observed }
}
