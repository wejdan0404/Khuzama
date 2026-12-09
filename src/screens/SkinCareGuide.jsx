import React, { useEffect, useRef, useState } from 'react'
import { CARE_SOURCES, SKIN_GOALS, GOAL_NAMES, getSkinCareChoices, getIngredientOptions, isStudiedGoal } from '../logic/skinCareChoices.js'
import './skinCareGuide.css'

// مسار «اختاري مسار عنايتك»: خُزامى يتولّى قرارات السلامة، والمستخدمة تختار حسب تفضيلها.
// ما فيه خيار غلط، وتقدر ترجع وتغيّر في أي خطوة.

const GOAL_LOOK = {
  shine: { col: '#C29A3A', tint: '#FBF3E3', d: 'M6 1a5 5 0 1 0 .001 0zM6 3.5a2.5 2.5 0 1 1-.001 0z' },
  pores: { col: '#8C8450', tint: '#F1EFE4', d: 'M6 1a5 5 0 1 0 .001 0z' },
  spots: { col: '#A17C62', tint: '#F5EEE9', d: 'M6 .5L11.5 6 6 11.5.5 6z' },
  red: { col: '#C9707E', tint: '#F7ECEE', d: 'M1.5 1.5h9v9h-9z' },
  tex: { col: '#77629A', tint: '#EFEBF5', d: 'M6 1L11 10.5H1z' },
  lines: { col: '#4F6B62', tint: '#EAF0EE', d: 'M4.5 1h3v3.5H11v3H7.5V11h-3V7.5H1v-3h3.5z' },
  general: { col: '#3F2B4E', tint: '#F3F0F8', d: 'M6 .5l1.4 3.6L11 5.5 7.4 6.9 6 10.5 4.6 6.9 1 5.5l3.6-1.4z' },
}
const SHORT = {
  shine: 'وين يظهر ومتى', pores: 'مظهرها في الأنف والخدّين', spots: 'بقع أو لون غير موحّد', red: 'احمرار أو تهيّج',
  tex: 'نعومة سطح البشرة', lines: 'حول العين والجبهة', general: 'ما عندي شي محدد',
}
const STAGES = ['goal', 'questions', 'options', 'plan']
const TITLES = { goal: 'وش يهمّك اليوم؟', questions: 'كم سؤال قصير', options: 'اختاري خطوتك', plan: 'خطوتك جاهزة' }
const SUBS = {
  goal: 'اختاري شي واحد نبدأ فيه. تقدرين ترجعين لغيره بعدين.',
  questions: 'إجاباتك تساعدنا نعرض الخيار الآمن والمناسب لك. ما تنحفظ.',
  options: 'كل خيار له فايدة وقيد. اختاري اللي يريحك، أو خلّي خُزامى يقترح ويقول ليش.',
  plan: 'هذي خطوات بسيطة تبدئين فيها. تقدرين تغيّرين اختيارك متى ما حبيتي.',
}
const YES_NO = [['no', 'لا'], ['yes', 'نعم'], ['unsure', 'مو متأكدة']]
const WHY = {
  symptom: 'لو فيه شي يحتاج مختص، نقول لك بوضوح بدل ما نقترح منتجات.',
  treatment: 'العلاج الموصوف له الأولوية، وما نبي نقترح شي يتعارض معه.',
  preference: 'عشان نرتّب الخيارات حسب اللي يريحك أنتِ.',
  pregnant: 'بعض المكوّنات ما تُستخدم في الحمل أو الرضاعة إلا بعد سؤال الطبيب، فنستبعدها من المقارنة.',
}
const OPT_ICON = { targeted: 'M8 3h4M9 3v5l-4 8a1 1 0 0 0 1 1.5h8a1 1 0 0 0 1-1.5l-4-8V3M6.5 13h7', review: 'M4 4h12v12H4zM7 8h6M7 11h4', basics: 'M10 3v14M3 10h14', track: 'M3 14l4-4 3 3 7-7' }

const Shape = ({ id, size = 14 }) => {
  const g = GOAL_LOOK[id] || GOAL_LOOK.general
  return <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true"><path d={g.d} fill={g.col} fillRule="evenodd" /></svg>
}
const Chevron = () => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
const Check = () => <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>

function Seg({ title, why, name, value, onChange }) {
  return (
    <fieldset className="scg-q">
      <legend>{title}</legend>
      <div className="scg-seg" role="radiogroup" aria-label={title}>
        {YES_NO.map(([id, label]) => (
          <label key={id} className="scg-seg-i">
            <input type="radio" name={name} value={id} checked={value === id} onChange={() => onChange(id)} />
            <span>{label}</span>
          </label>
        ))}
      </div>
      <small className="scg-why">ليش نسأل؟ {why}</small>
    </fieldset>
  )
}

