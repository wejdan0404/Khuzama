export const CARE_SOURCES = {
  basics: 'https://www.aad.org/public/everyday-care/skin-care-basics/care/skin-care-budget',
  shine: 'https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin',
  spots: 'https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots',
  referral: 'https://www.aad.org/public/diseases/skin-cancer/types/common/melanoma/symptoms',
  choice: 'https://www.nice.org.uk/guidance/ng197/chapter/recommendations',
  delphi: 'https://pubmed.ncbi.nlm.nih.gov/40233838/',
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

const TARGETED = {
  id: 'targeted', title: 'أراجع مكوّنات مدروسة لهدفي',
  benefit: 'تقارنين المكوّنات اللي اتفق عليها أطباء جلدية لهدفك، وتشوفين أيّها يخدم أكثر من هدف عندك.',
  tradeoff: 'بعض المكوّنات قوية وتحتاج تدرّج، وما نرشّح منتج قبل ما نتأكد من ملاءمته وتعارضاته.',
}

// إجماع أطباء الجلدية التجميليين (Alvarez وآخرون، JAAD 2025، دراسة Delphi، 62 طبيبًا من 43 مركزًا).
// الملخص المنشور يذكر 8 من 23 مكوّنًا وصلت للإجماع؛ هنا الثمانية فقط بالأهداف المذكورة في الملخص.
// المفاتيح بأهداف خُزامى: spots البقع، red الاحمرار، lines الخطوط الدقيقة، pores المسام، shine البشرة الدهنية/اللمعان، acne حب الشباب.
export const INGREDIENTS = [
  { id: 'retinoid', name: 'الريتينويدات', goals: ['lines', 'acne', 'spots', 'pores', 'shine'], care: 'ابدئي بتركيز منخفض ليلة بعد ليلة، وتزيد حساسية البشرة للشمس. لا تُستخدم في الحمل أو الرضاعة إلا بعد سؤال الطبيب.', preg: true },
  { id: 'niacinamide', name: 'النياسيناميد', goals: ['red', 'spots'], care: 'لطيف عادةً ويتحمّله أغلب الناس.' },
  { id: 'azelaic', name: 'حمض الأزيليك', goals: ['acne', 'spots'], care: 'ممكن يسبب وخز خفيف في أول الاستخدام.' },
  { id: 'vitc', name: 'فيتامين C', goals: ['lines', 'spots'], care: 'ممكن يهيّج البشرة الحساسة؛ ابدئي بتركيز منخفض.' },
  { id: 'mineral-spf', name: 'واقي الشمس المعدني', goals: ['lines', 'red'], care: 'كل صباح، وجدّديه إذا طال وقتك برّا.' },
  { id: 'glycolic', name: 'حمض الجليكوليك', goals: ['acne', 'spots'], care: 'مقشّر؛ لا تجمعيه مع الريتينويد في نفس الليلة، ويزيد حساسية الشمس.' },
  { id: 'salicylic', name: 'حمض الساليسيليك', goals: ['acne', 'shine'], care: 'ممكن يجفّف؛ ابدئي مرتين بالأسبوع.' },
  { id: 'bpo', name: 'البنزويل بيروكسيد', goals: ['acne', 'shine'], care: 'ممكن يجفّف ويبيّض الأقمشة؛ لا تستخدميه مع الريتينويد في نفس الوقت.' },
]
export const GOAL_NAMES = { spots: 'البقع', red: 'الاحمرار', lines: 'الخطوط الدقيقة', pores: 'المسام', shine: 'اللمعان', acne: 'حب الشباب', tex: 'الملمس' }
const STUDIED = new Set(INGREDIENTS.flatMap((x) => x.goals))
export const isStudiedGoal = (goal) => STUDIED.has(goal)

// مكوّنات الهدف مرتّبة: ما يخدم أكثر من هدف عندك أولًا. الحمل/الرضاعة (نعم أو مو متأكدة) يستبعد ما يحتاج طبيبًا.
export function getIngredientOptions({ goal, alsoGoals = [], pregnant }) {
  const mine = [...new Set([goal, ...alsoGoals])].filter(Boolean)
  const hold = pregnant === 'yes' || pregnant === 'unsure'
  const list = INGREDIENTS.filter((x) => x.goals.includes(goal)).map((x) => ({
    ...x, also: x.goals.filter((g) => g !== goal && mine.includes(g)), held: !!(hold && x.preg),
  }))
  const shown = list.filter((x) => !x.held).sort((a, b) => b.also.length - a.also.length)
  return { shown, held: list.filter((x) => x.held), multi: shown.find((x) => x.also.length > 0) || null }
}

export function getSkinCareChoices({ symptom, treatment, preference, hasRoutine, goal }) {
  if (symptom === 'yes') return { handoff: 'specialist', options: [], suggested: null }
  if (treatment === 'yes') return { handoff: 'prescriber', options: [], suggested: null }
  if (symptom !== 'no' || treatment !== 'no') {
    return { handoff: 'uncertain', options: [TRACK], suggested: null }
  }
  const base = hasRoutine ? [REVIEW, BASICS] : [BASICS]
  const options = [...base, ...(goal && STUDIED.has(goal) ? [TARGETED] : []), TRACK]
  const suggested = preference === 'observe' ? TRACK.id : hasRoutine ? REVIEW.id : BASICS.id
  const reason = suggested === TRACK.id
    ? 'لأنك تفضّلين المتابعة بدون تغيير.'
    : suggested === REVIEW.id
      ? 'لأن عندك منتجات مدوّنة تقدرين تراجعينها أول.'
      : 'لأنك تبين بداية بسيطة وما فيه منتجات وجه مدوّنة في روتينك.'
  return { handoff: null, options, suggested, reason }
}
