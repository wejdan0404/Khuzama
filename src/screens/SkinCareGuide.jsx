import React, { useEffect, useRef, useState } from 'react'
import { CARE_SOURCES, SKIN_GOALS, getSkinCareChoices } from '../logic/skinCareChoices.js'
import './skinCareGuide.css'

const FACETS = [
  ['284,264 374,228 369,349', ['shine', 'lines']],
  ['374,228 479,253 369,349', ['shine', 'lines']],
  ['479,253 533,355 369,349', ['lines']],
  ['284,264 238,365 369,349', []],
  ['238,365 287,433 369,349', []],
  ['533,355 471,427 369,349', []],
  ['369,349 287,433 376,507', ['pores', 'shine']],
  ['369,349 376,507 471,427', ['pores', 'shine']],
  ['238,365 229,489 287,433', []],
  ['533,355 547,482 471,427', []],
  ['229,489 293,562 287,433', ['red', 'tex']],
  ['547,482 456,560 471,427', ['red', 'spots', 'tex']],
  ['287,433 293,562 376,507', ['red']],
  ['471,427 376,507 456,560', ['red']],
  ['293,562 376,507 456,560', []],
  ['229,489 263,597 293,562', []],
  ['547,482 515,594 456,560', []],
  ['263,597 293,562 380,668', ['tex']],
  ['515,594 456,560 380,668', ['tex']],
  ['293,562 456,560 380,668', []],
]
const NODES = [...new Set(FACETS.flatMap(([points]) => points.split(' ')))]

function DemoFace({ goal }) {
  const [visible, setVisible] = useState(true)
  return (
    <section className="scg-demo" aria-label="معاينة توضيحية لشبكة الوجه">
      <div className="scg-photo">
        <img src={import.meta.env.BASE_URL + 'img/face-sample.jpg'} alt="صورة نموذج لشرح طريقة عرض شبكة الوجه" width="720" height="960" />
        {visible && (
          <svg viewBox="0 0 720 960" aria-hidden="true">
            {FACETS.map(([points, goals]) => (
              <polygon key={points} points={points} fill={goals.includes(goal) ? '#AA85BC' : 'none'} fillOpacity=".45" stroke="#fff" strokeOpacity=".9" strokeWidth="2" />
            ))}
            {NODES.map(point => {
              const [x, y] = point.split(',')
              return <circle key={point} cx={x} cy={y} r="4" fill="#fff" />
            })}
          </svg>
        )}
      </div>
      <div className="scg-photo-status">
        <small>صورة نموذج · مواقع الرصد توضيحية</small>
        <button type="button" className="bt press" aria-pressed={visible} onClick={() => setVisible(!visible)}>شبكة الوجه</button>
      </div>
    </section>
  )
}

function Question({ title, name, value, onChange, options }) {
  return (
    <fieldset className="scg-question">
      <legend>{title}</legend>
      {options.map(([id, label]) => (
        <label key={id} className="scg-radio">
          <input type="radio" name={name} value={id} checked={value === id} onChange={() => onChange(id)} />
          {label}
        </label>
      ))}
    </fieldset>
  )
}

const YES_NO = [['no', 'لا'], ['yes', 'نعم'], ['unsure', 'مو متأكدة']]

