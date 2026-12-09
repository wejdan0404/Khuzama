export const CARE_SOURCES = {
  basics: 'https://www.aad.org/public/everyday-care/skin-care-basics/care/skin-care-budget',
  shine: 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin',
  spots: 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots',
  referral: 'https://www.aad.org/public/diseases/skin-cancer/types/common/melanoma/symptoms',
  choice: 'https://www.nice.org.uk/guidance/ng197/chapter/recommendations',
}

export const SKIN_GOALS = [
  { id: 'shine', label: 'اللمعان', note: 'توضّح هذه الطبقة مكان انعكاس الضوء. مظهر اللمعان وحده لا يحدّد نوع البشرة.', demo: 'الجبهة والأنف', step: 'راجعي الغسول والمرطب اللي تستخدمينهم حاليًا وابدئي بروتين بسيط إذا احتجتِ.', source: 'shine' },
  { id: 'pores', label: 'مظهر المسام', note: 'المسام جزء طبيعي من البشرة. تقدرين تختارين هذا الهدف إذا كان مظهرها يهمّك.', demo: 'الأنف', step: 'ابدئي بمراجعة التنظيف اللطيف. تجنّبي الفرك كطريقة لتنظيف المسام.', source: 'basics' },
  { id: 'spots', label: 'تفاوت اللون', note: 'الاختلاف في اللون ملاحظة بصرية، وتحتاجين سياقًا إضافيًا لمعرفة السبب.', demo: 'أحد الخدّين', step: 'راجعي خطوة الحماية من الشمس في روتينك قبل إضافة منتجات جديدة.', source: 'spots' },
  { id: 'red', label: 'الاحمرار', note: 'نستفسر عمّا تحسين فيه ومتى بدأ قبل عرض خيارات العناية.', demo: 'الخدّان', step: 'سجّلي متى تلاحظين الاحمرار وما كنتِ تستخدمين. إذا كان مستمرًا أو يزعجك، راجعي مختصًا.', source: 'basics' },
  { id: 'tex', label: 'الملمس', note: 'ملمس البشرة يختلف من منطقة إلى أخرى. القرار يعتمد على اللي يهمّك أنتِ.', demo: 'الخدّان والذقن', step: 'راجعي خطوة الترطيب، وتابعي كيف تحسين مع روتينك الحالي.', source: 'basics' },
  { id: 'lines', label: 'الخطوط الدقيقة', note: 'الخطوط جزء طبيعي من مظهر البشرة. تقدرين تتابعينها أو تتجاوزينها.', demo: 'الجبهة', step: 'راجعي الترطيب والحماية من الشمس ضمن أساسياتك.', source: 'basics' },
]

const TRACK = {
  id: 'track', title: 'أتابع بدون تغيير',
  benefit: 'ما تحتاجين تضيفين منتجًا أو تشترين شيء.',
  tradeoff: 'تحتاجين تدوّنين ملاحظتك بنفسك إذا تبين ترجعين لها.',
}
const REVIEW = {
  id: 'review', title: 'أراجع المنتجات اللي عندي',
  benefit: 'تبدئين بما تستخدمينه وتراجعين التنبيهات والبيانات الناقصة.',
  tradeoff: 'الفحص يعتمد على المكوّنات المسجّلة للمنتجات.',
}
const BASICS = {
  id: 'basics', title: 'أراجع أساسيات العناية',
  benefit: 'خطوات واضحة للتنظيف والترطيب والحماية من الشمس.',
  tradeoff: 'خطة عامة، وقد تكون هذي الخطوات موجودة في روتينك أصلًا.',
}

export function getSkinCareChoices({ symptom, treatment, preference, hasRoutine }) {
  if (symptom === 'yes') return { handoff: 'specialist', options: [], suggested: null }
  if (treatment === 'yes') return { handoff: 'prescriber', options: [], suggested: null }
  if (symptom !== 'no' || treatment !== 'no') {
    return { handoff: 'uncertain', options: [TRACK], suggested: null }
  }
  const options = hasRoutine ? [REVIEW, BASICS, TRACK] : [BASICS, TRACK]
  const suggested = preference === 'observe' ? TRACK.id : hasRoutine ? REVIEW.id : BASICS.id
  const reason = suggested === TRACK.id
    ? 'لأنك تفضّلين المتابعة بدون تغيير.'
    : suggested === REVIEW.id
      ? 'لأن عندك منتجات مدوّنة تقدرين تراجعينها أول.'
      : 'لأنك تبين بداية بسيطة وما فيه منتجات وجه مدوّنة في روتينك.'
  return { handoff: null, options, suggested, reason }
}