export function SkinCareGuide({ initialGoal, alsoGoals = [], hasRoutine, hasTreatment, onBack, onRoutine, onNote, preferences }) {
  const [stage, setStage] = useState('goal')
  const [goalId, setGoal] = useState(initialGoal || '')
  const [symptom, setSymptom] = useState('')
  const [treatment, setTreatment] = useState(hasTreatment ? 'yes' : '')
  const [preference, setPreference] = useState('')
  const [pregnant, setPregnant] = useState('')
  const [choice, setChoice] = useState(null)
  const [auto, setAuto] = useState(false)
  const title = useRef(null)
  const goal = SKIN_GOALS.find((item) => item.id === goalId)
  const decision = getSkinCareChoices({ symptom, treatment: hasTreatment ? 'yes' : treatment, preference, hasRoutine, goal: goalId })
  const askPreg = symptom === 'no' && isStudiedGoal(goalId)
  const ing = getIngredientOptions({ goal: goalId, alsoGoals, pregnant })
  const selected = decision.options.find((option) => option.id === choice)
  const si = STAGES.indexOf(stage)
  const goalLabel = goal ? goal.label : 'العناية العامة'

  useEffect(() => {
    title.current?.focus({ preventScroll: true })
    try { window.scrollTo(0, 0) } catch (e) {}
  }, [stage])

  const back = () => (stage === 'goal' ? onBack() : setStage(STAGES[si - 1]))
  const pick = (id, byKhuzama) => { setChoice(id); setAuto(!!byKhuzama); setStage('plan') }
  const needPref = symptom === 'no' && !hasTreatment && treatment === 'no'
  const qReady = !!symptom && (symptom === 'yes' || hasTreatment || !!treatment) && (!needPref || !!preference) && (!askPreg || !!pregnant)
  const ordered = decision.suggested ? [...decision.options].sort((a, b) => (b.id === decision.suggested) - (a.id === decision.suggested)) : decision.options

  return (
    <main className="kz scg" dir="rtl" lang="ar" data-hc={preferences.hc ? '1' : '0'} data-rm={preferences.rm ? '1' : '0'} style={{ '--scg-scale': preferences.tsz === 'xl' ? 1.25 : preferences.tsz === 'l' ? 1.12 : 1 }}>
      <div className="scg-top">
        <button type="button" className="bk press" onClick={back}><Chevron /><span>رجوع</span></button>
        <div className="scg-prog" role="progressbar" aria-valuemin={1} aria-valuemax={4} aria-valuenow={si + 1} aria-label={`الخطوة ${si + 1} من 4`}>
          {STAGES.map((s, i) => <i key={s} className={i <= si ? 'on' : ''}></i>)}
        </div>
        <span className="scg-step">{si + 1} من 4</span>
      </div>

      <div className="scg-inner">
        <header className="col" style={{ gap: '6px' }}>
          {stage !== 'goal' && <span className="scg-goal-pill"><Shape id={goalId || 'general'} size={11} />هدفك: {goalLabel}</span>}
          <h1 ref={title} className="h" tabIndex={-1}>{TITLES[stage]}</h1>
          <p className="scg-sub">{SUBS[stage]}</p>
        </header>

        {stage === 'goal' && <>
          <div className="scg-goals" role="radiogroup" aria-label="هدف العناية">
            {[...SKIN_GOALS.map((g) => [g.id, g.label]), ['general', 'عناية عامة']].map(([id, label]) => {
              const on = goalId === id, look = GOAL_LOOK[id] || GOAL_LOOK.general
              return (
                <button key={id} type="button" role="radio" aria-checked={on} className={'scg-goal press' + (id === 'general' ? ' wide' : '')} style={{ '--t': look.tint }} onClick={() => setGoal(id)}>
                  <span className="scg-goal-ic"><Shape id={id} size={16} /></span>
                  <span className="col" style={{ gap: '1px', minWidth: 0 }}><b>{label}</b><small>{SHORT[id]}</small></span>
                  {on && <span className="scg-tick"><Check /></span>}
                </button>
              )
            })}
          </div>
          {goal && <p className="scg-note" aria-live="polite">{goal.note}</p>}
        </>}

        {stage === 'questions' && <>
          <Seg title="هل فيه بقعة تتغيّر أو تنزف، أو تهيّج مستمر يزعجك؟" why={WHY.symptom} name="skin-symptom" value={symptom} onChange={setSymptom} />
          {symptom !== 'yes' && !hasTreatment && <Seg title="هل تستخدمين علاجًا موصوفًا للوجه حاليًا؟" why={WHY.treatment} name="skin-treatment" value={treatment} onChange={setTreatment} />}
          {needPref && (
            <fieldset className="scg-q">
              <legend>وش تفضّلين كبداية؟</legend>
              <div className="col" style={{ gap: '8px' }}>
                {[['simple', 'خطوة بسيطة من روتيني'], ['observe', 'أتابع بدون تغيير'], ['unsure', 'أبي أشوف الخيارات']].map(([id, label]) => (
                  <label key={id} className="scg-row">
                    <input type="radio" name="skin-preference" value={id} checked={preference === id} onChange={() => setPreference(id)} />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
              <small className="scg-why">ليش نسأل؟ {WHY.preference}</small>
            </fieldset>
          )}
          {askPreg && <Seg title="هل أنتِ حامل أو مرضعة؟" why={WHY.pregnant} name="skin-preg" value={pregnant} onChange={setPregnant} />}
        </>}

        {stage === 'options' && <>
          {decision.handoff === 'specialist' && (
            <section className="scg-hand">
              <span className="scg-hand-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" /><path d="M9 12l2 2 4-4" /></svg></span>
              <div className="col" style={{ gap: '6px' }}>
                <h2 className="h">الأنسب تراجعين مختص جلدية</h2>
                <p>هذا مو شي يخوّف. الملاحظة اللي ذكرتيها تحتاج نظرة مباشرة، وهذا أسرع طريق تعرفين فيه الخطوة الصح. خذي معك وصف الملاحظة ومتى بدأت.</p>
                <a href={CARE_SOURCES.referral} target="_blank" rel="noreferrer">متى نراجع الطبيب؟ (الأكاديمية الأمريكية للأمراض الجلدية)</a>
              </div>
            </section>
          )}
          {decision.handoff === 'prescriber' && (
            <section className="scg-hand">
              <span className="scg-hand-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16h.01" /></svg></span>
              <div className="col" style={{ gap: '6px' }}>
                <h2 className="h">علاجك الموصوف له الأولوية</h2>
                <p>كمّلي على خطة طبيبك، واسألي طبيبك أو الصيدلي قبل ما تضيفين أي منتج جديد للوجه. تقدرين تدوّنين ملاحظاتك هنا عشان تعرضينها عليه.</p>
              </div>
            </section>
          )}
          {decision.handoff === 'uncertain' && (
            <p className="scg-note">عادي لو مو متأكدة. الأأمن الحين نتابع بدون تغيير، وترجعين للأسئلة إذا اتضحت لك المعلومة.</p>
          )}
          <div className="col" style={{ gap: '12px' }}>
            {ordered.map((option) => {
              const rec = decision.suggested === option.id
              return (
                <section key={option.id} className={'scg-opt' + (rec ? ' rec' : '')} aria-label={option.title}>
                  {rec && <span className="scg-badge"><Shape id="general" size={10} />اقتراح خُزامى</span>}
                  <div className="row" style={{ gap: '12px', alignItems: 'flex-start' }}>
                    <span className="scg-opt-ic" aria-hidden="true"><svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={OPT_ICON[option.id]} /></svg></span>
                    <div className="col" style={{ gap: '8px', minWidth: 0, flex: 1 }}>
                      <h2 className="h">{option.title}</h2>
                      {rec && <p className="scg-reason">ليش؟ {decision.reason}</p>}
                      <ul className="scg-pc">
                        <li className="pro"><span aria-hidden="true">+</span><span><b>الفايدة:</b> {option.benefit}</span></li>
                        <li className="con"><span aria-hidden="true">−</span><span><b>انتبهي:</b> {option.tradeoff}</span></li>
                      </ul>
                    </div>
                  </div>
                  <button type="button" className={'btn press ' + (rec ? 'bp' : 'bs')} onClick={() => pick(option.id, false)}>أختار هذا</button>
                </section>
              )
            })}
          </div>
          {decision.options.length > 0 && <a className="scg-src" href={CARE_SOURCES.choice} target="_blank" rel="noreferrer">طريقة عرض الخيارات مبنية على مبادئ القرار المشترك (NICE)</a>}
        </>}

        {stage === 'plan' && selected && <>
          <section className="scg-done">
            <span className="scg-done-ic" aria-hidden="true"><Check /></span>
            <div className="col" style={{ gap: '2px' }}>
              <small>{auto ? 'اختارها لك خُزامى' : 'اخترتِ'}</small>
              <h2 className="h">{selected.title}</h2>
            </div>
          </section>
          <ol className="scg-steps">
            {choice !== 'targeted' && (choice === 'track' ? ['دوّني وش لاحظتِ ومتى بدأ.', 'سجّلي أي تغيير صار في روتينك.', 'ارجعي لملاحظاتك بعد أسبوعين وشوفي إذا تبين تغيّرين هدفك.']
              : choice === 'review' ? [goal?.step || 'قارني اللي تستخدمينه حاليًا بالخطوات الأساسية.', 'افتحي فحص روتينك وراجعي التنبيهات والمكوّنات الناقصة.', 'خلّي اللي يناسبك من روتينك، وراجعي الناقص قبل أي شراء.']
                : ['ابدئي بتنظيف لطيف صباحًا ومساءً.', 'رطّبي بعد التنظيف، واستخدمي واقي شمس كل صباح.', goal?.step || 'دوّني كيف تحسين مع الروتين، وراجعيه إذا تغيّرت احتياجاتك.']
            ).map((t, i) => <li key={i}><span className="scg-n" aria-hidden="true">{i + 1}</span><span>{t}</span></li>)}
          </ol>
          {choice === 'targeted' && <>
            {ing.multi && (
              <div className="scg-multi">
                <span className="scg-goal-ic" aria-hidden="true"><Shape id="general" size={14} /></span>
                <p>مكوّن <b>{ing.multi.name}</b> يخدم أكثر من هدف عندك: {[goalId, ...ing.multi.also].map((g) => GOAL_NAMES[g]).join(' و')}. خطوة وحدة بدل خطوتين.</p>
              </div>
            )}
            <h2 className="h">قارني المكوّنات المدروسة: {GOAL_NAMES[goalId]}</h2>
            <div className="scg-ings">
              {ing.shown.map((x) => (
                <section key={x.id} className="scg-ing" aria-label={x.name}>
                  <h3>{x.name}</h3>
                  <div className="scg-ing-g"><span>مدروس لـ</span>{x.goals.map((g) => <i key={g} className={g === goalId ? 'me' : x.also.includes(g) ? 'also' : ''}>{GOAL_NAMES[g]}</i>)}</div>
                  <p><b>انتبهي:</b> {x.care}</p>
                </section>
              ))}
            </div>
            {ing.held.length > 0 && <p className="scg-note">استبعدنا {ing.held.map((x) => x.name).join(' و')} من المقارنة لأنك ذكرتي حمل أو رضاعة (أو مو متأكدة). اسألي طبيبك قبل استخدامها.</p>}
            <p className="scg-note">هذي مقارنة، مو وصفة: ما يعني إن مكوّن أفضل للكل. القائمة من إجماع 62 طبيب جلدية (JAAD 2025)، والإجماع رأي خبراء وقوة الدليل تختلف من مكوّن لآخر. قبل ما تضيفين أي منتج، نفحص تعارضه مع روتينك.</p>
            <a className="scg-src" href={CARE_SOURCES.delphi} target="_blank" rel="noreferrer">المصدر: Alvarez وآخرون، دراسة إجماع Delphi، JAAD 2025</a>
          </>}
          {choice !== 'track' && choice !== 'targeted' && <a className="scg-src" href={CARE_SOURCES[goal?.source || 'basics']} target="_blank" rel="noreferrer">المصدر: الأكاديمية الأمريكية للأمراض الجلدية (AAD)</a>}
          <p className="scg-note">جربي خطوتك أسبوعين على الأقل قبل الحكم عليها، لأن تغيّرات البشرة تاخذ وقت.</p>
        </>}
      </div>

      <div className="scg-bar">
        {stage === 'goal' && <button type="button" className="btn bp press" disabled={!goalId} onClick={() => setStage('questions')}>متابعة</button>}
        {stage === 'questions' && <button type="button" className="btn bp press" disabled={!qReady} onClick={() => { setChoice(null); setStage('options') }}>شوفي الخيارات</button>}
        {stage === 'options' && (decision.suggested
          ? <button type="button" className="btn bp press" onClick={() => pick(decision.suggested, true)}>اختاري لي يا خُزامى</button>
          : <><button type="button" className="btn bp press" onClick={onNote}>دوّني ملاحظتك</button><button type="button" className="btn bs press" onClick={() => setStage('questions')}>ارجعي للأسئلة</button></>)}
        {stage === 'plan' && <>
          {choice === 'review' || choice === 'targeted'
            ? <><button type="button" className="btn bp press" onClick={onRoutine}>افتحي فحص روتيني</button><button type="button" className="btn bs press" onClick={onNote}>ابدئي ملاحظة متابعة</button></>
            : <button type="button" className="btn bp press" onClick={onNote}>ابدئي ملاحظة متابعة</button>}
          <button type="button" className="bt press" onClick={() => setStage('options')}>غيّري اختيارك</button>
        </>}
      </div>
    </main>
  )
}