export function SkinCareGuide({ initialGoal, demoInitially, hasRoutine, hasTreatment, onBack, onRoutine, onNote, preferences }) {
  const [demo, setDemo] = useState(demoInitially)
  const [stage, setStage] = useState('goal')
  const [goalId, setGoal] = useState(initialGoal || '')
  const [layer, setLayer] = useState(initialGoal && initialGoal !== 'general' ? initialGoal : 'shine')
  const [symptom, setSymptom] = useState('')
  const [treatment, setTreatment] = useState(hasTreatment ? 'yes' : '')
  const [preference, setPreference] = useState('')
  const [choice, setChoice] = useState(null)
  const title = useRef(null)
  const goal = SKIN_GOALS.find(item => item.id === goalId)
  const demoLayer = SKIN_GOALS.find(item => item.id === layer)
  const decision = getSkinCareChoices({ symptom, treatment: hasTreatment ? 'yes' : treatment, preference, hasRoutine })
  const selected = decision.options.find(option => option.id === choice)
  const titles = { goal: 'عناية بشرتك', questions: 'قبل ما تختارين', options: 'اختاري خطوتك', plan: 'خطوتك اليوم' }

  useEffect(() => {
    title.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [stage])

  function back() {
    if (stage === 'goal') onBack()
    else setStage({ questions: 'goal', options: 'questions', plan: 'options' }[stage])
  }

  function selectOption(id) {
    setChoice(id)
    setStage('plan')
  }

  return (
    <main className="kz scg" dir="rtl" lang="ar" data-hc={preferences.hc ? '1' : '0'} data-rm={preferences.rm ? '1' : '0'} style={{ '--scg-scale': preferences.tsz === 'xl' ? 1.25 : preferences.tsz === 'l' ? 1.12 : 1 }}>
      <div className="scg-inner">
        <button type="button" className="bk press" onClick={back}><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg><span>رجوع</span></button>
        <h1 ref={title} className="h" tabIndex={-1}>{titles[stage]}</h1>

        {stage === 'goal' && <>
          <p>اختاري الشيء اللي يهمّك اليوم. عادي تكتفين بالمتابعة أو تكمّلين بدون صورة.</p>
          <button type="button" className="btn bs press" aria-expanded={demo} onClick={() => setDemo(!demo)}>
            {demo ? 'إخفاء مثال التقرير' : 'شاهدي مثال التقرير'}
          </button>
          {demo && <>
            <DemoFace goal={layer} />
            <section className="scg-panel">
              <h2 className="h">نتائج الفحص · مثال</h2>
              <div className="scg-chips" aria-label="طبقات الفحص التوضيحي">
                {SKIN_GOALS.map(item => <button type="button" key={item.id} aria-pressed={layer === item.id} onClick={() => setLayer(item.id)}>{item.label}</button>)}
              </div>
              <p aria-live="polite"><strong>{demoLayer.label} · {demoLayer.demo}</strong><br />{demoLayer.note}</p>
            </section>
          </>}
          <Question title="وش تبين تركزين عليه؟" name="skin-goal" value={goalId} onChange={setGoal} options={[...SKIN_GOALS.map(item => [item.id, item.label]), ['general', 'عناية عامة أو مو متأكدة']]} />
          <button type="button" className="btn bp press" disabled={!goalId} onClick={() => setStage('questions')}>متابعة</button>
        </>}

        {stage === 'questions' && <>
          <p>هالأسئلة تساعدنا نعرض لك الخطوة المناسبة. إجاباتك في هذه الشاشة مؤقتة.</p>
          <Question title="هل فيه بقعة تتغيّر أو تنزف، أو تهيّج مستمر يزعجك؟" name="skin-symptom" value={symptom} onChange={setSymptom} options={YES_NO} />
          {symptom !== 'yes' && !hasTreatment && <Question title="هل تستخدمين علاجًا موصوفًا للوجه حاليًا؟" name="skin-treatment" value={treatment} onChange={setTreatment} options={YES_NO} />}
          {symptom === 'no' && !hasTreatment && treatment === 'no' && <Question title="وش تفضلين كبداية؟" name="skin-preference" value={preference} onChange={setPreference} options={[[ 'simple', 'خطوة بسيطة من روتيني' ], [ 'observe', 'أتابع بدون تغيير' ], [ 'unsure', 'أبي أشوف الخيارات' ]]} />}
          <button type="button" className="btn bp press" disabled={!symptom || (symptom !== 'yes' && !hasTreatment && !treatment) || (symptom === 'no' && treatment === 'no' && !hasTreatment && !preference)} onClick={() => { setChoice(null); setStage('options') }}>عرض الخطوة التالية</button>
        </>}

        {stage === 'options' && <>
          <p>{goal ? 'هدفك اليوم: ' + goal.label : 'هدفك اليوم: العناية العامة'}</p>
          {decision.handoff === 'specialist' && <section className="scg-panel">
            <h2 className="h">راجعي مختص جلدية</h2>
            <p>خذي وصف الملاحظة ووقت بدايتها معك. تقييمها مباشرة يساعدك تعرفين الخطوة المناسبة.</p>
            <a href={CARE_SOURCES.referral}>مرجع عن تغيّرات الجلد</a>
          </section>}
          {decision.handoff === 'prescriber' && <section className="scg-panel">
            <h2 className="h">راجعي طبيبك أو الصيدلي</h2>
            <p>اتبعي خطتك الموصوفة، واسألي مختصك قبل إضافة منتج أو تعديل العلاج.</p>
          </section>}
          {decision.handoff === 'uncertain' && <p className="scg-panel">عادي لو مو متأكدة. تقدرين تتابعين بدون تغيير، وترجعين للأسئلة إذا اتضحت لك المعلومة.</p>}
          {decision.options.map(option => <section key={option.id} className="scg-panel">
            <h2 className="h">{option.title}</h2>
            {decision.suggested === option.id && <p className="scg-reason"><strong>اقتراح خُزامى</strong> · {decision.reason}</p>}
            <p>{option.benefit}</p>
            <small>{option.tradeoff}</small>
            <button type="button" className="btn bs press" onClick={() => selectOption(option.id)}>اختاري: {option.title}</button>
          </section>)}
          {decision.suggested && <button type="button" className="btn bp press" onClick={() => selectOption(decision.suggested)}>اختاري لي يا خُزامى</button>}
          {decision.options.length > 0 && <a className="scg-source" href={CARE_SOURCES.choice}>مرجع تصميم مقارنة الخيارات</a>}
        </>}

        {stage === 'plan' && selected && <>
          <section className="scg-panel">
            <h2 className="h">{selected.title}</h2>
            <ol className="scg-steps">
              {choice === 'track' && <>
                <li>دوّني وش لاحظتِ ومتى بدأ.</li>
                <li>سجّلي أي تغيير صار في روتينك.</li>
                <li>راجعي ملاحظاتك لاحقًا إذا حبيتي تغيّرين هدفك.</li>
              </>}
              {choice === 'review' && <>
                <li>{goal?.step || 'قارني اللي تستخدمينه حاليًا بالخطوات الأساسية.'}</li>
                <li>افتحي فحص روتينك وراجعي التنبيهات وتغطية قوائم المكوّنات.</li>
                <li>احتفظي بالخطوات اللي تبينها من روتينك وراجعي الناقص قبل الشراء.</li>
              </>}
              {choice === 'basics' && <>
                <li>ابدئي بالتنظيف اللطيف حسب حاجتك.</li>
                <li>راجعي الترطيب والحماية من الشمس.</li>
                <li>{goal?.step || 'دوّني كيف تحسين مع الروتين، وراجعيه إذا تغيّرت احتياجاتك.'}</li>
              </>}
            </ol>
            {choice !== 'track' && <a href={CARE_SOURCES[goal?.source || 'basics']}>مرجع خطوة العناية</a>}
          </section>
          {choice === 'review' && <button type="button" className="btn bp press" onClick={onRoutine}>افتحي فحص روتيني</button>}
          <button type="button" className={choice === 'review' ? 'btn bs press' : 'btn bp press'} onClick={onNote}>افتحي متابعة في ملاحظاتي</button>
        </>}
      </div>
    </main>
  )
}
