import { sendFeedback } from '../backend/feedback.js'
import { catalogQuery, catalogTypeLabels } from '../backend/catalog.js'
/* eslint-disable */
// GENERATED from the Claude Design file by port.mjs — do not edit by hand.
import React from 'react'
import { KhuzamaTemplate } from '../screens/Template.jsx'
import { SkinCareGuide } from '../screens/SkinCareGuide.jsx'
import { TITLES as SKB_TITLES } from '../screens/sknTitles.js'
import { FLOW as SKB_FLOW } from './sknFlow.js'
// كل لوحات «تحليل بشرتي» لها مدخل في التطبيق (عرض على صورة المودل)
const skbT=(k)=>(SKB_TITLES[k]||k).replace(/^SKN-\d+\s*/,'');
const SKB_GROUPS=[['قبل التحليل',['consent','q1','q2','angles','pick']],['أثناء التصوير',['low','tilt','far','blur','noface','multi']],['التحليل والنتيجة',['review','confirm','fail','partial','unclear','quota']],['تقريرك',['summary','zoom','prof','radar','needs','routine']],['الحفظ والسجل',['savechoice','note','delimg','pdf','history','nocmp','weekly','monthly']],['حالات خاصة',['none','off']]];
const SKB_MORE=[['summary','#i-sparkle'],['zoom','#i-scan'],['prof','#i-face'],['radar','#i-star'],['needs','#i-jar'],['routine','#i-check'],['history','#i-calendar'],['note','#i-info'],['weekly','#i-today'],['monthly','#i-calendar'],['pdf','#i-share'],['delimg','#i-trash']];

const SEC={
face:{label:'الوجه',icon:'#i-face',tint:'#E3DCF0',main:'#77629A',desc:'ترطيب، لمعان، واقي الشمس'},
hair:{label:'الشعر',icon:'#i-hair',tint:'#E4D8DF',main:'#3F2B4E',desc:'فروة الرأس، الملمس، الحرارة'},
body:{label:'الجسم',icon:'#i-body',tint:'#E0E1D2',main:'#6E724F',desc:'جفاف، تهيّج، ما بعد إزالة الشعر'},
multi:{label:'متعدد الاستخدام',icon:'#i-product',tint:'#F0EEF3',main:'#675674'},
unspecified:{label:'القسم غير محدد',icon:'#i-product',tint:'#F0EEF3',main:'#675674'}
};
const ORDER=['face','hair','body']; const QIC={f1:'#i-drop',f2:'#i-petals',f2a:'#i-clock',f3:'#i-star',f4:'#i-sun',f5:'#i-jar',f5a:'#i-plus',f6:'#i-wait'}; const STIC=[[/واقي|شمس/,'#i-sun'],[/غسول|تنظيف|شامبو|صابون|غسل/,'#i-wash'],[/تقشير|مقشر|حمض/,'#i-flask'],[/سيروم|مصل|فيتامين|نياسيناميد/,'#i-serum'],[/قناع/,'#i-mask'],[/شفاه|شفتين/,'#i-lip'],[/زيت|قطرة/,'#i-drop'],[/مشط|فرشاة/,'#i-comb'],[/رائحة|عطر/,'#i-scent'],[/مرطّب|ترطيب|كريم|لوشن|زبدة|بلسم/,'#i-jar']]; const stepIc=(txt,sec)=>{const h=STIC.find(([re])=>re.test(txt||''));return h?h[1]:SEC[sec].icon;};
const U=['u','ما أدري'];
const F=[['n','أبدًا'],['r','نادرًا'],['s','أحيانًا'],['o','غالبًا'],U];
const YN=[['y','نعم'],['n','لا'],U];
const UTXT='لا مشكلة. سنقترح خطوات عامة لهذي النقطة، وتقدرين تغيّرين إجابتك لاحقًا.';
const isU=(v)=>v==='u'||(Array.isArray(v)&&v.includes('u'));
const hasAny=(v,l)=>Array.isArray(v)?v.some(x=>l.includes(x)):l.includes(v);
const TIME=[['5','5 دقائق'],['10','10 دقائق'],['15','15 دقيقة أو أكثر'],U];
const QS=[
{id:'f1',s:'face',k:'إحساس البشرة بعد الغسل',t:'كيف تشعر بشرة وجهك بعد الغسل بنحو ساعة؟',o:[['d','مشدودة أو جافة'],['n','مرتاحة'],['c','لامعة في الجبهة والأنف فقط'],['o','لامعة في الوجه كله'],U]},
{id:'f2',s:'face',k:'الاحمرار أو الحرقان',t:'كم مرة يظهر احمرار أو حرقان مع بعض المنتجات؟',o:F},
{id:'f2a',s:'face',k:'استمرار الاحمرار',t:'هل استمر الاحمرار أو الحرقان أكثر من أسبوعين؟',w:a=>a.f2==='o',o:YN},
{id:'f3',s:'face',m:1,k:'أهدافك لبشرتك',t:'وش الأهداف اللي تبينها لبشرتك؟',h:'اختاري كل اللي يهمّك، عادي أكثر من هدف.',o:[['h','ترطيب وراحة للبشرة'],['l','تقليل اللمعان والدهون'],['t','إشراقة ونضارة'],['a','ملمس أنعم وأكثر توحّدًا'],['p','مسام أقل ظهورًا'],['c','تهدئة الاحمرار والحساسية'],U]},
{id:'f4',s:'face',k:'واقي الشمس',t:'كم مرة تستخدمين واقي الشمس في النهار؟',o:F},
{id:'f5',s:'face',x:1,k:'عدد المنتجات الحالية',t:'كم منتجًا تستخدمين حاليًا على وجهك؟',o:[['a','من 0 إلى 1'],['m','من 2 إلى 3'],['x','4 أو أكثر'],U]},
{id:'f5a',s:'face',x:1,k:'إضافة منتجات حديثًا',t:'هل أضفتِ أكثر من منتج في الأسابيع الأخيرة؟',w:a=>a.f5==='x',o:YN},
{id:'f6',s:'face',x:1,k:'الوقت المناسب',t:'كم من الوقت يناسبك لروتين الوجه؟',o:TIME},
{id:'h1',s:'hair',k:'متى تدهن فروة الرأس',t:'متى تشعرين أن فروة رأسك دهنية؟',o:[['a','خلال يوم من الغسل'],['b','بعد يومين من الغسل'],['c','بعد ثلاثة أيام أو أكثر'],['n','لا أشعر أنها تصبح دهنية'],U]},
{id:'h1i',s:'hair',k:'الحكة أو القشور',t:'هل تشعرين بحكة أو قشور في فروة رأسك؟',o:[['n','لا'],['m','أحيانًا وبشكل خفيف'],['p','تستمر أكثر من أسبوعين'],U]},
{id:'h2',s:'hair',k:'ملمس الشعر',t:'كيف تصفين ملمس شعرك؟',o:[['s','ناعم ومستقيم'],['w','متموّج'],['c','مجعّد أو كثيف'],U]},
{id:'h3',s:'hair',k:'الحرارة أو الصبغ',t:'هل يتعرّض شعرك للحرارة أو الصبغ؟',o:[['h','للحرارة بانتظام'],['c','للصبغ أو التفتيح'],['n','لا'],U]},
{id:'h5',s:'hair',k:'أهم ما تريدينه للشعر',t:'ما اللي يهمّك أكثر؟',o:[['l','تطويل'],['d','تكثيف'],['m','ترطيب'],U]},
{id:'h4',s:'hair',x:1,k:'مرات الغسل أسبوعيًا',t:'كم مرة تغسلين شعرك في الأسبوع؟',o:[['a','مرة أو مرتان'],['b','من 3 إلى 4 مرات'],['c','5 مرات أو أكثر'],U]},
{id:'h6',s:'hair',x:1,k:'الوقت المناسب',t:'كم من الوقت يناسبك لروتين الشعر؟',o:TIME},
{id:'b1',s:'body',k:'إحساس الجلد بعد الاستحمام',t:'كيف تشعر بشرة جسمك بعد الاستحمام؟',o:[['d','جافة أو مشدودة'],['n','مرتاحة'],U]},
{id:'b2',s:'body',k:'الحكة أو التهيّج',t:'كم مرة تشعرين بحكة أو تهيّج مع الصابون أو بعض الأقمشة؟',o:F},
{id:'b2a',s:'body',k:'استمرار التهيّج',t:'هل استمر ذلك أكثر من أسبوعين؟',w:a=>a.b2==='o',o:YN},
{id:'b3',s:'body',m:1,k:'طرق إزالة الشعر',t:'ما طرق إزالة الشعر التي تستخدمينها؟',h:'يمكن اختيار أكثر من طريقة. الليزر عادةً يسبقه حلاقة، فاختاري الاثنتين إن كان ينطبق عليك.',o:[['s','حلاقة بالموس أو الشفرة'],['w','شمع أو سكّر'],['l','ليزر'],['c','كريم مزيل'],['e','جهاز كهربائي'],['o','أخرى'],['n','لا أستخدم إزالة الشعر'],U]},
{id:'b3a',s:'body',k:'تقشير قبل إزالة الشعر',t:'هل تريدين إضافة تقشير لطيف قبل إزالة الشعر؟',w:a=>hasAny(a.b3,['s','w','l','c','e','o']),o:YN},
{id:'b4',s:'body',x:1,k:'التعرّض للشمس',t:'كم مرة تتعرّضين للشمس في مناطق مكشوفة من جسمك؟',o:F},
{id:'b6',s:'body',x:1,k:'الوقت المناسب',t:'كم من الوقت يناسبك لروتين الجسم؟',o:TIME}
];
const XS={face:['f6','f5','f5a'],hair:['h4','h6'],body:['b4','b6']};
const STEPKW={fclean:['غسول','الغسول'],fmoistR:['كريم','المرطّب'],fmoistL:['كريم','المرطّب'],fsun:['واقي','واقي الشمس'],hscalp:['شامبو','الشامبو'],hcond:['بلسم','البلسم'],bmoist:['لوشن','مرطّب الجسم'],bsun:['واقي','واقي الشمس']};
const SUMM={
face:{d:'إجاباتك تشير إلى بشرة تشعر بالشدّ بعد الغسل، لذلك ركّزنا على اللطف والترطيب.',n:'إجاباتك تشير إلى بشرة مرتاحة بعد الغسل، لذلك ركّزنا على روتين بسيط يحافظ على ذلك.',c:'إجاباتك تشير إلى لمعان في الجبهة والأنف، لذلك ركّزنا على تنظيف لطيف وترطيب خفيف.',o:'إجاباتك تشير إلى لمعان في الوجه كله، لذلك ركّزنا على تنظيف لطيف وترطيب خفيف.',u:'لم تتأكدي من إحساس بشرتك بعد الغسل، لذلك الخطوات التالية عامة ولطيفة وتصلح كبداية.'},
hair:{a:'إجاباتك تشير إلى أن فروة رأسك تدهن خلال يوم من الغسل، لذلك ركّزنا على التنظيف المنتظم واللطف.',b:'إجاباتك تشير إلى أن فروة رأسك تدهن بعد يومين من الغسل، لذلك ركّزنا على تنظيف منتظم دون إفراط.',c:'إجاباتك تشير إلى أن فروة رأسك تبقى مرتاحة عدة أيام، لذلك ركّزنا على الحفاظ على ذلك وحماية الأطراف.',n:'إجاباتك تشير إلى أن فروة رأسك لا تدهن بسرعة، لذلك ركّزنا على اللطف وحماية الأطراف.',i:'إجاباتك تذكر حكة أو قشورًا، لذلك ركّزنا على خطوات لطيفة وتغيير واحد في كل مرة.',ip:'إجاباتك تذكر حكة أو قشورًا تستمر، لذلك اقتصرنا على خطوات لطيفة.',u:'لم تتأكدي من وقت دهنية فروة رأسك، لذلك الخطوات التالية عامة ولطيفة وتصلح كبداية.'},
body:{d:'إجاباتك تشير إلى جلد يشعر بالجفاف بعد الاستحمام، لذلك ركّزنا على اللطف والترطيب.',n:'إجاباتك تشير إلى جلد مرتاح بعد الاستحمام، لذلك ركّزنا على روتين بسيط.',u:'لم تتأكدي من إحساس جلدك بعد الاستحمام، لذلك الخطوات التالية عامة ولطيفة وتصلح كبداية.'}
};
const STEPS=[
{id:'fclean',s:'face',t:'غسول لطيف',why:'يزيل العرق والعوالق دون أن يشدّ البشرة، فتبقى مرتاحة بعد الغسل.',rel:['f1'],u:0,src:true,safe:true,lim:'مناسب كبداية عامة، ولا يغني عن رأي مختص إن ظهرت أعراض.'},
{id:'fmoistR',s:'face',t:'مرطّب مريح بقوام أغنى',why:'إجاباتك تذكر شدًّا بعد الغسل، والقوام الأغنى يساعد على إبقاء البشرة مرتاحة.',rel:['f1'],u:1,src:true,safe:true,w:a=>a.f1==='d',lim:'اختيار القوام يختلف من شخص لآخر، وقد تحتاجين إلى تجربة بسيطة.'},
{id:'fmoistL',s:'face',t:'مرطّب خفيف',why:'يكفي غالبًا ترطيب خفيف لمّا لا تشعر البشرة بالشدّ بعد الغسل.',rel:['f1'],u:0,src:true,safe:true,w:a=>a.f1!=='d',lim:'إن شعرتِ بالجفاف لاحقًا فقد تحتاجين قوامًا أغنى.'},
{id:'fsun',s:'face',t:'واقي شمس في النهار',why:'التعرّض المتكرر للشمس يؤثر في ملمس البشرة ولونها مع الوقت، والواقي يخفّف ذلك.',rel:['f4'],u:0,src:true,safe:true,lim:'لا يلغي الحاجة إلى الظل والملابس عند التعرّض الطويل للشمس.'},
{id:'fpatch',s:'face',t:'جرّبي أي منتج جديد على مساحة صغيرة أولًا',why:'بعض المنتجات تسبب احمرارًا أو حرقانًا عند بعض الناس، والتجربة الصغيرة تكشف ذلك مبكرًا.',rel:['f2'],u:1,src:false,w:a=>a.f2==='s'||a.f2==='o',lim:'التجربة الصغيرة لا تضمن عدم ظهور رد فعل لاحقًا.'},
{id:'fslow',s:'face',t:'أضيفي منتجًا واحدًا كل أسبوعين',why:'عند تغيير أكثر من منتج معًا يصعب معرفة أيها سبّب أي تغيير.',rel:['f5','f5a'],u:1,src:true,w:a=>a.f5==='x',lim:'المدة المقترحة تقدير عام وليست قاعدة ثابتة.'},
{id:'hwash',s:'hair',t:'غسل بتكرار يناسب فروة الرأس',why:'تكرار الغسل يتبع إحساس فروة الرأس: كلما زادت الدهون مال الغسل إلى الانتظام.',rel:['h1','h4'],u:1,src:true,safe:true,lim:'التكرار المناسب يختلف بحسب النشاط والمناخ.'},
{id:'hscalp',s:'hair',t:'شامبو لطيف يركّز على فروة الرأس',why:'التنظيف تحتاجه فروة الرأس أكثر من الأطراف، ويكفي أن يمرّ الشامبو عليها.',rel:['h1'],u:0,src:true,safe:true,lim:'لا يعالج حالات فروة الرأس التي تستدعي مراجعة مختص.'},
{id:'hcond',s:'hair',t:'بلسم على الأطراف',why:'الأطراف أقدم جزء في الشعر وأكثر عرضة للجفاف.',rel:['h2'],u:0,src:true,safe:true,lim:'كثرة البلسم قد تثقل بعض أنواع الشعر الناعم.'},
{id:'hheat',s:'hair',t:'خفّفي الحرارة واستخدمي واقيًا قبلها',why:'تكرار الحرارة يجفّف الشعر مع الوقت، والواقي يخفّف الأثر.',rel:['h3'],u:1,src:true,w:a=>a.h3==='h',lim:'الواقي يخفّف الأثر ولا يلغيه.'},
{id:'hcolor',s:'hair',t:'عناية تناسب الشعر المصبوغ',why:'الصبغ يغيّر بنية الشعر، وبعض المنتجات تلائم ذلك أكثر من غيرها.',rel:['h3'],u:1,src:true,w:a=>a.h3==='c',lim:'تأثير الصبغ يختلف بحسب النوع وعدد المرات.'},
{id:'hnew',s:'hair',t:'غيّري منتجًا واحدًا في كل مرة',why:'عند ظهور حكة يصعب معرفة السبب إن تغيّر أكثر من منتج في الوقت نفسه.',rel:['h1i'],u:1,src:false,w:a=>a.h1i==='m'||a.h1i==='p',lim:'هذي قاعدة عامة، ولا تحدّد سبب الحكة.'},
{id:'bshower',s:'body',t:'ماء فاتر وصابون لطيف',why:'الماء الساخن جدًا والصابون القوي قد يزيدان جفاف الجلد.',rel:['b1'],u:0,src:true,safe:true,lim:'مناسب كبداية عامة، والاحتياج يختلف من شخص لآخر.'},
{id:'bmoist',s:'body',t:'مرطّب خلال دقائق من الاستحمام',why:'الترطيب والجلد ما زال رطبًا يساعد على إبقاء الرطوبة.',rel:['b1'],u:1,src:true,safe:true,lim:'التوقيت المقترح تقريبي، والمهم الانتظام.'},
{id:'bsun',s:'body',t:'واقي شمس للمناطق المكشوفة',why:'المناطق المكشوفة تتعرّض للشمس أكثر من غيرها.',rel:['b4'],u:0,src:true,safe:true,lim:'لا يلغي الحاجة إلى الظل عند التعرّض الطويل.'},
{id:'bremoval',s:'body',t:'امنحي الجلد راحة بعد إزالة الشعر',why:'الجلد بعد الحلاقة أو الجلسات قد يكون أكثر حساسية، لذلك يفضّل تأجيل المنتجات القوية قليلًا.',rel:['b3'],u:1,src:true,w:a=>hasAny(a.b3,['s','w','l','c','e','o']),lim:'تعليمات الجهة التي أجرت الجلسة تتقدّم على هذي القاعدة العامة.'},
{id:'bexfol',s:'body',t:'تقشير لطيف قبل إزالة الشعر',why:'اخترتِ إضافة تقشير. التقشير اللطيف قد يساعد على تقليل تراكم الجلد الميت قبل الإزالة، لكن الطريقة والتوقيت يختلفان من شخص لآخر.',rel:['b3a'],u:1,src:false,opt:1,w:a=>a.b3a==='y',lim:'ما نحدّد لك هنا طريقة ولا توقيتًا للتقشير، فاسألي مختصًا إن احتجتِ. ابدئي بلطف وتوقفي إن ظهر تهيّج.'},
{id:'bpatch',s:'body',t:'جرّبي أي منتج جديد على مساحة صغيرة أولًا',why:'بعض المنتجات تسبب حكة أو تهيّجًا عند بعض الناس، والتجربة الصغيرة تكشف ذلك مبكرًا.',rel:['b2'],u:1,src:false,w:a=>a.b2==='s'||a.b2==='o',lim:'التجربة الصغيرة لا تضمن عدم ظهور رد فعل لاحقًا.'}
];
STEPS.forEach(x=>{x.src=false;});
const FULL={f1:'d',f2:'s',f3:['h'],f4:'s',f5:'m',f6:'10',h1:'a',h1i:'n',h2:'w',h3:'h',h4:'b',h5:'m',h6:'10',b1:'d',b2:'r',b3:['s'],b3a:'n',b4:'s',b6:'10'};
const SEEDS={full:FULL,exfol:{...FULL,b3:['s'],b3a:'y'},multi:{b1:'d',b2:'r',b3:['s','l','o'],b3o:'خيط'},branch:{f1:'d',f2:'o'},part:{f1:'d'},unsure:{f1:'u'},mixed:{...FULL,f1:'u',f4:'u',h3:'u'},flag:{...FULL,f2:'o',f2a:'y'}};
const PVH={n3:[{d:'2026-10-03',secs:['face','hair'],a:{...FULL,f1:'n',f3:['l'],h3:'n'}},{d:'2026-10-20',secs:['face','hair'],a:{...FULL,f3:['l']}},{d:'2026-11-12',secs:['face','hair'],a:{...FULL,f1:'n',f3:['l'],h3:'n'}}]};
const PVS={chg:{d:'2026-11-12',secs:['face','hair'],a:{...FULL,f1:'n',f3:['l'],h3:'n'}},same:{d:'2026-11-12',secs:['face','hair'],a:{...FULL}},ans:{d:'2026-11-12',secs:['face','hair'],a:{...FULL,f3:['l']}}};
const FIT=false;/* إصدار العرض: لا نعرض درجة ملاءمة المنتج. true يعيدها */ const UL=['مرتفع','متوسط','محدود'];
const UEXP=['الخطوة مبنية على قاعدة عامة ومعروفة وإجاباتك واضحة.','الخطوة معقولة، لكن أثرها يختلف بين الناس أو إجاباتك لا تكفي لتخصيصها.','المعلومة محدودة: إما أنك لم تتأكدي من إجابة مرتبطة بها أو لا نملك مصدرًا لها.'];
const CBG=['#E0E1D2','#E3DCF0','#E4D8DF'];
const T50={'#E3DCF0':'#F0EEF3','#E0E1D2':'#F2F3EB','#E4D8DF':'#F6F0F3','#F3E3CF':'#FBF3E9'};
const PRODUCTS=[
{id:'p1',n:'غسول وجه لطيف',s:'face',kw:'غسول',alt:[],c:'full'},
{id:'p2',n:'غسول رغوي للوجه',s:'face',kw:'غسول',alt:[],c:'part'},
{id:'p3',n:'كريم مرطّب للوجه',s:'face',kw:'كريم',alt:[],c:'full'},
{id:'p4',n:'كريم لليدين والجسم',s:'body',kw:'كريم',alt:[],c:'min'},
{id:'p5',n:'واقٍ من الشمس للوجه',s:'face',kw:'واقي',alt:['كريم'],c:'part'},
{id:'p6',n:'شامبو لطيف يومي',s:'hair',kw:'شامبو',alt:[],c:'full'},
{id:'p7',n:'شامبو لفروة الرأس',s:'hair',kw:'شامبو',alt:[],c:'part'},
{id:'p8',n:'بلسم للأطراف',s:'hair',kw:'بلسم',alt:['شعر','شامبو'],c:'full'},
{id:'p9',n:'لوشن للجسم بعد الاستحمام',s:'body',kw:'لوشن',alt:['كريم'],c:'part'},
{id:'p10',n:'تونر بحمض الجليكوليك',s:'face',kw:'تونر',alt:['حمض','مقشر'],c:'full'},
{id:'p11',n:'مقشر وجه بحمض الساليسيليك',s:'face',kw:'مقشر',alt:['حمض'],c:'full'},
{id:'p12',n:'سيروم ريتينول',s:'face',kw:'سيروم',alt:['ريتينول'],c:'full'},
{id:'p13',n:'مقشر حبيبي للوجه',s:'face',kw:'مقشر',alt:[],c:'full'},
{id:'p14',n:'ماسك طين بحمض الجليكوليك',s:'face',kw:'ماسك',alt:['حمض','مقشر'],c:'full'},
{id:'p15',n:'ماسك مقشّر',s:'face',kw:'ماسك',alt:['مقشر'],c:'min'},
{id:'p16',n:'سيروم مرطّب نباتي',s:'face',kw:'سيروم',alt:[],c:'full'},
{id:'p17',n:'جل بنزويل بيروكسيد للوجه',s:'face',kw:'جل',alt:['حبوب','بنزويل'],c:'full'},
{id:'p0',n:'منتج جديد',s:'face',kw:'جديد',alt:['قالب'],c:'full',tpl:true}
];
const ACT={aha:{l:'حمض ألفا هيدروكسي (AHA)',x:'chem'},bha:{l:'حمض بيتا هيدروكسي (BHA)',x:'chem'},ret:{l:'ريتينول أو ريتينويد',x:'ret'},phys:{l:'تقشير حبيبي',x:'phys'}};
const PX={
p10:{act:['aha'],nm:{aha:'Glycolic acid'},use:'يُترك على البشرة',max:7,lab:'مرة يوميًا كحد أقصى',ver:'إصدار A'},
p11:{act:['bha'],nm:{bha:'حمض الساليسيليك'},use:'يُغسل بعد دقائق',max:2,lab:'حتى مرتين في الأسبوع',ver:'إصدار A'},
p12:{act:['ret'],nm:{ret:'Retinol'},use:'يُترك على البشرة',max:3,lab:'ابدئي بمرتين أسبوعيًا ثم حسب التحمّل',ver:'إصدار B'},
p13:{act:['phys'],nm:{phys:'حبيبات تقشير'},use:'يُغسل',max:2,lab:'حتى مرتين في الأسبوع',ver:'إصدار A'},
p14:{act:['aha'],nm:{aha:'حمض الجليكوليك'},use:'يُغسل بعد دقائق',max:1,lab:'مرة واحدة في الأسبوع',ver:'إصدار A'}
};

PX.p0={act:['bha'],nm:{bha:'Salicylic Acid'},use:'يُغسل بعد الاستخدام',net:'غير مذكور في السجل',when:'غير مذكور في السجل',freq:'غير مذكور في السجل',amt:'غير مذكورة في السجل',how:['غير مذكورة في السجل'],warn:'غير مذكورة في السجل',store:'غير مذكورة في السجل',pao:'غير مذكورة',max:7,lab:'غير مذكورة في السجل',ver:'غير مذكور'};
const ING={p0:['Aqua','Glycerin','Salicylic Acid','Panthenol','Sodium Hyaluronate','Allantoin','Phenoxyethanol','Citric Acid','Disodium EDTA','Sodium Chloride']};
Object.assign(ING,{
p1:['Aqua','Glycerin','Cocamidopropyl Betaine','Panthenol','Citric Acid','Phenoxyethanol'],
p3:['Aqua','Glycerin','Caprylic/Capric Triglyceride','Cetearyl Alcohol','Niacinamide','Panthenol','Parfum','Phenoxyethanol'],
p6:['Aqua','Sodium Laureth Sulfate','Cocamidopropyl Betaine','Glycerin','Parfum','Citric Acid','Sodium Chloride'],
p8:['Aqua','Cetearyl Alcohol','Glycerin','Panthenol','Parfum','Phenoxyethanol'],
p10:['Aqua','Glycolic Acid','Glycerin','Sodium Hydroxide','Panthenol','Phenoxyethanol'],
p11:['Aqua','Salicylic Acid','Glycerin','Propanediol','Allantoin','Phenoxyethanol'],
p12:['Squalane','Retinol','Tocopherol','Caprylic/Capric Triglyceride','Parfum'],
p13:['Aqua','Glycerin','Cetearyl Alcohol','Silica','Sodium Chloride','Phenoxyethanol'],
p14:['Aqua','Kaolin','Glycolic Acid','Glycerin','Allantoin','Disodium EDTA','Phenoxyethanol']});
Object.assign(ING,{p17:['Aqua','Benzoyl Peroxide','Glycerin','Carbomer','Sodium Hydroxide'],p16:['Aqua','Aloe Barbadensis Leaf Juice','Xanthan Gum','Sodium Cocoyl Glutamate','Ethylhexylglycerin','Bisabolol']});
const COVMIN=0.5; /* حد التعرّف على المكوّنات */
const PSRCL={obf:'Open Beauty Facts (قاعدة مفتوحة)',cat:'كتالوج المنتجات',pack:'صورة العبوة',user:'مساهمة مستخدم',man:'إدخال يدوي'};
const PSRC={p3:'pack',p16:'pack',p6:'user',p13:'user'};
const INGDB={
'aqua':{ar:'ماء',fn:['مذيب'],d:'المذيب الأساسي في أغلب المنتجات. القوائم مرتبة من الأعلى نسبة إلى الأقل، لذلك يأتي غالبًا أولًا.'},
'glycerin':{ar:'غليسرين',fn:['مرطّب'],d:'يجذب الماء إلى البشرة والشعر، فيُضاف لترطيب المنتج وتحسين ملمسه.',t:'يُستخدم عادةً في منتجات الصباح والمساء.'},
'panthenol':{ar:'بانثينول',fn:['مكيّف للبشرة','مكيّف للشعر'],d:'يُضاف عادةً لتحسين ملمس البشرة والشعر وترطيبهما.'},
'niacinamide':{ar:'نياسيناميد',fn:['مكيّف للبشرة'],d:'شكل من فيتامين B3 يُضاف إلى منتجات العناية بالبشرة. أثره يختلف باختلاف التركيز، ولا نحسب تركيزه هنا.'},
'salicylic acid':{ar:'حمض الساليسيليك',fn:['مقشّر (BHA)'],d:'حمض يذوب في الدهون ويُستخدم في منتجات التقشير. تتفاوت حساسية الناس تجاه المقشّرات.',t:'اتبعي عدد المرات المكتوب على العبوة. نفحصه ضمن روتينك مع بقية المقشّرات.'},
'glycolic acid':{ar:'حمض الجليكوليك',fn:['مقشّر (AHA)'],d:'حمض يذوب في الماء ويُستخدم لتقشير سطح البشرة. تتفاوت حساسية الناس تجاه المقشّرات.',t:'اتبعي تعليمات العبوة. نفحصه ضمن روتينك مع بقية المقشّرات.'},
'retinol':{ar:'ريتينول',fn:['ريتينويد'],d:'مشتق من فيتامين A يُستخدم في منتجات العناية. طريقة البدء به تختلف من منتج إلى آخر.',t:'اتبعي تعليمات العبوة. إن كان لديك استفسار طبي فاسألي مختصًا.'},
'phenoxyethanol':{ar:'فينوكسي إيثانول',fn:['مادة حافظة'],d:'يحمي المنتج من نمو الميكروبات. شائع في المنتجات المائية.'},
'parfum':{ar:'عطر',fn:['عطر'],d:'تركيبة عطرية قد تضم عدة مواد، وغالبًا لا تُفصَّل مكوّناتها في القائمة. قد لا تناسب بعض الناس.'},
'citric acid':{ar:'حمض الستريك',fn:['ضابط حموضة'],d:'يضبط حموضة المنتج لتبقى في المدى المقصود.'},
'sodium laureth sulfate':{ar:'لوريث كبريتات الصوديوم',fn:['منظّف','مُرغٍ'],d:'منظّف يصنع الرغوة في الشامبو والغسول. يختلف تحمّله من شخص لآخر.'},
'cocamidopropyl betaine':{ar:'كوكاميدوبروبيل بيتين',fn:['منظّف مساعد'],d:'يُستخدم مع منظّفات أخرى لتكوين الرغوة وتحسين الملمس.'},
'squalane':{ar:'سكوالان',fn:['مطرّي'],d:'زيت خفيف يُستخدم لتنعيم البشرة والشعر.'},
'tocopherol':{ar:'توكوفيرول (فيتامين E)',fn:['مضاد أكسدة'],d:'يحمي مكوّنات المنتج من التأكسد.'},
'allantoin':{ar:'ألانتوين',fn:['مكيّف للبشرة'],d:'يُضاف لتحسين ملمس البشرة.'},
'sodium hyaluronate':{ar:'هيالورونات الصوديوم',fn:['مرطّب'],d:'ملح حمض الهيالورونيك. يجذب الماء ويُستخدم لترطيب المنتج.'},
'disodium edta':{ar:'إديتا ثنائي الصوديوم',fn:['مخلّب'],d:'يثبّت المنتج حتى لا تتأثر تركيبته بالمعادن الموجودة في الماء.'},
'sodium chloride':{ar:'كلوريد الصوديوم (ملح)',fn:['مُغلِّظ'],d:'يُضاف لتغليظ قوام بعض الشامبوهات والغسولات.'},
'cetearyl alcohol':{ar:'سيتيل ستيريل ألكوهول',fn:['مطرّي','مُغلِّظ'],d:'كحول دهني يُستخدم لقوام الكريمات. يختلف عن الكحول المجفِّف.'},
'caprylic/capric triglyceride':{ar:'ثلاثي غليسريد الكابريليك/الكابريك',fn:['مطرّي'],d:'زيت خفيف مشتق غالبًا من النخيل أو جوز الهند، يُستخدم لتنعيم الملمس.'},
'propanediol':{ar:'بروبانديول',fn:['مذيب','مرطّب'],d:'مذيب يساعد على توزيع المكوّنات ويضيف ترطيبًا.'},
'benzoyl peroxide':{ar:'بنزويل بيروكسيد',fn:['مكوّن فعّال'],d:'يُستخدم في منتجات العناية بالبشرة المعرّضة للحبوب. تتفاوت حساسية الناس تجاهه.',t:'اتبعي تعليمات العبوة. نفحصه مع الريتينويد والمقشّرات في روتينك.'},
'carbomer':{ar:'كاربومر',fn:['مُغلِّظ'],d:'يُستخدم لتكوين قوام الجل.'},
'sodium hydroxide':{ar:'هيدروكسيد الصوديوم',fn:['ضابط حموضة'],d:'يُضاف بكميات صغيرة لضبط حموضة المنتج، وليس لاستخدامه مباشرة.'}};
const AVSUG=[
{id:'g:parfum',l:'العطر',en:'Parfum',k:['parfum','fragrance','limonene','linalool']},
{id:'g:sulf',l:'السلفات',en:'Sulfates',k:['sodium laureth sulfate','sodium lauryl sulfate']},
{id:'i:phenoxyethanol',l:'فينوكسي إيثانول',en:'Phenoxyethanol',k:['phenoxyethanol']},
{id:'i:salicylic acid',l:'حمض الساليسيليك',en:'Salicylic Acid',k:['salicylic acid']},
{id:'i:glycolic acid',l:'حمض الجليكوليك',en:'Glycolic Acid',k:['glycolic acid']},
{id:'i:retinol',l:'ريتينول',en:'Retinol',k:['retinol']}];
const AVWHY={sens:'تجنّبته من قبل',pref:'تفضيل شخصي',adv:'نصحني مختص بتجنّبه'};
const avSeed=(P)=>String(P.av||'').split(',').filter(Boolean).map(x=>{const [id,w]=x.split('~');const s=AVSUG.find(y=>y.id===id);return s?{id:s.id,l:s.l,en:s.en,k:s.k,why:AVWHY[w]?w:'pref'}:{id:'c:'+id,l:id.replace(/^[ic]:/,''),en:'',k:[idn(id.replace(/^[ic]:/,''))],why:AVWHY[w]?w:'pref'};});
const avHits=(names,av)=>{const out=[];(av||[]).forEach(x=>{const m=(names||[]).filter(n=>x.k.some(k=>idn(n).includes(k)));if(m.length)out.push({av:x,names:m});});return out;};
const BCD={'6281001000012':{p:'p1'},'6281001000029':{p:'p10'},'6281001000036':{p:'p6'},'6281001000043':{p:'p12',multi:[{l:'إصدار B',d:'السوق السعودي'},{l:'إصدار A',d:'سوق آخر'}]}};
const BCSAMPLE=[['6281001000029','باركود معروف'],['6281001000043','أكثر من إصدار'],['6281001000999','باركود غير معروف']];
const ALTMAP={p1:['p2'],p2:['p1'],p6:['p7'],p7:['p6'],p10:['p11','p14'],p11:['p10','p13'],p13:['p11'],p14:['p10'],p3:[],p5:[],p12:[],p8:[],p9:[],p4:[],p15:['p13'],p17:[]};
const shSeed=(P)=>({per:['am','pm'].includes(P.shp)?P.shp:'all',prod:P.shpr!=='0',days:P.shd!=='0',notes:P.shn==='1',fmt:['img','pdf','link'].includes(P.shf)?P.shf:'img'});
const validBc=(v)=>/^\d{8}$|^\d{13}$/.test(String(v||''));
const ACTS={aha:'AHA',bha:'BHA',ret:'ريتينول',phys:'تقشير حبيبي'};
const TYL={'واقي':'واقي شمس','مقشر':'مقشّر','جديد':'غسول'};
const STEPM={'غسول':'غسول لطيف','واقي':'واقي شمس في النهار','بلسم':'بلسم على الأطراف'};
const KWIC={'غسول':'#i-wash','شامبو':'#i-wash','كريم':'#i-jar','مقشر':'#i-jar','بلسم':'#i-pump','لوشن':'#i-pump','واقي':'#i-sun','تونر':'#i-drop','سيروم':'#i-serum','ماسك':'#i-mask'}; const kwIc=(k)=>KWIC[k]||'#i-product';
const nTxt=(n,one,two,few,many)=>n===1?one:n===2?two:n>=3&&n<=10?n+' '+few:n+' '+many;
/* KHZ-UX-21 تنبيه التعارض عند الإضافة — قاعدتان فقط، مسار الوجه. الصياغات مؤقتة حتى مراجعة المختص */
const CXK={ret:['retinol','retinal','retinaldehyde','retinyl','adapalene','tretinoin','tazarotene','trifarotene'],bpo:['benzoyl peroxide'],exf:['glycolic acid','lactic acid','mandelic acid','salicylic acid']};
const CXR={R01:{t:'ريتينويد مع بنزويل بيروكسيد',b:'المصادر مختلفة، والنتيجة تعتمد على تركيبة كل منتج.',src:'يُعتمد بعد مراجعة المختص',lv:'mix'},R02:{t:'مقشّر مع ريتينويد أو بنزويل بيروكسيد',b:'وجودهما في الروتين نفسه قد يزيد التهيّج.',src:'الأكاديمية الأمريكية للأمراض الجلدية (AAD)',lv:'pre'}};
const CXLV={doc:['موثّق','#4F6B2E','#E5ECD8'],mix:['مع اختلاف بين المصادر','#8A5A12','#F3E3CF'],pre:['احترازي','#5E4A85','#E3DCF0']};
const cxCls=(list)=>{if(!list||!list.length)return null;const o={ret:[],bpo:[],exf:[]};list.forEach(n=>{const k=idn(n);Object.keys(CXK).forEach(c=>{if(CXK[c].some(x=>k.includes(x)))o[c].push(n);});});return o;};
const cxOf=(c,item)=>{const pid=item.key.slice(2),pr=PRODUCTS.find(x=>x.id===pid);if(!pr||pr.s!=='face'||pr.tpl||pr.unv)return null;
const mine=cxCls(ING[pid]);
const others=c.routine.filter(r=>r.sec==='face'&&!r.paused&&r.key!==item.key&&r.kind!=='rx').map(r=>{const id=r.kind==='product'&&r.key.startsWith('p:')?r.key.slice(2):(r.prod||null);if(!id&&!r.manual)return null;const list=r.manual?(r.inci?r.list:null):(ING[id]||null);return {key:r.key,n:r.manual?r.title:((PRODUCTS.find(x=>x.id===id)||{}).n||r.title),cl:cxCls(list)};}).filter(Boolean);
if(!mine)return {st:'nodata',n:pr.n};
const g={};const add=(r,o,ing)=>{(g[r]=g[r]||[]).push({key:o.key,n:o.n,ing});};
others.filter(o=>o.cl).forEach(o=>{const x=o.cl;
if(mine.ret.length&&x.bpo.length)add('R01',o,[...mine.ret,...x.bpo]);else if(mine.bpo.length&&x.ret.length)add('R01',o,[...mine.bpo,...x.ret]);
if((mine.ret.length||mine.bpo.length)&&x.exf.length)add('R02',o,[...mine.ret,...mine.bpo,...x.exf]);else if(mine.exf.length&&(x.ret.length||x.bpo.length))add('R02',o,[...mine.exf,...x.ret,...x.bpo]);});
const groups=['R01','R02'].filter(r=>g[r]).map(r=>({r,partners:g[r]}));
if(groups.length)return {st:'conf',n:pr.n,groups};
return {st:'none',n:pr.n,nChk:others.filter(o=>o.cl).length,nAll:others.length};};
const COMP={full:{l:'قائمة المكوّنات مكتملة',bg:'#E0E1D2',icon:'#i-check',ing:'متوفرة'},part:{l:'قائمة المكوّنات ناقصة',bg:'#E4D8DF',icon:'#i-info',ing:'ناقصة'},min:{l:'لا توجد قائمة مكوّنات',bg:'#E4D8DF',icon:'#i-info',ing:'غير متوفرة في السجل'}};
const RSEED=[{key:'s:fclean',kind:'step',title:'غسول لطيف',sec:'face',prod:'p1'},{key:'s:fsun',kind:'step',title:'واقي شمس في النهار',sec:'face'},{key:'p:p3',kind:'product',title:'كريم مرطّب للوجه',sec:'face'},{key:'s:hcond',kind:'step',title:'بلسم على الأطراف',sec:'hair'}];
const mk=(id,sec,kind,o)=>({key:(kind==='product'?'p:':'s:')+id,kind,title:(kind==='product'?PRODUCTS.find(x=>x.id===id).n:o.t),sec,...(o&&o.prod?{prod:o.prod}:{})});
const RSEEDS={
hairall:[{key:'s:hwash',kind:'step',title:'غسل بتكرار يناسب فروة الرأس',sec:'hair'},{key:'s:hscalp',kind:'step',title:'شامبو لطيف يركّز على فروة الرأس',sec:'hair'},{key:'s:hcond',kind:'step',title:'بلسم على الأطراف',sec:'hair'},{key:'s:hheat',kind:'step',title:'خفّفي الحرارة واستخدمي واقيًا قبلها',sec:'hair'}],
plan:[{key:'s:fclean',kind:'step',title:'غسول لطيف',sec:'face',prod:'p1',per:'both',days:[0,1,2,3,4,5,6]},{key:'s:fsun',kind:'step',title:'واقي شمس في النهار',sec:'face',per:'am',days:[0,1,2,3,4,5,6]},{key:'p:p3',kind:'product',title:'كريم مرطّب للوجه',sec:'face',per:'pm',days:[0,1,2,3,4,5,6]},{key:'m:2',kind:'product',manual:true,inci:true,list:['Aqua','Glycerin','Salicylic Acid','Panthenol'],per:'pm',days:[1,4],title:'سيرم تقشير',sec:'face'},{key:'s:fpatch',kind:'step',title:'جرّبي أي منتج جديد على مساحة صغيرة أولًا',sec:'face'}],
manual:[{key:'m:1',kind:'product',manual:true,inci:false,title:'كريم مرطّب',sec:'face'},{key:'m:2',kind:'product',manual:true,inci:true,list:['Aqua','Glycerin','Salicylic Acid','Panthenol'],per:'pm',title:'سيرم تقشير',sec:'face'}],
some:RSEED,
mix:[mk('p10','face','product'),mk('p11','face','product'),mk('p12','face','product'),mk('fclean','face','step',{t:'غسول لطيف',prod:'p1'})],
sync:[mk('p10','face','product'),mk('p14','face','product'),mk('fsun','face','step',{t:'واقي شمس في النهار'})],
dup:[mk('fmoistL','face','step',{t:'مرطّب خفيف',prod:'p3'}),mk('p3','face','product'),mk('fsun','face','step',{t:'واقي شمس في النهار'})],
clean:[mk('p1','face','product'),mk('p3','face','product'),mk('fsun','face','step',{t:'واقي شمس في النهار'})],
rx:[mk('p10','face','product'),{key:'rx:face',kind:'rx',title:'علاج وصفه الطبيب',sec:'face'},mk('p6','hair','product'),mk('p15','face','product')],
over:[mk('p11','face','product'),mk('fsun','face','step',{t:'واقي شمس في النهار'})]
};
RSEEDS.cxdemo=[...RSEEDS.plan,{key:'p:p12',kind:'product',title:'سيروم ريتينول',sec:'face'}];

RSEEDS.plan.forEach(r=>{if(r.key==='s:fclean')r.logs=true;});
RSEEDS.mixd=[{...mk('p10','face','product'),per:'pm',days:[1,3,5]},{...mk('p11','face','product'),per:'pm',days:[3,5]},{...mk('p12','face','product'),per:'am',days:[0,1,2,3,4,5,6]},{...mk('fclean','face','step',{t:'غسول لطيف',prod:'p1'}),per:'both',days:[0,1,2,3,4,5,6]}];
RSEEDS.syncd=[{...mk('p10','face','product'),per:'pm',days:[1,3]},{...mk('p14','face','product'),per:'pm',days:[3,5]},{...mk('fsun','face','step',{t:'واقي شمس في النهار'}),per:'am',days:[0,1,2,3,4,5,6]}];
RSEEDS.syncn=[{...mk('p10','face','product'),per:'pm',days:[1]},{...mk('p14','face','product'),per:'pm',days:[3]}];
RSEEDS.plan2=[...RSEEDS.plan,{key:'m:5',kind:'product',manual:true,inci:false,per:'any',days:[0,3],title:'ماسك الوجه',sec:'face'},{key:'rx:face',kind:'rx',title:'علاج وصفه الطبيب',sec:'face',per:'pm',days:[1,3,5]},{key:'p:p10',kind:'product',title:PRODUCTS.find(x=>x.id==='p10').n,sec:'face',per:'am',days:[0,1,2,3,4,5,6],paused:true}];
RSEEDS.strk=[{key:'s:fclean',kind:'step',title:'غسول لطيف',sec:'face',prod:'p1',per:'both',days:[0,1,2,3,4,5,6]},{key:'s:fsun',kind:'step',title:'واقي شمس في النهار',sec:'face',per:'am',days:[0,1,2,3,4,5,6]},{key:'s:hscalp',kind:'step',title:'تدليك فروة الرأس',sec:'hair',per:'sh',days:[1,3,5]},{key:'s:hcond',kind:'step',title:'بلسم على الأطراف',sec:'hair',per:'ash',days:[1,3,5]},{key:'s:blot',kind:'step',title:'لوشن للجسم',sec:'body',per:'ash',days:[0,1,2,3,4,5,6]}];
RSEEDS.long=[...RSEEDS.plan2,{key:'m:7',kind:'product',manual:true,inci:true,list:['Aqua','Glycerin','Salicylic Acid','Panthenol'],per:'both',days:[0,1,2,3,4,5,6],title:'كريم مرطّب مضاد للشيخوخة بعامل حماية من الشمس للبشرة الحساسة',sec:'face'},{key:'m:8',kind:'product',manual:true,inci:false,per:'pm',days:[2],title:'La-Roche-Posay-Effaclar-Duo-Plus-M-Anti-Imperfections-Care',sec:'face'},{key:'m:9',kind:'product',manual:true,inci:false,per:'am',days:[1,3,5],title:'ك',sec:'face'}];
const todayISO=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const addD=(iso,n)=>{const d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const dowOf=(iso)=>new Date(iso+'T12:00:00').getDay();
const wkIdx=(iso)=>Math.floor((new Date(iso+'T12:00:00').getTime()-new Date('2024-01-07T12:00:00').getTime())/604800000);
const MONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const ADV=new Set(['fpatch','fslow','hnew','hheat','bpatch','bremoval']);
const isAdv=(r)=>!!r&&r.kind==='step'&&ADV.has(r.key.slice(2));
const PN={am:'صباحًا',sh:'عند الاستحمام',ash:'بعد الاستحمام',pm:'مساءً',wk:'أسبوعية',any:'في أي وقت'};
const POR=['am','sh','ash','pm','wk','any'];
const planAt=(r,ph,iso)=>{const h=(ph||{})[r.key];if(!h)return r;let e=null;for(const x of h){if(x.from<=iso)e=x;}if(!e||e.gone)return null;return {...r,per:e.per,days:e.days,paused:e.paused,rec:e.rec};};
const dueOn=(r,iso)=>{if(!r||isAdv(r)||r.paused)return [];if(!r.per)return ['any'];const days=r.days||[];if(!days.includes(dowOf(iso)))return [];const rc=r.rec;if(rc&&rc.every>1){const k=wkIdx(iso)-wkIdx(rc.start||'2024-01-07');if(((k%rc.every)+rc.every)%rc.every!==0)return [];}return r.per==='both'?['am','pm']:[r.per];};
const wkDoses=(r)=>Math.ceil((r.days||[]).length*(r.per==='both'?2:1)/((r.rec&&r.rec.every)||1));
const phSet=(ph,r,nx,T)=>{const h=ph[r.key]||[{from:'0000-00-00',per:r.per,days:r.days,paused:r.paused,rec:r.rec}];const e={from:T,per:nx.per,days:nx.days,paused:nx.paused,rec:nx.rec};const last=h[h.length-1];return {...ph,[r.key]:last.from===T?[...h.slice(0,-1),e]:[...h,e]};};
const phGone=(ph,r,T)=>{const h=ph[r.key]||[{from:'0000-00-00',per:r.per,days:r.days,paused:r.paused,rec:r.rec}];const last=h[h.length-1];const e={from:T,gone:true};return {...ph,[r.key]:last.from===T?[...h.slice(0,-1),e]:[...h,e]};};
const phAdd=(ph,r,T)=>phSet(ph,{...r,per:null,days:null,paused:false,rec:null},r,T);
const phSeed=(P)=>{if(P.lg!=='gone')return {};const T=P.today||todayISO();return {'p:p3':[{from:'0000-00-00',per:'am',days:[0,1,2,3,4,5,6]},{from:addD(T,-3),per:'pm',days:[0,1,2,3,4,5,6]}]};};
const stkLogs=(P)=>{const T=P.today||todayISO(),rt=RSEEDS[P.rt]||[],out=[];(P.sk||'').split('|').filter(Boolean).forEach(seg=>{const [sec,h,ms,tm]=seg.split(':'),hist=Number(h||0),miss=(ms||'').split(',').filter(Boolean).map(Number);for(let i=-hist;i<=0;i++){if(i<0&&miss.includes(i))continue;if(i===0&&(!tm||tm==='none'))continue;const d=addD(T,i);let due=[];rt.filter(r=>r.sec===sec).forEach(r=>dueOn(planAt(r,{},d),d).forEach(per=>due.push({r,per})));if(i===0&&tm==='part')due=due.slice(0,Math.floor(due.length/2));due.forEach(x=>out.push({d,k:x.r.key,p:x.per,t:x.r.title}));}});return out;};
const logSeed=(P)=>{if(P.lg==='stk')return stkLogs(P);if(P.lg==='long'){const T=P.today||todayISO(),ph=phSeed(P),rt=RSEEDS[P.rt]||[],N=Number(P.ln||60),out=[];for(let i=-N;i<=0;i++){const d=addD(T,i);rt.forEach((r,ri)=>{dueOn(planAt(r,ph,d),d).forEach(per=>{const h=(Math.abs(i)*7+ri*13+(per==='pm'?5:0)+dowOf(d)*3)%10,keep=(dowOf(d)===5?h<4:h<8)&&!(per==='pm'&&h%3===0);if(i===0?(ri<2&&keep):keep)out.push({d,k:r.key,p:per,t:r.title});});});}return out;}if(!P.lg||P.lg==='none')return [];const T=P.today||todayISO();const ph=phSeed(P);const rt=RSEEDS[P.rt]||[];const out=[];let n=0;for(let i=-6;i<=0;i++){const d=addD(T,i);rt.forEach(r=>{dueOn(planAt(r,ph,d),d).forEach(per=>{n++;if(i<0){if(n%4!==0)out.push({d,k:r.key,p:per,t:r.title});}else if(P.lg==='all'||out.filter(x=>x.d===T).length<2)out.push({d,k:r.key,p:per,t:r.title});});});}if(P.lg==='gone'){out.push({d:addD(T,-5),k:'m:9',p:'pm',t:'سيرم قديم'},{d:addD(T,-3),k:'m:9',p:'pm',t:'سيرم قديم'});}return out;};
const libRec=(it)=>({key:it.key,kind:'product',title:it.title,sec:it.sec,st:it.st||'have',...(it.manual?{manual:true,inci:it.inci,list:it.list,cat:it.cat}:{})});
const vzSeed=(P)=>{const z=P.vz||'';if(!z)return {};const T=P.today||todayISO();const pr=(id)=>PRODUCTS.find(x=>x.id===id);const sh=(sid,id,prio,qty,price,picked)=>{const q=pr(id);return {id:sid,key:'p:'+id,title:q.n,sec:q.s,qty,prio,price,picked:!!picked};};const SHOP=[sh('s1','p3','now',1,null,0),sh('s2','p5','now',2,89,1),sh('s3','p6','soon',1,null,0),sh('s4','p8','later',1,35,1)];const pk=(id,key,state,o)=>({id,key,state,size:'',openedOn:'',exp:'',pao:0,left:'full',...o});const PK=[pk('k1','p:p1','open',{size:'200 مل',openedOn:addD(T,-40),pao:12,left:'half'}),pk('k2','p:p1','sealed',{size:'200 مل',exp:addD(T,200)}),pk('k3','p:p1','open',{openedOn:addD(T,-3),pao:6,left:'full',exp:addD(T,18)})];const PK6=[pk('k4','p:p6','open',{openedOn:addD(T,-70),pao:12,left:'q'}),pk('k5','p:p10','sealed',{exp:addD(T,25)}),pk('k6','p:p10','unknown',{})];const BUYS=[{id:'b1',date:addD(T,-6),store:'صيدلية النهدي',src:'buy',lines:[{key:'p:p1',title:pr('p1').n,sec:'face',qty:1,price:39},{key:'p:p6',title:pr('p6').n,sec:'hair',qty:2,price:null}],total:39,unk:1},{id:'b2',date:addD(T,-20),store:'',src:'gift',lines:[{key:'p:p3',title:pr('p3').n,sec:'face',qty:1,price:null}],total:0,unk:0},{id:'b3',date:addD(T,-41),store:'أونلاين',src:'buy',lines:[{key:'p:p5',title:pr('p5').n,sec:'face',qty:1,price:89},{key:'p:p8',title:pr('p8').n,sec:'hair',qty:1,price:35}],total:124,unk:0}];const bd=(src,on,store)=>({date:T,store:store||'',src,from:'vshop',lines:SHOP.filter(s=>s.picked).map(s=>({sid:s.id,key:s.key,title:s.title,sec:s.sec,max:s.qty,qty:s.qty,price:src==='buy'&&typeof s.price==='number'?s.price:null,on}))});const LT='كريم مرطّب مكثّف للبشرة شديدة الجفاف والحساسية مع مستخلص الصبار وحمض الهيالورونيك 250 مل';const SHW=[{id:'w1',key:'p:p3',title:LT,sec:'face',qty:9,prio:'now',price:1234.5,picked:true},{id:'w2',key:'p:p6',title:'شامبو لفروة الرأس الدهنية والحساسة بخلاصة الشاي الأخضر والنعناع 500 مل',sec:'hair',qty:3,prio:'now',price:null,picked:false},{id:'w3',key:'p:p4',title:'زبدة للجسم بعد الاستحمام بالشيا والفانيلا',sec:'body',qty:2,prio:'soon',price:149.99,picked:false},{id:'w4',key:'p:p5',title:LT.slice(0,40),sec:'face',qty:1,prio:'later',price:null,picked:false},{id:'w5',key:'p:p8',title:'بلسم',sec:'hair',qty:1,prio:'later',price:7,picked:true}];const PKW=[];['open','sealed','sealed','open','unknown','done','dropped','open','sealed'].forEach((st,i)=>PKW.push(pk('w'+i,'p:p1',st,{size:i%2?'':'200 مل',openedOn:st==='open'?addD(T,-30*(i+1)):'',pao:st==='open'?12:0,left:st==='open'?['half','q','low'][i%3]:'full',exp:st==='sealed'?addD(T,i*40-60):''})));const BYW=[0,1,2,3,4,5].map(i=>({id:'h'+i,date:addD(T,-i*17-2),store:i%2?'':'صيدلية النهدي فرع شارع التحلية الرئيسي',src:i===3?'gift':'buy',lines:[{key:'p:p3',title:LT,sec:'face',qty:3,price:i===3?null:1234.5},{key:'p:p6',title:'شامبو لطيف يومي',sec:'hair',qty:1,price:null}],total:i===3?0:3703.5,unk:i===3?0:1}));const M={shopu:{shop:SHOP.map(s=>({...s,price:null,picked:false}))},shopw:{shop:SHW},packsx:{packs:[pk('x1','p:p1','open',{openedOn:addD(T,-400),pao:12,left:'q'}),pk('x2','p:p1','dropped',{}),pk('x3','p:p1','done',{}),pk('x4','p:p1','sealed',{exp:addD(T,-9)})],mk:'p:p1'},packsw:{packs:PKW,mk:'p:p1'},histw:{buys:BYW},shop:{shop:SHOP.map(s=>({...s,picked:false}))},shopp:{shop:SHOP},shopf:{shop:SHOP,shf:'soon'},shopn:{shop:SHOP,shf:'later'},trip:{shop:SHOP},tripd:{shop:SHOP.map(s=>({...s,picked:true}))},buy:{shop:SHOP,bd:bd('buy',true,'صيدلية النهدي')},buye:{shop:SHOP,bd:bd('buy',false,''),berr:'أدرجي منتجًا واحدًا على الأقل.'},buyg:{shop:SHOP,bd:bd('gift',true,'')},hist:{buys:BUYS},histd:{buys:BUYS,hdel:'b1'},packs:{packs:PK,mk:'p:p1'},packsn:{packs:[],mk:'p:p1'},shelf:{packs:[...PK,...PK6]}};return M[z]||{};};
const libSeed=(P)=>{const a=(RSEEDS[P.rt]||[]).filter(r=>r.kind==='product').map(libRec);const ex=P.lib==='1'?['p1','p6','p10'].filter(id=>!a.some(r=>r.key==='p:'+id)).map(id=>{const q=PRODUCTS.find(x=>x.id===id);return {key:'p:'+id,kind:'product',title:q.n,sec:q.s,st:'have'};}):[];const out=[...a,...ex];(P.lstat||'').split(',').filter(Boolean).forEach(x=>{const [id,st]=x.split(':'),q=PRODUCTS.find(y=>y.id===id);if(!q||!['have','bad'].includes(st))return;const k='p:'+id,e=out.find(r=>r.key===k);if(e)e.st=st;else out.push({key:k,kind:'product',title:q.n,sec:q.s,st});});(P.lod||'').split(',').filter(Boolean).forEach(x=>{const [id,d]=x.split(':'),e=out.find(r=>r.key==='p:'+id);if(e&&/^\d{4}-\d{2}-\d{2}$/.test(d||''))e.od=d;});return out;};
const TYPES={face:['غسول','مزيل مكياج','ماء ميسيلار','تونر','إيسنس','سيروم','علاج موضعي','مقشّر','ماسك','مرطّب','واقي شمس','كريم عين','مرطّب شفاه'],hair:['شامبو','شامبو علاجي','مقشّر فروة الرأس','علاج فروة الرأس','بلسم','ماسك شعر','كريم يُترك على الشعر','زيت شعر','سيرم شعر','واقي حرارة','كريم تصفيف','جل تصفيف','موس','مثبّت شعر'],body:['غسول جسم','مقشّر جسم','مرطّب جسم','زبدة جسم','زيت جسم','واقي شمس للجسم','مزيل عرق','مضاد تعرق','كريم يدين','كريم قدمين','منتج إزالة شعر','منتج بعد إزالة الشعر']};
const TIMES={face:[['am','صباحًا'],['pm','مساءً'],['both','صباحًا ومساءً'],['wk','أسبوعيًا'],['any','في أي وقت']],hair:[['sh','عند الاستحمام'],['ash','بعد الاستحمام'],['pm','مساءً'],['wk','أسبوعيًا'],['any','في أي وقت']],body:[['am','صباحًا'],['sh','عند الاستحمام'],['ash','بعد الاستحمام'],['pm','مساءً'],['wk','أسبوعيًا'],['any','في أي وقت']]};
const IDICT={'salicylic acid':['حمض الساليسيليك','BHA · مقشّر'],'glycolic acid':['حمض الجليكوليك','AHA · مقشّر'],'lactic acid':['حمض اللاكتيك','AHA · مقشّر'],'mandelic acid':['حمض الماندليك','AHA · مقشّر'],'gluconolactone':['غلوكونولاكتون','PHA · مقشّر'],'retinol':['ريتينول','ريتينويد'],'retinal':['ريتينال','ريتينويد'],'adapalene':['أدابالين','ريتينويد'],'benzoyl peroxide':['بيروكسيد البنزويل','علاجي']};
const IDK={'AHA':'aha','BHA':'bha','ريتينويد':'ret'};
const idn=(x)=>String(x||'').toLowerCase().replace(/\([^)]*\)/g,' ').replace(/[\d.]+\s*%/g,' ').replace(/\s+/g,' ').trim();

const RLV={'parfum':[2,'عطر','قد يهيّج البشرة الحساسة، ونادرًا ما تُذكر مكوّناته بالتفصيل.'],'fragrance':[2,'عطر','قد يهيّج البشرة الحساسة، ونادرًا ما تُذكر مكوّناته بالتفصيل.'],'sodium laureth sulfate':[1,'لوريث كبريتات الصوديوم','منظّف قوي قد يجفّف البشرة أو فروة الرأس عند بعض الناس.'],'sodium lauryl sulfate':[1,'لوريل كبريتات الصوديوم','منظّف قوي قد يجفّف البشرة عند بعض الناس.'],'cocamidopropyl betaine':[1,'كوكاميدوبروبيل بيتين','منظّف لطيف عمومًا، وقد يتحسس منه قلة من الناس.']};
const RPRO={'glycerin':'فيه مرطّب (غليسرين)','sodium hyaluronate':'فيه مرطّب (هيالورونات الصوديوم)','panthenol':'فيه بانثينول لترطيب وملمس أنعم','niacinamide':'فيه نياسيناميد','squalane':'فيه زيت سكوالان الخفيف','tocopherol':'فيه مضاد أكسدة (فيتامين E)','allantoin':'فيه ألانتوين لملمس أنعم'};
const RACT={aha:['حمض الجليكوليك (AHA)','مقشّر فعّال: ابدئي بالتدريج واتبعي تعليمات العبوة.'],bha:['حمض الساليسيليك (BHA)','مقشّر فعّال: ابدئي بالتدريج واتبعي تعليمات العبوة.'],ret:['ريتينول','مكوّن فعّال: ابدئي بمرات قليلة في الأسبوع ومساءً.'],phys:['حبيبات مقشّرة','تقشير بالفرك: بلطف ومو كل يوم.']};
const RBAND=[[75,'ممتاز','#4F6B2E','#E5ECD8'],[50,'جيد','#5E4A85','#E3DCF0'],[25,'مقبول','#8A5A12','#F3E3CF'],[0,'ضعيف','#963E55','#F2DCE2']];
const rateOf=(pr)=>{const il=(ING[pr.id]||[]);if(!pr||pr.tpl||pr.unv||!il.length)return {ok:false,score:-1};const ks=il.map(idn);let sc=100,l2=0;const cons=[],pros=[];ks.forEach((k,i)=>{const r=RLV[k];if(r){sc-=r[0]===2?20:8;if(r[0]===2)l2++;cons.push({n:r[1],d:r[2],lv:r[0]});}else if(RPRO[k]&&!pros.includes(RPRO[k]))pros.push(RPRO[k]);});if(l2)sc=Math.min(sc,74);sc=Math.max(0,sc);if(!ks.some(k=>RLV[k]&&RLV[k][1]==='عطر'))pros.unshift('بدون عطر');if(['غسول','شامبو'].includes(pr.kw)&&!ks.some(k=>k.includes('sulfate')))pros.push('بدون كبريتات');const acts=((PX[pr.id]||{}).act||[]).map(a=>RACT[a]).filter(Boolean);const b=l2?['','مكوّنات تحتاج انتباهًا أعلى','#963E55','#F2DCE2']:cons.length?['','مكوّنات تحتاج انتباهًا خفيفًا','#8A5A12','#F3E3CF']:['','ما لقينا مكوّنات تحتاج انتباه','#4F6B2E','#E5ECD8'];const lbl=cons.length?(cons.length===1?'مكوّن واحد يحتاج انتباه':cons.length===2?'مكوّنان يحتاجان انتباه':cons.length+' مكوّنات تحتاج انتباه'):'لا مكوّنات تحتاج انتباه';return {ok:true,score:-(l2*100+cons.length),lbl,band:b[1],fg:b[2],bg:b[3],pros,cons,acts,hasFr:ks.includes('parfum')||ks.includes('fragrance'),data:pr.c==='full'?'قائمة المكوّنات مكتملة':'قائمة المكوّنات ناقصة: قد نكون فوّتنا مكوّنًا'};};
const nz=(x)=>String(x||'').toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim();
const stem=(w)=>{let r=w;if(r.length>4&&r.startsWith('ال'))r=r.slice(2);if(r.length>4&&r.endsWith('ات'))r=r.slice(0,-2);return r;};
const AP0={n:'',s:'face',c:null,p:null,w:null,i:'',none:false,b:'',ph:false,mk:null,ct:false,dd:false};
const DAYN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const DAYS=['ح','ن','ث','ر','خ','ج','س'];
const perName=(sec,k)=>{if(k==='both')return 'صباحًا ومساءً';const t=(TIMES[sec]||[]).find(x=>x[0]===k);return t?t[1]:'';};
const daysLbl=(d)=>{const a=(d||[]).slice().sort();if(a.length===7)return 'كل يوم';if(a.length>3)return a.length+' أيام';return a.map(i=>DAYN[i]).join(' و');};
const perLbl=(r)=>{const t=r.manual&&r.per?(TIMES[r.sec]||[]).find(x=>x[0]===r.per):null;return t?' · '+t[1]:'';};
const APS={empty:AP0,filled:{n:'غسول لطيف',s:'face',c:'غسول',p:'both',w:'rinse',i:'',none:false},inci:{n:'سيروم تقشير',s:'face',c:'مقشّر',p:'pm',w:'stay',i:'Aqua, Glycerin, Salicylic Acid, Niacinamide, Lactic Acid, Panthenol, Parfum',none:false},worst:{n:'غسول وجه لطيف بالألوفيرا والخيار للبشرة المختلطة والحساسة بدون عطر',s:'face',c:'مقشّر',p:'both',w:'stay',i:'Aqua, Glycerin, Salicylic Acid, Polyglyceryl-4 Caprate/Hydroxyethylcellulose Crosspolymer Blend, Lactic Acid, Sodium Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Caprylic/Capric Triglyceride, Butyrospermum Parkii (Shea) Butter Unsaponifiables, Phenoxyethanol, Ethylhexylglycerin, Parfum, Limonene, Linalool, Citric Acid',none:false},
none:{n:'كريم مرطّب',s:'face',c:'مرطّب',p:'both',w:'stay',i:'',none:true},
hair:{n:'شامبو لطيف',s:'hair',c:'شامبو',p:'sh',w:'rinse',i:'',none:false},
body:{n:'مرطّب للجسم',s:'body',c:'مرطّب جسم',p:'ash',w:'stay',i:'',none:false}};
APS.scan={...AP0,n:'غسول لطيف',s:'face',c:'غسول',p:'both',w:'rinse',b:'6281001000999',mk:'sa'};
APS.dup={...AP0,n:'غسول وجه لطيف',s:'face',c:'غسول',p:'both',w:'rinse'};
APS.ct={...APS.inci,ct:true};
const SKL=[['pores','المسام','#9B9370','M6 1a5 5 0 1 0 .001 0z','فتحات صغيرة ظاهرة على سطح الجلد'],['spots','البقع','#A17C62','M6 .5L11.5 6 6 11.5.5 6z','مناطق أغمق من لون الجلد حولها'],['red','الاحمرار','#C78C94','M1.5 1.5h9v9h-9z','مناطق أحمر من لون الجلد حولها'],['tex','الملمس','#8D87AA','M6 1L11 10.5H1z','عدم انتظام في سطح الجلد'],['lines','الخطوط الدقيقة','#869A92','M4.5 1h3v3.5H11v3H7.5V11h-3V7.5H1v-3h3.5z','خطوط رفيعة ظاهرة في الصورة'],['shine','اللمعان','#C5AC72','M6 1a5 5 0 1 0 .001 0zM6 3.5a2.5 2.5 0 1 1-.001 0z','مناطق تعكس الضوء أكثر']];
const PZ={fh:[54,23],ey:[35,45.5],ck:[68,57],ns:[53,52],ch:[53,68]};const PZL={fh:['r',16],ey:['l',33],ck:['r',52],ns:['l',56],ch:['l',79]}; const SKZ=[['fh','الجبهة','left:20%;top:5%;width:60%;height:17%'],['ey','محيط العين','left:9%;top:29%;width:82%;height:12%'],['ck','الخدّان','left:7%;top:47%;width:86%;height:22%;justify-items:start;padding-inline-start:14px'],['ns','الأنف','left:38%;top:38%;width:24%;height:27%;align-items:start;padding-top:6px'],['ch','الذقن','left:30%;top:77%;width:40%;height:15%']];
const JTAGS=[['prod','منتج جديد'],['rout','تغيير في روتيني'],['sleep','نوم أو توتر'],['weather','طقس أو سفر'],['none','لا شيء تغيّر']];
const JAREAS=[['face','الوجه','#i-face'],['hair','الشعر وفروة الرأس','#i-hair'],['body','الجسم','#i-body']];
const SKPREP=[['light','خلّي الضوء قدّامك','قفي مقابل نافذة أو ضوء ثابت، مو وراك.','#i-sun'],['clean','وجه بدون مكياج ثقيل','المكياج يخفي تفاصيل بشرتك.','#i-face'],['hair','الشعر بعيد عن وجهك','اجمعيه أو ثبّتيه للخلف.','#i-hair'],['glass','شيلي النظارة','عشان يبان محيط العين كامل.','#i-glasses']];
// بيانات توضيحية لصورة المودل: توزيع معقول لكل طبقة على المناطق (الجبهة، محيط العين، الخدّان، الأنف، الذقن) مع اختلاف بسيط بين تحليل وآخر
const SKBASE=[[4,1,6,8,3],[3,2,5,1,2],[1,2,6,4,2],[5,1,4,3,5],[4,7,1,0,1],[6,1,3,8,4]];
const skCnt=(seed,li,zi)=>Math.max(0,Math.min(9,((SKBASE[li]||[])[zi]||0)+((seed*7+li*3+zi*5)%3)-1));

// منتجات الكتالوج الحي (Supabase): تُسجَّل هنا لتعمل معها الشاشات نفسها.
export function registerCatalogProduct(rec) {
  if (!rec?.p) return;
  const product = rec.p.catalogDomain ? rec.p : { ...rec.p, s: 'unspecified' };
  const index = PRODUCTS.findIndex(item => item.id === product.id);
  if (index === -1) PRODUCTS.push(product);
  else PRODUCTS[index] = { ...PRODUCTS[index], ...product, b: product.b || PRODUCTS[index].b, typeLabel: product.typeLabel || PRODUCTS[index].typeLabel, areaLabel: product.areaLabel || PRODUCTS[index].areaLabel };
  if (rec.ings?.length) ING[product.id] = rec.ings;
  PSRC[product.id] = product.srcName === 'Open Beauty Facts' ? 'obf' : 'cat';
  if (rec.barcode && !BCD[rec.barcode]) BCD[rec.barcode] = { p: product.id };
}
export class KhuzamaLogic extends React.Component {
cur(){const P=this.props,S=this.state||{}; const QB=(()=>{try{return new URLSearchParams(window.location.search).get('skb')||null;}catch(e){return null;}})();
const obv=S.ob??(P.ob!==undefined?P.ob!=='0':(!!P.start||!!QB));
return {
ob:obv,
screen:S.screen??(QB?'skb':P.start)??(obv?'today':'splash'),
skb:S.skb??QB,skbh:S.skbh??[],
secs:S.secs??(P.secs||'face').split(',').filter(x=>ORDER.includes(x)),
gateOk:S.gateOk??(P.gate==='1'),
qi:S.qi??Number(P.qi||0),
answers:S.answers??(SEEDS[P.seed]||{}),
editing:S.editing??false,
rsec:S.rsec??(P.rsec||null),
rload:S.rload??(P.hold==='load'),
today:S.today??(P.today||todayISO()),logs:S.logs??logSeed(P),ph:S.ph??phSeed(P),lib:S.lib??libSeed(P),stkoff:S.stkoff??(P.stkoff==='1'),ad:S.ad??(P.ad==='1'),ld:S.ld??(P.ld||null),
rerr:S.rerr??(P.hold==='err'),
step:S.step??(P.st||null),
routine:S.routine??(RSEEDS[P.rt]||[]),
rtab:S.rtab??(P.rtab||'face'),
q:S.q??(P.query||''),
qs:S.qs??(P.searched||''),
ss:S.ss??(P.ss||'idle'),
catIds:S.catIds??[],catRequest:S.catRequest??0,

pid:S.pid??(P.pid||null),
toast:S.toast??(P.tpin==='dup'?{msg:'في روتينك منتج بهذا الاسم من قبل',keep:true}:P.tpin==='add'?{msg:'أُضيف إلى روتيني'}:P.tpin==='remove'?{msg:'أُزيل من روتيني',undo:()=>{}}:null),
clr:S.clr??(P.clr==='1'),qerr:S.qerr??(P.ss==='empty'),rc:S.rc??(P.rc?P.rc.split('|'):[]),fc:S.fc??(P.fc==='1'),ia:S.ia??(P.ia==='1'),pf:S.pf??(P.pf||'all'),ptab:S.ptab??(P.ptab||'find'),faceOnly:S.faceOnly??false,rth:S.rth??false,demo:S.demo??[],ip:S.ip??(Number(P.ip)||0),lastTog:S.lastTog??'',lsf:S.lsf??(P.lsf||'all'),lsk:S.lsk??(P.lsk||null),lbc:S.lbc!==undefined?S.lbc:(P.lbc?(()=>{const q=PRODUCTS.find(x=>'p:'+x.id===P.lbc);return q?{key:P.lbc,kind:'product',title:q.n,sec:q.s}:null;})():null),
acct:S.acct??(P.acct==='in'?'in':'guest'),rs:S.rs??false,wd:S.wd!==undefined?S.wd:(P.wd!==undefined&&P.wd!==''?Number(P.wd):null),nr:S.nr||(P.nr?String(P.nr).split(','):[]),nso:S.nso||(P.nso?String(P.nso).split(','):[]),trg:S.trg||P.trg||'w',hd:S.hd||P.hd||null,sx:S.sx||(P.sx?String(P.sx).split(','):[]),msd:S.msd||P.msd||null,cp:S.cp!==undefined?S.cp:(P.cp!==undefined&&P.cp!==''?Number(P.cp):null),cps:S.cps||(P.cps?String(P.cps).split(',').map(Number):[]),pvh:S.pvh!==undefined?S.pvh:(PVH[P.pvh]||null),nud:S.nud!==undefined?S.nud:(P.nud!=='0'),srf:S.srf??(P.srf==='none'?'none':'all'),srb:S.srb??(P.srb||'method'),lgx:S.lgx??(P.lgx==='terms'?'terms':'priv'),lgb:S.lgb??(P.lgb||'method'),fbk:S.fbk??(P.fbk||''),fbm:S.fbm??(P.fbm||''),fbd:S.fbd??(P.fbd!=='0'),fbs:S.fbs??(P.fbs||'idle'),aph:S.aph??(P.aph||''),acode:S.acode??(P.acode||''),aerr:S.aerr!==undefined?S.aerr:(P.aerr||null),aage:S.aage??(P.aage==='1'),acons:S.acons??(P.acons==='1'),aflow:S.aflow??(P.aflow||'in'),asy:S.asy??(P.asy||'ok'),aso:S.aso??(P.aso==='1'),adel:S.adel??(P.adel==='1'),adw:S.adw??(P.adw==='1'),amo:S.amo??(P.amo||'both'),acd:S.acd!==undefined?S.acd:(P.acd!==undefined?Number(P.acd):45),rss:S.rss??(['ready','bad','done'].includes(P.rss)?P.rss:'idle'),rsb:S.rsb??(P.rsb||'account'),inst:S.inst??(P.inst==='1'),
addedN:S.addedN??4,addedA:S.addedA??0,x:S.x??{},v:S.v??vzSeed(P),
tsp:S.tsp??(P.tsp||'rep'),jn:S.jn??[],jp:S.jp??[],sk:S.sk??(P.skd==='1'?[{id:'rd',d:P.today||todayISO(),seed:5}]:[]),skl:S.skl??['pores','spots','red'],skid:S.skid??(P.skd==='1'?'rd':null),skz:S.skz??null,skf:S.skf??null,skt:S.skt??null,jed:S.jed??null,jpv:S.jpv??null,jdel:S.jdel??false,skdel:S.skdel??false,skpr:S.skpr??[],skcam:S.skcam??'ask',skpg:S.skpg??0,skex:S.skex??null,
age:S.age!==undefined?S.age:(P.age||null),rx:S.rx!==undefined?S.rx:(P.rx||null),rxs:S.rxs??(P.rxs?P.rxs.split(','):[]),ack:S.ack??[],fqm:S.fqm??(P.fqm?Object.fromEntries(P.fqm.split(',').map(x=>{const [k,v]=x.split(':');return [k,v==='u'?'u':Number(v)];})):{}),stale:S.stale??(P.stale==='1'),rk:S.rk??(P.rk||null),stopWhy:S.stopWhy??(P.sw||null),pdd:S.pdd!==undefined?S.pdd:!!P.pdd,gl:S.gl!==undefined?S.gl:!!P.gl,dl:S.dl!==undefined?S.dl:(P.dl==='brief'?'brief':'full'),pv:S.pv!==undefined?S.pv:(PVS[P.pvs]||null),pm:S.pm!==undefined?S.pm:(P.pm==='safe'?'safe':'full'),off:S.off!==undefined?S.off:(P.off==='1'),cfm:S.cfm!==undefined?S.cfm:(P.cfm==='1'?{key:'p:p11',kind:'product',title:'مقشر وجه بحمض الساليسيليك',sec:'face'}:null),
ap:S.ap??(APS[P.ap]||AP0),
ig:S.ig??(P.ig||null),igs:S.igs??(P.igs||'ok'),igb:S.igb??(P.igb||'product'),
av:S.av??avSeed(P),avq:S.avq??(P.avq||''),avw:S.avw??(P.avw||'pref'),avb:S.avb??(P.avb||'account'),ave:S.ave??(P.ave||''),
sn:S.sn??(P.sn||'idle'),bcv:S.bcv??(P.bcv||''),bce:S.bce??'',scb:S.scb??(P.scb||'products'),bcver:S.bcver!==undefined?S.bcver:(P.bcver||null),
alf:S.alf??(P.alf||'all'),als:S.als??(P.als||'ok'),cmp:S.cmp!==undefined?S.cmp:(P.cmp||null),alb:S.alb??(P.alb||'product'),asrc:S.asrc!==undefined?S.asrc:(P.asrc||null),
shr:S.shr??shSeed(P),shs:S.shs??(P.shs||'idle'),shb:S.shb??(P.shb||'routine'),
hv:S.hv??(P.hv?P.hv.split(',').filter(Boolean):[]),hp:S.hp??(P.hp==='1'),hst:S.hst??(P.hst||'q'),hsb:S.hsb??(P.hsb||'products'),
cx:S.cx??(P.cxd==='1'?{item:{key:'p:p12',kind:'product',title:'سيروم ريتينول',sec:'face'},groups:[{r:'R02',partners:[{key:'m:2',n:'سيرم تقشير',ing:['Retinol','Salicylic Acid']}]}]}:null),cxk:S.cxk??(P.cxd==='2'?[{a:'p:p12',b:'m:2',r:'R02'}]:[]),cxn:S.cxn??null,cxo:S.cxo??(P.cxd==='2'?'p:p12':''),
ck:S.ck!==undefined?S.ck:(P.ck?(()=>{const q=PRODUCTS.find(x=>x.id===P.ck);return q?{item:{key:'p:'+q.id,kind:'product',title:q.n,sec:q.s},pre:P.ckp==='1'}:null;})():null),
sc:S.sc!==undefined?S.sc:(P.sc||null),ifm:S.ifm??(P.ifm||'has'),ifk:S.ifk??(P.ifk?P.ifk.split(',').filter(Boolean):[]),ifo:S.ifo??(P.ifo==='1'),rpo:S.rpo??(P.rpo==='1'),rpk:S.rpk??(P.rpk||null),rps:S.rps??(P.rps||'idle'),rpt:S.rpt??'',pfrom:S.pfrom!==undefined?S.pfrom:(P.pfrom||null),
rv:S.rv??(P.rv==='week'?'week':'list'),ed:S.ed!==undefined?S.ed:(P.ed||null),ro:S.ro??(P.ro==='1'),
pick:S.pick!==undefined?S.pick:(P.pk?(()=>{const st=STEPS.find(x=>x.id===P.pk),kw=STEPKW[P.pk]||['',''];return {key:'s:'+P.pk,kw:kw[0],n:kw[1],title:st?st.t:''};})():null)
};}
path(secs,a){return QS.filter(q=>!q.x&&secs.includes(q.s)&&(!q.w||q.w(a))).sort((x,y)=>ORDER.indexOf(x.s)-ORDER.indexOf(y.s));}
ans(id,v,a){const q=QS.find(x=>x.id===id);if(!q)return '';const lab=(x)=>{const o=q.o.find(y=>y[0]===x);return o?o[1]:'';};
if(Array.isArray(v))return v.map(x=>x==='o'?(a&&a[id+'o']?'أخرى: '+a[id+'o']:'أخرى'):lab(x)).filter(Boolean).join('، ');
return lab(v);}
check(c){
const rt=c.routine.filter(i=>!i.paused),ack=c.ack||[],fqm=c.fqm||{};
const refs=[];rt.forEach(it=>{const id=it.kind==='product'?it.key.slice(2):it.prod;if(id&&PRODUCTS.find(x=>x.id===id))refs.push(id);});
const uniq=[...new Set(refs)];
const rxSecs=new Set(rt.filter(i=>i.kind==='rx').map(i=>i.sec));
const all=uniq.map(id=>PRODUCTS.find(x=>x.id===id));
const ex=[],ok=[];
rt.filter(i=>i.manual&&!i.inci).forEach(i=>ex.push({n:i.title,why:'ما فيه قائمة مكوّنات لهذا المنتج'}));
all.forEach(pr=>{if(rxSecs.has(pr.s))ex.push({n:pr.n,why:'القسم موقوف بسبب علاج موصوف'});else if(pr.c!=='full')ex.push({n:pr.n,why:pr.c==='min'?'ما فيه قائمة مكوّنات في السجل':'قائمة المكوّنات أو طريقة الاستخدام ناقصة'});else ok.push(pr);});
rt.filter(i=>i.manual&&i.inci&&i.list&&i.list.length).forEach(i=>{const pr={id:i.key,n:i.title,s:i.sec,c:'full',kw:'',alt:[],manual:true};const act=[],nm={};i.list.forEach(x=>{const d=IDICT[idn(x)];if(!d)return;const k=IDK[d[1].split(' · ')[0]];if(k&&!act.includes(k)){act.push(k);nm[k]=x;}});PX[i.key]={act,nm,max:99,lab:''};if(rxSecs.has(pr.s))ex.push({n:pr.n,why:'القسم موقوف بسبب علاج موصوف'});else ok.push(pr);});
const al=[];const A=(pr)=>(PX[pr.id]||{act:[]}).act;
const itemsOf=(pr)=>rt.filter(i=>(i.kind==='product'?i.key:i.prod)===(pr.manual?pr.id:i.kind==='product'?'p:'+pr.id:pr.id));
const ovOf=(prs)=>{const its=[];prs.forEach(pr=>itemsOf(pr).forEach(i=>{if(!its.includes(i))its.push(i);}));if(its.length<2)return '';if(its.some(i=>!i.per||!(i.days||[]).length))return 'لم تحدّدي أيامًا لبعض هذي المنتجات، فلا نستطيع عرض الأيام المشتركة.';const inter=its.map(i=>i.days).reduce((a,b)=>a.filter(x=>b.includes(x)));return inter.length?'أيام يجتمع فيها في جدولك: '+daysLbl(inter):'لا أيام مشتركة بينها في جدولك الحالي.';};
refs.filter((id,i)=>refs.indexOf(id)!==i).filter((id,i,arr)=>arr.indexOf(id)===i).forEach(id=>{const pr=PRODUCTS.find(x=>x.id===id);al.push({id:'dup:'+id,lv:2,tag:'تكرار',t:'المنتج نفسه مضاف مرتين',b:'«'+pr.n+'» ظهر في روتينك أكثر من مرة: مرة منتجًا ومرة لخطوة. هل هما المنتج نفسه؟',prods:[pr.n],todo:['إن كان المنتج نفسه فسنحسبه مرة واحدة','وإن كانا عبوتين مختلفتين فاتركي الاثنين'],acts:[{l:'نعم، منتج واحد',k:'ack',m:'سنحسبه مرة واحدة'},{l:'لا، منتجان مختلفان',k:'ack'}]});});
['aha','bha','ret'].forEach(k=>{const ps=ok.filter(pr=>A(pr).includes(k));if(ps.length<2)return;const names=[...new Set(ps.map(pr=>PX[pr.id].nm[k]))];al.push({id:'same:'+k,lv:2,tag:'تكرار مادة',t:k==='ret'?'ريتينول في أكثر من منتج':'مادة تقشير متكررة: '+ACT[k].l,b:(ps.some(pr=>pr.manual)?'حسب السجل وما أدخلتِه، ':'حسب السجل، ')+'يحتوي كل من هذي المنتجات على «'+ACT[k].l+'». تكرار الاستخدام ضمن الروتين كاملًا قد يزيد احتمال التهيّج والجفاف. هذا تنبيه للمراجعة، وليس حكمًا بأن الجمع بين المنتجين غير مناسب دائمًا.',syn:names.length>1?'اعتبرنا «'+names.join('» و«')+'» مادة واحدة.':'',ov:ovOf(ps),prods:ps.map(pr=>pr.n),todo:['راجعي ملصق كل منتج وعدد مرات استخدامه','فكّري في منتج واحد بهذي المادة في كل مرة','اسألي الصيدلي إن لم تكوني متأكدة'],acts:[{l:'فهمت',k:'ack'},{l:names.length>1?'هذا غير صحيح':'تجاهلي هذا التنبيه',k:'ack',m:'تجاهلنا هذا التنبيه'}]});});
const E=ok.filter(pr=>A(pr).some(k=>k!=='ret'));
const eCls=new Set(E.flatMap(pr=>A(pr).filter(k=>k!=='ret')));
if(eCls.size>=2)al.push({id:'multi',lv:2,tag:'تراكم تهيّج',t:'أكثر من نوع تقشير في روتينك',b:'طرق التقشير تتجمّع. وجود أكثر من نوع قد يسبب جفافًا وتهيّجًا، وقد تزيد بعض المواد حساسية الجلد أثناء التقشير. هذا لا يعني أن الجمع غير مناسب دائمًا.',ov:ovOf(E),prods:E.map(pr=>pr.n),todo:['راجعي كم مرة تستخدمين كل منتج في الأسبوع','لا تضيفي نوعًا جديدًا قبل أن تعتادي على ما تستخدمينه'],acts:[{l:'فهمت',k:'ack'}]});
const R=ok.filter(pr=>A(pr).includes('ret'));
if(R.length&&E.length)al.push({id:'retex',lv:2,tag:'تراكم تهيّج',t:'مقشّر مع ريتينول',b:'الجمع بينهما في اليوم نفسه أو في أيام متقاربة قد يزيد التهيّج عند بعض الناس. الحكم يعتمد على المادة والتركيز وطريقة الاستخدام، ولا نصنّفه تعارضًا قطعيًا.',ov:ovOf([...R,...E]),prods:[...R,...E].map(pr=>pr.n),todo:['اتبعي تعليمات كل عبوة','اسألي الصيدلي أو المختص قبل الجمع بينهما'],acts:[{l:'فهمت',k:'ack'}]});
if(R.length)al.push({id:'retpreg',lv:2,tag:'مراجعة مختص',t:'ريتينويد موضعي في روتينك',b:'في حال الحمل أو التخطيط له، لا تُستخدم الريتينويدات الموضعية قبل سؤال الطبيب. لا نجمع هذي المعلومة منك، لذلك نذكّر بها هنا.',prods:R.map(pr=>pr.n),todo:['اسألي الطبيب إن كان هذا ينطبق عليك'],acts:[{l:'فهمت',k:'ack'}]});
const AH=ok.filter(pr=>A(pr).includes('aha'));
if(AH.length){const sun=rt.some(i=>i.key==='s:fsun'||i.key==='s:bsun')||all.some(pr=>pr.kw==='واقي')||rt.some(i=>i.manual&&i.cat==='واقي شمس');al.push({id:'ahasun',lv:3,tag:'تعليمات الاستخدام',t:'أحماض ألفا والشمس',b:'قد تزيد هذي الأحماض حساسية البشرة للشمس، وقد يستمر الأثر بعد إيقافها. اتبعي تعليمات ملصق المنتج. '+(sun?'واقي الشمس موجود في روتينك.':'لا نرى واقي شمس في روتينك.'),src:true,prods:AH.map(pr=>pr.n),todo:[],acts:[{l:'فهمت',k:'ack'}]});}
ok.forEach(pr=>{const x=PX[pr.id],n=fqm[pr.id];if(!x)return;if(typeof n==='number'&&n>x.max)al.push({id:'over:'+pr.id,lv:2,tag:'تعليمات الاستخدام',t:'أكثر مما توصي به العبوة',b:'سجّلتِ '+(n>=4?'4 مرات أو أكثر':n+' مرات')+' في الأسبوع ل«'+pr.n+'». تعليمات العبوة في السجل: '+x.lab+'.',prods:[pr.n],todo:['التزمي بما هو مكتوب على عبوتك'],acts:[{l:'فهمت',k:'ack'}]});if(n==='u')al.push({id:'fqu:'+pr.id,lv:3,tag:'تعليمات الاستخدام',t:'لن نخمّن عدد مرات الاستخدام',b:'لم تحدّدي كم مرة تستخدمين «'+pr.n+'». لا نضع جدولًا إن لم تتوفر تعليمات موثوقة، فاقرئي ما هو مكتوب على العبوة.',prods:[pr.n],todo:[],acts:[{l:'فهمت',k:'ack'}]});});
rt.filter(i=>i.kind==='rx').forEach(i=>al.push({id:'rx:'+i.sec,lv:1,tag:'مراجعة مختص',t:'علاج وصفه الطبيب في قسم «'+SEC[i.sec].label+'»',b:'أوقفنا الفحص وبناء الروتين لهذا القسم. لا نقترح تغيير العلاج أو إيقافه أو تعديل جرعته.',prods:[],todo:['اسألي الطبيب أو الصيدلي قبل إضافة أي منتج جديد'],acts:[{l:'فهمت',k:'ack'}]}));
if(c.stale)al.push({id:'stale',lv:3,tag:'بيانات المنتج',t:'تغيّرت بيانات منتج بعد آخر فحص',b:'هذي النتيجة تخص إصدارًا أقدم من سجل «'+(ok[0]?ok[0].n:'المنتج')+'». أعيدي الفحص لنراجع الإصدار الجديد.',prods:[],todo:[],acts:[{l:'أعيدي الفحص',k:'stale'}]});
const CATS={rx:'يحتاج مراجعة مختص',retpreg:'يحتاج مراجعة مختص',dup:'ملاحظة تستدعي الانتباه',ahasun:'معلومات',stale:'ملاحظة تستدعي الانتباه',retex:'تداخل أيام الاستخدام',multi:'تكرار مكونات فعالة',same:'تكرار مكونات فعالة',over:'تجاوز محتمل لتعليمات العبوة',fqu:'معلومات'};
const CORD=['يحتاج مراجعة مختص','ملاحظة تستدعي الانتباه','تداخل أيام الاستخدام','تكرار مكونات فعالة','تجاوز محتمل لتعليمات العبوة','بيانات غير كافية','معلومات'];
const live=al.filter(x=>!ack.includes(x.id)).map(x=>({...x,cat:CATS[x.id.split(':')[0]]||'ملاحظة تستدعي الانتباه'})).sort((x,y)=>CORD.indexOf(x.cat)-CORD.indexOf(y.cat)||x.lv-y.lv);
return {alerts:live,exc:ex,nOk:ok.length,nRef:uniq.length+rt.filter(i=>i.manual).length,nAck:al.length-live.length};}
resFor(sec,a){
const flag=(sec==='face'&&a.f2==='o'&&a.f2a==='y')||(sec==='hair'&&a.h1i==='p')||(sec==='body'&&a.b2==='o'&&a.b2a==='y');
const tv=a[{face:'f6',hair:'h6',body:'b6'}[sec]];const n=tv==='5'?3:tv==='15'?5:4;
const pool=STEPS.filter(x=>x.s===sec&&(!x.w||x.w(a))&&(!flag||x.safe));
const must=pool.filter(x=>x.opt),rest=pool.filter(x=>!x.opt).slice(0,Math.max(n-must.length,0));
const steps=pool.filter(x=>must.includes(x)||rest.includes(x)).map(x=>{let u=x.u+(x.rel.some(r=>isU(a[r]))?1:0);if(!x.src)u=Math.max(u,1);u=Math.min(u,2);return {...x,unc:u};});
const ids=this.path([sec],a).map(q=>q.id);
const first=(sec==='hair'&&a.h1i==='p')?'ip':(sec==='hair'&&a.h1i==='m')?'i':a[{face:'f1',hair:'h1',body:'b1'}[sec]];
return {sec,flag,mixed:ids.some(i=>isU(a[i])),steps,summary:SUMM[sec][first]||SUMM[sec].u};
}
toAr(v){return String(v==null?'':v).replace(/[0-9]/g,x=>'٠١٢٣٤٥٦٧٨٩'[x]);}
aNorm(v){return String(v||'').trim().toLowerCase().slice(0,254);}
toast(msg,undo,keep){clearTimeout(this._tt);this.setState({toast:{msg,undo,keep:!!keep}});if(!keep)this._tt=setTimeout(()=>this.setState({toast:null}),undo?8000:5000);}
skRun(){clearTimeout(this._sk);const step=(n)=>{if(this.cur().screen!=='skproc')return;if(n>=3){const c2=this.cur();const r={id:'r'+Date.now(),d:c2.today,seed:((c2.sk.length*4+3)%9)+1};this.setState({sk:[...c2.sk,r],skid:r.id,screen:'skrep',skdel:false});try{window.scrollTo(0,0);}catch(e){}this.toast('اكتمل التحليل. حفظنا الرصد بلا صورة');return;}this.setState({skpg:n+1});this._sk=setTimeout(()=>step(n+1),800);};this._sk=setTimeout(()=>step(0),600);}
xVals(c,H){
const {set,top,segOpts,togLog,tdAll,tdDue,logHas,TD,PN,POR,a,isAdv,isEss,aMaskT}=H;
const dl=(d)=>['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'][new Date(d+'T12:00:00').getDay()]+' '+Number(d.slice(8))+' '+MONTHS[Number(d.slice(5,7))-1];
const addD=(iso,n)=>{const d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const zTot=(r,zi)=>r?SKL.reduce((q,l,li)=>q+(c.skl.includes(l[0])?skCnt(r.seed,li,zi):0),0):0;
const startGuide=()=>{set({screen:'sections',editing:false,answers:{},qi:0,rsec:null,pv:null,pvh:[]});top();};
const skStart=()=>{set({screen:'skb',skb:'consent',skbh:[]});top();};
const skAddNote=()=>{set({screen:'jnote',jed:{id:null,txt:'',tags:[]},jdel:false});top();};
const skToExp=()=>{set({screen:'skexp'});top();};
const cu=()=>this.cur();
const X=c.x||{};
const sx=(o)=>set({x:{...(cu().x||{}),...o}});
const swv=(on)=>({t:on?'#3F2B4E':'#948AA3',k:on?'flex-end':'flex-start'});
const openS=(scr,from,extra)=>()=>{set({screen:scr,x:{...(cu().x||{}),zfrom:from||'account',...(extra||{})}});top();};
const back=()=>{const X0=cu().x||{};const f=X0.zfrom||'account';if(f==='xprof'&&cu().screen==='xedit'){set({screen:'xprof',x:{...X0,zfrom:X0.zup||'account'}});}else set({screen:f});top();};
const R={};
const scr=c.screen; if(scr==='splash'&&!this._spl&&this.props.spl!=='hold'){this._spl=setTimeout(()=>{this._spl=null;if(this.cur().screen==='splash')this.setState({screen:'intro',ip:0});},2600);}
// ---------- display
const tsz=X.tsz||'n',rm=!!X.rm,hc=!!X.hc,hap=X.hap===undefined?true:!!X.hap;
Object.assign(R,{x_zoom:tsz==='l'?'1.12':tsz==='xl'?'1.25':'1',x_rm:rm?'1':'0',x_hc:hc?'1':'0',x_hdr:(this.state&&this.state.hdrHide)?'1':'0',
x_isAcc:scr==='xacc',x_isPref:scr==='xpref',x_isProf:scr==='xprof',x_isEdit:scr==='xedit',x_isBuy:scr==='xbuy',x_isTrv:scr==='xtrv',x_isLite:scr==='xlite',x_isRun:scr==='xrun',x_isStory:scr==='xstory',x_isSkp:scr==='xskp',
x_back:back,
x_accTsz:segOpts([['n','عادي'],['l','كبير'],['xl','أكبر']],tsz,(k)=>sx({tsz:k})),
x_accRm:swv(rm),x_accRmOn:rm,x_accRmTog:()=>sx({rm:!rm}),
x_accHc:swv(hc),x_accHcOn:hc,x_accHcTog:()=>sx({hc:!hc}),
x_accHap:swv(hap),x_accHapOn:hap,x_accHapTog:()=>sx({hap:!hap}),
x_accNotDirty:!(tsz!=='n'||rm||hc||!hap),
x_accReset:()=>{sx({tsz:'n',rm:false,hc:false,hap:true});this.toast('أعدنا العرض إلى الوضع الافتراضي');},
x_openAcc:openS('xacc','account')});
// ---------- care prefs
const PF0={dur:'b',tex:'n',fr:false,stp:'m'};
const pfSaved={...PF0,...(X.pf||{})},pfD=X.pd||pfSaved;
const pfDirty=JSON.stringify(pfD)!==JSON.stringify(pfSaved);
const pfSet=(k,v)=>sx({pd:{...pfD,[k]:v}});
Object.assign(R,{x_pfDur:segOpts([['s','مختصر'],['b','متوازن'],['f','متكامل']],pfD.dur,(k)=>pfSet('dur',k)),
x_pfTex:segOpts([['l','خفيف'],['r','غني'],['n','لا تفضيل']],pfD.tex,(k)=>pfSet('tex',k)),
x_pfStp:segOpts([['f','أقل'],['m','متوسط'],['n','بدون حد']],pfD.stp,(k)=>pfSet('stp',k)),
x_pfFr:swv(pfD.fr),x_pfFrOn:pfD.fr,x_pfFrTog:()=>pfSet('fr',!pfD.fr),
x_pfDirty:pfDirty,x_pfClean:!pfDirty,x_pfAsk:!!X.pask,x_pfNoAsk:!X.pask,
x_pfSave:()=>{sx({pf:pfD,pd:null,pask:false});this.toast('حفظنا تفضيلاتك');},
x_pfReset:()=>sx({pd:{...PF0}}),
x_pfBack:()=>{if(pfDirty){sx({pask:true});}else back();},
x_pfKeep:()=>sx({pask:false}),
x_pfDrop:()=>{sx({pd:null,pask:false});back();},
x_openPref:openS('xpref','account',{pd:null,pask:false})});
// ---------- care profile
const secInfo=['face','hair','body'].map(k=>{const qs=this.path([k],a),done=qs.filter(q=>{const v=a[q.id];return v!==undefined&&v!==''&&!(Array.isArray(v)&&!v.length);}),unsure=done.filter(q=>{const v=a[q.id];return v==='u'||(Array.isArray(v)&&v.includes('u'));});
const st=done.length===0?'none':(done.length<qs.length||unsure.length>0)?'rev':'ok';return {k,qs,done,st};});
const stMeta={ok:{t:'مكتمل',icon:'#i-check',bg:'#E0E1D2'},rev:{t:'يحتاج مراجعة',icon:'#i-alert',bg:'#F3E3CF'},none:{t:'لم يُسجَّل بعد',icon:'#i-clock',bg:'#F0EEF3'}};
const prAny=secInfo.some(x=>x.st!=='none'),prOk=secInfo.filter(x=>x.st==='ok').length;
const prSel=X.zps&&secInfo.find(x=>x.k===X.zps)||null;
const prRows=secInfo.map(x=>({label:SEC[x.k].label,icon:SEC[x.k].icon,tint:SEC[x.k].tint,st:stMeta[x.st].t,sicon:stMeta[x.st].icon,sbg:stMeta[x.st].bg,cnt:x.done.length+' من '+x.qs.length,aria:SEC[x.k].label+': '+stMeta[x.st].t+'، '+x.done.length+' من '+x.qs.length+' إجابات',open:()=>sx({zps:x.k,zpdel:false})}));
const prDet=prSel?prSel.qs.map(q=>{const v=a[q.id],has=v!==undefined&&v!==''&&!(Array.isArray(v)&&!v.length);return {q:q.k,v:has?this.ans(q.id,v,a):'لم يُسجَّل بعد',has};}):[];
Object.assign(R,{x_prEmpty:!prAny,x_prHas:prAny,x_prRows:prRows,x_prSub:prOk+' من 3 أقسام مكتملة',x_prList:!prSel,x_prDetail:!!prSel,
x_prSecLabel:prSel?SEC[prSel.k].label:'',x_prSecSt:prSel?stMeta[prSel.st].t:'',x_prSecIcon:prSel?stMeta[prSel.st].icon:'',x_prSecBg:prSel?stMeta[prSel.st].bg:'',x_prDet:prDet,
x_prUpd:c.pv&&c.pv.d?'آخر مراجعة للإجابات: '+dl(c.pv.d):'لم تُراجَع الإجابات بعد',
x_prBack:()=>{if(X.zps){sx({zps:null,zpdel:false});top();}else back();},
x_prStart:startGuide,
x_prUpdate:()=>{set({screen:'sections'});top();},
x_prAskDel:()=>sx({zpdel:true}),x_prNoDel:()=>sx({zpdel:false}),x_prDelOn:!!X.zpdel,x_prDelOff:!X.zpdel,
x_prDel:()=>{if(!prSel)return;const ids=prSel.qs.map(q=>q.id);const na={};Object.keys(a).forEach(k=>{if(!ids.some(i=>k===i||k.startsWith(i)))na[k]=a[k];});set({answers:na});sx({zpdel:false,zps:null});this.toast('حذفنا إجابات '+SEC[prSel.k].label);},
x_openProf:openS('xprof','account',{zps:null,zpdel:false})});
// ---------- edit profile
const PR0={name:'',email:''};
const prSaved={...PR0,...(X.pr||{})},prD=X.prd||prSaved;
const prDirty=JSON.stringify(prD)!==JSON.stringify(prSaved);
const mailBad=prD.email.trim()!==''&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(prD.email.trim());
Object.assign(R,{x_edName:prD.name,x_edMail:prD.email,x_edSetName:(e)=>sx({prd:{...prD,name:e.target.value},pfail:false}),x_edSetMail:(e)=>sx({prd:{...prD,email:e.target.value},pfail:false}),
x_edMailBad:mailBad,x_edMailOk:!mailBad,x_edPhone:aMaskT,x_prName:prSaved.name,x_prHasName:prSaved.name.trim()!=='',
x_edDirty:prDirty,x_edSaveOff:!prDirty||mailBad,x_edAsk:!!X.eask,x_edFail:!!X.pfail,
x_edSave:()=>{if(mailBad)return;if(cu().off){sx({pfail:true});return;}sx({pr:{name:prD.name.trim(),email:prD.email.trim()},prd:null,eask:false,pfail:false});back();this.toast('حفظنا التغييرات');},
x_edBack:()=>{if(prDirty){sx({eask:true});}else back();},x_edKeep:()=>sx({eask:false}),x_edDrop:()=>{sx({prd:null,eask:false,pfail:false});back();},
x_openEdit:()=>{const X0=cu().x||{};set({screen:'xedit',x:{...X0,zfrom:'xprof',zup:(X0.zfrom==='xprof'?(X0.zup||'account'):(X0.zfrom||'account')),prd:null,eask:false,pfail:false}});top();}});
// ---------- before buy
const BF=[['m','ترطيب',['مرطب','مرطّب','كريم','لوشن','ترطيب']],['c','تنظيف',['غسول','منظف','شامبو']],['s','واقي شمس',['واقي','شمس']]];
const bq=(X.bq||'').trim(),inf=BF.find(f=>f[2].some(k=>bq.includes(k))),bfk=X.bf||(inf?inf[0]:null),bfd=BF.find(f=>f[0]===bfk)||null;
const bGo=!!X.bgo&&(bq.length>1||!!bfk);
const bHits=bGo?c.lib.filter(r=>(bq.length>1&&r.title.includes(bq))||(bfd&&bfd[2].some(k=>r.title.includes(k)))):[];
const STN={have:'في «منتجاتي» ومتوفر لديك',want:'في «منتجاتي» ضمن ما تريدين شراءه',bad:'في «منتجاتي» ولم يناسبك'};
const bChk=X.bc||[];
Object.assign(R,{x_bQ:X.bq||'',x_bSetQ:(e)=>sx({bq:e.target.value,bgo:false}),x_bCheck:()=>sx({bgo:true}),x_bCheckOff:bq.length<2&&!bfk,
x_bFn:segOpts(BF.map(f=>[f[0],f[1]]),bfk,(k)=>sx({bf:bfk===k?null:k,bgo:false})),
x_bIdle:!bGo,x_bHit:bGo&&bHits.length>0,x_bNone:bGo&&bHits.length===0,
x_bRows:bHits.map(r=>({t:r.title,st:STN[r.st]||'في «منتجاتي»',aria:r.title+': '+(STN[r.st]||'في منتجاتي')})),
x_bAdd:()=>{const t=bq.length>1?bq:(bfd?bfd[1]:'');if(!t)return;sx({bc:[...bChk,{t,f:bfd?bfd[1]:''}],bq:'',bf:null,bgo:false});this.toast('أضفنا «'+t+'» إلى قائمة الفحص');},
x_bAddOff:bq.length<2&&!bfk,
x_bChkHas:bChk.length>0,x_bChkRows:bChk.map((x,i)=>({t:x.t,f:x.f||'بلا وظيفة محددة',aria:'أزيلي من قائمة الفحص: '+x.t,rm:()=>sx({bc:bChk.filter((_,j)=>j!==i)})})),
x_openBuy:openS('xbuy','products',{bgo:false})});
// ---------- travel
const rItems=c.routine.filter(r=>!isAdv(r));
const days=X.td||3,short=days<=3,tAll=!!X.tall;
const tShown=short&&!tAll?rItems.filter(isEss):rItems,pk=X.pk||[];
const tPk=tShown.filter(r=>pk.includes(r.key)).length;
Object.assign(R,{x_tDays:String(days),x_tLbl:days+(days===1?' يوم':days===2?' يومان':days<=10?' أيام':' يومًا'),
x_tMinus:()=>sx({td:Math.max(1,days-1)}),x_tPlus:()=>sx({td:Math.min(30,days+1)}),x_tMinOff:days<=1,x_tMaxOff:days>=30,
x_tKind:short?'رحلة قصيرة: نعرض الأساسيات فقط.':days<=7?'رحلة متوسطة: نعرض روتينك كله.':'رحلة طويلة: انقلي المنتجات إلى عبوات سفر، أو خذي عبوات إضافية.',
x_tShort:short,x_tAllOn:short&&!tAll,x_tAllOff:short&&tAll,x_tShowAll:()=>sx({tall:true}),x_tShowEss:()=>sx({tall:false}),
x_tEmpty:rItems.length===0,x_tHas:rItems.length>0,
x_tRows:tShown.map(r=>{const on=pk.includes(r.key),pr=r.prod&&PRODUCTS.find(z=>z.id===r.prod);return {t:r.title,sub:SEC[r.sec].label+(pr?' · '+pr.n:'')+(r.kind==='rx'?' · علاج موصوف':''),on,bg:on?'#F0EEF3':'#FFFFFF',bc:on?'#3F2B4E':'#B9AEC6',fill:on?'#3F2B4E':'transparent',aria:(on?'جاهز: ':'جهّزي: ')+r.title,tog:()=>sx({pk:on?pk.filter(k=>k!==r.key):[...pk,r.key]})};}),
x_tCount:tPk+' من '+tShown.length+' جاهزة',x_tPct:(tShown.length?Math.round(tPk/tShown.length*100):0)+'%',
x_openTrv:openS('xtrv','routine'),x_openRoutine:()=>{set({screen:'routine'});top();}});
// ---------- lite
const liteOn=X.lite===TD;
const keep=tdAll.filter(x=>isEss(x.r)),later=tdAll.filter(x=>!isEss(x.r));
Object.assign(R,{x_lOn:liteOn,x_lOff:!liteOn,x_lSw:swv(liteOn),x_lTog:()=>{sx({lite:liteOn?null:TD});this.toast(liteOn?'عدنا إلى روتين اليوم كاملًا':'فعّلنا الروتين المخفّف لهذا اليوم');},
x_lKeepRows:keep.map(x=>({t:x.r.title,sub:PN[x.per]+(x.r.kind==='rx'?' · علاج موصوف':'')})),x_lLaterRows:later.map(x=>({t:x.r.title,sub:PN[x.per]})),
x_lKeepN:keep.length,x_lLaterN:later.length,x_lHasLater:later.length>0,x_lNoLater:later.length===0,x_lHasKeep:keep.length>0,x_lNone:tdAll.length===0,
x_lSum:keep.length+' من '+tdAll.length+' خطوات تبقى اليوم',
x_openLite:openS('xlite','today'),x_openLiteA:openS('xlite','routine'),x_lBanner:liteOn,
x_lStop:()=>{sx({lite:null});this.toast('عدنا إلى روتين اليوم كاملًا');}});
// ---------- runner
const rPers=POR.filter(p=>tdDue.some(x=>x.per===p));
const rp=rPers.includes(X.zrp)?X.zrp:(rPers[0]||null);
const rItemsR=rp?tdDue.filter(x=>x.per===rp):[];
const ri=Math.min(Math.max(0,X.zri||0),rItemsR.length);
const rCur=ri<rItemsR.length?rItemsR[ri]:null;
const rDoneN=rItemsR.filter(x=>logHas(TD,x.r.key,x.per)).length;
const stp=rCur?STEPS.find(z=>'s:'+z.id===rCur.r.key):null;
const rPr=rCur&&rCur.r.prod&&PRODUCTS.find(z=>z.id===rCur.r.prod);
Object.assign(R,{x_rNone:rItemsR.length===0,x_rHas:rItemsR.length>0,x_rRun:!!rCur,x_rFin:rItemsR.length>0&&!rCur,
x_rPers:segOpts(rPers.map(p=>[p,PN[p]]),rp,(k)=>sx({zrp:k,zri:0})),x_rMulti:rPers.length>1,
x_rN:rItemsR.length?('الخطوة '+(Math.min(ri+1,rItemsR.length))+' من '+rItemsR.length):'',x_rPct:(rItemsR.length?Math.round(ri/rItemsR.length*100):0)+'%',
x_rTitle:rCur?rCur.r.title:'',x_rSub:rCur?(SEC[rCur.r.sec].label+(rPr?' · '+rPr.n:'')+(rCur.r.kind==='rx'?' · علاج موصوف':'')):'',
x_rWhy:stp?stp.why:'',x_rHasWhy:!!stp,x_rIsRx:!!rCur&&rCur.r.kind==='rx',
x_rDone:()=>{if(!rCur)return;if(!logHas(TD,rCur.r.key,rCur.per))togLog(rCur);sx({zri:ri+1});},
x_rSkip:()=>sx({zri:ri+1}),x_rPrev:()=>sx({zri:Math.max(0,ri-1)}),x_rPrevOff:ri===0,
x_rPause:()=>{set({screen:'today',x:{...cu().x,zri:ri}});top();this.toast('توقفنا عند الخطوة '+(ri+1)+'. ابدئي من جديد وقتما تريدين');},
x_rFinT:'أنهيتِ '+(rp?PN[rp]:'')+': '+rDoneN+' من '+rItemsR.length,
x_rAgain:()=>sx({zri:0}),x_rToday:()=>{set({screen:'today'});top();},
x_openRun:()=>{set({screen:'xrun'});top();},x_hasDue:tdDue.length>0});
// ---------- story
const mk=TD.slice(0,7),mLogs=c.logs.filter(l=>l.d.startsWith(mk));
const mDays=new Set(mLogs.map(l=>l.d)).size,mProd=new Set(mLogs.filter(l=>l.k.startsWith('p:')||l.k.startsWith('m:')).map(l=>l.k)).size;
const mSec=['face','hair','body'].map(k=>({label:SEC[k].label,n:mLogs.filter(l=>{const r=c.routine.find(z=>z.key===l.k);return r&&r.sec===k;}).length,icon:SEC[k].icon,tint:SEC[k].tint})).filter(x=>x.n>0);
const mLbl=MONTHS[Number(mk.slice(5,7))-1]+' '+mk.slice(0,4);
Object.assign(R,{x_sMonth:mLbl,x_sEmpty:mLogs.length===0,x_sHas:mLogs.length>0,x_sHidden:!!X.sth&&mLogs.length>0,x_sShown:!X.sth&&mLogs.length>0,
x_sStats:[['أيام سُجّلت فيها خطوات',String(mDays),'#i-today'],['خطوات سُجّلت',String(mLogs.length),'#i-check'],['منتجات استُخدمت',String(mProd),'#i-product'],['منتجات في «منتجاتي»',String(c.lib.length),'#i-jar']].map(([l,n,ic],i)=>({l,n,ic,bg:['#E3DCF0','#E0E1D2','#E4D8DF','#F3E3CF'][i]})),
x_sSec:mSec,x_sSecHas:mSec.length>0,
x_sHide:()=>sx({sth:true}),x_sShow:()=>sx({sth:false}),x_sToToday:()=>{set({screen:'today'});top();},
x_openStory:openS('xstory','track'),x_sSub:mLogs.length?mDays+' أيام سُجّلت في '+mLbl:'ما فيه خطوات مسجّلة في '+mLbl});
// ---------- skin profile
const sk=c.sk,rep=sk.find(r=>r.id===c.skid)||sk[sk.length-1]||null;
const zRows=rep?SKZ.map(([k,l],zi)=>({l,n:zTot(rep,zi)})).sort((p,q)=>q.n-p.n):[];
const zMax=zRows.length?zRows[0].n:0;
const rem=X.skrem||'n',remDays=rem==='w'?14:rem==='m'?30:0;
Object.assign(R,{x_kEmpty:!rep,x_kHas:!!rep,x_kDate:rep?dl(rep.d):'',
x_kRows:zRows.map((z,i)=>({l:z.l,n:String(z.n),top:z.n>0&&z.n===zMax,pct:(zMax?Math.round(z.n/zMax*100):0)+'%',aria:z.l+': '+z.n+' علامة'})),
x_kRem:segOpts([['n','بدون'],['w','بعد أسبوعين'],['m','بعد شهر']],rem,(k)=>{sx({skrem:k});this.toast(k==='n'?'أوقفنا تذكير إعادة التحليل':'سنذكّرك بإعادة التحليل');}),
x_kRemOn:remDays>0,x_kRemTxt:rep&&remDays?'موعد التذكير: '+dl(addD(rep.d,remDays)):'',
x_kNote:skAddNote,x_kSave:skToExp,x_kStart:skStart,
x_kBack:()=>{set({screen:rep?'skrep':'track',tsp:'skn'});top();},
x_kAllAsk:!!X.skall,x_kAllNo:!X.skall,x_kAsk:()=>sx({skall:true}),x_kKeep:()=>sx({skall:false}),
x_kAllDel:()=>{set({sk:[],skid:null,screen:'track',tsp:'skn'});sx({skall:false,skrem:'n'});top();this.toast('حذفنا كل تحليلات البشرة من هذا الجهاز');},
x_kN:sk.length+(sk.length===1?' تحليل محفوظ':sk.length===2?' تحليلان محفوظان':' تحليلات محفوظة'),
x_openSkp:openS('xskp','skrep'),
x_camPoor:c.skcam==='poor',x_camPoorT:{light:'الإضاءة ضعيفة',face:'الوجه خارج الإطار',blur:'الصورة غير ثابتة'}[X.cqr]||'الصورة غير واضحة',
x_camPoorB:{light:'اتجهي نحو مصدر ضوء ثابت، وتجنّبي الإضاءة من الخلف.',face:'اجعلي وجهك كله داخل الإطار البيضاوي، ثم ثبّتي الجهاز.',blur:'ثبّتي الجهاز وانتظري لحظة قبل الالتقاط.'}[X.cqr]||'أعيدي المحاولة في مكان أوضح.',
x_camAgain:()=>set({skcam:'ready'})});
return R;
}

vKit(c){
const V=c.v||{},T=c.today;
const df=(a,b)=>Math.round((new Date(a+'T12:00:00')-new Date(b+'T12:00:00'))/86400000);
const fmt=(d)=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const addM=(iso,m)=>{const d=new Date(iso+'T12:00:00');const day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+m);const last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();d.setDate(Math.min(day,last));return fmt(d);};
const STATE={sealed:'غير مفتوحة',open:'مفتوحة',unknown:'غير معروفة الحالة',done:'منتهية',dropped:'تخلّصت منها'};
const LEFT={full:'ممتلئة','3q':'ثلاثة أرباع',half:'نصف',q:'ربع',low:'قليل جدًا',done:'انتهت',unknown:'لا أعرف'};
const dTxt=(iso)=>{const p=iso.split('-').map(Number);return p[2]+' '+MONTHS[p[1]-1]+' '+p[0];};
const act=(p)=>p.state==='sealed'||p.state==='open'||p.state==='unknown';
const packsOf=(l)=>{let ps=(V.packs||[]).filter(p=>p.key===l.key);if(!ps.length&&l.od)ps=[{id:'lg:'+l.key,key:l.key,state:'open',openedOn:l.od,left:'unknown',pao:0,exp:'',size:'',legacy:true}];return ps;};
const expOf=(p)=>{if(!act(p))return null;const ds=[];if(p.exp)ds.push({d:p.exp,k:'print'});if(p.state==='open'&&p.openedOn&&p.pao)ds.push({d:addM(p.openedOn,p.pao),k:'pao'});if(!ds.length)return null;ds.sort((a,b)=>a.d<b.d?-1:1);const m=ds[0];return {d:m.d,k:m.k,days:df(m.d,T)};};
const when=(d)=>d===1?'غدًا':d===2?'بعد يومين':'خلال '+d+' يومًا';
const expTxt=(e)=>!e?'':e.days<0?(e.k==='pao'?'مضت مدة ما بعد الفتح':'مضى التاريخ المطبوع على العبوة'):e.days===0?(e.k==='pao'?'تنتهي مدة ما بعد الفتح اليوم':'ينتهي التاريخ المطبوع اليوم'):(e.k==='pao'?'مدة ما بعد الفتح تنتهي ':'التاريخ المطبوع ينتهي ')+(e.days<=60?when(e.days):'في '+dTxt(e.d));
const info=(l)=>{const ps=packsOf(l),a=ps.filter(act);const ex=a.map(expOf).filter(Boolean).sort((x,y)=>x.days-y.days)[0]||null;return {ps,a,nSealed:a.filter(p=>p.state==='sealed').length,nOpen:a.filter(p=>p.state==='open').length,nUnk:a.filter(p=>p.state==='unknown').length,low:a.some(p=>p.state==='open'&&(p.left==='q'||p.left==='low')),ex,soon:!!ex&&ex.days<=30};};
const sumTxt=(i)=>{if(!i.ps.length)return 'لا عبوات مسجّلة';const a=i.a;if(!a.length)return 'لا عبوة حالية';if(a.length===1)return 'عبوة واحدة: '+STATE[a[0].state];const parts=[];if(i.nOpen)parts.push(i.nOpen+' مفتوحة');if(i.nSealed)parts.push(i.nSealed+' غير مفتوحة');if(i.nUnk)parts.push(i.nUnk+' غير معروفة الحالة');return (a.length===2?'عبوتان':a.length+' عبوات')+': '+parts.join('، ');};
return {V,T,df,fmt,addM,STATE,LEFT,dTxt,act,packsOf,expOf,expTxt,info,sumTxt};
}
vSet(o){const c=this.cur();this.setState({v:{...(c.v||{}),...o}});}
vActive(c){const V=c.v||{};return (V.vf&&V.vf!=='all')||!!(V.vq&&V.vq.trim());}
vPass(l,c){const V=c.v||{};const q=(V.vq||'').trim().toLowerCase();if(q&&!String(l.title).toLowerCase().includes(q))return false;const f=V.vf||'all';if(f==='all')return true;const st=l.st||'have';if(st!=='have')return false;const K=this.vKit(c),i=K.info(l);const inR=c.routine.some(r=>r.key===l.key);
 return f==='sealed'?i.nSealed>0:f==='open'?i.nOpen>0:f==='low'?i.low:f==='soon'?(!!i.ex&&i.ex.days<=30):f==='inR'?inR:f==='outR'?!inR:true;}
vSortList(list,c){const V=c.v||{},s=V.vs||'new';if(s==='name')return list.slice().sort((a,b)=>String(a.title).localeCompare(String(b.title),'ar'));if(s==='exp'){const K=this.vKit(c);const d=(l)=>{const i=K.info(l);return i.ex?i.ex.days:1e9;};return list.slice().sort((a,b)=>d(a)-d(b));}return list.slice().reverse();}
vRow(l,c,set,SEC,top){
const K=this.vKit(c);const have=(l.st||'have')==='have';const i=K.info(l);const chips=[];
if(have){if(i.ex&&(i.ex.days<0||i.soon))chips.push(K.expTxt(i.ex));if(i.low)chips.push('قاربت على النفاد');}
const go=(draft,from)=>()=>{set({screen:'vpack',v:{...(this.cur().v||{}),pd:draft,pdo:JSON.stringify(draft),pask:false,pdel:false,perr:'',vfrom:from}});top();};
return {vSec:l.sec,vSecL:SEC[l.sec].label,vHave:have,vSum:have?K.sumTxt(i):'',vChips:chips.map(t=>({t})),vHasChips:chips.length>0,vNoPk:have&&!i.ps.length,vHasPk:have&&i.ps.length>0,
 vManage:()=>{set({screen:'vpacks',v:{...(this.cur().v||{}),mk:l.key,vfrom:{s:'products'}}});top();},
 vAddPk:go({id:null,key:l.key,state:'sealed',size:'',openedOn:'',exp:'',pao:0,left:'full'},{s:'products'})};
}
vVals(c,H){
const {set,top,segOpts,libRows,SEC}=H;
const K=this.vKit(c),V=c.v||{},T=c.today,sv=(o)=>this.vSet(o);
const R={};
const newDraft=(key)=>({id:null,key,state:'sealed',size:'',openedOn:'',exp:'',pao:0,left:'full'});
const goPk=(draft,from)=>()=>{set({screen:'vpack',v:{...(this.cur().v||{}),pd:draft,pdo:JSON.stringify(draft),pask:false,pdel:false,perr:'',vfrom:from}});top();};
const chipOpts=(list,cur,fn)=>list.map(([k,l])=>{const on=cur===k;return {label:l,on,aria:l,bg:on?'#E3DCF0':'#FFFFFF',fg:'#3F2B4E',bd:on?'1px solid #77629A':'1px solid #E2DAEA',pick:()=>fn(k)};});
// ---- shelf toolbar
const have=c.lib.filter(l=>(l.st||'have')==='have');const infos=have.map(l=>({l,i:K.info(l),inR:c.routine.some(r=>r.key===l.key)}));
const vf=V.vf||'all';
const cnt={all:infos.length,sealed:infos.filter(x=>x.i.nSealed>0).length,open:infos.filter(x=>x.i.nOpen>0).length,low:infos.filter(x=>x.i.low).length,soon:infos.filter(x=>x.i.ex&&x.i.ex.days<=30).length,inR:infos.filter(x=>x.inR).length,outR:infos.filter(x=>!x.inR).length};
const fDefs=[['all','كل ما عندي'],['sealed','غير مفتوحة'],['open','مفتوحة'],['low','قاربت على النفاد'],['soon','تنتهي قريبًا'],['inR','في الروتين'],['outR','خارج الروتين']];
const lsfOk=(c.lsf==='all'||c.lsf==='have'||c.lsf===undefined);
Object.assign(R,{
v_fChips:fDefs.map(([k,l])=>{const on=vf===k,n=cnt[k];return {label:l,n,on,aria:l+'، '+n,bg:on?'#E3DCF0':'#FFFFFF',fg:'#3F2B4E',bd:on?'1px solid #77629A':'1px solid #E2DAEA',pick:()=>sv({vf:k})};}),
v_showPk:infos.length>0&&lsfOk,
v_q:V.vq||'',v_setQ:(e)=>sv({vq:e&&e.target?e.target.value:''}),
v_viewOpts:segOpts([['list','قائمة'],['grid','شبكة'],['group','حسب القسم']],V.view||'list',(k)=>sv({view:k})),
v_sortOpts:segOpts([['new','الأحدث'],['name','الاسم'],['exp','الصلاحية']],V.vs||'new',(k)=>sv({vs:k})),
v_isGrid:(V.view||'list')==='grid',v_isLst:(V.view||'list')!=='grid',
v_none:this.vActive(c)&&libRows.length===0&&c.lib.length>0,v_clear:()=>sv({vf:'all',vq:''}),
v_noop:(e)=>{if(e&&e.preventDefault)e.preventDefault();},v_count:libRows.length+' من '+c.lib.length
});
// groups
let groups=[];
if((V.view||'list')==='group'){const m=new Map();libRows.forEach(r=>{if(!m.has(r.vSec))m.set(r.vSec,{label:r.vSecL,rows:[]});m.get(r.vSec).rows.push(r);});groups=[...m.values()].map(g=>({...g,hasLabel:true,n:g.rows.length}));}
else groups=[{label:'',hasLabel:false,n:libRows.length,rows:libRows}];
R.v_groups=groups;
// ---- pack rows
const rowsFor=(key,from)=>{const lrec=c.lib.find(l=>l.key===key)||{key};return K.packsOf(lrec).map(p=>{const e=K.expOf(p);const parts=[];if(p.size)parts.push(p.size);if(p.state==='open'&&p.openedOn)parts.push('فُتحت '+K.dTxt(p.openedOn));if(p.state==='open'||p.state==='unknown')parts.push('المتبقي: '+K.LEFT[p.left||'unknown']);
 const legacy=!!p.legacy;
 return {id:p.id,t:K.STATE[p.state]||'عبوة',sub:parts.join(' · '),hasSub:parts.length>0,expT:e?K.expTxt(e):(K.act(p)?'لا تاريخ انتهاء مسجّل':''),hasExpT:K.act(p),warn:!!e&&e.days<=30,edit:goPk({...p,legacy:undefined},from),aria:'تعديل العبوة: '+(K.STATE[p.state]||''),
  canOpen:p.state==='sealed',openNow:()=>{const cc=this.cur(),V2=cc.v||{},prev=V2.packs||[];this.setState({v:{...V2,packs:prev.map(x=>x.id===p.id?{...x,state:'open',openedOn:cc.today,left:'full'}:x)}});this.toast('سجّلنا فتح العبوة اليوم',()=>{this.setState({v:{...(this.cur().v||{}),packs:prev},toast:null});});}};});};
const pk='p:'+c.pid;
R.v_pkRows=rowsFor(pk,{s:'product',pid:c.pid});R.v_pkNone=R.v_pkRows.length===0;
R.v_pkAdd=goPk(newDraft(pk),{s:'product',pid:c.pid});
const mk=V.mk||null;const mrec=c.lib.find(l=>l.key===mk);
R.v_isPacks=c.screen==='vpacks';R.v_mkTitle=mrec?mrec.title:'';R.v_mkRows=mk?rowsFor(mk,{s:'vpacks'}):[];R.v_mkNone=R.v_mkRows.length===0;R.v_mkAdd=goPk(newDraft(mk||''),{s:'vpacks'});
R.v_mkBack=()=>{set({screen:'products',v:{...(this.cur().v||{}),mk:null}});top();};
// ---- pack edit
R.v_isPack=c.screen==='vpack';
const pd=V.pd||newDraft('');const orig=V.pdo||'';const dirty=JSON.stringify(pd)!==orig;const isNew=!pd.id||String(pd.id).startsWith('lg:');
const prec=c.lib.find(l=>l.key===pd.key);
const setF=(k,val)=>sv({pd:{...pd,[k]:val},perr:''});
const setState=(st)=>{const n={...pd,state:st};if(st==='sealed'){n.left='full';}else if(st==='open'){if(!pd.left||pd.left==='done'||pd.state==='sealed')n.left='full';}else if(st==='done'){n.left='done';}else if(st==='unknown'){n.left='unknown';}sv({pd:n,perr:''});};
const setLeft=(lf)=>{const n={...pd,left:lf};if(lf==='done')n.state='done';else if(pd.state==='done'||pd.state==='sealed')n.state='open';sv({pd:n,perr:''});};
const leave=(ev,es)=>{const cc=this.cur(),f=(cc.v&&cc.v.vfrom)||{s:'products'};set({...(es||{}),screen:f.s,...(f.pid?{pid:f.pid,pdd:false}:{}),v:{...(cc.v||{}),...(ev||{}),pd:null,pdo:'',pask:false,pdel:false,perr:''}});top();};
const stShow=pd.state==='open'||pd.state==='unknown';
const sumE=K.expOf(pd);
const sumL=[];
if(K.act(pd)){if(sumE)sumL.push(K.expTxt(sumE));else if(pd.state==='open'&&pd.pao&&!pd.openedOn)sumL.push('أضيفي تاريخ الفتح لنحسب مدة ما بعد الفتح.');else sumL.push('لا تاريخ انتهاء مسجّل. لا نفترض أن العبوة صالحة أو منتهية.');}
else sumL.push(pd.state==='done'?'عبوة منتهية. لا تُحسب ضمن ما عندك.':'عبوة متخلَّص منها. لا تُحسب ضمن ما عندك.');
Object.assign(R,{
v_pdTitle:isNew?'أضيفي عبوة':'عدّلي العبوة',v_pdProd:prec?prec.title:'',
v_pdState:chipOpts([['sealed','غير مفتوحة'],['open','مفتوحة'],['unknown','لا أعرف'],['done','منتهية'],['dropped','تخلّصت منها']],pd.state,setState),
v_pdShowOpen:stShow,v_pdShowPao:pd.state==='open',v_pdShowLeft:stShow,
v_pdLeft:chipOpts([['full','ممتلئة'],['3q','ثلاثة أرباع'],['half','نصف'],['q','ربع'],['low','قليل جدًا'],['done','انتهت'],['unknown','لا أعرف']],pd.left||'unknown',setLeft),
v_pdPao:chipOpts([[0,'غير معروفة'],[3,'3 أشهر'],[6,'6 أشهر'],[9,'9 أشهر'],[12,'12 شهرًا'],[18,'18 شهرًا'],[24,'24 شهرًا'],[36,'36 شهرًا']],pd.pao||0,(k)=>setF('pao',k)),
v_pdOpened:pd.openedOn||'',v_pdSetOpened:(e)=>setF('openedOn',e&&e.target?e.target.value:''),v_pdToday:()=>setF('openedOn',T),v_pdMax:T,
v_pdExp:pd.exp||'',v_pdSetExp:(e)=>setF('exp',e&&e.target?e.target.value:''),
v_pdSize:pd.size||'',v_pdSetSize:(e)=>setF('size',e&&e.target?e.target.value.slice(0,20):''),
v_pdSum:sumL.map(t=>({t})),v_pdErr:V.perr||'',v_pdHasErr:!!V.perr,
v_pdSaveOff:!dirty&&!isNew,v_pdIsOld:!isNew,
v_pdBack:()=>{if(dirty)sv({pask:true});else leave();},v_pdKeep:()=>sv({pask:false}),v_pdDrop:()=>leave(),v_pdAsk:!!V.pask,v_pdNoAsk:!V.pask,
v_pdSave:()=>{const cc=this.cur(),V2=cc.v||{},d=V2.pd;if(!d)return;
 if(d.openedOn&&d.openedOn>cc.today){sv({perr:'تاريخ الفتح بعد اليوم. راجعيه.'});return;}
 if(d.exp&&d.openedOn&&d.exp<d.openedOn){sv({perr:'تاريخ الانتهاء قبل تاريخ الفتح. راجعيه.'});return;}
 const clean={...d,legacy:undefined};if(d.state==='sealed'){clean.openedOn='';clean.pao=0;clean.left='full';}if(d.state==='done')clean.left='done';
 const legacy=String(d.id||'').startsWith('lg:');let packs=(V2.packs||[]).slice();
 if(d.id&&!legacy)packs=packs.map(p=>p.id===d.id?clean:p);else{clean.id='k'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);packs.push(clean);}
 const lib=legacy?cc.lib.map(l=>l.key===d.key?{...l,od:undefined}:l):cc.lib;
 leave({packs},{lib});this.toast('حفظنا العبوة');},
v_pdDelOn:!!V.pdel,v_pdDelOff:!V.pdel,v_pdAskDel:()=>sv({pdel:true}),v_pdNoDel:()=>sv({pdel:false}),
v_pdDel:()=>{const cc=this.cur(),V2=cc.v||{},d=V2.pd;if(!d)return;const legacy=String(d.id||'').startsWith('lg:');const prevP=V2.packs||[],prevL=cc.lib;
 leave({packs:prevP.filter(p=>p.id!==d.id)},{lib:legacy?cc.lib.map(l=>l.key===d.key?{...l,od:undefined}:l):cc.lib});this.toast('حذفنا العبوة',()=>{this.setState({lib:prevL,v:{...(this.cur().v||{}),packs:prevP},toast:null});});}
});
return R;
}

sVals(c,H){
const {set,top,SEC,PRODUCTS}=H;
const K=this.vKit(c),V=c.v||{},T=c.today,sv=(o)=>this.vSet(o);
const shop=V.shop||[],buys=V.buys||[];
const money=(n)=>(Math.round(n*100)/100).toLocaleString('en-US',{maximumFractionDigits:2})+' ر.س';
const PR={now:'الحين',soon:'قريبًا',later:'لاحقًا'};const NEXT={now:'soon',soon:'later',later:'now'};
const uid=(p)=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const num=(e)=>{const raw=String(e&&e.target?e.target.value:'').replace(',','.').trim();if(!raw)return null;const n=parseFloat(raw);return isFinite(n)&&n>=0&&n<=100000?n:null;};
const sumOf=(items)=>{let t=0,u=0;items.forEach(s=>{if(typeof s.price==='number')t+=s.price*(s.qty||1);else u++;});return {t,u};};
const sumTxt=(m)=>{const p=[];if(m.n>m.u)p.push('المجموع المعروف '+money(m.t));if(m.u>0)p.push(m.u===1?'منتج واحد بلا سعر':m.u===2?'منتجان بلا سعر':m.u+' منتجات بلا سعر');return p.length?p.join(' · '):'لا منتجات في القائمة';};
const setShop=(fn)=>{const cc=this.cur(),V2=cc.v||{};this.setState({v:{...V2,shop:fn(V2.shop||[])}});};
const undoShop=(prev)=>()=>{this.setState({v:{...(this.cur().v||{}),shop:prev},toast:null});};
const addShop=(key,title,sec)=>{const V2=this.cur().v||{},prev=V2.shop||[];if(prev.some(s=>s.key===key)){this.toast('المنتج في قائمة مشترياتك');return;}this.setState({v:{...V2,shop:[...prev,{id:uid('s'),key,title,sec,qty:1,prio:'soon',price:null,picked:false}]}});this.toast('أضفنا المنتج إلى قائمة مشترياتك',undoShop(prev));};
const R={};
const here=c.screen;
Object.assign(R,{s_isShop:here==='vshop',s_isAdd:here==='vshopadd',s_isTrip:here==='vtrip',s_isBuy:here==='vbuy',s_isHist:here==='vhist'});
// ---- entry points on shelf
R.s_shopLabel='قائمة مشترياتي'+(shop.length?' ('+shop.length+')':'');
R.s_openShop=()=>{set({screen:'vshop'});top();};
R.s_openHist=()=>{set({screen:'vhist',v:{...(this.cur().v||{}),hdel:null}});top();};
R.s_backProducts=()=>{set({screen:'products'});top();};
R.s_backShop=()=>{set({screen:'vshop'});top();};
// ---- product page
const pkey='p:'+c.pid,pp=PRODUCTS.find(x=>x.id===c.pid);
R.s_pdIn=shop.some(s=>s.key===pkey);R.s_pdNot=!R.s_pdIn;
R.s_pdAdd=()=>{if(pp)addShop(pkey,pp.n,pp.s);};
// ---- list
const shf=V.shf||'all';
const cntBy=(k)=>k==='all'?shop.length:k==='picked'?shop.filter(s=>s.picked).length:shop.filter(s=>s.prio===k).length;
R.s_fChips=[['all','الكل'],['now','الحين'],['soon','قريبًا'],['later','لاحقًا'],['picked','المحدّد']].map(([k,l])=>{const on=shf===k,n=cntBy(k);return {label:l,n,on,aria:l+'، '+n,bg:on?'#E3DCF0':'#FFFFFF',fg:'#3F2B4E',bd:on?'1px solid #77629A':'1px solid #E2DAEA',pick:()=>sv({shf:k})};});
const shown=shop.filter(s=>shf==='all'||(shf==='picked'?s.picked:s.prio===shf));
const rowOf=(s)=>{const rec=c.lib.find(l=>l.key===s.key);const act=rec?K.info(rec).a.length:0;
 const upd=(patch)=>setShop(a=>a.map(x=>x.id===s.id?{...x,...patch}:x));
 return {id:s.id,t:s.title,sub:(SEC[s.sec]?SEC[s.sec].label:''),qty:s.qty||1,qtyT:'الكمية '+(s.qty||1),decOff:(s.qty||1)<=1,incOff:(s.qty||1)>=9,
  dec:()=>upd({qty:Math.max(1,(s.qty||1)-1)}),inc:()=>upd({qty:Math.min(9,(s.qty||1)+1)}),
  prioL:PR[s.prio],prioAria:'الأولوية: '+PR[s.prio]+'. اضغطي للتغيير',cyc:()=>upd({prio:NEXT[s.prio]}),
  priceV:typeof s.price==='number'?String(s.price):'',setPrice:(e)=>upd({price:num(e)}),priceAria:'سعر '+s.title+' بالريال',
  picked:!!s.picked,toggle:()=>upd({picked:!s.picked}),togAria:(s.picked?'ألغي تحديد ':'حدّدي ')+s.title,
  hasDup:act>0,dup:act===1?'عندك عبوة منه':act===2?'عندك عبوتان منه':'عندك '+act+' عبوات منه',
  remove:()=>{const prev=this.cur().v.shop||[];setShop(a=>a.filter(x=>x.id!==s.id));this.toast('حذفنا المنتج من القائمة',undoShop(prev));}};};
const ORDER=['now','soon','later'];
R.s_groups=shf==='all'?ORDER.map(p=>({label:PR[p],rows:shown.filter(s=>s.prio===p).map(rowOf)})).filter(g=>g.rows.length).map(g=>({...g,hasLabel:true,n:g.rows.length})):[{label:'',hasLabel:false,n:shown.length,rows:shown.map(rowOf)}];
const sm=sumOf(shop);R.s_sum=sumTxt({t:sm.t,u:sm.u,n:shop.length});R.s_hasAny=shop.length>0;R.s_none=shop.length===0;R.s_noMatch=shop.length>0&&shown.length===0;
R.s_showFilter=()=>sv({shf:'all'});
const pickedN=shop.filter(s=>s.picked).length;
R.s_hasPicked=pickedN>0;R.s_buyLbl='سجّلي شراء '+pickedN+(pickedN===1?' منتج':' منتجات');
R.s_pickAll=()=>setShop(a=>a.map(x=>({...x,picked:true})));R.s_pickNone=()=>setShop(a=>a.map(x=>({...x,picked:false})));
R.s_openAdd=()=>{set({screen:'vshopadd',v:{...(this.cur().v||{}),saq:''}});top();};
R.s_openTrip=()=>{set({screen:'vtrip'});top();};
// ---- add screen
const q=(V.saq||'').trim().toLowerCase();
const shopKeys=(c.shop||[]).map(s=>s.key);
let cand=PRODUCTS.filter(x=>!q||x.n.toLowerCase().includes(q)).sort((a,b)=>(shopKeys.includes('p:'+b.id)?1:0)-(shopKeys.includes('p:'+a.id)?1:0)).slice(0,40);
R.s_q=V.saq||'';R.s_setQ=(e)=>sv({saq:e&&e.target?e.target.value:''});
R.s_cand=cand.map(x=>{const key='p:'+x.id,inL=shop.some(s=>s.key===key);return {id:x.id,t:x.n,sub:(SEC[x.s]?SEC[x.s].label:'')+(shopKeys.includes(key)?' · في قائمتي':''),inList:inL,notIn:!inL,add:()=>addShop(key,x.n,x.s),aria:'أضيفي '+x.n+' إلى قائمة مشترياتي'};});
R.s_candNone=cand.length===0;
// ---- trip
const tripRows=[...shop.filter(s=>!s.picked),...shop.filter(s=>s.picked)].map(rowOf);
R.s_tripRows=tripRows;R.s_tripDone=shop.filter(s=>s.picked).length;R.s_tripTotal=shop.length;
R.s_tripProg=shop.length?R.s_tripDone+' من '+shop.length:'';
// ---- buy draft
const startBuy=(back)=>()=>{const items=(this.cur().v.shop||[]).filter(s=>s.picked);if(!items.length)return;const d={date:this.cur().today,store:'',src:'buy',from:back,lines:items.map(s=>({sid:s.id,key:s.key,title:s.title,sec:s.sec,max:s.qty||1,qty:s.qty||1,price:typeof s.price==='number'?s.price:null,on:true}))};set({screen:'vbuy',v:{...(this.cur().v||{}),bd:d,berr:''}});top();};
R.s_startBuy=startBuy('vshop');R.s_startBuyTrip=startBuy('vtrip');
const bd=V.bd||null;const bset=(patch)=>{if(!this.cur().v.bd)return;sv({bd:{...this.cur().v.bd,...patch}});};
const bline=(sid,patch)=>{const d=this.cur().v.bd;sv({bd:{...d,lines:d.lines.map(l=>l.sid===sid?{...l,...patch}:l)}});};
const SRC=[['buy','شراء'],['gift','هدية'],['sample','عينة']];
R.s_bSrc=SRC.map(([k,l])=>{const on=bd&&bd.src===k;return {label:l,on,bg:on?'#E3DCF0':'#FFFFFF',fg:'#3F2B4E',bd:on?'1px solid #77629A':'1px solid #E2DAEA',pick:()=>bset({src:k})};});
R.s_bDate=bd?bd.date:'';R.s_bMax=T;R.s_bSetDate=(e)=>bset({date:e&&e.target?e.target.value:''});
R.s_bStore=bd?bd.store:'';R.s_bSetStore=(e)=>bset({store:e&&e.target?String(e.target.value).slice(0,40):''});
R.s_bPaid=!!bd&&bd.src==='buy';R.s_bFree=!!bd&&bd.src!=='buy';
const bLines=(bd&&bd.lines)||[];
R.s_bLines=bLines.map(l=>({sid:l.sid,t:l.title,on:l.on,qty:l.qty,qtyT:'الكمية '+l.qty,decOff:l.qty<=1,incOff:l.qty>=l.max,dec:()=>bline(l.sid,{qty:Math.max(1,l.qty-1)}),inc:()=>bline(l.sid,{qty:Math.min(l.max,l.qty+1)}),
 priceV:typeof l.price==='number'?String(l.price):'',setPrice:(e)=>bline(l.sid,{price:num(e)}),priceAria:'سعر الوحدة من '+l.title,toggle:()=>bline(l.sid,{on:!l.on}),togAria:(l.on?'استثني ':'أدرجي ')+l.title+(l.on?' من هذا الشراء':' في هذا الشراء')}));
const onL=bLines.filter(l=>l.on);const bs=sumOf(onL);
R.s_bSum=!bd?'':bd.src!=='buy'?'بلا مصروف: '+(bd.src==='gift'?'هدية':'عينة'):onL.length===0?'لم تدرجي منتجًا':sumTxt({t:bs.t,u:bs.u,n:onL.length});
R.s_bErr=V.berr||'';R.s_bHasErr=!!V.berr;R.s_bSaveOff=onL.length===0;
R.s_bBack=()=>{const f=(this.cur().v.bd||{}).from||'vshop';set({screen:f});top();};
R.s_bSave=()=>{const cc=this.cur(),V2=cc.v||{},d=V2.bd;if(!d)return;const on=d.lines.filter(l=>l.on);
 if(!on.length){sv({berr:'أدرجي منتجًا واحدًا على الأقل.'});return;}
 if(!d.date||d.date>cc.today){sv({berr:'تاريخ الشراء بعد اليوم. راجعيه.'});return;}
 const prevV=V2,prevLib=cc.lib;const bid=uid('b');
 const packs=[...(V2.packs||[])];let lib=cc.lib.slice();
 on.forEach(l=>{for(let i=0;i<l.qty;i++)packs.push({id:uid('k'),key:l.key,state:'sealed',size:'',openedOn:'',exp:'',pao:0,left:'full',buy:bid});
  const i=lib.findIndex(x=>x.key===l.key);if(i<0)lib.push({key:l.key,kind:'product',title:l.title,sec:l.sec,st:'have'});else if((lib[i].st||'have')!=='have')lib[i]={...lib[i],st:'have'};});
 let rest=(V2.shop||[]).map(s=>{const l=on.find(x=>x.sid===s.id);if(!l)return s;const left=(s.qty||1)-l.qty;return left>0?{...s,qty:left,picked:false}:null;}).filter(Boolean);
 const paid=d.src==='buy';const m=sumOf(on);
 const rec={id:bid,date:d.date,store:(d.store||'').trim(),src:d.src,lines:on.map(l=>({key:l.key,title:l.title,sec:l.sec,qty:l.qty,price:paid&&typeof l.price==='number'?l.price:null})),total:paid?m.t:0,unk:paid?m.u:0};
 this.setState({screen:'vshop',lib,v:{...V2,packs,shop:rest,buys:[rec,...(V2.buys||[])],bd:null,berr:''}});top();
 this.toast('سجّلنا الشراء وأضفنا العبوات إلى رفّك',()=>{this.setState({lib:prevLib,v:prevV,toast:null});});};
// ---- history
const byM=new Map();buys.forEach(b=>{const k=b.date.slice(0,7);if(!byM.has(k))byM.set(k,[]);byM.get(k).push(b);});
const hd=V.hdel||null;
R.s_hGroups=[...byM.entries()].sort((a,b)=>a[0]<b[0]?1:-1).map(([k,list])=>{const [y,m]=k.split('-').map(Number);const paid=list.filter(b=>b.src==='buy');const tot=paid.reduce((s,b)=>s+b.total,0);const unk=paid.reduce((s,b)=>s+b.unk,0);
 return {label:MONTHS[m-1]+' '+y,sum:paid.length?'المصروف المعروف '+money(tot)+(unk?' · '+(unk===1?'منتج واحد بلا سعر':unk+' منتجات بلا سعر'):''):'بلا مصروف',
  rows:list.slice().sort((a,b)=>a.date<b.date?1:-1).map(b=>({id:b.id,d:K.dTxt(b.date),store:b.store,hasStore:!!b.store,srcL:b.src==='gift'?'هدية':b.src==='sample'?'عينة':'شراء',
   lines:b.lines.map(l=>({t:l.title+(l.qty>1?' × '+l.qty:''),p:typeof l.price==='number'?money(l.price*l.qty):'بلا سعر',showP:b.src==='buy'})),
   total:b.src==='buy'?(b.total>0?'المجموع المعروف '+money(b.total):'بلا أسعار مسجّلة'):'',hasTotal:b.src==='buy',
   ask:hd===b.id,notAsk:hd!==b.id,aria:'احذفي سجل الشراء بتاريخ '+K.dTxt(b.date),
   askDel:()=>sv({hdel:b.id}),noDel:()=>sv({hdel:null}),
   del:()=>{const cc=this.cur(),prev=cc.v.buys||[];this.setState({v:{...cc.v,buys:prev.filter(x=>x.id!==b.id),hdel:null}});this.toast('حذفنا سجل الشراء',()=>{this.setState({v:{...(this.cur().v||{}),buys:prev},toast:null});});}}))};});
R.s_hNone=buys.length===0;R.s_hAny=buys.length>0;
return R;
}

trkVals(c,set,top){
const cu=()=>this.cur();const TD=c.today;
const addD=(iso,n)=>{const d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const MN=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];const DN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const dl=(d)=>DN[new Date(d+'T12:00:00').getDay()]+' '+Number(d.slice(8))+' '+MN[Number(d.slice(5,7))-1];
const sw=(on)=>({track:on?'#3F2B4E':'#948AA3',knob:on?'flex-end':'flex-start'});
const tsp=c.tsp;
const tpTabs=[['rep','تقاريري'],['jrn','ملاحظاتي'],['skn','تحليل بشرتي']].map(([k,l])=>{const on=tsp===k;return {label:l,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>{set({tsp:k});top();}};});
const goT=(sp)=>()=>{set({screen:'track',tsp:sp,jed:null,jpv:null});top();};
// journal
const jn=c.jn.slice().reverse();
const tagName=(k)=>(JTAGS.find(x=>x[0]===k)||[0,k])[1];
const jnRows=jn.map(n=>({date:dl(n.d),txt:n.txt,tags:n.tags.map(k=>({t:tagName(k)})),hasTags:n.tags.length>0,aria:'ملاحظة '+dl(n.d)+': '+n.txt.slice(0,60),open:()=>{set({screen:'jnote',jed:{id:n.id,txt:n.txt,tags:n.tags.slice()},jdel:false});top();}}));
const arName=(k)=>(JAREAS.find(x=>x[0]===k)||[0,k])[1];
const jpRows=c.jp.slice().reverse().map(p=>({date:dl(p.d),label:arName(p.area),icon:(JAREAS.find(x=>x[0]===p.area)||[0,0,'#i-face'])[2],bg:({face:'#E3DCF0',hair:'#E4D8DF',body:'#E0E1D2'})[p.area]||'#E3DCF0',fg:({face:'#77629A',hair:'#3F2B4E',body:'#555A3A'})[p.area]||'#77629A',aria:'صورة '+arName(p.area)+' '+dl(p.d),open:()=>{set({screen:'jphoto',jpv:{id:p.id,area:p.area},jdel:false});top();}}));
const J=c.jed||{id:null,txt:'',tags:[]};
const jTags=JTAGS.map(([k,l])=>{const on=J.tags.includes(k);return {label:l,on,bg:on?'#3F2B4E':'#FFFFFF',bd:on?'#3F2B4E':'#B9AEC6',fg:on?'#FFFFFF':'#3F2B4E',tog:()=>{const j=cu().jed||J;const t=j.tags.includes(k)?j.tags.filter(x=>x!==k):[...j.tags,k];set({jed:{...j,tags:t}});}};});
const JV=c.jpv||{id:null,area:'face'};
const jpAreas=JAREAS.map(([k,l,ic])=>{const on=JV.area===k;return {label:l,icon:ic,on,bg:on?'#3F2B4E':'#FFFFFF',bd:on?'#3F2B4E':'#B9AEC6',fg:on?'#FFFFFF':'#3F2B4E',pick:()=>{const v=cu().jpv||JV;if(v.id)return;set({jpv:{...v,area:k}});}};});
const jpOne=c.jpv&&c.jpv.id?c.jp.find(p=>p.id===c.jpv.id):null;
// skin
const sk=c.sk;const rep=sk.find(r=>r.id===c.skid)||sk[sk.length-1]||null;const ri=rep?sk.indexOf(rep):-1;const prev=ri>0?sk[ri-1]:null;
const selL=SKL.filter(l=>c.skl.includes(l[0]));
const zTot=(r,zi)=>r?SKL.reduce((a,l,li)=>a+(c.skl.includes(l[0])?skCnt(r.seed,li,zi):0),0):0;
const skLayers=SKL.map(([k,l,col,shape],li)=>{const on=c.skl.includes(k);return {label:l,col,shape,on,bg:on?'#EEE9F4':'#FFFFFF',bd:on?'#3F2B4E':'#B9AEC6',fw:on?600:500,tog:()=>{const cur=cu().skl;const n=cur.includes(k)?cur.filter(x=>x!==k):[...cur,k];if(n.length===0)return;set({skl:n});}};});
const skZones=SKZ.map(([k,l,pos],zi)=>{const t=zTot(rep,zi);const parts=selL.map(L=>{const li=SKL.indexOf(L);return {n:rep?skCnt(rep.seed,li,zi):0,col:L[2],shape:L[3],name:L[1]};});return {k,label:l,pos,px:(PZ[k]||[50,50])[0],py:(PZ[k]||[50,50])[1],side:(PZL[k]||['r',50])[0],ly:(PZL[k]||['r',50])[1],lx:(PZL[k]||['r',50])[0]==='r'?78:22,tot:t,bgA:Math.min(0.1+t*0.03,0.45).toFixed(2),parts,aria:l+': '+t+' علامة في '+selL.length+' طبقات',open:()=>{set({screen:'skzone',skz:k});top();}};});
const skRings=selL.map(L=>{const li=SKL.indexOf(L);const n=rep?SKZ.reduce((a,_,zi)=>a+skCnt(rep.seed,li,zi),0):0;return {l:L[1],col:L[2],n,p:Math.min(100,Math.round(n/45*100)),aria:L[1]+': '+n+' علامة'};}); const zi0=Math.max(SKZ.findIndex(z=>z[0]===c.skz),0);const zRow=(r,zi)=>SKL.map(([k,l,col,shape,desc],li)=>{const n=r?skCnt(r.seed,li,zi):0;const p=prev&&r===rep?skCnt(prev.seed,li,zi):null;const diff=p===null?'':(n>p?'أكثر بـ '+(n-p)+' من التحليل السابق':n<p?'أقل بـ '+(p-n)+' من التحليل السابق':'مثل التحليل السابق');return {label:l,col,shape,desc,n,hasDiff:p!==null,diff};});
const zoneRows=zRow(rep,zi0);
// compare
const sorted=sk.slice().reverse();
const fId=c.skf||(sk.length>1?sk[sk.length-2].id:null),tId=c.skt||(sk.length?sk[sk.length-1].id:null);
const fR=sk.find(r=>r.id===fId),tR=sk.find(r=>r.id===tId);
const pickL=(key,cur,other)=>sorted.map(r=>{const on=r.id===cur;return {label:dl(r.d),on,bg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,aria:(key==='skf'?'من: ':'إلى: ')+dl(r.d),pick:()=>set({[key]:r.id})};});
const cmpOk=!!(fR&&tR&&fR.id!==tR.id);
const skcRows=cmpOk?SKZ.map(([k,l],zi)=>{const a=zTot(fR,zi),b=zTot(tR,zi);return {label:l,a,b,diff:b>a?'أكثر بـ '+(b-a):b<a?'أقل بـ '+(a-b):'بلا فرق'};}):[];
const cmpSum=cmpOk?(()=>{const a=skcRows.reduce((x,r)=>x+r.a,0),b=skcRows.reduce((x,r)=>x+r.b,0);return 'مجموع العلامات في الطبقات المختارة: '+a+' ثم '+b;})():'';
// export
const EX=c.skex||{notes:false,cmp:false,fmt:'pdf'};
const exLines=rep?[ 'تحليل بشرتي: '+dl(rep.d),...SKZ.map(([k,l],zi)=>l+': '+zTot(rep,zi)+' علامة'),'الطبقات: '+selL.map(x=>x[1]).join('، '),...(EX.cmp&&prev?['الفرق عن تحليل '+dl(prev.d)+': '+SKZ.map(([k,l],zi)=>l+' '+(zTot(rep,zi)-zTot(prev,zi)>=0?'+':'')+(zTot(rep,zi)-zTot(prev,zi))).join('، ')]:[]),...(EX.notes?c.jn.slice(-3).map(n=>'ملاحظة '+dl(n.d)+': '+n.txt):[])]:[];
const exSw=(k)=>{const s=sw(!!EX[k]);return {on:!!EX[k],track:s.track,knob:s.knob};};
const prepOn=(k)=>c.skpr.includes(k);
const prepRows=SKPREP.map(([k,t,d,ic],i)=>({t,d,ic,n:String(i+1)}));
const stepsDone=c.skpg;const procRows=['نفحص وضوح الصورة','نحدد مناطق الوجه','نرصد الطبقات'].map((t,i)=>({t,st:i<stepsDone?'تمّ':(i===stepsDone?'جارٍ':'بعد قليل'),bg:i<stepsDone?'#3F2B4E':'#FFFFFF',bd:i<=stepsDone?'#3F2B4E':'#B9AEC6',fg:i<stepsDone?'#FFFFFF':'#3F2B4E',icon:i<stepsDone?'#i-check':'#i-wait'}));
return {
hasRep:!!rep,noRep:!rep,tpTabs,tpRep:tsp==='rep',tpJrn:tsp==='jrn',tpSkn:tsp==='skn',
isJnote:c.screen==='jnote',isJphoto:c.screen==='jphoto',isSkprep:c.screen==='skprep',isSkcam:c.screen==='skcam',isSkproc:c.screen==='skproc',isSkrep:c.screen==='skrep',isSkzone:c.screen==='skzone',isSkcmp:c.screen==='skcmp',isSkexp:c.screen==='skexp',
isSkb:c.screen==='skb',skbId:c.skb==='gallery'?null:c.skb,skbGallery:c.screen==='skb'&&c.skb==='gallery',
skbList:Object.keys(SKB_TITLES).map(k=>({k,t:SKB_TITLES[k],open:()=>{set({screen:'skb',skb:k,skbh:[{screen:'skb',skb:'gallery'}]});top();}})),skbGroups:SKB_GROUPS.map(([g,keys])=>({g,items:keys.filter(k=>SKB_TITLES[k]).map(k=>({k,t:skbT(k),open:()=>{set({screen:'skb',skb:k,skbh:[{screen:'skb',skb:'gallery'}]});top();}}))})),skbAll:()=>{set({screen:'skb',skb:'gallery',skbh:[]});top();},skMore:SKB_MORE.map(([k,ic])=>({k,ic,t:skbT(k),open:()=>{set({screen:'skb',skb:k,skbh:[{screen:'skrep'}]});top();}})),
skbDo:(label)=>{const here={screen:'skb',skb:c.skb};const back=()=>{const h=c.skbh||[];const prev=h[h.length-1];if(!prev){set({screen:'track',tsp:'skn',skb:null,skbh:[]});}else set({...prev,skbh:h.slice(0,-1)});top();};
 if(label==='رجوع'){back();return;}
 const tgt=(SKB_FLOW[c.skb]||{})[label];
 if(!tgt||tgt==='noop')return;
 const push=(o)=>{set({...o,skbh:[...(c.skbh||[]),here]});top();};
 if(tgt==='back')back();
 else if(tgt.startsWith('b:'))push({screen:'skb',skb:tgt.slice(2)});
 else if(tgt.startsWith('s:'))push({screen:tgt.slice(2),skpr:[],skf:null,skt:null});
 else if(tgt==='cam')set({screen:'skcam',skcam:'ready',skbh:[]});
 else if(tgt==='run'){set({screen:'skproc',skpg:0,skbh:[]});top();this.skRun();}
 else if(tgt==='tab'){set({screen:'track',tsp:'skn',skb:null,skbh:[]});top();}
 else if(tgt==='home'){set({screen:'today',skb:null,skbh:[]});top();}
 else if(tgt==='products'){set({screen:'products',skb:null,skbh:[]});top();}
 else if(tgt==='routine'){set({screen:'routine',skb:null,skbh:[]});top();}
 else if(tgt==='save'){back();this.toast('حفظنا التقرير في «تحليل بشرتي»');}
 else if(tgt==='save-note'){back();this.toast('حفظنا الملاحظة');}
 else if(tgt==='del-img'){back();this.toast('حذفنا الصورة');}
},
jnHas:jn.length>0,jnNone:jn.length===0,jnRows,jpHas:c.jp.length>0,jpNone:c.jp.length===0,jpRows,
jnNew:()=>{set({screen:'jnote',jed:{id:null,txt:'',tags:[]},jdel:false});top();},
jpNew:()=>{set({screen:'jphoto',jpv:{id:null,area:'face'},jdel:false});top();},
jnBack:goT('jrn'),jpBack:goT('jrn'),
jTags,jTxt:J.txt,jLen:J.txt.length,jIsEdit:!!J.id,jSaveOff:J.txt.trim().length===0,
onJtxt:(e)=>{const j=cu().jed||J;set({jed:{...j,txt:String(e&&e.target?e.target.value:'').slice(0,500)}});},
jSave:()=>{const c2=cu();const j=c2.jed;if(!j||!j.txt.trim())return;const t=j.txt.trim();const list=j.id?c2.jn.map(n=>n.id===j.id?{...n,txt:t,tags:j.tags}:n):[...c2.jn,{id:'n'+Date.now(),d:c2.today,txt:t,tags:j.tags}];set({jn:list,screen:'track',tsp:'jrn',jed:null,jdel:false});top();this.toast(j.id?'حفظنا التعديل':'حفظنا ملاحظتك');},
jAskDel:()=>set({jdel:true}),jNoDel:()=>set({jdel:false}),jDelOn:c.jdel,jDelOff:!c.jdel,
jDel:()=>{const c2=cu();const j=c2.jed;set({jn:c2.jn.filter(n=>n.id!==(j&&j.id)),screen:'track',tsp:'jrn',jed:null,jdel:false});top();this.toast('حذفنا الملاحظة');},
jpAreas,jpIsNew:!jpOne,jpIsOne:!!jpOne,jpOneLabel:jpOne?arName(jpOne.area):'',jpOneDate:jpOne?dl(jpOne.d):'',jpOneIcon:jpOne?(JAREAS.find(x=>x[0]===jpOne.area)||[0,0,'#i-face'])[2]:'#i-face',
jpSave:()=>{const c2=cu();const v=c2.jpv;if(!v||v.id)return;set({jp:[...c2.jp,{id:'p'+Date.now(),d:c2.today,area:v.area}],screen:'track',tsp:'jrn',jpv:null});top();this.toast('حفظنا الصورة على هذا الجهاز');},
jpDel:()=>{const c2=cu();const v=c2.jpv;set({jp:c2.jp.filter(p=>p.id!==(v&&v.id)),screen:'track',tsp:'jrn',jpv:null,jdel:false});top();this.toast('حذفنا الصورة');},
// skin entry
skHas:sk.length>0,skNone:sk.length===0,skCount:sk.length,skLastDate:rep?dl(sk[sk.length-1].d):'',skHist:sorted.map(r=>({label:dl(r.d),aria:'افتحي تحليل '+dl(r.d),open:()=>{set({screen:'skrep',skid:r.id,skdel:false});top();}})),
skOpenLast:()=>{set({screen:'skrep',skid:sk.length?sk[sk.length-1].id:null,skdel:false});top();},
skStart:()=>{set({screen:'skb',skb:'consent',skbh:[]});top();},
skCanCmp:sk.length>1,skNoCmp:sk.length<2,
skSave:()=>this.toast('حفظنا التقرير في «تحليل بشرتي»'),skToCmp:()=>{set({screen:'skcmp',skf:null,skt:null});top();},
skToEntry:goT('skn'),
prepRows,prepN:c.skpr.length,
skPrepNext:()=>{set({screen:'skcam',skcam:'ask'});top();},
skPrepFile:()=>{const cc=cu();set({screen:'skb',skb:'review',skbh:[{screen:cc.screen,skcam:cc.skcam}]});top();},
skBackPrep:()=>{set({screen:'skprep'});top();},
camAsk:c.skcam==='ask',camReady:c.skcam==='ready',camDenied:c.skcam==='denied',
camAllow:()=>set({skcam:'ready'}),camDeny:()=>set({skcam:'denied'}),camRetry:()=>set({skcam:'ask'}),
camShot:()=>{const cq=(this.props||{}).cq||(cu().x||{}).cqf;if(cq){set({skcam:'poor',x:{...(cu().x||{}),cqr:cq}});return;}set({screen:'skb',skb:'review',skbh:[{screen:'skcam',skcam:'ready'}]});top();},
procRows,procPct:Math.round(c.skpg/3*100)+'%',procCancel:()=>{clearTimeout(this._sk);set({screen:'track',tsp:'skn',skpg:0});top();},
// report
skRepDate:rep?dl(rep.d):'',skRD:rep?{m:SKL.map((_,li)=>SKZ.map((_,zi)=>skCnt(rep.seed,li,zi))),pm:prev?SKL.map((_,li)=>SKZ.map((_,zi)=>skCnt(prev.seed,li,zi))):null,prevDate:prev?dl(prev.d):''}:null,skOpenB:(k)=>{set({screen:'skb',skb:k,skbh:[{screen:'skrep'}]});top();},skOpenZoneK:(k)=>{set({screen:'skzone',skz:k});top();},skGuide:(g,also)=>{set({screen:'skguide',skgGoal:typeof g==='string'?g:'',skgAlso:Array.isArray(also)?also:[],skgFrom:c.screen});top();},skLayers,skRings,skZones,skSelN:selL.length,
skBackRep:()=>{set({screen:rep?'skrep':'track',tsp:'skn'});top();},
skAddNote:()=>{set({screen:'jnote',jed:{id:null,txt:'',tags:[]},jdel:false});top();},
skToExp:()=>{set({screen:'skexp'});top();},
skAskDel:()=>set({skdel:true}),skNoDel:()=>set({skdel:false}),skDelOn:c.skdel,skDelOff:!c.skdel,
skDel:()=>{const c2=cu();const left=c2.sk.filter(r=>r.id!==(rep&&rep.id));set({sk:left,skid:left.length?left[left.length-1].id:null,skdel:false,screen:left.length?'skrep':'track',tsp:'skn'});top();this.toast('حذفنا هذا التحليل');},
zName:SKZ[zi0][1],zoneRows,zHasPrev:!!prev,zPrevDate:prev?dl(prev.d):'',
// compare
cmpFrom:pickL('skf',fId),cmpTo:pickL('skt',tId),cmpOk,cmpBad:!cmpOk&&sk.length>1,cmpFew:sk.length<2,skcRows,cmpSum,
// export
exSw1:exSw('notes'),exSw2:exSw('cmp'),exNotes:()=>set({skex:{...EX,notes:!EX.notes}}),exCmp:()=>set({skex:{...EX,cmp:!EX.cmp}}),exCanCmp:!!prev,
exFmt:[['pdf','PDF'],['img','صورة']].map(([k,l])=>{const on=EX.fmt===k;return {label:l,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>set({skex:{...EX,fmt:k}})};}),
exLines:exLines.map(t=>({t})),
exCopy:()=>{const txt=exLines.join('\n');try{navigator.clipboard.writeText(txt).then(()=>this.toast('نسخنا الملخّص'),()=>this.toast('تعذّر النسخ. اطبعي الملخّص بدلًا من ذلك'));}catch(e){this.toast('تعذّر النسخ. اطبعي الملخّص بدلًا من ذلك');}},
exPrint:()=>{try{window.print();}catch(e){}},
};}

toggleR(item,skip,okBad,okCk){
const c=this.cur();const has=c.routine.some(r=>r.key===item.key);
if(!has&&item.kind==='product'&&!ORDER.includes(item.sec)){this.toast('اختاري منتجًا محدد القسم لإضافته إلى الروتين');return;}
if(has){const next=c.routine.filter(r=>r.key!==item.key);const oph=c.ph||{};this.setState({routine:next,ph:phGone(oph,c.routine.find(r=>r.key===item.key)||item,c.today)});this.toast(item.kind==='product'?'أُزيل من روتيني. يبقى في منتجاتي':'أُزيل من روتيني',()=>{this.setState({routine:[...next,item],ph:oph,toast:null});});}
else{const lr=item.kind==='product'?c.lib.find(l=>l.key===item.key):null;if(!okBad&&lr&&lr.st==='bad'){this.setState({lbc:item});return;}let cxMsg=null;if(!okCk&&item.kind==='product'&&item.key.startsWith('p:')){const cx=cxOf(c,item);if(cx){if(cx.st==='conf'){try{this._cxRet=document.activeElement;}catch(e){}this.setState({cx:{item,groups:cx.groups},cfm:null,ck:null});return;}cxMsg=cx.st==='nodata'?'أُضيف إلى روتيني. لا نملك مكوّنات هذا المنتج لفحص التعارض':(cx.nAll?'أُضيف إلى روتيني. ما لقينا تعارضًا ضمن المكوّنات المسجّلة':null);skip=true;okCk=true;this.setState({cxn:{key:item.key,st:cx.st,msg:cx.st==='nodata'?'لا نملك مكوّنات هذا المنتج لفحص التعارض.':(cx.nAll?'ما لقينا تعارضًا ضمن المكوّنات المسجّلة. الفحص محدود بما هو مسجّل'+(cx.nChk<cx.nAll?'، و'+nTxt(cx.nAll-cx.nChk,'منتج واحد','منتجين','منتجات','منتجًا')+' في روتينك بلا مكوّنات':'')+'.':'ما في منتجات وجه أخرى في روتينك نفحص التعارض معها.')}});}}
const pid=item.kind==='product'?item.key.slice(2):null,px=pid&&PX[pid];if(!skip&&px&&px.act.some(a=>a==='aha'||a==='bha'||a==='phys')){this.setState({cfm:item});return;}if(!skip&&!okCk&&item.kind==='product'){const b0=this.check(c).alerts.map(x=>x.id);const nw=this.check({...c,routine:[...c.routine,item]}).alerts.filter(x=>!b0.includes(x.id)&&x.cat!=='معلومات');if(nw.length){this.setState({ck:{item,pre:false}});return;}}const lib=item.kind==='product'?(c.lib.some(l=>l.key===item.key)?c.lib.map(l=>l.key===item.key&&l.st&&l.st!=='have'?{...l,st:'have'}:l):[...c.lib,libRec(item)]):c.lib;const prevR=c.routine,prevL=c.lib,prevPh=c.ph;this.setState({routine:[...c.routine,item],lib,ph:phAdd(c.ph||{},item,c.today),cfm:null,ck:null});this.toast(cxMsg||'أُضيف إلى روتيني',()=>{this.setState({routine:prevR,lib:prevL,ph:prevPh,toast:null});this.toast('تراجعنا عن الإضافة');});}
}
componentDidMount(){if(typeof window==="undefined"||typeof document==="undefined")return;this._hu=false;let last=0,busy=false;const ysOf=(ev)=>{const t=ev&&ev.target;if(t&&t.nodeType===1&&t!==document.body&&t!==document.documentElement){const r=document.querySelector(".kz");return(r&&t.contains(r))?t.scrollTop:null;}return window.pageYOffset||document.documentElement.scrollTop||0;};const run=(ev)=>{if(busy)return;const y=ysOf(ev);if(y===null)return;busy=true;requestAnimationFrame(()=>{busy=false;if(this._hu)return;const hid=!!(this.state&&this.state.hdrHide);const d=y-last;if(y<64){if(hid)this.setState({hdrHide:false});last=y;}else if(d>10){if(!hid)this.setState({hdrHide:true});last=y;}else if(d<-10){if(hid)this.setState({hdrHide:false});last=y;}});};this._hs=run;document.addEventListener("scroll",run,{passive:true,capture:true});}
componentWillUnmount(){this._hu=true;try{document.removeEventListener("scroll",this._hs,{capture:true});}catch(e){}clearTimeout(this._cxT);clearTimeout(this._tt);clearTimeout(this._tr);clearTimeout(this._ts);clearTimeout(this._tg);clearTimeout(this._tb);clearTimeout(this._ta);clearTimeout(this._tsh);}
render(){const c=this.cur();if(c.screen==='skguide'){const S=this.state||{};const faceRoutine=(c.routine||[]).filter(item=>item.sec==='face');const open=(screen,extra={})=>{this.setState({screen,...extra});try{window.scrollTo(0,0);}catch(e){}};const from=S.skgFrom||'track';
return React.createElement(SkinCareGuide,{key:'skg-'+(S.skgGoal||''),initialGoal:S.skgGoal||'',alsoGoals:S.skgAlso||[],demoInitially:false,hasRoutine:faceRoutine.some(item=>item.kind!=='rx'&&!item.paused),hasTreatment:!!(c.rxs&&c.rxs.includes('face'))||faceRoutine.some(item=>item.kind==='rx'),preferences:c.x||{},
onBack:()=>open(from,from==='track'?{tsp:'skn'}:{}),onRoutine:()=>open('rcheck',{rtab:'face'}),onNote:()=>open('jnote',{jed:{id:null,txt:'',tags:[]},jdel:false})});}
return KhuzamaTemplate(this.renderVals())}
renderVals(){
const c=this.cur(),a=c.answers,P=this.props;
const set=(o)=>this.setState(o&&o.screen==='result'?{...o,ob:true}:o);
const top=()=>{try{window.scrollTo(0,0);}catch(e){}};
const go=(s,o)=>()=>{set({screen:s,lastTog:'',demo:[],cx:null,editing:false,ad:false,ld:null,cp:null,cps:[],pdd:false,gl:false,pfrom:null,ifo:false,rpo:false,...(o||{})});top();};
const secs=ORDER.filter(s=>c.secs.includes(s));
const path=this.path(secs,a);
const N=Math.max(path.length,1);
const qi=Math.min(c.qi,N-1);
const cq=path[qi]||QS[0];
const sc=SEC[cq.s];
const scr=c.screen==='mylib'?'products':c.screen;
const startLoad=()=>{set({rload:true,rerr:false});clearTimeout(this._tr);this._tr=setTimeout(()=>set({rload:false}),1100);};
const rsec=secs.includes(c.rsec)?c.rsec:(secs[0]||'face');
const res0=this.resFor(rsec,a);
const inR=(k)=>c.routine.some(r=>r.key===k);
const stepItem=(s)=>({key:'s:'+s.id,kind:'step',title:s.t,sec:s.s});
const stepRow=(s)=>{const added=inR('s:'+s.id);return {
id:s.id,t:s.t,why:s.why,ul:UL[s.unc],cbg:CBG[s.unc],nosrc:!s.src,added,
abg:added?'#3F2B4E':'#FFFFFF',afg:added?'#FFFFFF':'#3F2B4E',aicon:added?'#i-check':'#i-plus',
addAria:(added?'إزالة من روتيني: ':'أضيفي إلى روتيني: ')+s.t,openAria:'تفاصيل الخطوة: '+s.t,
open:()=>{set({screen:'step',step:s.id});top();},toggle:()=>this.toggleR(stepItem(s))};};
const res={...res0,label:SEC[rsec].label,icon:SEC[rsec].icon,bg:T50[SEC[rsec].tint],steps:res0.steps.map(stepRow)};res.first=res.steps[0]||null;res.rest=res.steps.slice(1);res.hasFirst=res.steps.length>0;res.hasRest=res.steps.length>1;
const tabsDef=[['today','اليوم','#i-today'],['routine','روتيني','#i-steps'],['products','المنتجات','#i-search'],['track','تقدّمي','#i-chart'],['account','حسابي','#i-user']];
const TOP=['today','track','routine','products','mylib','account'];
const flowHome=['sections','gate','q','review','result','compare','step','print','added'];
const trkScr=['jnote','jphoto','skprep','skcam','skproc','skrep','skzone','skcmp','skexp'];
const ZTAB={xacc:'account',xpref:'account',xprof:'account',xedit:'account',xbuy:'products',xtrv:'routine',xlite:'routine',xrun:'today',xstory:'track',xskp:'track',vpack:'products',vpacks:'products',vshop:'products',vshopadd:'products',vtrip:'products',vbuy:'products',vhist:'products'};
const activeTab=ZTAB[scr]?ZTAB[scr]:trkScr.includes(scr)?'track':(flowHome.includes(scr)||scr==='home')?'today':(scr==='product'?'products':(scr==='rcheck'||scr==='react'||scr==='mylib')?'routine':scr);
const tabs=tabsDef.map(([k,l,ic])=>{const on=activeTab===k;return {label:l,icon:ic,cur:on?'page':'false',col:on?'#3F2B4E':'#675674',bg:on?'#EEE9F4':'transparent',hasCount:false,count:'',aria:l,go:go(k)};});
const secCards=ORDER.map(k=>{const on=secs.includes(k),s=SEC[k];return {label:s.label,icon:s.icon,tint:s.tint,desc:s.desc,on,bg:on?T50[s.tint]:'#FFFFFF',bc:on?s.main:'#E2DAEA',fg:s.main==='#6E724F'?'#555A3A':s.main,dotBg:on?s.main:'transparent',dotBd:on?s.main:'#675674',
toggle:()=>{const n=on?secs.filter(x=>x!==k):[...secs,k];set({secs:ORDER.filter(x=>n.includes(x))});}};});
const curAns=a[cq.id];
const okv=(v)=>Array.isArray(v)?v.length>0:!!v;
const answeredN=path.filter(q=>okv(a[q.id])).length;const hasAns=answeredN>0,doneAns=path.length>0&&answeredN===path.length;
const firstUn=Math.max(path.findIndex(q=>!okv(a[q.id])),0);
const multi=!!cq.m;
const qopts=cq.o.filter(([v])=>v!=='u').map(([v,l])=>{const on=multi?(Array.isArray(curAns)&&curAns.includes(v)):curAns===v,isUo=v==='u';return {label:l,on,u:isUo,cls:isUo?'u':'',showOther:multi&&v==='o'&&on,otherVal:a[cq.id+'o']||'',onOther:(e)=>set({answers:{...a,[cq.id+'o']:e&&e.target?e.target.value:''}}),fw:on?600:500,bc:on?sc.main:'#E2DAEA',bg:on?sc.tint:'#FFFFFF',dotBg:on?sc.main:'transparent',dotBd:on?sc.main:'#675674',rad:multi?'8px':'50%',
pick:()=>{let n;if(multi){const cu=Array.isArray(curAns)?curAns:[];if(cu.includes(v))n=cu.filter(x=>x!==v);else if(v==='n'||v==='u')n=[v];else n=[...cu.filter(x=>x!=='n'&&x!=='u'),v];}else n=v;set({answers:{...a,[cq.id]:n}});}};});
const otherOn=multi&&Array.isArray(curAns)&&curAns.includes('o');
const uOn=multi?(Array.isArray(curAns)&&curAns.includes('u')):curAns==='u';
const uChipBg=uOn?'#E3DCF0':'#FFFFFF';
const uPick=()=>set({answers:{...a,[cq.id]:uOn?(multi?[]:null):(multi?['u']:'u')}});
const qOff=multi?(!(Array.isArray(curAns)&&curAns.length)||(otherOn&&!(a[cq.id+'o']||'').trim())):!curAns;
const sPath=path.filter(q=>q.s===cq.s);const sn=Math.max(sPath.findIndex(q=>q.id===cq.id),0)+1,sN=Math.max(sPath.length,1);
const ci=secs.indexOf(cq.s);
const qsegs=secs.map((k,i)=>{const d=SEC[k];return {label:d.label,main:d.main==='#6E724F'?'#555A3A':d.main,w:i<ci?'100%':i===ci?Math.round(sn/sN*100)+'%':'0%',col:i===ci?'#3F2B4E':'#675674',fw:i===ci?600:500};});
const xq=(XS[rsec]||[]).map(id=>QS.find(q=>q.id===id)).filter(q=>q&&(!q.w||q.w(a))).map(q=>({t:q.t,opts:q.o.map(([v,l])=>{const on=a[q.id]===v;return {label:l,on,bg:on?SEC[rsec].tint:'#FFFFFF',bc:on?SEC[rsec].main:'#E2DAEA',pick:()=>set({answers:{...a,[q.id]:on?undefined:v}})};})}));
const last=qi>=N-1;
const nextQ=()=>{if(c.editing){set({screen:'review',editing:false});top();return;}
const np=this.path(secs,a);if(qi+1<np.length){set({qi:qi+1});}else{set({screen:'review'});}top();};
const backQ=()=>{if(c.editing){set({screen:'review',editing:false});}else if(qi>0){set({qi:qi-1});}else{set({screen:c.faceOnly?'home':'sections'});}top();};
const revGroups=secs.map(k=>{const s=SEC[k];return {label:s.label,icon:s.icon,bg:s.tint,rows:path.filter(q=>q.s===k).map(q=>({q:q.k,a:this.ans(q.id,a[q.id],a)||'لم تُجب بعد',u:isU(a[q.id]),aria:'تعديل إجابة: '+q.k,edit:()=>{set({screen:'q',qi:path.findIndex(x=>x.id===q.id),editing:true});top();}}))};});
const rtabs=secs.map(k=>{const s=SEC[k],on=k===rsec;return {sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,label:s.label,icon:s.icon,on,bg:on?s.tint:'#FFFFFF',bc:on?s.main:'#E2DAEA',pick:()=>set({rsec:k})};});
const detS=STEPS.find(x=>x.id===c.step)||STEPS[0];
const detR=this.resFor(detS.s,a).steps.find(x=>x.id===detS.id)||{...detS,unc:detS.u};
const dAdded=inR('s:'+detS.id);
const dt={t:detS.t,why:detS.why,lim:detS.lim,label:SEC[detS.s].label,icon:SEC[detS.s].icon,bg:SEC[detS.s].tint,ul:UL[detR.unc],uexp:UEXP[detR.unc],
dots:[0,1,2].map(i=>({bg:i<3-detR.unc?'#3F2B4E':'#E2DAEA'})),hasSrc:detS.src,noSrc:!detS.src,
rel:detS.rel.filter(r=>a[r]).map(r=>({q:(QS.find(x=>x.id===r)||{}).k,a:this.ans(r,a[r],a)})),
added:dAdded,aicon:dAdded?'#i-check':'#i-plus',addLabel:dAdded?'أُضيفت إلى روتيني. اضغطي للإزالة':'أضيفي إلى روتيني',toggle:()=>this.toggleR(stepItem(detS))};
dt.hasRel=dt.rel.length>0;
const pvOn=!!c.pv&&Array.isArray(c.pv.secs);
const D2=(d)=>Number(d.slice(8))+' '+MONTHS[Number(d.slice(5,7))-1];
const pvDate=pvOn?D2(c.pv.d):'';
const pvAgoN=pvOn?Math.max(0,Math.round((new Date(c.today+'T12:00:00')-new Date(c.pv.d+'T12:00:00'))/86400000)):0;
const pa=pvOn?c.pv.a:{};
const qShown=(q,x)=>!q.w||q.w(x);
const qEv=(q,x)=>qShown(q,x)?JSON.stringify(x[q.id]===undefined?null:x[q.id]):'null';
const qLab=(q,x)=>qShown(q,x)?(this.ans(q.id,x[q.id],x)||'لم تُجب'):'لا ينطبق';

const pvList=c.pvh||(c.pv?[c.pv]:[]);
const pvhMany=pvList.length>1&&pvOn;
const pvhOpts=pvList.map(x=>{const on=pvOn&&c.pv.d===x.d;return {label:D2(x.d),on,bg:on?'#E3DCF0':'#FFFFFF',bc:on?'#77629A':'#E2DAEA',pick:()=>{set({pv:x});top();}};});
const srcAll=STEPS;const srcNo=STEPS.filter(x=>!x.src);
const srcRows=(c.srf==='none'?srcNo:srcAll);
const srcGroups=['face','hair','body'].map(k=>({label:SEC[k].label,bg:SEC[k].tint,icon:SEC[k].icon,rows:srcRows.filter(x=>x.s===k).map(x=>({t:x.t,ul:UL[x.u],cbg:CBG[x.u],hs:!!x.src,stxt:'المصدر مرتبط بهذي الخطوة',sst:x.src?'background:#FFFFFF;border:1px dashed #675674;white-space:normal':'background:#E4D8DF;white-space:normal'}))})).filter(g=>g.rows.length>0);
const nudOn=false;
const stpTxt=(n)=>n===1?'خطوة واحدة':n===2?'خطوتان':n+' '+(n<=10?'خطوات':'خطوة');
const cmpSecs=pvOn?secs.filter(k=>c.pv.secs.includes(k)):[];
const cmpSkip=pvOn?[...secs.filter(k=>!c.pv.secs.includes(k)),...c.pv.secs.filter(k=>!secs.includes(k))].filter(k=>SEC[k]):[];
let nCh=0,nAdd=0,nGone=0;
const cmpGroups=cmpSecs.map(k=>{const s=SEC[k];
const chQ=QS.filter(q=>q.s===k&&qEv(q,a)!==qEv(q,pa));
const ra=this.resFor(k,a).steps,rp=this.resFor(k,pa).steps;
const addS=ra.filter(x=>!rp.some(y=>y.id===x.id)),goneS=rp.filter(x=>!ra.some(y=>y.id===x.id)),same=ra.filter(x=>rp.some(y=>y.id===x.id));
nCh+=chQ.length;nAdd+=addS.length;nGone+=goneS.length;
const keepTxt=same.length===0?'':same.length===1?'خطوة واحدة بقيت كما هي.':same.length===2?'خطوتان بقيتا كما هما.':same.length+' '+(same.length<=10?'خطوات':'خطوة')+' بقيت كما هي.';
return {label:s.label,icon:s.icon,bg:s.tint,none:chQ.length===0&&addS.length===0&&goneS.length===0,hasAns:chQ.length>0,ans:chQ.map(q=>({q:q.k,was:qLab(q,pa),now:qLab(q,a)})),hasAdd:addS.length>0,add:addS.map(x=>({t:x.t,aria:'تفاصيل الخطوة: '+x.t,open:go('step',{step:x.id,rsec:k})})),hasGone:goneS.length>0,gone:goneS.map(x=>({t:x.t,inR:inR('s:'+x.id)})),hasKeep:keepTxt!=='',keepTxt};});
const cmpCard=pvOn&&cmpSecs.length>0&&nCh>0;
const cmpSame=pvOn&&cmpSecs.length>0&&nCh===0;
const cmpTitle=nCh===1?'تغيّرت إجابة واحدة منذ '+pvDate:nCh===2?'تغيّرت إجابتان منذ '+pvDate:'تغيّرت '+nCh+' '+(nCh<=10?'إجابات':'إجابة')+' منذ '+pvDate;
const cmpSub=(nAdd||nGone)?'الخطوات المقترحة: '+(nAdd?'أُضيفت '+stpTxt(nAdd):'')+(nAdd&&nGone?'، و':'')+(nGone?'لم تعد مقترحة '+stpTxt(nGone):'')+'.':'الخطوات المقترحة بقيت كما هي.';
const cmpNote=cmpSkip.length===0?'':cmpSkip.length===1?'لا مقارنة لقسم «'+SEC[cmpSkip[0]].label+'» لأنه ليس ضمن إجاباتك في المرتين.':'لا مقارنة للأقسام '+cmpSkip.map(k=>'«'+SEC[k].label+'»').join(' و')+' لأنها ليست ضمن إجاباتك في المرتين.';
const printGroups=secs.map(k=>{const r=this.resFor(k,a);return {label:SEC[k].label,main:SEC[k].main,summary:r.summary,steps:r.steps.map(s=>({t:s.t,why:s.why,ul:UL[s.unc],lim:s.lim,srcText:s.src?'المصدر مرتبط بهذي الخطوة':'يُضاف بعد المراجعة'}))};});
const inWk=(r)=>isAdv(r)?false:r.kind==='rx'?!!r.per:(r.per&&(TIMES[r.sec]||[]).some(x=>x[0]===r.per));
const rtItemsAll=c.routine.filter(r=>r.sec===c.rtab);
const ldRec=c.ld?c.lib.find(l=>l.key===c.ld):null,ldInR=ldRec&&c.routine.some(r=>r.key===ldRec.key);
const TD=c.today,logHas=(d,k,p)=>c.logs.some(l=>l.d===d&&l.k===k&&l.p===p);
const isEss=(r)=>r.kind==='rx'||/غسول|واقي|مرطّب|مرطب|شامبو|لوشن/.test(r.title);const liteOnT=(c.x||{}).lite===TD;
const tdDue=[];c.routine.forEach(r=>{dueOn(planAt(r,c.ph,TD),TD).forEach(per=>tdDue.push({r,per}));});
tdDue.sort((a,b)=>POR.indexOf(a.per)-POR.indexOf(b.per)||c.routine.indexOf(a.r)-c.routine.indexOf(b.r));
const tdAll=tdDue.slice();if(liteOnT){for(let i=tdDue.length-1;i>=0;i--){if(!isEss(tdDue[i].r))tdDue.splice(i,1);}}
const tdDone=tdDue.filter(x=>logHas(TD,x.r.key,x.per)).length;
const togLog=(x)=>{const has=logHas(TD,x.r.key,x.per);set({logs:has?c.logs.filter(l=>!(l.d===TD&&l.k===x.r.key&&l.p===x.per)):[...c.logs,{d:TD,k:x.r.key,p:x.per,t:x.r.title}]});};
const tdRows=tdDue.map((x,i)=>{const r=x.r,done=logHas(TD,r.key,x.per),first=i===0||tdDue[i-1].per!==x.per,grp=tdDue.filter(y=>y.per===x.per),dn=grp.filter(y=>logHas(TD,y.r.key,y.per)).length,pr=r.prod&&PRODUCTS.find(z=>z.id===r.prod);return {hasHead:first,head:PN[x.per]+' ('+dn+' من '+grp.length+')',title:r.title,sub:SEC[r.sec].label+(pr?' · '+pr.n:'')+(r.kind==='rx'?' · علاج موصوف':''),isRx:r.kind==='rx',done,bg:done?'#F2F3EB':'#FFFFFF',bc:done?'#555A3A':'#8A7F96',fill:done?'#555A3A':'transparent',chkCls:done&&c.lastTog===r.key+'|'+x.per?'ic sm draw':'ic sm',sic:stepIc(r.title+' '+(pr?pr.n:''),r.sec),stn:SEC[r.sec].tint,aria:(done?'تم: ':'سجّلي: ')+r.title+'، '+PN[x.per],tog:()=>{set({lastTog:r.key+'|'+x.per});togLog(x);}};});
const nonAdv=c.routine.filter(r=>!isAdv(r)),tdUns=nonAdv.filter(r=>!r.per).length,tdSched=nonAdv.some(r=>r.per&&!r.paused);
const dLabel=(d)=>DAYN[dowOf(d)]+' '+Number(d.slice(8))+' '+MONTHS[Number(d.slice(5,7))-1];
const days7=[-6,-5,-4,-3,-2,-1,0].map(i=>addD(TD,i));
const stMap={};c.logs.forEach(l=>{if(!stMap[l.k]||l.d<stMap[l.k])stMap[l.k]=l.d;});
// أول يوم يُحسب لكل خطوة: أبكر تأكيد لها أو تاريخ إضافتها. لا نحسب أيامًا سبقت استخدامها.
const startOf=(k)=>{const h=(c.ph||{})[k],a=h?(h.find(e=>e.from!=='0000-00-00'&&!e.gone)||{}).from:undefined;return [stMap[k],a].filter(Boolean).sort()[0]||TD;};
const expOf=(d)=>{const o=[];c.routine.forEach(r=>{if(d<startOf(r.key))return;dueOn(planAt(r,c.ph,d),d).forEach(per=>o.push({k:r.key,p:per,t:r.title,sec:r.sec}));});return o;};
const trk=days7.map(d=>{const e=expOf(d),dn=e.filter(x=>logHas(d,x.k,x.p)).length;return {d,e,dn};});
const tkExp=trk.reduce((a,x)=>a+x.e.length,0),tkDone=trk.reduce((a,x)=>a+x.dn,0);
const wlogs=c.logs.filter(l=>l.d>=days7[0]&&l.d<=TD);
const tkKeys=[...new Set([...trk.flatMap(x=>x.e.map(y=>y.k)),...wlogs.map(l=>l.k)])];
const tkSteps=tkKeys.map(k=>{const r=c.routine.find(x=>x.key===k),ex=trk.reduce((a,x)=>a+x.e.filter(y=>y.k===k).length,0),dn=trk.reduce((a,x)=>a+x.e.filter(y=>y.k===k&&logHas(x.d,y.k,y.p)).length,0),lg=wlogs.filter(l=>l.k===k),h=c.ph[k],chg=!!(h&&h.some(e=>e.from!=='0000-00-00'&&e.from>=days7[0]&&!e.gone)),gone=!r;return {title:r?r.title:(lg[0]?lg[0].t:''),count:ex>0?dn+' من '+ex:'سُجّل '+lg.length+' مرة',pct:ex>0?Math.round(Math.min(1,dn/ex)*100)+'%':'0%',hasBar:ex>0,gone,chg,aria:(r?r.title:lg[0].t)+': '+(ex>0?dn+' من '+ex:'سُجّل '+lg.length+' مرة')};});
const tkStrip=trk.map(x=>{const n=x.e.length,full=n>0&&x.dn>=n,part=n>0&&x.dn>0&&!full;return {s:DAYS[dowOf(x.d)],lc:x.d===TD?'#3F2B4E':'#675674',lw:x.d===TD?700:400,dot:x.d===TD?'#3F2B4E':'transparent',txt:n===0?'':full?'✓':String(x.dn),bg:full?'#3F2B4E':part?'#E3DCF0':'transparent',bc:n===0?'#E2DAEA':full?'#3F2B4E':part?'#77629A':'#B9AEC6',col:full?'#FFFFFF':'#3F2B4E',bs:n===0?'dashed':'solid',aria:dLabel(x.d)+': '+(n===0?'لا خطوات':x.dn+' من '+n)};});
const tkHist=[...days7].reverse().map(d=>({d,ls:c.logs.filter(l=>l.d===d)})).filter(x=>x.ls.length>0).map(x=>({head:dLabel(x.d),lines:x.ls.map(l=>({t:l.t+' · '+PN[l.p]}))}));
const stkUnit=(n)=>n===1?'يوم':n===2?'يومان':n<=10?'أيام':'يومًا';
const stkRows=ORDER.filter(k=>nonAdv.some(r=>r.sec===k&&r.per&&!r.paused)).map(k=>{const mine=(d)=>expOf(d).filter(x=>x.sec===k);
const keys=new Set(c.routine.filter(r=>r.sec===k).map(r=>r.key));
const ds=c.logs.filter(l=>keys.has(l.k)).map(l=>l.d).sort();const first=ds[0]||null;
let run=0,best=0;const st={};
if(first){const span=Math.min(365,Math.max(0,Math.round((new Date(TD+'T12:00:00')-new Date(first+'T12:00:00'))/86400000)));
for(let i=-span;i<=0;i++){const d=addD(TD,i),e=mine(d),n=e.length,dn=e.filter(x=>logHas(d,x.k,x.p)).length;const sv=n===0?'off':dn===n?'full':d===TD?'open':'miss';st[d]=sv;if(sv==='full'){run++;if(run>best)best=run;}else if(sv==='miss')run=0;}}
const tE=mine(TD),tDn=tE.filter(x=>logHas(TD,x.k,x.p)).length,tS=tE.length===0?'off':tDn===tE.length?'full':'open';
const kind=!first?'new':run===0&&best===0?'start':run===0?'reset':tS==='full'?'full':'live';
const short=kind==='new'?'ابدئي بتأكيد أول خطوة':kind==='start'?'أكملي يومًا كاملًا لتبدئي':kind==='reset'?'ابدئي من جديد حين يناسبك':tS==='full'?'اكتمل اليوم':tS==='off'?'لا خطوات اليوم':'اليوم مفتوح';
const long=kind==='new'?'ابدئي بتأكيد أول خطوة من هذا القسم':kind==='start'?'أكملي كل خطوات يوم واحد من هذا القسم ليبدأ العدّ':kind==='reset'?'ابدئي من جديد حين يناسبك. لا شيء يستعجلك':tS==='full'?'اكتمل اليوم':tS==='off'?'لا خطوات لهذا القسم اليوم، والعدّ كما هو':'اليوم مفتوح. تقدرين تكمّلينه حين يناسبك';
const dots=[];for(let i=-13;i<=0;i++){const d=addD(TD,i);let sv=st[d]||(d===TD&&tE.length>0?'open':'off');dots.push({bg:sv==='full'?'#3F2B4E':'transparent',bc:sv==='full'?'#3F2B4E':sv==='open'?'#3F2B4E':sv==='miss'?'#B9AEC6':'#E2DAEA',bs:sv==='open'?'dashed':sv==='off'?'dotted':'solid',w:sv==='off'?'6px':'10px',h:sv==='off'?'6px':'10px'});}
const nF=dots.filter(x=>x.bg==='#3F2B4E').length;
const bestTxt=best===0?'':(run===best&&run>1)?'هذي أطول مدة متتالية لك':'أطول مدة متتالية لك: '+best+' '+stkUnit(best);
const s=SEC[k];
return {hasDots:kind!=='new',label:s.label,icon:s.icon,tint:s.tint,main:s.main,num:String(run),unit:stkUnit(run),short,long,bestTxt,hasBest:bestTxt!=='',dots,aria:'الأيام المتتالية في '+s.label+': '+(run===0?'لا أيام متتالية':run+' '+stkUnit(run))+'. '+short+(bestTxt?'. '+bestTxt:''),dotsAria:'آخر 14 يومًا، اكتمل منها '+nF+' يومًا'};});
const trg=c.trg||'w',TRN=({w:7,m:30,q:91,y:365})[trg]||7;
const firstLog=c.logs.map(l=>l.d).sort()[0]||null;
const spanD=firstLog?Math.round((new Date(TD+'T12:00:00')-new Date(firstLog+'T12:00:00'))/86400000)+1:0;
const rngD=(n,off)=>{const o=[];for(let i=-(n-1)-off;i<=-off;i++)o.push(addD(TD,i));return o;};
const trDays=rngD(TRN,0),prevDays=rngD(TRN,TRN);
const expC=(d)=>{const e=expOf(d);return d===TD?e.filter(x=>logHas(d,x.k,x.p)):e;};
const dnOf=(d,fn)=>{const e=expC(d).filter(fn||(()=>true));return {e:e.length,d:e.filter(x=>logHas(d,x.k,x.p)).length};};
const sumRng=(ds,fn)=>ds.reduce((a,d)=>{const r=dnOf(d,fn);return {e:a.e+r.e,d:a.d+r.d};},{e:0,d:0});
const trS=sumRng(trDays),prS=sumRng(prevDays);
const trPctOn=spanD>=7&&trS.e>0,trCmpOn=spanD>=2*TRN&&prS.e>0&&trS.e>0,trFew=spanD>0&&spanD<7;
const pcOf=(a)=>a.e>0?Math.round(a.d/a.e*100):0;
const TRL=({w:'آخر 7 أيام',m:'آخر 30 يومًا',q:'آخر 3 أشهر',y:'آخر سنة'})[trg];
const trOpts=[['w','أسبوع'],['m','شهر'],['q','3 أشهر'],['y','سنة']].map(([k,l])=>{const on=trg===k;return {label:l,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>set({trg:k})};});
const trSec=ORDER.map(k=>{const a=sumRng(trDays,x=>x.sec===k),sm=SEC[k],sr=stkRows.find(z=>z.label===sm.label);return {k,a,label:sm.label,icon:sm.icon,tint:sm.tint,bar:sm.main,cnt:a.e+' / '+a.d,pctOn:trPctOn,pct:pcOf(a)+'%',cnt2:a.d+' من '+a.e,aria:sm.label+': '+a.d+' من '+a.e+(trPctOn?'، '+pcOf(a)+'%':''),stk:''};}).filter(x=>x.a.e>0);
const hmY=Number(TD.slice(0,4)),hmMo=Number(TD.slice(5,7)),hmDim=new Date(hmY,hmMo,0).getDate(),hmPre=TD.slice(0,8),hmFirst=dowOf(hmPre+'01'),hmSelD=c.hd&&c.hd.slice(0,7)===TD.slice(0,7)?c.hd:TD;
const LV=[['#F0EEF3','#3F2B4E','1px dashed #E2DAEA'],['#E3DCF0','#3F2B4E','1px solid #E3DCF0'],['#B9AEC6','#3F2B4E','1px solid #B9AEC6'],['#77629A','#FFFFFF','1px solid #77629A'],['#3F2B4E','#FFFFFF','1px solid #3F2B4E']];
const hmCells=[];for(let i=0;i<hmFirst;i++)hmCells.push({blank:true,day:false});
for(let dd=1;dd<=hmDim;dd++){const d=hmPre+String(dd).padStart(2,'0'),fut=d>TD,e=expOf(d),dn=e.filter(x=>logHas(d,x.k,x.p)).length,n=e.length;
const lv=fut||n===0?0:dn===0?0:dn>=n?4:dn/n>=.67?3:dn/n>=.34?2:1;const sel=d===hmSelD;
hmCells.push({blank:false,day:true,n:String(dd),bg:fut?'transparent':LV[lv][0],fg:fut?'#675674':LV[lv][1],bd:sel?'2px solid #3F2B4E':(d===TD?'2px solid #675674':(fut||n===0?'1px dashed #E2DAEA':LV[lv][2])),fw:d===TD?700:500,sel,pick:()=>set({hd:d}),aria:dLabel(d)+': '+(fut?'لم يأتِ بعد':n===0?'لا خطوات مجدولة':dn+' من '+n)});}
const hmSE=expOf(hmSelD),hmSDn=hmSE.filter(x=>logHas(hmSelD,x.k,x.p)).length;
const hmSel=dLabel(hmSelD)+': '+(hmSelD>TD?'لم يأتِ بعد':hmSE.length===0?'لا خطوات مجدولة':hmSDn+' من '+hmSE.length+(hmSelD===TD&&hmSDn<hmSE.length?' (اليوم مفتوح)':''));
const hmOn=trg==='m'&&c.routine.some(r=>r.per&&!r.paused);
const patN=Math.max(TRN,28),patDays=rngD(patN,0),patOn=spanD>=14&&sumRng(patDays).e>=10,patLock=spanD>0&&spanD<14;
const wdA=[0,1,2,3,4,5,6].map(w=>sumRng(patDays.filter(d=>dowOf(d)===w)));
const wdBest=wdA.reduce((b,a,i)=>a.e>=2&&(b<0||pcOf(a)>pcOf(wdA[b]))?i:b,-1);
const patWd=wdA.map((a,i)=>({l:DAYS[i],h:(a.e>0?Math.max(6,Math.round(pcOf(a)*.64)):4)+'px',bg:i===wdBest?'#3F2B4E':(a.e>0?'#B9AEC6':'#E2DAEA')}));
const patWdT='حسب يوم الأسبوع',patWdS='آخر '+patN+' يومًا. العمود الأغمق هو الأعلى.';
const patWdA='نسبة المؤكَّد حسب اليوم: '+wdA.map((a,i)=>DAYN[i]+' '+(a.e>0?pcOf(a)+'%':'لا خطوات')).join('، ');
const amA=sumRng(patDays,x=>x.p==='am'),pmA=sumRng(patDays,x=>x.p==='pm');
const patPdOn=amA.e>=3&&pmA.e>=3;
const patPd=[['صباحًا',amA],['مساءً',pmA]].map(([l,a])=>({l,t:a.d+' من '+a.e,pct:pcOf(a)+'%',aria:l+': '+a.d+' من '+a.e+'، '+pcOf(a)+'%'}));
const patNotes=[];
if(wdBest>=0)patNotes.push('أعلى يوم تأكيدًا: '+DAYN[wdBest]+' ('+wdA[wdBest].d+' من '+wdA[wdBest].e+').');
if(patPdOn&&pcOf(amA)!==pcOf(pmA))patNotes.push((pcOf(amA)>pcOf(pmA)?'الصباح':'المساء')+' أكثر تأكيدًا من '+(pcOf(amA)>pcOf(pmA)?'المساء':'الصباح')+' في هذي الفترة.');
const secP=ORDER.map(k=>({k,a:sumRng(patDays,x=>x.sec===k)})).filter(x=>x.a.e>=3);
if(secP.length>1){const b=secP.reduce((m,x)=>pcOf(x.a)>pcOf(m.a)?x:m);if(pcOf(b.a)>0)patNotes.push('أعلى قسم تأكيدًا: '+SEC[b.k].label+' ('+pcOf(b.a)+'%).');}
const patNotesL=patNotes.slice(0,3).map(t=>({t}));
const msFirst=TD.slice(0,8)+'01',msDays=[];for(let d=msFirst;d<=TD;d=addD(d,1))msDays.push(d);
const msS=sumRng(msDays),msFull=msDays.filter(d=>{const r=dnOf(d);return r.e>0&&r.d===r.e;}).length;
const msWd=[0,1,2,3,4,5,6].map(w=>sumRng(msDays.filter(d=>dowOf(d)===w)));
const msBestWd=msWd.reduce((b,a,i)=>a.e>=2&&(b<0||pcOf(a)>pcOf(msWd[b]))?i:b,-1);
const msSecs=ORDER.map(k=>({k,a:sumRng(msDays,x=>x.sec===k)})).filter(x=>x.a.e>=3);
const msBestSec=msSecs.length>1?msSecs.reduce((m,x)=>pcOf(x.a)>pcOf(m.a)?x:m):null;
const msLast=addD(TD,1).slice(8)==='01';
const msOn=(msLast||P.ms==='1')&&c.msd!==TD.slice(0,7)&&c.logs.length>0;
const msRows=[{l:'المؤكَّد من المجدول',v:msS.d+' من '+msS.e}];
if(spanD>=7&&msS.e>0){msRows.push({l:'أيام اكتملت كلها',v:String(msFull)});if(msBestSec&&pcOf(msBestSec.a)>0)msRows.push({l:'أعلى قسم تأكيدًا',v:SEC[msBestSec.k].label+' · '+pcOf(msBestSec.a)+'%'});if(msBestWd>=0)msRows.push({l:'أعلى يوم تأكيدًا',v:DAYN[msBestWd]});}
const msT='ملخّص '+MONTHS[hmMo-1];
const lastOf=(k)=>{const ds=c.logs.filter(l=>l.k===k).map(l=>l.d).sort();return ds.length?ds[ds.length-1]:null;};
const agoTxt=(d)=>{if(!d)return 'لم تُسجَّل بعد';const n=Math.round((new Date(TD+'T12:00:00')-new Date(d+'T12:00:00'))/86400000);return n===0?'آخر مرة: اليوم':n===1?'آخر مرة: أمس':'آخر مرة: قبل '+n+' '+(n<=10?'أيام':'يومًا');};
const bucketsOf=(k)=>{const sz=trg==='y'?30:trg==='q'?7:1,out=[];for(let i=0;i<trDays.length;i+=sz){const ds=trDays.slice(i,i+sz);const a=sumRng(ds,x=>x.k===k);out.push(a);}return out;};
const trKeys=[...new Set([...trDays.flatMap(d=>expC(d).map(x=>x.k)),...c.logs.filter(l=>l.d>=trDays[0]&&l.d<=TD).map(l=>l.k)])];
const trSxSet=c.sx||[];
const trSteps=trKeys.map(k=>{const r=c.routine.find(x=>x.key===k),a=sumRng(trDays,x=>x.k===k),lg=c.logs.filter(l=>l.k===k&&l.d>=trDays[0]&&l.d<=TD),h=c.ph[k],chg=!!(h&&h.some(e=>e.from!=='0000-00-00'&&e.from>=trDays[0]&&!e.gone)),gone=!r,sid=k.indexOf('s:')===0?k.slice(2):null,st=sid?STEPS.find(z=>z.id===sid):null,open=trSxSet.includes(k),title=r?r.title:(lg[0]?lg[0].t:'');
const bars=bucketsOf(k).map(b=>({h:(b.e>0?Math.max(4,Math.round(b.d/b.e*28)):3)+'px',bg:b.e===0?'#E2DAEA':b.d===0?'#E2DAEA':(r?SEC[r.sec].main:'#77629A')}));
const cnt=a.e>0?a.d+' من '+a.e:'سُجّل '+lg.length+' مرة';
return {title,sub:r?SEC[r.sec].label:'',hasSub:!!r,count:cnt,bars,hasBars:a.e>0,last:agoTxt(lastOf(k)),chg,gone,hasWhy:!!st,why:st?st.why:'',lim:st?st.lim:'',hasSrc:!!(st&&st.src),open,tgl:open?'أخفي الفايدة':'ما فايدتها؟',tog:()=>set({sx:open?trSxSet.filter(z=>z!==k):[...trSxSet,k]}),aria:title+': '+cnt+'. '+agoTxt(lastOf(k)),sec:r?ORDER.indexOf(r.sec):9,ord:r?c.routine.indexOf(r):999};}).sort((x,y)=>x.sec-y.sec||x.ord-y.ord);
const edItem=c.ed?c.routine.find(r=>r.key===c.ed):null;
const rtTabs=ORDER.map(k=>{const s=SEC[k],on=k===c.rtab;return {sbg:on?s.tint:'transparent',sh:on?'inset 0 0 0 1.5px '+s.main:'none',fw:on?600:500,label:s.label,icon:s.icon,icCol:s.main,on,count:c.routine.filter(r=>r.sec===k).length,bg:on?s.tint:'#FFFFFF',bc:on?s.main:'#E2DAEA',pick:()=>set({rtab:k})};});
const rtKeys=(TIMES[c.rtab]||[]).map(x=>x[0]);
const grpOf=(r)=>isAdv(r)?'adv':r.kind==='rx'?'rx':(r.per&&rtKeys.includes(r.per)?r.per:'u');
const gOrd=['u',...rtKeys.filter(k=>k==='both'),...rtKeys.filter(k=>k!=='both'),'rx','adv'];
const rtSorted=[...rtItemsAll].sort((a,b)=>gOrd.indexOf(grpOf(a))-gOrd.indexOf(grpOf(b))||rtItemsAll.indexOf(a)-rtItemsAll.indexOf(b));
const wkToday=new Date(c.today+'T12:00:00').getDay();
const wkSel=(c.wd===null||c.wd===undefined)?wkToday:c.wd;
const wkAll=rtSorted.filter(inWk);
const wkPausedN=wkAll.filter(r=>r.paused).length;
const wkDayList=DAYN.map((nm,i)=>{const its=wkAll.filter(r=>!r.paused&&(r.days||[]).includes(i));const n=its.length;const open=wkSel===i;
return {name:nm,isToday:i===wkToday,open,bt:i===0?'0':'1px solid #E8E2EE',rot:open?'rotate(-90deg)':'none',countTxt:n===0?'لا شيء':n===1?'خطوة واحدة':n===2?'خطوتان':n+' '+(n<=10?'خطوات':'خطوة'),empty:n===0,pick:()=>set({wd:i}),
items:its.map(r=>{const pn=perName(r.sec,r.per);return {title:r.title,per:pn,aria:'تعديل: '+r.title+(pn?'، '+pn:'')+'، '+daysLbl(r.days),edit:()=>set({ed:r.key})};})};});
const pqOf=(r)=>{const sid=r.key.startsWith('s:')?r.key.slice(2):null;const pr=r.prod&&PRODUCTS.find(x=>x.id===r.prod);return r.kind==='product'?PRODUCTS.find(x=>x.id===r.key.slice(2)):pr;};
const setPlan=(r,o)=>{const nx={...r,...o};const rt=c.routine.map(x=>x.key===r.key?nx:x);let fq=c.fqm||{};const pq=pqOf(r);if(pq&&nx.per&&nx.days&&(o.days||o.per||o.rec!==undefined))fq={...fq,[pq.id]:wkDoses(nx)};set({routine:rt,fqm:fq,ph:phSet(c.ph||{},r,nx,c.today)});};
const wkHead=DAYS.map((s,i)=>{const n=wkDayList[i].items.length,t=i===wkToday,sl=i===wkSel;return {s,sel:sl,n:String(n),fw:t?700:500,bg:sl?'#E3DCF0':'transparent',dot:t?'#3F2B4E':'transparent',aria:DAYN[i]+(t?'، اليوم':'')+'، '+(n===0?'لا شيء':n===1?'خطوة واحدة':n===2?'خطوتان':n+' '+(n<=10?'خطوات':'خطوة')),pick:()=>set({wd:i})};});
const wkRows=wkAll.map((r,ri)=>{const hd=perName(r.sec,r.per)||'غير محدد',first=ri===0||(perName(wkAll[ri-1].sec,wkAll[ri-1].per)||'غير محدد')!==hd;const pn=perName(r.sec,r.per);return {first,head:hd,title:r.title,paused:!!r.paused,op:r.paused?0.6:1,edit:()=>set({ed:r.key}),aria:'تعديل: '+r.title+(pn?'، '+pn:'')+'، '+daysLbl(r.days)+(r.paused?'، موقوف':''),cells:DAYS.map((_,i)=>{const on=(r.days||[]).includes(i);return {bg:i===wkSel?'#F0EEF3':'transparent',fill:on&&!r.paused?'#3F2B4E':on?'#FFFFFF':'#E2DAEA',bd:on&&r.paused?'2px solid #948AA3':'0'};})};});
const wkSelD=wkDayList[wkSel];
const cpTargets=DAYS.map((_,i)=>i).filter(i=>i!==c.cp);
const cpSet=c.cps||[];
const cpSrc=(c.cp===null||c.cp===undefined)?[]:wkAll.filter(r=>!r.paused&&(r.days||[]).includes(c.cp));
const cpApply=()=>{if(!cpSet.length||!cpSrc.length)return;const oldR=c.routine,oldF=c.fqm||{},oldP=c.ph||{};let rt=oldR,fq=oldF,ph=oldP;cpSrc.forEach(r=>{const cur=rt.find(x=>x.key===r.key)||r;const nx={...cur,days:[...new Set([...(cur.days||[]),...cpSet])].sort()};rt=rt.map(x=>x.key===r.key?nx:x);const pq=pqOf(r);if(pq&&nx.per&&nx.days)fq={...fq,[pq.id]:wkDoses(nx)};ph=phSet(ph,cur,nx,c.today);});const nm=DAYN[c.cp];set({routine:rt,fqm:fq,ph,cp:null,cps:[]});this.toast('نُسخت خطوات '+nm+' إلى '+cpSet.length+(cpSet.length===1?' يوم':cpSet.length===2?' يومين':' أيام'),()=>{this.setState({routine:oldR,fqm:oldF,ph:oldP,toast:null});});};
const NFT=[['chk','تنبيهات فحص الروتين','عند وجود خطوتين تحتاجان مراجعة']];
const nfIn=c.acct==='in';
const nfChkA=this.check(c).alerts.filter(x=>x.cat!=='معلومات');const nfHasR=(c.routine||[]).length>0;const nfReal=nfChkA.map((al,i)=>({k:'ra'+i,t:'chk',ic:'#i-swap',tn:'#E4D8DF',title:al.t,sub:al.b+(al.todo&&al.todo[0]?' '+al.todo[0]:''),when:'اليوم',to:'rcheck'}));const NFALL=(P.nf==='empty'||!nfHasR)?[]:nfReal;
const nsoSet=c.nso||[],nrSet=c.nr||[];
const nfOn=NFALL.filter(x=>!nsoSet.includes(x.t));
const nfRow=(x,unread)=>({title:x.title,sub:x.sub,when:x.when,ic:x.ic,tn:x.tn,unread,fw:unread?600:500,aria:(unread?'جديد: ':'')+x.title+'، '+x.when,open:()=>{go(x.to)();set({nr:[...new Set([...nrSet,x.k])]});}});
const nfNewL=nfOn.filter(x=>!nrSet.includes(x.k)).map(x=>nfRow(x,true)),nfOldL=nfOn.filter(x=>nrSet.includes(x.k)).map(x=>nfRow(x,false));
const nfUnN=nfNewL.length;
const nfSet=NFT.map(([t,l,d])=>{const on=!nsoSet.includes(t);return {l,d,on,tr:on?'#3F2B4E':'#948AA3',kn:on?'flex-end':'flex-start',tog:()=>set({nso:on?[...nsoSet,t]:nsoSet.filter(x=>x!==t)})};});
const mv=(r,dir)=>{const g=grpOf(r),peers=rtItemsAll.filter(x=>grpOf(x)===g),i=peers.indexOf(r),n=peers[i+dir];if(!n)return;const arr=[...c.routine],a=arr.findIndex(x=>x.key===r.key),b=arr.findIndex(x=>x.key===n.key);[arr[a],arr[b]]=[arr[b],arr[a]];set({routine:arr});};
const cxLive=(c.cxk||[]).filter(x=>c.routine.some(r=>r.key===x.a)&&c.routine.some(r=>r.key===x.b));const cxNm=(k)=>{const r=c.routine.find(y=>y.key===k);return r?r.title:'';};
const rtItems=rtSorted.map((r,ri)=>{const g=grpOf(r),first=ri===0||grpOf(rtSorted[ri-1])!==g,gN=rtSorted.filter(x=>grpOf(x)===g).length,peers=rtSorted.filter(x=>grpOf(x)===g),pi=peers.indexOf(r),planned=g==='adv'?false:r.kind==='rx'?!!r.per:g!=='u';const sid=r.key.startsWith('s:')?r.key.slice(2):null,kw=sid&&STEPKW[sid],pr=r.prod&&PRODUCTS.find(x=>x.id===r.prod),pq=r.kind==='product'?PRODUCTS.find(x=>x.id===r.key.slice(2)):pr,px=pq&&PX[pq.id],fq=pq?(c.fqm||{})[pq.id]:undefined;const cxMine=cxLive.filter(x=>x.a===r.key||x.b===r.key),cxO=(c.cxo||'')===r.key;return {cxTag:cxMine.length>0,cxOpen:cxO,cxTog:()=>set({cxo:cxO?'':r.key}),cxAria:'قد يزيد التهيّج: '+r.title+(cxO?'. إخفاء التفاصيل':'. عرض التفاصيل'),cxLine:cxMine.length?cxMine.map(x=>'مع «'+cxNm(x.a===r.key?x.b:x.a)+'»: المصدر '+(x.r==='R01'?CXR[x.r].src:'AAD')+' · '+CXLV[CXR[x.r].lv][0]+'.').join(' ')+' أضفتِه بقرارك، وتقدرين تغيّرين الأيام أو تزيلين '+(cxMine.length>1?'أحدها':'أحدهما')+'.':'',hasNote:first&&g==='u',hasAdv:g==='adv',hasAdvNote:first&&g==='adv',hasHead:first,head:(g==='u'?'غير مجدولة':g==='rx'?'علاج موصوف':g==='adv'?'نصائح من الدليل':perName(c.rtab,g))+' ('+gN+')',canPlan:g!=='adv',unsched:g!=='adv'&&!planned,sched:planned,planText:planned?(r.kind==='rx'?perName(r.sec,r.per)+' · ':'')+daysLbl(r.days)+(r.rec&&r.rec.every>1?' · كل '+(r.rec.every===2?'أسبوعين':r.rec.every+' أسابيع'):'')+(r.paused?' · موقوف':''):'',edit:()=>set({ed:r.key}),ro:!!c.ro,nro:!c.ro,up:()=>mv(r,-1),down:()=>mv(r,1),upOff:pi===0,downOff:pi===peers.length-1,upOp:pi===0?0.35:1,downOp:pi===peers.length-1?0.35:1,upAria:'حرّكي إلى الأعلى: '+r.title,downAria:'حرّكي إلى الأسفل: '+r.title,title:r.title,isRx:r.kind==='rx',kind:r.kind==='rx'?'علاج موصوف · '+SEC[r.sec].label:(r.kind==='step'?(g==='adv'?'نصيحة من الدليل':'خطوة من الدليل'):r.manual?'منتج أضفتِه':'منتج')+' · '+SEC[r.sec].label+(r.detached?' · غير محفوظ في منتجاتي':''),icon:r.kind==='step'?'#i-steps':r.kind==='rx'?'#i-pause':kwIc((PRODUCTS.find(x=>'p:'+x.id===r.key)||{}).kw),
hasFq:false,fqOpts:[[1,'1'],[2,'2'],[3,'3'],[4,'4+'],['u','ما أعرف']].map(([v,l])=>{const on=fq===v;return {label:l,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>set({fqm:{...(c.fqm||{}),[pq.id]:v}})};}),bg:SEC[r.sec].tint,aria:'إزالة من روتيني: '+r.title,remove:()=>this.toggleR(r),
hasSlot:!!kw,hasProd:!!pr,slotText:pr?pr.n:'لم تختاري منتجًا بعد',slotLabel:pr?'غيّري المنتج':'اختاري '+(kw?kw[1]:''),slotAria:(pr?'تغيير المنتج لخطوة: ':'اختيار منتج لخطوة: ')+r.title,
slotPick:()=>{if(!kw)return;set({pick:{key:r.key,kw:kw[0],n:kw[1],title:r.title,sec:r.sec},screen:'products',q:kw[0],qs:kw[0],ss:'loading',pf:r.sec||'all'});top();},
slotClear:()=>set({routine:c.routine.map(x=>x.key===r.key?{...x,prod:null}:x)})};});
const rcUp=(w)=>c.hp?(c.rc||[]):[w,...(c.rc||[]).filter(x=>x!==w)].slice(0,20);
const searchState=(query)=>({
  qs: query, qerr: false, ss: c.off ? 'error' : 'loading', catIds: [],
  catRequest: c.catRequest + 1,
  ...(query ? {rc: rcUp(query)} : {}),
});
const doSearch=(e)=>{e?.preventDefault();set(searchState((c.q||'').trim()));};
const pfDef=[['all','الكل'],['face','الوجه'],['hair','الشعر'],['body','الجسم']];
const pfChips=pfDef.map(([k,l])=>{const on=c.pf===k;return {sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,label:l,on,hasIc:k!=='all',ic:SEC[k]?SEC[k].icon:'',icCol:SEC[k]?SEC[k].main:'',bg:on?'#E3DCF0':'#FFFFFF',bc:on?'#77629A':'#E2DAEA',pick:()=>set({pf:k})};});
const runQ=(w)=>set({...searchState(w),ptab:'find',q:w});
const t=(c.qs||'').trim();
const ifSel=c.ifk||[];const ifPass=(p)=>{if(!ifSel.length)return true;const nm=ING[p.id];if(!nm||!nm.length)return false;const r=ifSel.map(k=>nm.some(n=>idn(n).includes(k)));return c.ifm==='free'?r.every(x=>!x):r.every(x=>x);};
const liveIds=new Set(c.catIds);
const toks=nz(t).split(' ').map(stem).filter(w=>w.length>1);
const resolvedSearch=t&&c.ss==='done'?catalogQuery(t):null;
const usesCatalogMatches=Boolean(resolvedSearch?.slugs||resolvedSearch?.brand);
const catalogProducts=usesCatalogMatches?new Map(PRODUCTS.map(p=>[p.id,p])):null;
const foundAll=catalogProducts?c.catIds.flatMap(id=>{
  const p=catalogProducts.get(id);
  return p?[{p,m:resolvedSearch.slugs&&!resolvedSearch.term?'category':'prob'}]:[];
}):PRODUCTS.flatMap(p=>{
  if (liveIds.has(p.id) && !t) return [{p,m:'browse'}];
  const name=nz(p.n), keyword=nz(p.kw), aliases=p.alt.map(nz);
  const matchesName=k=>name.includes(k)||keyword===k;
  if (toks.length && toks.every(matchesName)) return [{p,m:'exact'}];
  if (liveIds.has(p.id) || (toks.length && toks.every(k=>matchesName(k)||aliases.some(a=>a.includes(k))))) return [{p,m:'prob'}];
  return [];
});
const found=foundAll.filter(x=>(c.pf==='all'||x.p.s===c.pf)&&(!c.fc||x.p.c==='full')&&ifPass(x.p)).sort((x,y)=>(x.m==='prob'?1:0)-(y.m==='prob'?1:0));
const ifEx=ifSel.length?foundAll.filter(x=>(c.pf==='all'||x.p.s===c.pf)&&(!c.fc||x.p.c==='full')&&!(ING[x.p.id]&&ING[x.p.id].length)).length:0;
const pickProduct=(p)=>{const pk=c.pick;if(!pk)return;if(!ORDER.includes(p.s)){this.toast('اختاري منتجًا محدد القسم لربطه بالخطوة');return;}const it=c.routine.find(r=>r.key===pk.key);set({routine:c.routine.map(r=>r.key===pk.key?{...r,prod:p.id}:r),pick:null,screen:'routine',rtab:it?it.sec:c.rtab});top();this.toast('ربطنا المنتج بالخطوة');};
const prodView=(p,m)=>{const x0=PX[p.id],pk=c.pick,chosen=!!pk&&c.routine.some(r=>r.key===pk.key&&r.prod===p.id),cm=COMP[p.c],added=pk?chosen:inR('p:'+p.id);const rv=rateOf(p);return {rtOk:rv.ok,rtL:rv.ok?rv.lbl:'بلا تقييم',rtFg:rv.ok?rv.fg:'#675674',rtBg:rv.ok?rv.bg:'#F0EEF3',n:p.n,b:p.b?p.b+' (كما وردت في السجل)':'العلامة التجارية غير مسجّلة',sl:SEC[p.s].label,ty:p.typeLabel||TYL[p.kw]||p.kw,tpl:!!p.tpl,hasAct:!!(x0&&x0.act.length),actL:x0?'يُفحص: '+x0.act.map(a=>ACTS[a]).join('، '):'',ml:m==='browse'?'':m==='category'?'مطابق للتصنيف':m==='exact'?'مطابق لبحثك':'نتيجة محتملة',mcol:m==='exact'?'#3F2B4E':'#675674',mbg:m==='exact'?'#E3DCF0':'transparent',mbd:m==='exact'?'1px solid #E3DCF0':'1px dashed #77629A',cl:cm.l,cbg:cm.bg,cicon:cm.icon,added,aicon:added?'#i-check':'#i-plus',addLabel:pk?(chosen?'مختار للخطوة':'اختاري للخطوة'):(added?'أُضيف':'أضيفي إلى روتيني'),aria:'تفاصيل ومصدر: '+p.n,
open:()=>{set({screen:'product',pid:p.id,pfrom:null,...(c.hp?{}:{hv:[p.id,...(c.hv||[]).filter(x=>x!==p.id)].slice(0,20)})});top();},toggle:pk?()=>pickProduct(p):()=>this.toggleR({key:'p:'+p.id,kind:'product',title:p.n,sec:p.s})};};
const presults=found.map(x=>prodView(x.p,x.m));
const STL={have:'عندي',bad:'ما ناسبني'},STO=['have','bad'],STD={have:'موجود لديك الحين',bad:'جرّبته وما ناسبني'};
const STS={have:{bg:'#E3DCF0',bd:'1px solid #E3DCF0'},bad:{bg:'#F6F0F3',bd:'1px solid #E8D5DE'}};
const stOf=(l)=>l.st||'have';
const libSetSt=(key,st)=>{const prev=c.lib;set({lib:prev.map(l=>l.key===key?{...l,st}:l),lsk:null});this.toast('الحالة الحين: '+STL[st],()=>{this.setState({lib:prev,toast:null});});};
const ptabE=c.screen==='mylib'?'mine':(c.pick?'find':c.ptab);
const lsfE=(c.lsf==='all'||STO.includes(c.lsf))?c.lsf:'all';
const lcnt=(k)=>k==='all'?c.lib.length:c.lib.filter(l=>stOf(l)===k).length;
const lsfChips=[['all','الكل'],...STO.map(k=>[k,STL[k]])].map(([k,l])=>{const on=lsfE===k,n=lcnt(k);return {label:l,n,on,aria:l+'، '+n,bg:on?'#E3DCF0':'#FFFFFF',fg:'#3F2B4E',bd:on?'1px solid #77629A':'1px solid #E2DAEA',pick:()=>set({lsf:k})};});
const libShown=this.vSortList(c.lib.filter(l=>(lsfE==='all'||stOf(l)===lsfE)&&this.vPass(l,c)),c);
const libRows=libShown.map(l=>{const st=stOf(l),inR=c.routine.some(r=>r.key===l.key),inShop=(c.shop||[]).some(x=>x.key===l.key),pid=l.key.startsWith('p:')?l.key.slice(2):null,canOpen=!!pid&&!!PRODUCTS.find(x=>x.id===pid);return {...this.vRow(l,c,set,SEC,top),title:l.title,sub:SEC[l.sec].label+(l.manual?' · أضفتِه':'')+(()=>{if(st!=='have'||!l.od)return '';const dd=Math.round((new Date(c.today+'T12:00:00')-new Date(l.od+'T12:00:00'))/86400000);return dd<0?'':dd===0?' · فُتح اليوم':' · فُتح منذ '+nTxt(dd,'يوم واحد','يومين','أيام','يومًا');})(),icon:kwIc((PRODUCTS.find(x=>x.id===pid)||{}).kw),bg:SEC[l.sec].tint,inR,canOpen,noOpen:!canOpen,open:()=>{set({screen:'product',pid,pdd:false});top();},openAria:'تفاصيل ومصدر: '+l.title,stL:STL[st],stBg:STS[st].bg,stBd:STS[st].bd,stAria:'حالة '+l.title+': '+STL[st]+'. غيّري الحالة',stOpen:()=>set({lsk:l.key}),canAdd:st==='have'&&!inR,canBuy:inShop,add:()=>this.toggleR(l),addAria:'أضيفي إلى روتيني: '+l.title,buy:()=>libSetSt(l.key,'have'),buyAria:'اشتريته: '+l.title,hasAct:(st==='have'&&!inR)||inShop||inR};});
const avList=c.av||[];
const itemNames=(it)=>{if(!it)return null;if(it.kind==='product'&&String(it.key).startsWith('p:')){const n=ING[it.key.slice(2)];return n&&n.length?n:null;}if(it.manual&&it.inci&&it.list&&it.list.length)return it.list;return null;};
const myItems=(()=>{const m=new Map();[...c.routine,...c.lib].forEach(i=>{if(i.kind==='product'&&!m.has(i.key))m.set(i.key,i);});return [...m.values()];})();
const avFor=(it)=>avHits(itemNames(it),avList);
const avAll=avList.length?myItems.map(it=>({it,h:avFor(it)})).filter(x=>x.h.length):[];
const hvUp=(id)=>c.hp?{}:{hv:[id,...(c.hv||[]).filter(x=>x!==id)].slice(0,20)};
const openIg=(key,from)=>()=>{set({screen:'ingr',ig:key,igb:from||'product',igs:'load'});clearTimeout(this._tg);this._tg=setTimeout(()=>set({igs:'ok'}),450);top();};
const avIsOn=(key)=>avList.some(x=>x.k.includes(key));
libShown.forEach((l,i)=>{const h=avFor(l);Object.assign(libRows[i],{avHit:h.length>0,avT:h.map(x=>x.av.l).join('، '),avOpen:go('avoid',{avb:'products'}),hasNote:!!l.note,noteT:l.note||''});});
const lsfLab=lsfE==='all'?'':STL[lsfE];
const lsfEmptyB={have:'المنتج اللي تضيفينه لروتينك يبيّن هنا تلقائيًا، أو علّميه «عندي» من صفحته.',list:'أضيفي أي منتج لقائمة مشترياتك من صفحته ويظهر هنا.',bad:'علّمي المنتج اللي ما ناسبك من صفحته، ليبقى قدّامك.'}[lsfE]||'';
const skRec=c.lsk?c.lib.find(l=>l.key===c.lsk):null;
const skOpts=STO.map(k=>{const on=!!skRec&&stOf(skRec)===k;return {l:STL[k],d:STD[k],on,pick:()=>skRec&&libSetSt(skRec.key,k)};});
const lbcRec=c.lbc||null;
const prodStSeg=(pp0)=>{const lrec=c.lib.find(l=>l.key==='p:'+pp0.id),cur0=lrec?stOf(lrec):null,inRp=inR('p:'+pp0.id);const setPSt=(st)=>{if(lrec){libSetSt(lrec.key,st);}else{const prev=c.lib;set({lib:[...prev,{key:'p:'+pp0.id,kind:'product',title:pp0.n,sec:pp0.s,st}]});this.toast('أُضيف إلى منتجاتي: '+STL[st],()=>{this.setState({lib:prev,toast:null});});}};return {stOpts:STO.map(k=>{const on=cur0===k;return {label:STL[k],on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>setPSt(k)};}),stSet:!!lrec,stNone:!lrec,stCanClear:!!lrec&&!inRp,stInR:!!lrec&&inRp,stClear:()=>{const prev=c.lib;set({lib:prev.filter(l=>l.key!=='p:'+pp0.id)});this.toast('أُزيلت علامة الحالة',()=>{this.setState({lib:prev,toast:null});});}};};
const pp=PRODUCTS.find(x=>x.id===c.pid)||PRODUCTS[0];
const pm=foundAll.find(x=>x.p.id===pp.id);const pmatch=pm?pm.m:'exact';
const pd0=prodView(pp,pmatch);const cxN=c.cxn&&c.cxn.key==='p:'+pp.id&&c.routine.some(r=>r.key===c.cxn.key)?c.cxn:null;
const useDocV=v=>!!v&&!/^(غير مذكور|\[)/.test(String(v));const useDocN=(p)=>{const x=PX[p.id];return x?[x.when,x.freq,x.amt,x.use,x.store,x.pao,x.lab,Array.isArray(x.how)&&x.how.some(useDocV)?'1':'',x.warn].filter(useDocV).length:0;};const unk='لا نستطيع التحقق',nodoc='غير موثّق في السجل';
const x1=PX[pp.id],ings=ING[pp.id]||null;
const ingRows=(ings||[]).map(n=>{const d=IDICT[idn(n)];return {n,hit:!!d,sub:d?d[0]+' · '+d[1]:'',av:avHits([n],avList).length>0,open:openIg(idn(n),'product'),aria:'تفاصيل المكوّن '+n};});
const covRows=ingRows.map(r=>({...r,unk:!INGDB[idn(r.n)]}));
const covN=covRows.length,covU=covRows.filter(r=>r.unk),covK=covN-covU.length;
const covSt=!covN?'none':covK===covN?'all':(covK/covN>=COVMIN?'most':'few');
const ingShown=c.ia?covRows:covRows.slice(0,8);const covHid=c.ia?[]:covRows.slice(8).filter(r=>r.unk);
const stepT=pp.id==='p0'?'غسول لطيف':(STEPM[pp.kw]||null);
const noInfo=pp.c==='full'?nodoc:unk;
const lrecP=c.lib.find(l=>l.key==='p:'+pp.id),odOn=!!lrecP&&stOf(lrecP)==='have',odV=(lrecP&&lrecP.od)||'',T0=P.today||todayISO(),odDays=odV?Math.round((new Date(T0+'T12:00:00')-new Date(odV+'T12:00:00'))/86400000):0,setOd=(v)=>set({lib:c.lib.map(l=>l.key==='p:'+pp.id?{...l,od:v||undefined}:l)}),paoV=(x1&&x1.pao)||null;
const pd={...pd0,cxNoteOn:!!cxN,cxNote:cxN?cxN.msg:'',cxNoteIc:cxN&&cxN.st==='conf'?'#i-alert':'#i-info',cxNoteBg:cxN&&cxN.st==='conf'?'#F6F0F3':'#F0EEF3',
odOn,odVal:odV,odHas:!!odV,odMax:T0,odSet:(e)=>setOd(e&&e.target?e.target.value:''),odNow:()=>setOd(T0),odClear:()=>setOd(''),
odText:!odV?'':odDays<0?'هذا التاريخ بعد اليوم. راجعيه.':odDays===0?'فتحته اليوم':'فتحته منذ '+nTxt(odDays,'يوم واحد','يومين','أيام','يومًا'),
odPao:paoV?'المدة بعد الفتح على العبوة: '+paoV:'المدة بعد الفتح: لا نستطيع التحقق. راجعي العبوة.',
imgIcon:kwIc(pp.kw),imgSec:pp.s,imgT:'',imgAria:pp.id==='p0'?'مكان صورة المنتج: قالب':'مكان صورة المنتج: ما فيه صورة في السجل',
tags:[{l:pp.typeLabel||TYL[pp.kw]||pp.kw,hasV:false,v:'',bg:'#E3DCF0',bd:'1px solid #E3DCF0',fw:600},{l:SEC[pp.s].label,hasV:false,v:'',bg:({face:'#F0EEF3',hair:'#F6F0F3',body:'#F2F3EB'})[pp.s]||'#F0EEF3',bd:'1px solid '+(({face:'#F0EEF3',hair:'#F6F0F3',body:'#F2F3EB'})[pp.s]||'#F0EEF3'),fw:500},...(pp.areaLabel?[{l:pp.areaLabel,hasV:false,v:'',bg:'#F0EEF3',bd:'1px solid #F0EEF3',fw:500}]:[]),...(x1&&x1.act.length?[{l:'يُفحص: '+x1.act.map(a=>ACTS[a]).join('، '),hasV:false,v:'',bg:'#FFFFFF',bd:'1px solid #E2DAEA',fw:500}]:[]),{l:'الحجم الصافي:',hasV:true,v:(x1&&x1.net)||noInfo,bg:'#FFFFFF',bd:(x1&&x1.net)?'1px solid #E2DAEA':'1px dashed #77629A',fw:500}],
useRows:[{k:'متى يُستخدم',v:(x1&&x1.when)||noInfo},{k:'عدد المرات',v:(x1&&x1.freq)||noInfo},{k:'الكمية',v:(x1&&x1.amt)||noInfo},{k:'بعد الاستخدام',v:x1?x1.use:noInfo},{k:'التخزين',v:(x1&&x1.store)||noInfo},{k:'المدة بعد الفتح',v:(x1&&x1.pao)||noInfo},{k:'تعليمات العبوة',v:x1?x1.lab:noInfo}],
hasHow:!!(x1&&x1.how&&x1.how.length),noHow:!(x1&&x1.how&&x1.how.length),howRows:((x1&&x1.how)||[]).map((t,n)=>({n:n+1,t})),howNoT:noInfo,useMissT:(()=>{const n=useDocN(pp);return n?'تعليمات الاستخدام والتحذيرات: موثّق منها '+n+' من 9 فقط':'تعليمات الاستخدام والتحذيرات: غير موثّقة في السجل';})(),warnV:(x1&&x1.warn)||noInfo,
hasIng:ingRows.length>0,noIng:ingRows.length===0,noIngT:pp.c==='min'?'ما فيه قائمة مكوّنات في السجل':'قائمة المكوّنات ناقصة في السجل',
ingCountT:nTxt(ingRows.length,'مكوّن واحد','مكوّنان','مكوّنات','مكوّنًا'),ingShown,ingMore:ingRows.length>8,ingToggle:()=>set({ia:!c.ia}),ingExp:!!c.ia,ingToggleL:c.ia?'اعرضي أقل':'اعرضي كل المكوّنات ('+ingRows.length+')',
actRows:x1?x1.act.map(a=>({l:ACT[a].l,w:x1.nm[a]})):[],chkHas:!!(x1&&x1.act.length),chkNone:!(x1&&x1.act.length)&&pp.c==='full',chkUnk:!(x1&&x1.act.length)&&pp.c!=='full',
stepT:stepT||'غير محدد',...prodStSeg(pp),
srcRows:[{k:'الإصدار',v:x1?x1.ver:nodoc},{k:'التركيز',v:nodoc},{k:'السوق',v:'غير مؤكد'},{k:'مصدر قائمة المكوّنات',v:covN?PSRCL[PSRC[pp.id]||'cat']:'ما فيه قائمة'},{k:'حالة المراجعة',v:(PSRC[pp.id]||'cat')==='user'?'مساهمة بانتظار المراجعة':'لم نراجعها'},{k:'التعرّف على المكوّنات',v:covN?covK+' من '+covN:'ما فيه قائمة'}],
covOn:covN>0,covT:'تعرّفنا على '+covK+' من '+covN+' مكوّنًا',covW:Math.round(covK/Math.max(covN,1)*100)+'%',covK,covMax:covN,covBg:covSt==='few'?'#F6F0F3':'#F0EEF3',
covSub:covSt==='all'?'كل مكوّنات هذي القائمة معروفة عندنا. هذا لا يعني أن المنتج مناسب لك.':covSt==='most'?'نعرف معظم المكوّنات. ما لا نعرفه نعرض اسمه فقط، ولا نحكم عليه.':covSt==='few'?(FIT?'نعرف القليل من مكوّناته، فلا نعرض مؤشر الملاءمة لهذا المنتج. تبقى القائمة كما وردت في السجل.':'نعرف القليل من مكوّناته. تبقى القائمة كما وردت في السجل.'):'',
covHasUnk:covHid.length>0,covUnkT:covHid.slice(0,3).map(r=>r.n).join('، ')+(covHid.length>3?' و'+(covHid.length-3)+' أخرى':''),
covDet:()=>{set({pdd:true});if(typeof document!=='undefined')setTimeout(()=>{const e=document.getElementById('pd-details');if(e&&e.scrollIntoView)e.scrollIntoView({block:'center'});},80);},rpOpen:()=>set({rpo:true,rpk:null,rps:'idle',rpt:''}),
why:pmatch==='exact'?'ظهر هذا السجل عشان اسمه يطابق بحثك. بياناته كما وردت من مصدر السجل، ولم نراجعها بأنفسنا.':'ظهر هذا السجل لأنه قريب من بحثك فقط، وقد لا يكون ما تقصدينه. بياناته كما وردت من مصدر السجل، ولم نراجعها بأنفسنا.'};
/* ===== feature expansion: F01-F10 ===== */
const tyOf=(p)=>p.typeLabel||TYL[p.kw]||p.kw;
const compRows=(p)=>{const n=useDocN(p),ing=p.c==='full'&&!!(ING[p.id]&&ING[p.id].length);return [['اسم المنتج ونوعه',true,'متوفر'],['قائمة المكوّنات',ing,ing?'متوفر':'غير متوفر في السجل'],['تعليمات الاستخدام والتحذيرات',n===9,n===9?'متوفر':n?'جزئي: '+n+' من 9':'غير متوفر في السجل']].map(([l,ok,tx])=>({l,ok,ic:ok?'#i-check':'#i-info',tx}));};
const SCMIN=2;const scoreFor=(p)=>{const nm=ING[p.id];if(p.id==='p0'||p.c!=='full'||!nm||!nm.length)return {ok:false,why:p.c==='min'?'ما فيه قائمة مكوّنات لهذا المنتج في السجل.':'قائمة مكوّنات هذا المنتج ناقصة في السجل.'};
const cvK=nm.filter(n=>INGDB[idn(n)]).length;if(cvK/nm.length<COVMIN)return {ok:false,low:true,why:'نعرف القليل من مكوّنات هذا المنتج ('+cvK+' من '+nm.length+')، فلا نعرض مؤشرًا له. بعضها يظهر في القائمة كما وردت.'};
const it={key:'p:'+p.id,kind:'product',title:p.n,sec:p.s};const inRt=inR(it.key);const lr0=c.lib.find(l=>l.key===it.key),st0=lr0?stOf(lr0):null;const nIn=(c.routine.length>0?1:0)+(avList.length>0?1:0)+((st0==='have'||st0==='bad')?1:0);if(nIn<SCMIN)return {ok:false,noin:true,why:'المؤشر يُبنى على روتينك وما تتجنّبينه وتجربتك مع المنتج. لم يتوفر منها ما يكفي بعد: يلزم اثنان على الأقل.'};
const al=(inRt?this.check(c):this.check({...c,routine:[...c.routine,it]})).alerts.filter(x=>(x.prods||[]).includes(p.n));
const hits=avHits(nm,avList);const lr=c.lib.find(l=>l.key===it.key),st=lr?stOf(lr):null;const secOk=c.secs.includes(p.s);
const parts=[
{l:'مطابقته لأقسامك',v:secOk?5:3,w:secOk?'القسم من الأقسام التي اخترتِها.':'القسم خارج الأقسام التي اخترتِها.'},
{l:'توافقه مع روتينك',v:Math.max(1,5-al.length*2),w:al.length?nTxt(al.length,'ملاحظة واحدة','ملاحظتان','ملاحظات','ملاحظة')+' في فحص الروتين.':(c.routine.length?'لا ملاحظات ضمن ما نفحصه.':'روتينك فارغ، فلا شيء نقارنه به.')},
{l:'توافقه مع ما تتجنّبينه',v:[5,3,1,0][Math.min(hits.length,3)],w:hits.length?'فيه: '+hits.map(h=>h.av.l).join('، ')+'.':(avList.length?'لا يطابق شيئًا من قائمتك.':'لم تحدّدي مكوّنات تتجنّبينها.')},
{l:'تجربتك معه',v:st==='have'?5:st==='bad'?1:3,w:st==='have'?'علّمتِه «عندي».':st==='bad'?'علّمتِه «ما ناسبني».':'ما جرّبتِه بعد: نحسبها قيمة محايدة.'}];
return {ok:true,total:parts.reduce((s,x)=>s+x.v,0),parts};};
const scTxt=(p)=>{const s=scoreFor(p);return s.ok?s.total+'/20':'ما فيه';};
/* F01 */
const igKey=c.ig||'';const igInfo=INGDB[igKey]||null;
const igName=(()=>{for(const id in ING){const f=ING[id].find(n=>idn(n)===igKey);if(f)return f;}return igKey.replace(/(^|\s)\w/g,m=>m.toUpperCase());})();
const igAvItem=AVSUG.find(x=>x.k.includes(igKey))||null;const igAvOn=avIsOn(igKey);
const undoAv=(prev)=>()=>{this.setState({av:prev,toast:null});};
const igToggleAv=()=>{const prev=avList;if(igAvOn){set({av:avList.filter(x=>!x.k.includes(igKey))});this.toast('أُزيل من قائمة ما تتجنّبينه',undoAv(prev));}else{const it=igAvItem?{id:igAvItem.id,l:igAvItem.l,en:igAvItem.en,k:igAvItem.k,why:'pref'}:{id:'c:'+igKey,l:igInfo?igInfo.ar:igName,en:igName,k:[igKey],why:'pref'};set({av:[...avList,it]});this.toast('أُضيف إلى ما تتجنّبينه',undoAv(prev));}};
const igWhere=myItems.filter(it=>{const n=itemNames(it);return n&&n.some(x=>idn(x)===igKey);}).map(it=>{const r=c.routine.some(x=>x.key===it.key);return {title:it.title,tag:r?'في روتينك':'في منتجاتي',bg:r?'#E3DCF0':'#F0EEF3'};});
const igMode=(c.off||c.igs==='err')?'err':c.igs==='load'?'load':(igInfo?'found':'unk');
/* F06 */
const avq=(c.avq||'').trim();
const avAdd=(s)=>{const prev=avList;set({av:[...avList,{id:s.id,l:s.l,en:s.en,k:s.k,why:c.avw||'pref'}],avq:'',ave:''});this.toast('أُضيف إلى ما تتجنّبينه',undoAv(prev));};
const avSubmit=(e)=>{if(e&&e.preventDefault)e.preventDefault();const q=avq;if(q.length<2){set({ave:'empty'});return;}const nq=nz(q);const s=AVSUG.find(x=>nz(x.l)===nq||nz(x.en)===nq);if(s){if(avList.some(x=>x.id===s.id)){set({ave:'dup'});return;}avAdd(s);return;}if(/[؀-ۿ]/.test(q)){set({ave:'ar'});return;}const id='c:'+idn(q);if(avList.some(x=>x.id===id)){set({ave:'dup'});return;}avAdd({id,l:q,en:'',k:[idn(q)]});};
const avSugg=AVSUG.filter(s=>!avList.some(x=>x.id===s.id)).filter(s=>!avq||nz(s.l+' '+s.en).includes(nz(avq))).map(s=>({l:s.l,en:s.en,add:()=>avAdd(s)}));
const avRows=avList.map(x=>{const hs=myItems.filter(it=>avHits(itemNames(it),[x]).length).map(it=>({t:it.title}));const k0=x.k.find(k=>INGDB[k]);return {l:x.l,en:x.en,hasEn:!!x.en,hasOpen:!!k0,noOpen:!k0,open:k0?openIg(k0,'avoid'):()=>{},openAria:'تفاصيل '+x.l,why:AVWHY[x.why],titles:hs,hasHits:hs.length>0,noHits:hs.length===0,aria:'أزيلي '+x.l+' من قائمتي',remove:()=>{const prev=avList;set({av:avList.filter(y=>y.id!==x.id)});this.toast('أُزيل من قائمتك',undoAv(prev));}};});
const avUnv=myItems.filter(it=>!itemNames(it)).length;
const avErrT={empty:'اكتبي اسم المكوّن أولًا.',dup:'هذا المكوّن في قائمتك من قبل.',ar:'اكتبي الاسم بالإنجليزية كما يظهر على العبوة، أو اختاري من الاقتراحات. لا نستطيع مطابقة الاسم العربي مع قوائم المكوّنات.'}[c.ave]||'';
/* F05 */
const bcCode=String(c.bcv||'').replace(/\D/g,'');
const bcRes=c.sn==='res'?(BCD[bcCode]||null):null;
const bcLook=(code)=>{let v=String(code||'').replace(/\D/g,'');if(v.length===12)v='0'+v;if(!validBc(v)){set({bcv:String(code||''),bce:'bad'});return;}set({bcv:v,bce:'',sn:'load'});this.kzBarcode(v);};
const scMode=c.sn==='load'?'load':(c.off&&c.sn==='res')?'off':c.sn;
const bcP=bcRes?PRODUCTS.find(x=>x.id===bcRes.p):null;
const bcPv=bcP?prodView(bcP,'exact'):null;
/* F07 */
const asP=PRODUCTS.find(x=>x.id===c.asrc)||pp;const alCand=(ALTMAP[asP.id]||[]).map(id=>PRODUCTS.find(x=>x.id===id)).filter(Boolean);
const asHits=avHits(ING[asP.id],avList),ppHits=avHits(ING[pp.id],avList);
const alRowsAll=alCand.map(p=>{const nm=ING[p.id],hits=avHits(nm,avList),sc=scoreFor(p),pv=prodView(p,'exact'),x=PX[p.id],y=PX[asP.id];const rs=[];rs.push(p.kw===asP.kw?'نفس النوع: '+tyOf(p):'استخدام مشابه: '+tyOf(p));if(x&&y&&x.act.some(a=>y.act.includes(a)))rs.push('فيه مادة التقشير نفسها: '+x.act.filter(a=>y.act.includes(a)).map(a=>ACTS[a]).join('، '));if(asHits.length&&nm&&!hits.length)rs.push('لا يطابق ما تتجنّبينه');if(p.c==='full')rs.push('بياناته مكتملة');return {p,nm,hits,sc,pv,rs};});
const alFiltered=alRowsAll.filter(r=>c.alf==='avoid'?(r.nm&&!r.hits.length):c.alf==='full'?r.p.c==='full':true);
const alRows=alFiltered.slice().sort((x,y)=>rateOf(y.p).score-rateOf(x.p).score).map(r=>({scShow:true,n:r.pv.n,sl:r.pv.sl,ty:r.pv.ty,cl:r.pv.cl,cbg:r.pv.cbg,cicon:r.pv.cicon,reasons:r.rs.map(t=>({t})),scT:(()=>{const v=rateOf(r.p);return v.ok?'مكوّناته: '+v.lbl:'بلا تقييم: ما عندنا مكوّناته';})(),hasAv:r.hits.length>0,avT:r.hits.map(h=>h.av.l).join('، '),open:()=>{set({screen:'product',pid:r.p.id,pfrom:'alts',...hvUp(r.p.id)});top();},toggle:r.pv.toggle,added:r.pv.added,aicon:r.pv.aicon,addLabel:r.pv.addLabel,cmp:()=>set({cmp:r.p.id}),aria:'التفاصيل: '+r.pv.n,cmpAria:'قارني مع '+asP.n}));
const alMode=c.off?'off':(c.als==='load'?'load':c.als==='err'?'err':alRowsAll.length===0?'none':alRows.length===0?'filt':'res');
const cmpP=c.cmp?PRODUCTS.find(x=>x.id===c.cmp):null;
const actTxt=(p)=>{const x=PX[p.id];return p.c!=='full'?'لا نستطيع التحقق':x&&x.act.length?x.act.map(a=>ACTS[a]).join('، '):'لا مادة نفحصها';};
const avTxt=(p)=>{const nm=ING[p.id];return !nm?'لا نستطيع التحقق':avHits(nm,avList).map(h=>h.av.l).join('، ')||'لا شيء';};
const cmpRows=cmpP?[['النوع',tyOf(asP),tyOf(cmpP)],['القسم',SEC[asP.s].label,SEC[cmpP.s].label],['اكتمال قائمة المكوّنات',COMP[asP.c].l,COMP[cmpP.c].l],['مواد نفحصها',actTxt(asP),actTxt(cmpP)],['ما تتجنّبينه',avTxt(asP),avTxt(cmpP)]].concat([['تقييم خزامى',(v=>v.ok?v.lbl:'بلا تقييم')(rateOf(asP)),(v=>v.ok?v.lbl:'بلا تقييم')(rateOf(cmpP))]]).map(([k,a,b])=>({k,a,b})):[];
/* F09 */
const shr=c.shr||shSeed({});const guest=c.acct!=='in';
const shFmt=(shr.fmt==='link'&&(guest||c.off))?'img':shr.fmt;
const setShr=(o)=>set({shr:{...shr,...o},shs:'idle'});
const perOf=(r)=>r.per==='both'?'am,pm':(r.per||'');
const shItems=c.routine.filter(r=>r.kind!=='rx'&&(shr.per==='all'||perOf(r).split(',').includes(shr.per)));
const perL=(r)=>{const t=(TIMES[r.sec]||[]).find(x=>x[0]===r.per);return t?t[1]:'';};
const shName=(r)=>{if(shr.prod||r.kind!=='product')return r.title;if(r.key.startsWith('p:')){const q=PRODUCTS.find(x=>x.id===r.key.slice(2));return q?tyOf(q):'منتج';}return r.cat||'منتج';};
const shSecs=ORDER.map(k=>({label:SEC[k].label,rows:shItems.filter(r=>r.sec===k).map(r=>{const lr=c.lib.find(l=>l.key===r.key);const sub=[shr.days?perL(r):'',shr.days&&r.days&&r.days.length?daysLbl(r.days):''].filter(Boolean).join(' · ');const nt=shr.notes&&lr&&lr.note?lr.note:'';return {t:shName(r),sub,hasSub:!!sub,nt,hasNt:!!nt};})})).filter(s=>s.rows.length);
const shText=()=>shSecs.map(s=>s.label+':\n'+s.rows.map(r=>'- '+r.t+(r.hasSub?' ('+r.sub+')':'')+(r.hasNt?' — '+r.nt:'')).join('\n')).join('\n\n')+'\n\nنسخة للقراءة فقط من خزامى.';
const shGo=()=>{if(!shItems.length)return;shSend();};
const shSend=()=>{const tx=shText();try{if(navigator.share){navigator.share({title:'روتيني',text:tx}).catch(()=>{});return;}}catch(e){}try{navigator.clipboard.writeText(tx);this.toast('نسخنا نص روتينك. الصقي ما تريدين.');}catch(e){this.toast('تعذّر النسخ من هذا المتصفح',null,true);}};
/* F08 */
const hsT=c.hst==='p'?'p':'q';
const hsQ=(c.rc||[]).map(t=>({t,run:()=>{set({screen:'products'});runQ(t);top();},aria:'ابحثي مرة أخرى عن '+t,rmAria:'احذفي '+t+' من السجل',rm:()=>{const prev=c.rc;set({rc:(c.rc||[]).filter(x=>x!==t)});this.toast('حذفنا عملية البحث',()=>{this.setState({rc:prev,toast:null});});}}));
const hsP=(c.hv||[]).map(id=>PRODUCTS.find(x=>x.id===id)).filter(Boolean).map(p=>({n:p.n,sub:SEC[p.s].label+' · '+tyOf(p),open:()=>{set({screen:'product',pid:p.id,pfrom:'hist'});top();},aria:'افتحي '+p.n,rmAria:'احذفي '+p.n+' من السجل',rm:()=>{const prev=c.hv;set({hv:(c.hv||[]).filter(x=>x!==p.id)});this.toast('حذفنا المنتج من السجل',()=>{this.setState({hv:prev,toast:null});});}}));
const hsRowsN=hsT==='q'?hsQ.length:hsP.length;
/* DATA-SOURCE ROUND */
const ifNames=ifSel.map(k=>(INGDB[k]||{}).ar||k);
const ifSumT=ifSel.length?(c.ifm==='free'?'خالٍ من: ':'يحتوي على: ')+ifNames.join('، ')+(ifEx?'. استثنينا '+nTxt(ifEx,'منتجًا واحدًا','منتجين','منتجات','منتجًا')+' بلا قائمة مكوّنات.':''):'';
const ifOpts=Object.keys(INGDB).map(k=>{const on=ifSel.includes(k);return {label:INGDB[k].ar,on,bg:on?'#E3DCF0':'#FFFFFF',bd:on?'1px solid #77629A':'1px solid #E2DAEA',aria:(on?'إزالة ':'اختيار ')+INGDB[k].ar,pick:()=>set({ifk:on?ifSel.filter(x=>x!==k):[...ifSel,k]})};});
const ifModes=[['has','يحتوي على'],['free','خالٍ من']].map(([k,l])=>{const on=(c.ifm||'has')===k;return {label:l,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>set({ifm:k})};});
const rpKinds=[['list','قائمة المكوّنات'],['name','الاسم أو العلامة'],['how','طريقة الاستخدام'],['other','شيء آخر']].map(([k,l])=>{const on=c.rpk===k;return {l,on,pick:()=>set({rpk:k,rps:c.rps==='sent'?'idle':c.rps})};});
const sdRows=[
{t:'كتالوج المنتجات',b:'أسماء المنتجات وقوائم مكوّناتها كما وردت من السجل.',s:'سجل المنتجات'},
{t:'صورة العبوة',b:'ما قُرئ من صورة عبوة أضفتِها أو أضافها مستخدم.',s:'تُراجع قبل الإضافة'},
{t:'مساهمات المستخدمين',b:'ما يرسله مستخدمون لتصحيح السجل. لا يتغيّر السجل العام قبل المراجعة.',s:'تُراجع قبل الإضافة'},
{t:'قاعدة المكوّنات',b:'أسماء المكوّنات ووظيفتها العامة بنص محايد، بلا ادعاءات صحية.',s:'لم يراجعه مختص'},
{t:'قواعد الفحص',b:'القواعد التي نفحص بها الروتين. مصدر كل تنبيه وتاريخ مراجعته يظهران فيه.',s:'لم يراجعه مختص'},
{t:'ما تُدخلينه بنفسك',b:'منتجات وقوائم أضفتِها يدويًا. تبقى لك، ولا تدخل السجل العام إلا إن اخترتِ المساهمة.',s:'مُدخَلة منك'}];
/* F04 */
const cxS=c.cx||null,cxIt=cxS?cxS.item:null;
if(cxS&&!this._cxF&&!this.props.cxd){this._cxF=true;clearTimeout(this._cxT);this._cxT=setTimeout(()=>{try{const e=document.getElementById('kzcx-t');if(e)e.focus();}catch(e){}},60);}
if(!cxS&&this._cxF){this._cxF=false;const back=this._cxRet;clearTimeout(this._cxT);this._cxT=setTimeout(()=>{try{if(back&&back.isConnected)back.focus();else{const e=document.querySelector('.kz .bar .bp');if(e)e.focus();}}catch(e){}},60);}
const cxAll=cxS?cxS.groups.flatMap(g=>g.partners.map(p=>p.n)):[];const cxUn=[...new Set(cxAll)];
const cxGroups=cxS?cxS.groups.map(g=>{const R0=CXR[g.r],L=CXLV[R0.lv];const ings=[...new Set(g.partners.flatMap(p=>p.ing))];return {t:R0.t,b:R0.b,src:R0.src,lvL:L[0],lvFg:L[1],lvBg:L[2],ing:ings.join(' · '),rows:[{n:cxIt.title,role:'تضيفينه الحين',ic:'#i-plus'},...[...new Set(g.partners.map(p=>p.n))].map(n=>({n,role:'في روتينك',ic:'#i-steps'}))]};}):[];
const cxAddDo=()=>{if(!cxIt)return;const pairs=cxS.groups.flatMap(g=>g.partners.map(p=>({a:cxIt.key,b:p.key,r:g.r})));this.toggleR(cxIt,true,true,true);const c2=this.cur();this.setState({cx:null,cxk:[...(c2.cxk||[]).filter(x=>!pairs.some(y=>(y.a===x.a&&y.b===x.b)||(y.a===x.b&&y.b===x.a))),...pairs],cxn:{key:cxIt.key,st:'conf',msg:'أضفتِه مع تنبيه: قد يزيد التهيّج مع '+cxUn.map(n=>'«'+n+'»').join(' و')+'. علّمنا الخطوتين في «روتيني».'}});this.toast('أُضيف إلى روتيني مع وسم «قد يزيد التهيّج» على الخطوتين');};
const ckItem=c.ck?c.ck.item:null;const ckPre=!!(c.ck&&c.ck.pre);const ckIn=ckItem?c.routine.some(r=>r.key===ckItem.key):false;
const ckAll=(()=>{if(!ckItem)return [];const b0=this.check(c).alerts.map(x=>x.id);if(ckIn)return this.check(c).alerts.filter(x=>(x.prods||[]).includes(ckItem.title));return this.check({...c,routine:[...c.routine,ckItem]}).alerts.filter(x=>!b0.includes(x.id));})();const ckAl=ckAll.filter(x=>x.cat!=='معلومات'),ckInfo=ckAll.filter(x=>x.cat==='معلومات');
const ckProd=ckItem&&String(ckItem.key).startsWith('p:')?PRODUCTS.find(x=>x.id===ckItem.key.slice(2)):null;
const ckUnv=!!ckItem&&((ckProd&&ckProd.c!=='full')||(ckItem.manual&&!ckItem.inci));
/* F10 */
const scP=c.sc?PRODUCTS.find(x=>x.id===c.sc):null;const scV=scP?scoreFor(scP):null;const scIn=scP?(ING[scP.id]||[]):[];const scKn=scIn.filter(n=>INGDB[idn(n)]).length;const scC=scP?COMP[scP.c]:null;
const scPp=scoreFor(pp);
const rtP=rateOf(pp);const aa=c.answers||{};const sens=['s','o'].includes(aa.f2)||(Array.isArray(aa.f3)&&aa.f3.includes('c'));const rtMe=rtP.ok&&sens&&rtP.hasFr?'ذكرتِ إن بشرتك تتحسس أحيانًا، وهذا المنتج فيه عطر.':'';Object.assign(pd,{ rtNoWhy:pp.unv?'هذا السجل من قاعدة مفتوحة وما راجعناه بعد، فما نقيّمه.':'ما عندنا قائمة مكوّناته، ونقيّم المنتج من مكوّناته فقط.', rtOk:rtP.ok,rtNo:!rtP.ok,rtScore:'',rtPct:0,rtFg:rtP.fg||'#B9AEC6',rtBand:rtP.band||'',rtData:rtP.data||'',rtAria:rtP.ok?rtP.band:'',rtMe,rtMeOn:!!rtMe,rtPro:(rtP.pros||[]).map(x=>({t:x})),rtHasPro:!!(rtP.pros||[]).length,rtCon:(rtP.cons||[]).map(x=>({n:x.n,d:x.d,lv:x.lv===2?'انتباه أعلى':'انتباه خفيف',fg:x.lv===2?'#963E55':'#8A5A12',bg:x.lv===2?'#F2DCE2':'#F3E3CF'})),rtHasCon:!!(rtP.cons||[]).length,rtAct:(rtP.acts||[]).map(x=>({n:x[0],d:x[1]})),rtHasAct:!!(rtP.acts||[]).length, scShow:FIT,scHas:scPp.ok,scBig:scPp.ok?scPp.total+'/20':'—',scSub:scPp.ok?'مؤشر شخصي يتغيّر مع روتينك وقائمتك':scPp.noin?'يظهر بعد أن تُدخلي اثنين من: روتينك، ما تتجنّبينه، تجربتك':scPp.low?'نعرف القليل من مكوّناته، فلا نعرض مؤشرًا':'لا تتوفر بيانات كافية للتقييم',scOpen:()=>set({sc:pp.id}),
avHit:ppHits.length>0,avHitT:ppHits.map(h=>h.av.l+' ('+h.names.join('، ')+')').join('، '),avOpen:go('avoid',{avb:'product'}),
toAlts:go('alts',{alb:'product',alf:'all',als:'ok',cmp:null,asrc:pp.id}),toCk:()=>{if(!ORDER.includes(pp.s)){this.toast('اختاري منتجًا محدد القسم لفحص إضافته إلى الروتين');return;}set({ck:{item:{key:'p:'+pp.id,kind:'product',title:pp.n,sec:pp.s},pre:true}});},
ntOn:!!lrecP,ntVal:(lrecP&&lrecP.note)||'',ntSet:(e)=>set({lib:c.lib.map(l=>l.key==='p:'+pp.id?{...l,note:(e&&e.target?e.target.value:'').slice(0,200)||undefined}:l)})});

const swvB=(on)=>({track:on?'#3F2B4E':'#948AA3',knob:on?'flex-end':'flex-start'});
const avWhys=['pref','sens','adv'].map(k=>{const on=(c.avw||'pref')===k;return {label:AVWHY[k],on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>set({avw:k})};});
const rcAvRows=avList.length?c.routine.filter(i=>i.kind==='product').map(it=>({it,h:avFor(it)})).filter(x=>x.h.length).map(x=>({t:x.it.title,n:x.h.map(h=>h.names.join('، ')).join('، ')})):[];
const showTabs=TOP.includes(scr);
const T=c.toast;
const FBC=[['sug','اقتراح','فكرة تجعل خزامى أوضح أو أسهل.'],['bug','مشكلة في التطبيق','شيء لا يعمل كما تتوقعين.'],['data','معلومة منتج غير صحيحة','اسم أو قسم أو مكوّنات تبدو خاطئة.'],['oth','غير ذلك','']];
const fbCat=FBC.find(o=>o[0]===c.fbk)||null;
const fbLen=String(c.fbm||'').trim().length;
const fbBusy=c.fbs==='sending';
const fbMiss=[];if(!fbCat)fbMiss.push('نوع الملاحظة');if(fbLen===0)fbMiss.push('نص الملاحظة');
const fbFail=c.fbs==='fail'||(!!c.off&&c.fbs==='net');

const acIn=c.acct==='in';
const aD=this.aNorm(c.aph),aOk=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(aD);
const aMask=aOk?(aD[0]+'•••'+aD.slice(aD.indexOf('@'))):'';
const aMaskT=aMask||'بريدك';
const AERR={phone:'اكتبي بريدًا إلكترونيًا صحيحًا، مثل name@example.com.',net:'ما فيه اتصال بالإنترنت. تحتاجين الاتصال لتسجيل الدخول، وتقدرين تكمّلين كضيفة الحين.',none:'ما فيه حساب بهذا البريد. تقدرين تنشئين حساب جديد.',send:'تعذّر إرسال الرمز. حاولي مرة أخرى بعد قليل.',wrong:'الرمز غير صحيح. تحقّقي منه وأعيدي المحاولة.',expired:'انتهت صلاحية الرمز. اطلبي رمزًا جديدًا.',many:'حاولتِ عدة مرات. انتظري قليلًا ثم اطلبي رمزًا جديدًا.'};
const WIPE={faceOnly:false,x:{},v:{},av:[],avq:'',hv:[],hp:false,shr:null,ob:false,pv:null,pvh:[],nud:true,dl:'full',lsf:'all',lsk:null,lbc:null,rc:[],fc:false,ia:false,pf:'all',answers:{},routine:[],logs:[],ph:{},lib:[],jn:[],jp:[],sk:[],skid:null,jed:null,jpv:null,skex:null,tsp:'rep',qi:0,gateOk:false,age:null,rx:null,rxs:[],ack:[],fqm:{},rk:null,rsec:null,stkoff:false,clr:false,q:'',qs:'',ss:'idle'};
const hasDev=c.routine.length+c.lib.length+c.logs.length+c.jn.length+c.jp.length+c.sk.length+(Object.keys(a).length>0?1:0)>0;
const logDays=new Set(c.logs.map(l=>l.d)).size;
const aGo=(sc,o)=>go(sc,{aerr:null,acode:'',...(o||{})});
const aTick=()=>{clearInterval(this._ac);this._ac=setInterval(()=>{const st=this.state||{};if(st.screen!=='otp'){clearInterval(this._ac);return;}const n=(st.acd!==undefined?st.acd:45)-1;if(n<=0){clearInterval(this._ac);this.setState({acd:0});}else this.setState({acd:n});},1000);};
const aSend=(flow)=>()=>{if(flow!=='del'&&!aOk){set({aerr:'phone'});return;}if(c.off){set({aerr:'net'});return;}this.kzSend(flow,flow==='del'?(c.aemail||aD):aD,()=>{set({screen:'otp',aflow:flow,aerr:null,acode:'',acd:45,adel:false});top();aTick();});};
const aEnter=(flow)=>()=>{if(c.off){set({aerr:'net'});return;}this.kzGoogle(flow);};
const aVerify=()=>{const d=String(c.acode||'').replace(/\D/g,'');if(d.length!==6){set({aerr:'wrong'});return;}if(c.off){set({aerr:'net'});return;}clearInterval(this._ac);this.kzVerify(d,c.aflow,hasDev,()=>{
if(c.aflow==='del'){set({...(c.adw?WIPE:{}),acct:'guest',aso:false,adel:false,adw:false,screen:'home',acode:'',aerr:null});top();this.toast(c.adw?'حذفنا حسابك ومسحنا بيانات هذا الجهاز':'حذفنا حسابك. بياناتك ما زالت على هذا الجهاز');return;}
if(c.aflow==='in'&&hasDev&&!c.rs){set({acct:'in',screen:'merge',amo:'both',acode:'',aerr:null});top();return;}
set({acct:'in',screen:'account',asy:'ok',rs:false,acode:'',aerr:null});top();this.toast(c.aflow==='up'?(hasDev?'أنشأنا حسابك ونسخنا بياناتك':'أنشأنا حسابك'):'سجّلنا دخولك');});};
const mgC=c.mgc||{};const mgSample=[{k:'الروتين',v:nTxt(mgC.r||0,'خطوة واحدة','خطوتان','خطوات','خطوة')},{k:'«منتجاتي»',v:nTxt(mgC.l||0,'منتج واحد','منتجان','منتجات','منتجًا')},{k:'آخر تحديث',v:mgC.at?new Date(mgC.at).toLocaleDateString('ar-SA-u-nu-latn'):'لا يوجد'}];
const nZero=(n,a1,a2,a3,a4)=>n===0?'لا شيء':nTxt(n,a1,a2,a3,a4);const mgDevRows=[{k:'الروتين',v:nZero(c.routine.length,'خطوة واحدة','خطوتان','خطوات','خطوة')},{k:'«منتجاتي»',v:nZero(c.lib.length,'منتج واحد','منتجان','منتجات','منتجًا')},{k:'أيام في سجل التقدّم',v:nZero(logDays,'يوم واحد','يومان','أيام','يومًا')}];
const MGO=[['both','ادمجي الاثنين','نجمع الروتين والمنتجات من الجهتين، وإن تكرر عنصر نُبقي نسخة واحدة.','ادمجي البيانات'],['cloud','استخدمي بيانات حسابي فقط','تحل محل ما على هذا الجهاز، ويُمسح من الجهاز.','استخدمي بيانات الحساب'],['device','استخدمي بيانات هذا الجهاز فقط','تحل محل ما في حسابك، وتُحذف نسخة الحساب.','استخدمي بيانات هذا الجهاز']];
const mgCur=MGO.find(o=>o[0]===c.amo)||MGO[0];
const mgOpts=MGO.map(([k,l,d])=>{const on=mgCur[0]===k;return {l,d,on,pick:()=>set({amo:k})};});
const asyBusy=c.asy==='busy',asyFail=c.asy==='fail',asyExp=c.asy==='exp';
const clockS=Math.max(0,Number(c.acd)||0);const otpClock='0:'+String(clockS).padStart(2,'0');
const aAcct=(acIn?'حسابي، مسجّلة الدخول':'حسابي، ضيفة');
const swv=(on)=>({track:on?'#3F2B4E':'#948AA3',knob:on?'flex-end':'flex-start'});
const sgOk=aOk&&c.acons;
const sgMiss=[];if(!aOk)sgMiss.push('البريد الإلكتروني');if(!c.acons)sgMiss.push('الموافقة على حفظ البيانات');
const aErrKey=c.aerr&&AERR[c.aerr]?c.aerr:null;

const segOpts=(list,cur,fn)=>list.map(([k,l])=>{const on=cur===k;return {label:l,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>fn(k)};});
const rxs=c.rxs||[];
const ageOpts=segOpts([['y','نعم'],['n','لا'],['u','أفضّل ألّا أجيب']],c.age,(k)=>set({age:k}));
const rxOpts=segOpts([['n','لا'],['y','نعم']],c.rx,(k)=>set({rx:k,rxs:k==='n'?[]:rxs}));
const rxSecOpts=secs.map(k=>{const on=rxs.includes(k);return {label:SEC[k].label,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>set({rxs:on?rxs.filter(x=>x!==k):[...rxs,k]})};});
const keepSecs=secs.filter(k=>!rxs.includes(k));
const gateMiss=[];if(!c.age)gateMiss.push('العمر');if(!c.rx)gateMiss.push('العلاج الموصوف');else if(c.rx==='y'&&!rxs.length)gateMiss.push('الأقسام التي يخصها العلاج');if(!c.gateOk)gateMiss.push('تأكيد أن الدليل عام');const gateHint=gateMiss.length?'يتبقى: '+gateMiss.join('، ')+'.':'تقدرين تعدّلين اختياراتك لاحقًا.'; const gateStopAge=c.age==='n'||c.age==='u';
const gateOff=!(c.gateOk&&c.age&&c.rx&&(c.rx==='n'||rxs.length>0));
const gateNext=()=>{if(c.age!=='y'){set({screen:'stop',stopWhy:'age'});top();return;}if(c.rx==='y'&&keepSecs.length===0){set({screen:'stop',stopWhy:'rx'});top();return;}set({screen:'q',qi:0,secs:c.rx==='y'?keepSecs:secs,editing:false});top();};
const chk=this.check(c);
const LVM=[{l:'طارئ',bg:'#3F2B4E',ic:'#i-alert'},{l:'نتوقف هنا',bg:'#E4D8DF',soft:'#F6F0F3',ic:'#i-pause'},{l:'تنبيه مهم',bg:'#F3E3CF',soft:'#FBF3E9',ic:'#i-alert'},{l:'معلومة',bg:'#E3DCF0',soft:'#F0EEF3',ic:'#i-info'}];
const ackFn=(id,msg)=>()=>{set({ack:[...(c.ack||[]),id]});if(msg)this.toast(msg);};
const chkA=chk.alerts.filter(x=>x.cat!=='معلومات'),chkI=chk.alerts.filter(x=>x.cat==='معلومات');const rcMk=x=>{const m=LVM[x.lv];return {key:x.id,lvl:m.l,bg:m.soft||m.bg,icon:m.ic,cat:x.cat,hasOv:!!x.ov,ov:x.ov||'',t:x.t,b:x.b,hasSyn:!!x.syn,syn:x.syn||'',hasSrc:!!x.src,prods:x.prods.map(n=>({n})),hasProds:x.prods.length>0,todo:x.todo.map(t=>({t})),hasTodo:x.todo.length>0,acts:x.acts.map(a=>({l:a.l,run:a.k==='stale'?()=>set({stale:false}):ackFn(x.id,a.m)}))};};const rcAlerts=chkA.map(rcMk),rcInfo=chkI.map(rcMk);
const CIC={'يحتاج مراجعة مختص':'#i-pause','ملاحظة تستدعي الانتباه':'#i-alert','تداخل أيام الاستخدام':'#i-steps','تكرار مكونات فعالة':'#i-product','تجاوز محتمل لتعليمات العبوة':'#i-alert','بيانات غير كافية':'#i-info'};
const rcSum=['يحتاج مراجعة مختص','ملاحظة تستدعي الانتباه','تداخل أيام الاستخدام','تكرار مكونات فعالة','تجاوز محتمل لتعليمات العبوة','بيانات غير كافية'].map(l=>({l,n:chkA.filter(x=>x.cat===l).length+(l==='بيانات غير كافية'?chk.exc.length:0),bg:'#E3DCF0',icon:CIC[l]})).filter(x=>x.n>0);
const rcSub=chk.nRef===0&&!c.routine.some(r=>r.kind==='rx')?'أضيفي منتجات لنفحصها':chkA.length>0?(chkA.length===1?'تنبيه واحد للمراجعة':chkA.length+' تنبيهات للمراجعة'):'لا تنبيهات ضمن البيانات المتوفرة';
const rkOpts=[['e','صعوبة في التنفس، أو تورّم في اللسان أو الشفتين أو الحلق'],['r','طفح أو حكة أو تورّم في الجلد'],['b','حرقان شديد أو تشقق أو احمرار مستمر'],['n','لا شيء مما سبق']].map(([v,l])=>{const on=c.rk===v;return {label:l,on,u:false,cls:'',fw:on?600:500,bc:on?'#3F2B4E':'#E2DAEA',bg:on?'#E3DCF0':'#FFFFFF',dotBg:on?'#3F2B4E':'transparent',dotBd:on?'#3F2B4E':'#675674',rad:'50%',pick:()=>{if(v==='e'){set({rk:v,screen:'emerg'});top();}else set({rk:v});}};});
const addRx=()=>{const k='rx:'+c.rtab;if(c.routine.some(r=>r.key===k)){this.toast('أضفتِ علاجًا لهذا القسم من قبل',null,true);return;}const nr={key:k,kind:'rx',title:'علاج وصفه الطبيب',sec:c.rtab};set({routine:[...c.routine,nr],ph:phAdd(c.ph||{},nr,c.today)});this.toast('أضفنا العلاج. سنوقف فحص هذا القسم');};
const ap=c.ap;
const setAp=(o)=>set({ap:{...ap,...o}});
const apCats=(TYPES[ap.s]||TYPES.face).concat(['غير ذلك']).map(l=>({label:l,on:ap.c===l,pick:()=>setAp({c:l})}));
const apSecs=segOpts([['face','الوجه'],['hair','الشعر'],['body','الجسم']],ap.s,(k)=>setAp({s:k,c:null,p:null}));
const apPer=(TIMES[ap.s]||TIMES.face).map(([k,l])=>({label:l,on:ap.p===k,pick:()=>setAp({p:ap.p===k?null:k})}));
const apWash=segOpts([['stay','يبقى'],['rinse','يُغسل'],['u','ما أعرف']],ap.w,(k)=>setAp({w:k}));
const apItems=(ap.i||'').split(/[,\n،;؛]/).map(x=>x.trim()).filter(Boolean);
const apHit=apItems.map(n=>({n,d:IDICT[idn(n)]})).filter(x=>x.d).map(x=>({n:x.n,ar:x.d[0],g:x.d[1]}));
const apMiss=apItems.filter(n=>!IDICT[idn(n)]).map(n=>({n}));
const apHasList=apItems.length>0&&!ap.none;
const apTitle=ap.n||ap.c||'منتج';
const apDupP=(()=>{if(ap.dd)return null;if(validBc(ap.b)&&BCD[ap.b]){const q0=PRODUCTS.find(x=>x.id===BCD[ap.b].p);if(q0)return {p:q0,why:'الباركود نفسه موجود في السجل.'};}const q=nz(ap.n);if(q.length<4)return null;const m=PRODUCTS.find(x=>!x.tpl&&nz(x.n).length>=4&&(nz(x.n).includes(q)||q.includes(nz(x.n))));return m?{p:m,why:'الاسم قريب من اسمه في السجل. إن كان هو نفسه فافتحي السجل بدل أن تضيفيه من جديد.'}:null;})();
const apAdd=()=>{const nk=nz(apTitle);if(c.routine.some(r=>r.sec===ap.s&&nz(r.title)===nk)||c.lib.some(l=>l.sec===ap.s&&nz(l.title)===nk)){this.toast('في منتجاتي منتج بهذا الاسم من قبل',null,true);return;}const key='m:'+Date.now();const rec={key,kind:'product',manual:true,inci:apHasList,list:apHasList?apItems:[],per:ap.p||null,cat:ap.c||null,title:apTitle,sec:ap.s,...(validBc(ap.b)?{bc:ap.b}:{}),...(ap.mk?{mk:ap.mk}:{}),...(ap.ph?{ph:true}:{}),...(ap.ct?{ct:true}:{})};set({routine:[...c.routine,rec],lib:[...c.lib,libRec(rec)],ph:phAdd(c.ph||{},rec,c.today),ap:AP0,screen:'routine',rtab:ap.s});this.toast((apHasList?'أُضيف إلى روتيني':'أُضيف إلى روتيني. لا نستطيع فحصه بدون قائمة')+(ap.ct?'. سنراجع ما أرسلتِه قبل أي نشر':''));top();};
return {
isAddp:scr==='addp',isIrev:scr==='irev',apName:ap.n,onApName:(e)=>setAp({n:e&&e.target?e.target.value:''}),apCats,apSecs,apPer,apWash,apInci:ap.i,onApInci:(e)=>setAp({i:e&&e.target?e.target.value:'',none:false}),apNoneOn:ap.none,apNoneLabel:ap.none?'ستُضاف بدون قائمة. أضيفيها لاحقًا إن أردتِ':'لا أملك القائمة',apNoneToggle:()=>setAp({none:!ap.none,i:ap.none?ap.i:''}),apOff:!ap.c,apHint:!ap.c?'اختاري نوع المنتج للمتابعة.':'تقدرين تعدّلين البيانات قبل الإضافة.',apBack:go('products'),apNext:go('irev'),irBack:go('addp'),apHasList,apNoList:!apHasList,apHit,apMiss,apNHit:apHit.length,apNAll:apItems.length,apHasHit:apHit.length>0,apHasMiss:apMiss.length>0,apTitle,apAdd,toAddp:go('addp',{ap:AP0}),
mh:P.mh||874,tabs,showTabs,showTop:showTabs,showSub:scr==='notifs'||scr==='method'||scr==='rcheck'||scr==='react',subTitle:scr==='notifs'?'الإشعارات':scr==='rcheck'?'فحص الروتين':scr==='react'?'ظهرت لي أعراض':'عن خزامى',subBack:go(scr==='notifs'?(c.nfb||'today'):(scr==='rcheck'||scr==='react')?'routine':(c.mb||'account')),subBackAria:scr==='notifs'?'رجوع':(scr==='rcheck'||scr==='react')?'رجوع إلى روتيني':'رجوع إلى حسابي',dlBrief:c.dl==='brief',dlFull:c.dl!=='brief',dlOpts:[['brief','مختصر'],['full','تفصيلي']].map(([k,l])=>{const on=(c.dl==='brief'?'brief':'full')===k;return {label:l,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>set({dl:k})};}),glOn:!!c.gl,glOpen:()=>set({gl:true}),glClose:()=>set({gl:false}),glRows:[['ما أدري','إجابة اخترتِها حين لم تكوني متأكدة. تكون الخطوات حينها أعمّ.'],['نتيجة محتملة','منتج قريب من بحثك فقط، وقد لا يكون ما تقصدينه.'],['لا نستطيع التحقق','معلومة ناقصة في سجلنا. نكتبها صراحة ولا نخمّن.'],['لا نفحصها','مكوّنات لا يغطيها فحص الروتين حاليًا. هذا ليس حكمًا عليها.']].map(r=>({t:r[0],d:r[1]})),pddOpen:!!c.pdd,pddRot:c.pdd?'-90deg':'0deg',pddToggle:()=>set({pdd:!c.pdd}),nfCur:scr==='notifs'?'page':'false',nfCol:scr==='notifs'?'#3F2B4E':'#675674',nfBg:scr==='notifs'?'#EEE9F4':'transparent',cfmOn:!!c.cfm,cfmTitle:c.cfm?'قبل أن نضيف «'+c.cfm.title+'»':'',cfmYes:()=>{const it=c.cfm;set({cfm:null});this.toggleR(it,true,true,true);},cfmNo:()=>{set({cfm:null});this.toast('لم نضفه. لا يناسب التقشير الجلد المجروح أو المتهيّج',null,true);},isRcheck:scr==='rcheck',isReact:scr==='react',isEmerg:scr==='emerg',isStop:scr==='stop',stopAge:c.stopWhy!=='rx',stopRx:c.stopWhy==='rx',ageOpts,rxOpts,rxSecOpts,rxAsk:c.rx==='y',rxPick:rxs.length>0,rxSkip:rxs.length>0&&keepSecs.length>0,rxSkipText:'سنتخطى: '+rxs.map(k=>SEC[k].label).join('، ')+'. لا نبني خطوات لها ولا نضيف شيئًا فوق علاجك.',gateStopAge,gateCta:c.age&&c.age!=='y'?'تابعي':'ابدئي الأسئلة',rcAlerts,rcInfo,hasInfo:chkI.length>0,rcSum,hasAlerts:chkA.length>0,rcNone:chkA.length===0&&chk.nOk>0,rcEmpty:chk.nRef===0&&!c.routine.some(r=>r.kind==='rx'),hasExc:chk.exc.length>0,rcExc:chk.exc,nOk:chk.nOk,nExc:chk.exc.length,nAck:chk.nAck,hasAck:chk.nAck>0,rcSub,rcBadge:chkA.length>0,rcCalm:chkA.length===0,rcCount:chkA.length,rcStale:c.stale,reStale:()=>set({stale:false}),toCheck:go('rcheck'),toReact:go('react'),toRoutineBack:go('routine'),rkOpts,rkE:false,rkR:c.rk==='r',rkB:c.rk==='b',rkN:c.rk==='n',addRx,backFromEmerg:go('react'),
isCompare:scr==='compare',pmFull:c.pm!=='safe',pmSafe:c.pm==='safe',pmNote:c.pm==='safe'?'تحذف الملخص والأسباب لأنها قد تعيد ذكر إجاباتك. تبقى الخطوات والمصدر والحدود، وقد توحي الخطوات نفسها ببعض إجاباتك.':'تشمل الملخص وسبب كل خطوة، وقد تعيد ذكر إجاباتك.',pmOpts:[['full','كاملة'],['safe','منقّحة']].map(([k,l])=>{const on=(c.pm==='safe'?'safe':'full')===k;return {label:l,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>set({pm:k})};}),offOn:!!c.off,psOff:c.ss==='error'&&!!c.off,pvOn,pvDate,pvAgo:nTxt(pvAgoN,'يوم واحد','يومين','أيام','يومًا'),cmpGroups,cmpCard,cmpSame,cmpTitle,cmpSub,cmpNote,cmpHasNote:cmpNote!=='',cmpOpen:go('compare'),cmpBack:go('result'),cmpDrop:()=>{set({pv:null,pvh:[],screen:'result',editing:false});this.toast('لن نقارن بعد الحين بإجاباتك القديمة');top();},retest:()=>{const sn={d:c.today,secs:[...secs],a:{...a}};const base=pvList.filter(x=>x.d!==sn.d);set({pv:sn,pvh:[...base,sn].slice(-4),screen:'review',gateOk:true,editing:false});top();},isHome:scr==='home',isSplash:scr==='splash',isIntro:scr==='intro',isSections:scr==='sections',isGate:scr==='gate',isQ:scr==='q',isReview:scr==='review',isResult:scr==='result',isStep:scr==='step',isPrint:scr==='print',isMethod:scr==='method',isSrc:scr==='sources',toSrc:go('sources',{srb:scr==='sources'?'method':scr}),srcBack:go(c.srb||'method'),
srcCount:(srcAll.length-srcNo.length)+' من '+srcAll.length+' لها مصدر مرتبط',srcNone:srcGroups.length===0,
srcOpts:[['all','الكل']].map(([k,l])=>{const on=(c.srf==='none'?'none':'all')===k;return {label:l,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>set({srf:k})};}),srcGroups,
pvhMany,pvhOpts,pvhDel:()=>{const left=pvList.filter(x=>x.d!==c.pv.d);const d0=pvDate;set({pvh:left,pv:left.length?left[left.length-1]:null,screen:left.length?'compare':'result'});this.toast('حذفنا نسخة '+d0+' من هذا الجهاز');top();},
nudOn,nudGo:aGo('signup'),nudOff:()=>{set({nud:false});this.toast('لن نعرض هذا مرة أخرى');},
isLegal:scr==='legal',isFb:scr==='feedback',
toLegal:go('legal',{lgb:scr==='legal'||scr==='feedback'?'method':scr,lgx:'priv'}),legalOpen:go('legal',{lgb:scr,lgx:'priv'}),legalTerms:go('legal',{lgb:scr,lgx:'terms'}),lgBack:go(c.lgb||'method'),
lgPriv:c.lgx!=='terms',lgTerms:c.lgx==='terms',lgOpts:[['priv','الخصوصية'],['terms','الشروط']].map(([k,l])=>{const on=(c.lgx==='terms'?'terms':'priv')===k;return {label:l,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>set({lgx:k})};}),
fbOpen:go('feedback',{lgb:scr==='legal'||scr==='feedback'?'method':scr,fbs:c.fbs==='sent'?'idle':c.fbs}),fbBack:go(c.lgb||'method'),fbAgain:()=>set({fbs:'idle',fbk:'',fbm:''}),toEmerg:go('emerg'),
isRestore:scr==='restore',isInstall:scr==='install',rsOpen:go('restore',{rsb:scr==='restore'||scr==='install'?'account':scr,rss:'idle'}),insOpen:go('install',{rsb:scr==='restore'||scr==='install'?'method':scr}),rsBack:go(c.rsb||'account',{rss:'idle'}),insBack:go(c.rsb||'method'),rsIdle:c.rss==='idle',rsReady:c.rss==='ready',rsBad:c.rss==='bad',rsDone:c.rss==='done',rsShowRows:c.rss==='ready'||c.rss==='done',rsRows:[['إجاباتك','محفوظة'],['خطوات الروتين','7'],['منتجاتي','4'],['أيام في تقدّمي','12']].map(([l,v])=>({l,v})),rsWarn:c.rss==='ready'&&(hasAns||(c.routine||[]).length>0||(c.lib||[]).length>0),insHasData:hasAns||(c.routine||[]).length>0||(c.lib||[]).length>0,insShow:!c.inst,rsPick:()=>set({rss:'ready'}),rsAgain:()=>set({rss:'idle'}),rsDo:()=>{set({rss:'done',ob:true});this.toast('رجعت بياناتك إلى هذا الجهاز');top();},rsToday:go('today',{rss:'idle',ob:true}),fbSent:c.fbs==='sent',fbForm:c.fbs!=='sent',fbm:c.fbm,fbCount:String(Math.min(String(c.fbm||'').length,500))+' / 500',
fbCats:FBC.map(([k,l,d])=>({l,d,on:c.fbk===k,pick:()=>set({fbk:k,fbs:c.fbs==='fail'?'idle':c.fbs})})),
onFbm:(e)=>set({fbm:String(e&&e.target?e.target.value:'').slice(0,500),fbs:c.fbs==='fail'?'idle':c.fbs}),
fbd:c.fbd,fbdToggle:()=>set({fbd:!c.fbd}),fbdTrack:swv(c.fbd).track,fbdKnob:swv(c.fbd).knob,
fbErrOn:fbFail||(!!c.off&&c.fbs!=='sent'),fbErrText:c.off?'ما فيه اتصال بالإنترنت. ملاحظتك محفوظة هنا، أرسلها عند عودة الاتصال.':'تعذّر الإرسال. ملاحظتك ما زالت هنا، جرّبي مرة أخرى.',
fbOff:fbMiss.length>0||fbBusy||!!c.off,fbCta:fbBusy?'جارٍ الإرسال':(c.fbs==='fail'&&!c.off?'أعيدي المحاولة':'أرسلي الملاحظة'),
fbHint:fbMiss.length?'يتبقى: '+fbMiss.join('، ')+'.':'تصلنا ملاحظتك فقط، دون إجاباتك أو روتينك.',
fbSend:()=>{if(fbMiss.length||fbBusy)return;if(c.off){set({fbs:'fail'});return;}set({fbs:'sending'});sendFeedback({kind:c.fbk,body:c.fbm,attachDevice:!!c.fbd}).then(()=>{set({fbs:'sent',fbk:'',fbm:''});this.toast('وصلتنا ملاحظتك');}).catch(()=>{set({fbs:'fail'});});},
isAccount:scr==='account',isSignin:scr==='signin',isSignup:scr==='signup',isOtp:scr==='otp',isMerge:scr==='merge',
acIn,acGuest:!acIn,acSub:acIn?(asyExp?'بياناتك على هذا الجهاز. توقف النسخ إلى حسابك حتى تسجّلي الدخول.':'بياناتك تُنسخ إلى حسابك وتبقى على هذا الجهاز.'):'بياناتك على هذا الجهاز فقط.',acRowVal:acIn?'مسجّل':'ضيف',acAria:aAcct,acCur:scr==='account'?'page':'false',acBg:scr==='account'?'#EEE9F4':'transparent',acCol:scr==='account'?'#3F2B4E':'#675674',
toAccount:go('account'),toSignin:aGo('signin'),toSignup:aGo('signup'),acBack:go('account'),guestGo:go('today',{aerr:null}),
aph:aD,aphV:aD,acodeV:this.toAr(c.acode),aphBad:!!aErrKey,aErrOn:!!aErrKey,aErrText:aErrKey?AERR[aErrKey]:'',aMaskT,acode:c.acode,
onAph:(e)=>set({aph:this.aNorm(e&&e.target?e.target.value:''),aerr:null}),onCode:(e)=>set({acode:String(e&&e.target?e.target.value:'').replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/\D/g,'').slice(0,6),aerr:null}),
siSend:aSend('in'),suSend:aSend('up'),apIn:aEnter('in'),apUp:aEnter('up'),
toggleAge:()=>set({aage:!c.aage}),toggleCons:()=>set({acons:!c.acons}),ageTrack:swv(c.aage).track,ageKnob:swv(c.aage).knob,consTrack:swv(c.acons).track,consKnob:swv(c.acons).knob,aage:c.aage,acons:c.acons,
suOff:!sgOk,apSuOff:!c.acons,suHint:sgMiss.length?'يتبقى: '+sgMiss.join('، ')+'.':'سنرسل رمزًا إلى بريدك للتأكيد.',
otpTitle:c.aflow==='del'?'أكّدي حذف الحساب':'أدخلي رمز التحقق',otpDel:c.aflow==='del',otpCta:c.aflow==='del'?'احذفي حسابي':'تأكيد',otpOff:String(c.acode||'').length!==6,otpGo:aVerify,
otpWait:clockS>0,otpCan:clockS===0,otpClock,otpResend:()=>{if(c.off){set({aerr:'net'});return;}this.kzSend(c.aflow,c.aflow==='del'?(c.aemail||aD):aD,()=>{set({acd:45,aerr:null,acode:''});aTick();this.toast('أرسلنا رمزًا جديدًا');});},
otpBack:c.aflow==='del'?go('account',{aerr:null,acode:''}):c.aflow==='up'?aGo('signup'):aGo('signin'),otpChange:c.aflow==='del'?'إلغاء':'غيّري البريد',
mgDev:mgDevRows,mgCloud:mgSample,mgOpts,mgWarn:c.amo!=='both',mgWarnText:'هذا الخيار يحذف بيانات لا يمكن استرجاعها.',mgCta:mgCur[3],mgDo:()=>{this.kzMerge(c.amo,()=>{top();this.toast(c.amo==='cloud'?'نستخدم الحين بيانات حسابك على هذا الجهاز':c.amo==='both'?'دمجنا بياناتك':'استبدلنا بيانات حسابك ببيانات هذا الجهاز');});},
syncIcon:(asyFail||asyExp)?'#i-alert':asyBusy?'#i-pause':'#i-check',syncText:asyExp?'انتهت جلستك، فتوقف النسخ. بياناتك ما زالت على هذا الجهاز. سجّلي الدخول من جديد لاستئنافه.':asyFail?'تعذّر النسخ. نعيد المحاولة عند عودة الاتصال، وبياناتك ما زالت على هذا الجهاز.':asyBusy?'جارٍ النسخ إلى حسابك.':(c.asyAt?'آخر نسخ: '+new Date(c.asyAt).toLocaleString('ar-SA-u-nu-latn',{dateStyle:'medium',timeStyle:'short'})+'. نسخ تلقائي عند كل تغيير.':'لم ننسخ شيئًا بعد. نسخ تلقائي عند كل تغيير.'),syncBusy:asyBusy,syncLabel:asyBusy?'جارٍ النسخ':'انسخي الحين',asyFail,asyExp,notExp:!asyExp,reSign:()=>{go('signin',{aerr:null,acode:'',aflow:'in',rs:true})();},
syncNow:()=>{if(c.off){set({asy:'fail'});return;}this.kzPush(true);},
asoOn:!!c.aso&&acIn,soOpen:()=>set({aso:true}),soCancel:()=>set({aso:false}),soKeep:()=>{this.kzOut();set({acct:'guest',aso:false,screen:'account'});this.toast('سجّلنا خروجك. بياناتك ما زالت على هذا الجهاز');},soWipe:()=>{this.kzOut();set({...WIPE,acct:'guest',aso:false,screen:'account'});this.toast('سجّلنا خروجك ومسحنا هذا الجهاز. نسختك باقية في حسابك');},
adelOn:!!c.adel&&acIn,delOpen:()=>set({adel:true}),delCancel:()=>set({adel:false,adw:false}),delGo:aSend('del'),adw:c.adw,adwToggle:()=>set({adw:!c.adw}),adwTrack:swv(c.adw).track,adwKnob:swv(c.adw).knob,
homeFoot:acIn?'ما تدخلينه يُنسخ إلى حسابك.':'',hasFoot:!!acIn,demoRows:[['غسول لطيف','صباحًا','#i-wash'],['مرطّب خفيف','صباحًا ومساءً','#i-jar'],['واقي شمس','في النهار','#i-sun']].map(([tt,w,ic],k)=>{const on=(c.demo||[]).includes(k);return {t:tt,w,ic,on,bg:on?'#F3F0F8':'#FFFFFF',bc:on?'#3F2B4E':'#8A7F96',fill:on?'#3F2B4E':'transparent',tog:()=>set({demo:on?c.demo.filter(x=>x!==k):[...(c.demo||[]),k]})};}),splH:Math.max(420,(Number(P.mh)||874)-110)+'px',splashGo:()=>{clearTimeout(this._spl);this._spl=null;set({screen:'intro',ip:0});top();},ip0:(c.ip||0)===0,ip1:c.ip===1,ip2:c.ip===2,ip3:c.ip===3,ipPrevVis:(c.ip||0)>0?'visible':'hidden',introPrev:()=>set({ip:Math.max(0,(c.ip||0)-1)}),introSkip:go('home'),introNext:(c.ip||0)>=3?go('home'):()=>set({ip:(c.ip||0)+1}),ipCta:(c.ip||0)>=3?'يلا نبدأ':'التالي',ipCtaIc:(c.ip||0)>=3?'#i-sparkle':'#i-chevron',introDots:[0,1,2,3].map(k=>({aria:'الصفحة '+(k+1)+' من 4',cur:(c.ip||0)===k?'step':'false',w:(c.ip||0)===k?'24px':'8px',bg:(c.ip||0)===k?'#3F2B4E':'#CFC6DA',go:()=>set({ip:k})})),rtHowOn:!!c.rth,rtHowTog:()=>set({rth:!c.rth}),demoN:(c.demo||[]).length,demoW:Math.round((c.demo||[]).length/3*100)+'%',demoAll:(c.demo||[]).length===3,homeFeats:[{ic:'#i-sparkle',t:'أسئلة قليلة وسريعة',d:'وتطلع لك خطواتك على طول'},{ic:'#i-info',t:'سبب لكل خطوة',d:'تفهمين ليش تستخدمين كل منتج'},{ic:'#i-today',t:'يومك مرتّب',d:'تأشّرين على خطواتك وتشوفين تقدّمك'}],
revNote:acIn?'تُحفظ إجاباتك على هذا الجهاز وفي حسابك.':'تبقى إجاباتك على هذا الجهاز ولا تُرسَل إلى أي مكان.',
resNote:acIn?'إجاباتك محفوظة على هذا الجهاز وفي حسابك.':'إجاباتك لم تُرسَل إلى أي جهة.',
keepWhere:acIn?'تُحفظ على هذا الجهاز وفي حسابك':'تُحفظ على هذا الجهاز فقط',
trkNote:acIn?'التاريخ لك فقط ويُحفظ على هذا الجهاز وفي حسابك.':'التاريخ لك فقط ويبقى على هذا الجهاز.',
saveList:'إجاباتك، وروتينك بأوقاته ومنتجاته، و«منتجاتي» بحالاتها، وسجل التقدّم، ومستوى الشرح',privNote:acIn?'عند إنشاء حساب نحفظ نسخة من إجاباتك وروتينك و«منتجاتي» وسجلك على خوادمنا لنعيدها لك على أي جهاز. تقدرين تصدّرين بياناتك أو حذف حسابك من «حسابي» في أي وقت.':'تستخدمين خزامى كضيفة: ما تدخلينه يبقى على هذا الجهاز ولا يُرسَل إلى أي خادم، وتقدرين تمسحينه في أي وقت. الحساب اختياري إن أردتِ استعادة بياناتك على جهاز آخر.',
privCta:acIn?'افتحي «حسابي»':'أنشئي حسابًا أو سجّلي الدخول',
clrNote:acIn?'تقدرين تصدّرين بياناتك أو مسحها من هذا الجهاز في أي وقت. مسح الجهاز لا يحذف النسخة المحفوظة في حسابك.':'تقدرين تصدّرين بياناتك أو مسحها من هذا الجهاز في أي وقت. لا نرسل بياناتك إلى أي مكان.',
clrAskTail:acIn?'تبقى نسختك المحفوظة في حسابك. لا يمكن التراجع عن مسح الجهاز.':'لا يمكن التراجع عن ذلك.',
isRoutine:scr==='routine',isProducts:scr==='products',isProduct:scr==='product',isAdded:scr==='added',homeNew:!hasAns,homeResume:hasAns&&!doneAns,homeDone:doneAns,resumeText:path[firstUn]?'ستكملين من قسم «'+SEC[path[firstUn].s].label+'». إجاباتك السابقة محفوظة في هذي الجلسة.':'',doneText:'جهّزنا خطوات '+secs.map(k=>SEC[k].label).join(' و')+'. تقدرين تراجعينها أو تعدّلين إجاباتك.',resumeGo:go('q',{qi:firstUn,gateOk:true}),showRes:()=>{set({screen:'result',rsec:secs[0],gateOk:true});startLoad();top();},rtVal:c.routine.length===0?'فارغ':c.routine.length===1?'عنصر واحد':c.routine.length===2?'عنصران':c.routine.length+' عناصر',
startGuide:go('sections',{answers:{},qi:0,rsec:null,pv:null,pvh:[],faceOnly:false}),startFace:go('q',{answers:{},qi:0,rsec:null,pv:null,pvh:[],secs:['face'],faceOnly:true,age:'y',rx:'n',rxs:[],gateOk:true}),browseGo:()=>{set({ob:true,screen:'products',ptab:'find'});top();},exportDo:()=>this.toast('جهّزنا ملفًا على جهازك. لم نرسل شيئًا إلى أي مكان'),clrIdle:!c.clr,clrAsk:c.clr,clrOpen:()=>set({clr:true}),clrCancel:()=>set({clr:false}),clrDo:()=>{set(WIPE);this.toast('تم مسح بياناتك من هذا الجهاز');},toMethod:go('method',{mb:['legal','feedback','method'].includes(scr)?(c.mb||'account'):scr}),toHome:go(c.ob?'account':'home'),skipOb:()=>{set({ob:true,screen:'today'});top();},wlNew:!(hasAns&&!doneAns),wlResume:hasAns&&!doneAns,ansSub:doneAns?('جهّزنا خطوات '+secs.map(k=>SEC[k].label).join(' و')+'. تقدرين تراجعينها أو تعدّلين إجاباتك.'):(hasAns?(path[firstUn]?'ستكملين من قسم «'+SEC[path[firstUn].s].label+'». إجاباتك السابقة محفوظة في هذي الجلسة.':''):'لم تجب بعد. الأسئلة قصيرة (حتى 5 لكل قسم)، وتُجرى مرة واحدة.'),toProducts:go('products'),toRoutine:go('routine'),
secCards,noSec:secs.length===0,secNext:go('q',{qi:0,age:'y',rx:'n',rxs:[],gateOk:true}),secHint:secs.length===0?'اختاري قسمًا واحدًا على الأقل.':(secs.length===1?'اخترتِ قسمًا واحدًا':secs.length===2?'اخترتِ قسمين':'اخترتِ الأقسام الثلاثة')+'. تقدرين تغيّرينها بعدين.',
gateOk:c.gateOk,gateOff,gateHint,gateTrack:c.gateOk?'#3F2B4E':'#948AA3',gateKnob:c.gateOk?'flex-end':'flex-start',gateBd:c.gateOk?'#3F2B4E':'#E2DAEA',gateDotBg:c.gateOk?'#3F2B4E':'transparent',toggleGate:()=>set({gateOk:!c.gateOk}),gateBack:go(c.faceOnly?'home':'sections'),gateBackAria:c.faceOnly?'رجوع إلى البداية':'رجوع إلى اختيار الأقسام',gateNext,
qn:sn,qN:sN,qsegs,qsecLabel:sc.label,qtext:cq.t,qk:cq.k,qIc:QIC[cq.id]||SEC[cq.s].icon,qhint:cq.h||'',hasHint:!!cq.h,qopts,qOff,uOn,uPick,uChipBg,qHint:qOff?(otherOn&&!(a[cq.id+'o']||'').trim()?'اكتبي ما تقصدينه في الخانة أعلاه.':(multi?'اختاري ما ينطبق للمتابعة.':'اختاري إجابة للمتابعة.')):'تقدرين تعدّلين أي إجابة قبل رؤية الخطوات.',qOther:otherOn,qOtherText:a[cq.id+'o']||'',onOther:(e)=>set({answers:{...a,[cq.id+'o']:e&&e.target?e.target.value:''}}),xq,hasXq:xq.length>0,
qNextLabel:c.editing?'حفظ والعودة للمراجعة':(last?'مراجعة الإجابات':'التالي'),qNext:nextQ,qBack:backQ,
revGroups,revBack:()=>{set({screen:'q',qi:N-1});top();},revNext:()=>{set({screen:'result',rsec:secs[0]});startLoad();top();},
res,rok:!c.rload&&!c.rerr,rload:c.rload,rerr:c.rerr,rtabs,multiSec:secs.length>1,
resBack:go('review'),allIn:res0.steps.length>0&&res0.steps.every(s=>inR('s:'+s.id)),addIcon:(res0.steps.length>0&&res0.steps.every(s=>inR('s:'+s.id)))?'#i-today':'#i-plus',addLabel:(res0.steps.length>0&&res0.steps.every(s=>inR('s:'+s.id)))?'افتحي اليوم':(res0.steps.length===1?'أضيفي هذي الخطوة إلى روتيني':'أضيفي خطوات '+res.label+' إلى روتيني'),resRetry:()=>{startLoad();},toPrint:go('print'),
addAll:()=>{const miss=res0.steps.filter(s=>!inR('s:'+s.id));if(!miss.length){set({screen:'today',editing:false});top();this.toast('كل هذي الخطوات في روتيني');return;}set({routine:[...c.routine,...miss.map(stepItem)],screen:'added',addedN:miss.length,addedA:miss.filter(m=>ADV.has(m.id)).length});top();},
dt,stepBack:go('result'),
printGroups,printEmpty:!hasAns,printHas:hasAns,printBack:go('result'),doPrint:()=>{try{window.print();}catch(e){}},
levels:UL.map((l,i)=>({t:l,d:UEXP[i],dots:[0,1,2].map(j=>({bg:j<3-i?'#3F2B4E':'#E2DAEA'}))})),
rtTabs,rtItems,rvOpts:[['list','القائمة'],['week','الأسبوع']].map(([k,l])=>{const on=(c.rv==='week')===(k==='week');return {label:l,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>set({rv:k,ro:false})};}),isList:c.rv!=='week',isWeek:c.rv==='week',showRo:c.rv!=='week'&&rtItems.length>1,roOn:!!c.ro,roLabel:c.ro?'تم':'رتّبي',roToggle:()=>set({ro:!c.ro}),
wkDayList,isNotifs:scr==='notifs',toNotifs:go('notifs',{nfb:scr==='notifs'?(c.nfb||'today'):scr}),nfDot:nfUnN>0,nfAria:'الإشعارات'+(nfUnN?'، '+nfUnN+(nfUnN===1?' جديد':' جديدة'):''),nfNew:nfNewL.length>0,nfNewL,nfOld:nfOldL.length>0,nfOldL,nfNone:nfOn.length===0,nfNoneT:NFALL.length===0?'لا إشعارات الحين':'كل الأنواع مغلقة',nfNoneD:NFALL.length===0?'أي تنبيه يخصّ روتينك أو منتجاتك يظهر هنا.':'فعّلي نوعًا من «اختاري ما يصلك» ليظهر هنا.',nfNewCount:nfUnN,nfAllRead:()=>set({nr:NFALL.map(x=>x.k)}),nfSet,wkHead,wkRows,wkSelName:DAYN[wkSel],wkSelToday:wkSel===wkToday,wkSelCount:wkSelD.countTxt,wkSelEmpty:wkSelD.empty,wkSelHas:!wkSelD.empty,wkSelItems:wkSelD.items,wkToList:()=>set({rv:'list'}),cpOpen:()=>set({cp:wkSel,cps:[]}),cpOn:c.cp!==null&&c.cp!==undefined,cpName:(c.cp===null||c.cp===undefined)?'':DAYN[c.cp],cpDays:cpTargets.map(i=>{const on=cpSet.includes(i);return {s:DAYN[i],on,bc:on?'#77629A':'#E2DAEA',bg:on?'#E3DCF0':'#FFFFFF',pick:()=>set({cps:on?cpSet.filter(x=>x!==i):[...cpSet,i]})};}),cpOff:cpSet.length===0,cpOp:cpSet.length===0?0.5:1,cpGo:cpApply,cpClose:()=>set({cp:null,cps:[]}),wkPausedOn:wkPausedN>0,wkPausedTxt:(wkPausedN===1?'عنصر واحد موقوف':wkPausedN===2?'عنصران موقوفان':wkPausedN+' عناصر موقوفة')+' لا يظهر في أي يوم حتى تعيديه.',
wkHas:rtSorted.some(inWk),wkEmpty:!rtSorted.some(inWk),wkUnsN:rtSorted.filter(r=>!inWk(r)&&!isAdv(r)).length,wkHasUns:rtSorted.some(r=>!inWk(r)&&!isAdv(r)),
edOn:!!edItem,edTitle:edItem?edItem.title:'',edAria:edItem?'وقت واستخدام: '+edItem.title:'',edClose:()=>set({ed:null}),
edPers:edItem?(TIMES[edItem.sec]||[]).map(([k,l])=>({label:l,on:edItem.per===k,pick:()=>setPlan(edItem,edItem.per===k?{per:null}:{per:k,days:(edItem.days&&edItem.days.length)?edItem.days:[0,1,2,3,4,5,6]})})):[],
edDays:edItem?DAYS.map((d,i)=>{const on=(edItem.days||[]).includes(i);return {s:d,full:DAYN[i],on,pick:()=>{const cur=edItem.days||[];if(on&&cur.length===1){this.toast('يلزم يوم واحد على الأقل. إن لم تعودي تستخدمينه فأوقفيه',null,true);return;}setPlan(edItem,{days:on?cur.filter(x=>x!==i):[...cur,i].sort()});}};}):[],
edNote:edItem?(edItem.per==='any'?'بلا فترة ثابتة. اختاري الأيام التي تناسبك.':edItem.per?'اختاري الأيام التي تستخدمينه فيها.':'اختاري الفترة أولًا، ثم الأيام.'):'',
edMeta:edItem?SEC[edItem.sec].label+(edItem.kind==='rx'?' · علاج موصوف · يحتاج مراجعة مختص':'')+' · '+(edItem.paused?'موقوف مؤقتًا':'مفعّل'):'',edLog:!!(edItem&&edItem.logs),edRecOn:!!(edItem&&(edItem.kind==='rx'||edItem.manual)&&edItem.per),edRec:[[1,'كل أسبوع'],[2,'كل أسبوعين'],[4,'كل 4 أسابيع']].map(([v,l])=>{const cur=(edItem&&edItem.rec&&edItem.rec.every)||1;return {label:l,on:cur===v,pick:()=>setPlan(edItem,{rec:v===1?null:{every:v,start:c.today}})};}),
edPauseLbl:edItem&&edItem.paused?'أعيدي التفعيل':'أوقفيها مؤقتًا',edPause:()=>{if(edItem)setPlan(edItem,{paused:!edItem.paused});},edRemove:()=>{if(edItem){const it=edItem;set({ed:null});this.toggleR(it);}},
...this.trkVals(c,set,top),...this.vVals(c,{set,top,segOpts,libRows,SEC}),...this.sVals(c,{set,top,SEC,PRODUCTS}),...this.xVals(c,{set,top,segOpts,togLog,tdAll,tdDue,logHas,TD,PN,POR,a,isAdv,isEss,aMaskT:(typeof aMaskT!=='undefined'?aMaskT:'')}),isToday:scr==='today',isTrack:scr==='track',tdDate:dLabel(TD),tdRows,tdHas:tdDue.length>0,tdAllDone:tdDue.length>0&&tdDone===tdDue.length,tdSum:tdDue.length===0?'':tdDone===0?(tdDue.length===1?'خطوة واحدة لليوم. ابدئي حين يناسبك':tdDue.length===2?'خطوتان لليوم. ابدئي حين يناسبك':tdDue.length+' خطوات لليوم. ابدئي حين يناسبك'):tdDone+' من '+tdDue.length+' تمّت',tdPct:tdDue.length?Math.round(tdDone/tdDue.length*100)+'%':'0%',tdBar:(tdDue.length>0&&tdDone===tdDue.length)?'#6E724F':'#77629A',tdEmptyAll:nonAdv.length===0,tdNoneSched:nonAdv.length>0&&!tdSched&&tdDue.length===0,tdNoneToday:tdSched&&tdDue.length===0,tdHasUns:tdUns>0&&nonAdv.length>0&&tdDue.length>0,tdUns:tdUns+(tdUns===1?' خطوة بلا وقت محدد':' خطوات بلا وقت محدد'),
tdUnsN:tdUns+(tdUns===1?' خطوة':' خطوات'),
stkRows,stkHas:false,stkHidden:false,stkHide:()=>set({stkoff:true}),stkShow:()=>set({stkoff:false}),tkHas:tkExp>0||wlogs.length>0,tkEmpty:!(tkExp>0||wlogs.length>0),trOpts,trLbl:TRL,trSum:trS.e>0?(trPctOn?pcOf(trS)+'% من الالتزام':trS.d+' من '+trS.e+' مؤكدة'):(trg==='w'?'لم تبدأي الروتين بعد':'لم تبدأي الروتين بعد'),trPctOn,trPct:pcOf(trS)+'%',trCmpOn,trCmp:'الفترة السابقة: '+prS.d+' من '+prS.e+' تأكيدًا',trWk:trg==='w',trFew,wkFirst:trg==='w',monFirst:trg!=='w',trSec,trSecOn:trSec.length>0,hmOn,hmTitle:MONTHS[hmMo-1]+' '+hmY,hmHead:DAYS.map(x=>({h:x})),hmCells,hmSel,patOn,patLock,patWd,patWdT,patWdS,patWdA,patPdOn,patPd,patNotesL,patNotesOn:patNotesL.length>0,msOn,msT,msRows,msFew:spanD<7,msHide:()=>set({msd:TD.slice(0,7)}),trSteps,tkSum:tkExp>0?tkDone+' من '+tkExp:'لم تبدأي الروتين بعد',tkStrip,tkSteps,tkHist,tkHasHist:tkHist.length>0,tkPct:tkExp>0?Math.round(tkDone/tkExp*100)+'%':'0%',tkWhy:'تظهر هنا الخطوات التي تؤكدينها في «اليوم». فوات خطوة ليس تقصيرًا.',toToday:go('today'),
adOn:!!c.ad&&!edItem,adOpen:()=>set({ad:true,ed:null}),adClose:()=>set({ad:false}),adLib:go('products',{ptab:'mine'}),adLibSub:c.lib.length?c.lib.length+' محفوظ على هذا الجهاز':'لا شيء محفوظ بعد',adSearch:go('products',{ptab:'find'}),adGuide:go('sections',{answers:{},qi:0,rsec:null}),adManual:go('addp',{ap:AP0}),adRx:()=>{set({ad:false});addRx();},
ptMine:ptabE==='mine',ptFind:ptabE==='find',modeShow:!c.pick,modeChips:[['find','ابحثي عن منتج','#i-search'],['mine','منتجاتي ('+c.lib.length+')','#i-jar']].map(([k,l,ic])=>{const on=ptabE===k;return {label:l,ic,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>set({ptab:k})};}),
libAny:c.lib.length>0,libHas:libRows.length>0,libEmpty:c.lib.length===0,libNone:c.lib.length>0&&libRows.length===0&&!this.vActive(c),lsfChips,lsfLab,lsfEmptyB,libRows,toFind:go('products',{ptab:'find'}),
ifOn:ifSel.length>0,ifSumT,ifOpts,ifModes,ifOpen:()=>set({ifo:true}),ifClose:()=>set({ifo:false}),ifClear:()=>set({ifk:[]}),ifBg:ifSel.length?'#E3DCF0':'#FFFFFF',ifBd:ifSel.length?'1px solid #77629A':'1px solid #E2DAEA',ifL:ifSel.length?'بالمكوّنات ('+ifSel.length+')':'بالمكوّنات',ifSheet:!!c.ifo,ifNoSel:!ifSel.length,
rpOn:!!c.rpo,rpName:pp.n,rpKinds,rpNoKind:!c.rpk,rpIdle:c.rps!=='sent',rpSent:c.rps==='sent',rpOffN:c.rps==='off',rpT:c.rpt||'',onRpT:(e)=>set({rpt:e&&e.target?e.target.value:''}),rpSend:()=>{if(!c.rpk)return;if(c.off){set({rps:'off'});return;}set({rps:'sent'});},rpClose:()=>set({rpo:false,rps:'idle',rpk:null,rpt:''}),
sdRows,
skOn:!!skRec&&!edItem,skTitle:skRec?skRec.title:'',skOpts,skClose:()=>set({lsk:null}),skRemove:()=>set({ld:skRec?skRec.key:null,lsk:null}),
lbcOn:!!lbcRec&&!edItem,lbcTitle:lbcRec?'«'+lbcRec.title+'» علّمتِه ما ناسبني':'',lbcYes:()=>{const it=lbcRec;set({lbc:null});this.toggleR(it,false,true);},lbcNo:()=>set({lbc:null}),
ldOn:!!ldRec&&!edItem,ldTitle:ldRec?'إزالة «'+ldRec.title+'» من منتجاتي':'',ldInR:!!ldInR,ldNotR:!ldInR,ldClose:()=>set({ld:null}),
ldOnly:()=>{if(!ldRec)return;const pl=c.lib,pr=c.routine,k=ldRec.key;set({lib:pl.filter(l=>l.key!==k),routine:pr.map(r=>r.key===k?{...r,detached:true}:r),ld:null});this.toast('أُزيل من منتجاتي. بقي في روتينك',()=>{this.setState({lib:pl,routine:pr,toast:null});});},
ldBoth:()=>{if(!ldRec)return;const pl=c.lib,pr=c.routine,oph=c.ph||{},k=ldRec.key,it=pr.find(r=>r.key===k);set({lib:pl.filter(l=>l.key!==k),routine:pr.filter(r=>r.key!==k),ph:it?phGone(oph,it,c.today):oph,ld:null});this.toast('أُزيل من منتجاتي ومن روتيني',()=>{this.setState({lib:pl,routine:pr,ph:oph,toast:null});});},
ldPlain:()=>{if(!ldRec)return;const pl=c.lib,k=ldRec.key;set({lib:pl.filter(l=>l.key!==k),ld:null});this.toast('أُزيل من منتجاتي',()=>{this.setState({lib:pl,toast:null});});},
rtEmpty:rtItems.length===0,rtHas:rtItems.length>0,
q:c.q,qs:t,onQ:(e)=>set({q:e&&e.target?e.target.value:'',qerr:false}),qerr:c.qerr,doSearch,pfChips,
sugg:catalogTypeLabels(c.pf).map(w=>({t:w,pick:()=>runQ(w)})),rcList:(c.rc||[]).slice(0,5).map(w=>({t:w,pick:()=>runQ(w)})),rcHas:(c.rc||[]).length>0,rcClear:()=>set({rc:[]}),
psManual:c.ss!=='loading',psIdle:!t,psLoad:c.ss==='loading',psOff:c.ss==='error'&&c.off,psErr:(c.ss==='error'&&!c.off)||(c.ss==='fallback'&&!presults.length),psSoft:c.ss==='fallback'&&presults.length>0,psNone:c.ss==='done'&&presults.length===0&&foundAll.length===0,psFilt:c.ss==='done'&&presults.length===0&&foundAll.length>0,psRes:(c.ss==='done'||c.ss==='fallback')&&presults.length>0,catMore:(c.ss==='done')&&presults.length>0&&!!(this.state||{}).catMore,catBusyMore:!!(this.state||{}).catBusyMore,loadMore:()=>{this.kzMore&&this.kzMore();},catCount:(()=>{const S=this.state||{};const n=(S.catIds||[]).length,T=S.catTotal;if(c.ss!=='done'||!n)return '';return T&&T>n?('عرضنا '+n+' من '+T.toLocaleString('en-US')+' منتج في الكتالوج'):(T?('كل النتائج: '+T.toLocaleString('en-US')+' منتج'):'');})(),retrySearch:()=>set(searchState(t)),
pcount:presults.length,ptxt:nTxt(presults.length,'نتيجة واحدة','نتيجتان','نتائج','نتيجة'),allTxt:nTxt(foundAll.length,'نتيجة واحدة','نتيجتان','نتائج','نتيجة'),fcOn:!!c.fc,fcBg:c.fc?'#E3DCF0':'#FFFFFF',fcBd:c.fc?'1px solid #77629A':'1px solid #E2DAEA',fcToggle:()=>set({fc:!c.fc}),fcReset:()=>set({pf:'all',fc:false,ifk:[]}),presults,clearSearch:()=>set({...searchState(''),q:''}),
pd,prodBack:go(c.pfrom||'products'),
addedNote:c.addedA>0?(c.addedA===1?'عدا نصيحة واحدة تقرئينها في «روتيني»':'عدا '+c.addedA+' نصائح تقرئينها في «روتيني»'):'',addedTitle:c.addedN===1?'أُضيفت خطوة واحدة إلى روتيني':c.addedN===2?'أُضيفت خطوتان إلى روتيني':'أُضيفت '+c.addedN+' خطوات إلى روتيني',


picking:!!c.pick,pickN:c.pick?c.pick.n:'',pickTitle:c.pick?c.pick.title:'',pickCancel:()=>{set({pick:null,screen:'routine'});top();},
isIngr:scr==='ingr',isAvoid:scr==='avoid',isScan:scr==='scan',isAlts:scr==='alts',isShare:scr==='share',isHist:scr==='hist',
igBack:go(c.igb==='avoid'?'avoid':'product'),igLoad:igMode==='load',igErr:igMode==='err',igErrB:c.off?'تحتاج معلومات المكوّن إلى اتصال. بقية التطبيق متاحة بلا اتصال.':'لم يكتمل الطلب. هذا لا يعني أن المكوّن غير موجود. حاولي مرة أخرى.',igRetry:()=>{set({igs:'load'});clearTimeout(this._tg);this._tg=setTimeout(()=>set({igs:'ok'}),450);},igFound:igMode==='found',igUnk:igMode==='unk',
ig:{n:igName,ar:igInfo?igInfo.ar:'',fn:(igInfo?igInfo.fn:[]).map(l=>({l})),avOn:igAvOn,d:igInfo?igInfo.d:'',hasT:!!(igInfo&&igInfo.t),t:(igInfo&&igInfo.t)||'',hasWhere:igWhere.length>0,noWhere:igWhere.length===0,where:igWhere},
igUnkT:'ما نقدر نحكم على هذا المكوّن',igReport:go('feedback',{lgb:'ingr',fbk:'data',fbs:'idle'}),igBar:igMode==='found'||igMode==='unk',igAvIcon:igAvOn?'#i-close':'#i-ban',igAvL:igAvOn?'أزيليه من ما أتجنّبه':'أضيفيه إلى ما أتجنّبه',igAvToggle:igToggleAv,igToAvoid:go('avoid',{avb:'ingr'}),
avBack:go(({ingr:'ingr',product:'product',products:'products',rcheck:'rcheck'})[c.avb]||'account',c.avb==='products'?{ptab:'mine'}:{}),
avBanner:avAll.length>0,avBannerT:nTxt(avAll.length,'منتج واحد لديك فيه ما تتجنّبينه','منتجان لديك فيهما ما تتجنّبينه','منتجات لديك فيها ما تتجنّبينه','منتجًا لديك فيه ما تتجنّبينه'),avBannerRows:avAll.map(x=>({t:x.it.title,n:x.h.map(h=>h.names.join('، ')).join('، ')})),
avSubmit,avqV:c.avq||'',onAvq:(e)=>set({avq:e&&e.target?e.target.value:'',ave:''}),avErr:!!avErrT,avErrT,avWhys,avHasSugg:avSugg.length>0,avSugg,avEmpty:avList.length===0,avHas:avList.length>0,avN:avList.length,avRows,avUnv:avUnv>0,avUnvT:nTxt(avUnv,'منتج واحد','منتجان','منتجات','منتجًا')+' لديك بلا قائمة مكوّنات، فلا نستطيع فحصه.',
scBack:go('products',{ptab:'find'}),scVfAria:scMode==='cam'?'معاينة الكاميرا: وجّهي الباركود إلى الإطار':'الكاميرا متوقفة',scVfSt:(['load','res','off'].includes(scMode)?'position:relative;border-radius:16px;background:#3F2B4E;color:#F8F4EE;display:flex;flex-direction:row;align-items:center;gap:14px;padding:16px 18px;text-align:start':'position:relative;border-radius:20px;background:#3F2B4E;color:#F8F4EE;aspect-ratio:4/3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:20px;text-align:center'),scVfFr:(['load','res','off'].includes(scMode)?'display:none':'position:absolute;inset:18px;border:2px solid rgba(248,244,238,.55);border-radius:16px'),scVfIc:(['load','res','off'].includes(scMode)?'width:28px;height:28px;color:#F8F4EE;flex:none':'width:36px;height:36px;color:#F8F4EE'),scVfAl:(['load','res','off'].includes(scMode)?'flex-start':'center'),scVfT:({idle:'الكاميرا متوقفة',cam:'وجّهي الباركود إلى الإطار',den:'الكاميرا غير متاحة',load:'قرأنا الباركود',res:'قرأنا الباركود',off:'قرأنا الباركود'})[scMode]||'الكاميرا متوقفة',scVfS:({idle:'فعّليها لتبدئي',cam:'معاينة تصميم: الكاميرا لا تعمل هنا',den:'اكتبي الباركود يدويًا من الأسفل',load:bcCode,res:bcCode,off:bcCode})[scMode]||'',
scIdle:scMode==='idle',scEnable:()=>set({sn:'cam'}),scDen:scMode==='den',scDeny:()=>set({sn:'den'}),scLoad:scMode==='load',bcCode,scOff:scMode==='off',
scFound:scMode==='res'&&!!bcRes&&!!bcP&&(!bcRes.multi||!!c.bcver),scMulti:scMode==='res'&&!!bcRes&&!!bcRes.multi&&!c.bcver,scUnk:scMode==='res'&&!bcRes,
bcCard:bcPv?{...bcPv,open:()=>{set({screen:'product',pid:bcP.id,pfrom:'scan',...hvUp(bcP.id)});top();}}:{n:'',sl:'',ty:'',cbg:'#FFFFFF',cicon:'',cl:'',open:()=>{},added:false,toggle:()=>{},aicon:'#i-plus',addLabel:''},bcVers:(bcRes&&bcRes.multi?bcRes.multi:[]).map(v=>({l:v.l,d:v.d,pick:()=>set({bcver:v.l})})),
bcV:c.bcv||'',onBcv:(e)=>set({bcv:e&&e.target?String(e.target.value).replace(/\D/g,'').slice(0,13):'',bce:''}),bcErr:c.bce==='bad',bcSubmit:(e)=>{if(e&&e.preventDefault)e.preventDefault();bcLook(c.bcv);},scDemo:true,bcSamples:BCSAMPLE.map(([code,l])=>({l,run:()=>bcLook(code)})),
scAddManual:()=>{set({screen:'addp',ap:{...(c.ap||AP0),b:bcCode||(c.bcv||'')}});top();},scToFind:go('products',{ptab:'find'}),
alBack:go('product',{pid:asP.id}),alName:asP.n,alNote:asP.c!=='full',alLoad:alMode==='load',alOff:alMode==='off',alErr:alMode==='err',alNone:alMode==='none',alRetry:()=>{set({als:'load'});clearTimeout(this._ta);this._ta=setTimeout(()=>set({als:'ok'}),700);},alSearch:go('products',{ptab:'find'}),
alHasF:alMode==='res'||alMode==='filt',alFilters:[['all','الكل'],['avoid','بدون ما أتجنّبه'],['full','قائمة مكوّنات مكتملة']].map(([k,l])=>{const on=(c.alf||'all')===k;return {label:l,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>set({alf:k})};}),alFilt:alMode==='filt',alReset:()=>set({alf:'all'}),alRes:alMode==='res',alRows,
cmpOn:!!cmpP,cmpP1:asP.n,cmpP2:cmpP?cmpP.n:'',cmpRows,cmpClose:()=>set({cmp:null}),cmpOpen:()=>{if(!cmpP)return;set({cmp:null,screen:'product',pid:cmpP.id,pfrom:'alts',...hvUp(cmpP.id)});top();},
shBack:go(c.shb==='account'?'account':'routine'),shEmptyR:c.routine.filter(r=>r.kind!=='rx').length===0,shHasR:c.routine.filter(r=>r.kind!=='rx').length>0,toProducts:go('products'),
shPers:[['all','الكل'],['am','صباحًا'],['pm','مساءً']].map(([k,l])=>{const on=shr.per===k;return {label:l,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>setShr({per:k})};}),
shTogs:[['prod','أسماء المنتجات','إن أُطفئ نعرض النوع فقط، مثل «غسول»'],['days','الأيام والأوقات','متى تستخدمين كل خطوة'],['notes','ملاحظاتي','ملاحظاتك الخاصة عن المنتجات. مطفأة افتراضيًا']].map(([k,l,d])=>({l,d,on:!!shr[k],...swvB(!!shr[k]),tog:()=>setShr({[k]:!shr[k]})})),
shEmptyF:c.routine.filter(r=>r.kind!=='rx').length>0&&shItems.length===0,shHas:shItems.length>0,shSecs,
shFmts:[['img','صورة'],['pdf','PDF'],['link',guest||c.off?'رابط (يحتاج حسابًا واتصالًا)':'رابط']].map(([k,l])=>{const dis=k==='link'&&(guest||c.off);const on=shFmt===k;return {label:l,on,dis,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>setShr({fmt:k})};}),
shLinkNoteOn:guest||!!c.off||shFmt==='link',shLinkNote:guest?'الرابط يحتاج حسابًا. أنشئي حسابًا لتفعّليه، أو اختاري صورة أو PDF.':c.off?'الرابط يحتاج اتصالًا. اختاري صورة أو PDF الحين.':'الرابط للقراءة فقط، وتقدرين توقفينه متى شئتِ.',
shSend,shOff:shItems.length===0,shGo:shGo,shLabel:'شاركي النص',
hsBack:go(c.hsb==='account'?'account':'products',c.hsb==='account'?{}:{ptab:'find'}),hpSaveOn:!c.hp,hpToggle:()=>{set({hp:!c.hp});if(!c.hp)this.toast('أوقفنا حفظ السجل. ما حُفظ يبقى حتى تحذفيه');},hpDesc:c.hp?'متوقف. لا نحفظ ما تبحثين عنه ولا المنتجات التي تفتحينها.':'يساعدك على العودة لما بحثتِ عنه. يبقى على جهازك فقط.',...(()=>{const s=swvB(!c.hp);return {hpTrack:s.track,hpKnob:s.knob};})(),
hsTabs:[['q','عمليات البحث',hsQ.length],['p','منتجات فتحتها',hsP.length]].map(([k,l,n])=>{const on=hsT===k;return {label:l+' ('+n+')',on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>set({hst:k})};}),
hsEmpty:hsRowsN===0,hsEmptyT:hsT==='q'?'لا عمليات بحث محفوظة':'لا منتجات فتحتها بعد',hsEmptyB:c.hp?'سجل البحث متوقف. فعّلي الحفظ ليظهر هنا ما تبحثين عنه وما تفتحينه.':(hsT==='q'?'ما تبحثين عنه يظهر هنا لتعودي إليه بسرعة.':'المنتجات التي تفتحين صفحتها تظهر هنا.'),toFind:go('products',{ptab:'find'}),
hsIsQ:hsT==='q',hsHasQ:hsQ.length>0,hsQ,hsIsP:hsT==='p',hsHasP:hsP.length>0,hsP,hsAny:hsRowsN>0,hsClearL:hsT==='q'?'امسحي عمليات البحث':'امسحي المنتجات التي فتحتها',
hsClear:()=>{if(hsT==='q'){const prev=c.rc;set({rc:[]});this.toast('مسحنا عمليات البحث',()=>{this.setState({rc:prev,toast:null});});}else{const prev=c.hv;set({hv:[]});this.toast('مسحنا المنتجات من السجل',()=>{this.setState({hv:prev,toast:null});});}},
cxOn:!!cxS,cxLead:cxS?'استخدام «'+(cxIt?cxIt.title:'')+'» مع '+cxUn.map(n=>'«'+n+'»').join(' و')+' قد يزيد التهيّج.':'',cxGroups,cxAdd:cxAddDo,cxBack:()=>{set({cx:null});},cxKey:(e)=>{if(e&&e.key==='Escape')set({cx:null});},
ckOn:!!ckItem,ckTitle:ckItem?ckItem.title:'',ckLead:ckPre?(ckIn?(ckAl.length?'في روتينك الحين، ويظهر معه في فحص الروتين:':(ckInfo.length?'في روتينك الحين، ولا ملاحظات تحتاج إجراءً ضمن ما نفحصه حاليًا. هذا لا يعني أنه مناسب لك.':'في روتينك الحين، ولا ملاحظات عليه ضمن ما نفحصه حاليًا. هذا لا يعني أنه مناسب لك.')):(ckAl.length?'لو أضفتِه إلى روتينك تظهر لك في فحص الروتين:':(ckInfo.length?'لا تنبيهات جديدة تحتاج إجراءً لو أضفتِه، ضمن البيانات المتوفرة عندنا. هذا لا يعني أنه مناسب لك.':'لا ملاحظات جديدة لو أضفتِه، ضمن البيانات المتوفرة عندنا. هذا لا يعني أنه مناسب لك.'))):(ckAl.length?'إضافته إلى روتينك تُظهر '+nTxt(ckAl.length,'ملاحظة جديدة واحدة','ملاحظتين جديدتين','ملاحظات جديدة','ملاحظة جديدة')+' في فحص الروتين:':(ckInfo.length?'لا تنبيهات جديدة تحتاج إجراءً.':'لا ملاحظات جديدة.')),
ckHas:ckAl.length>0,ckHasInfo:ckInfo.length>0,ckInfoRows:ckInfo.slice(0,3).map(a=>({t:a.t,b:a.b})),ckRows:ckAl.slice(0,3).map(a=>({tag:a.tag,t:a.t,b:a.b,hasOv:!!a.ov,ov:a.ov||''})),ckMore:ckAl.length>3,ckMoreT:'وملاحظات أخرى تجدينها في فحص الروتين.',ckUnv,ckModeAdd:!ckPre,ckModePreNew:ckPre&&!ckIn,ckModePreIn:ckPre&&ckIn,
ckAdd:()=>{if(ckItem)this.toggleR(ckItem,true,true,true);},ckAddEdit:()=>{if(!ckItem)return;this.toggleR(ckItem,true,true,true);this.setState({screen:'routine',rtab:ckItem.sec,ed:ckItem.key});top();},ckClose:()=>set({ck:null}),ckOpenChk:go('rcheck',{ck:null}),
scOn:!!scP,scTitle:scP?scP.n:'',scOk:!!(scV&&scV.ok),scNo:!!(scV&&!scV.ok),scTot:scV&&scV.ok?scV.total:0,scParts:scV&&scV.ok?scV.parts.map(p=>({l:p.l,v:p.v,wd:(p.v/5*100)+'%',w:p.w})):[],scNoT:scV&&!scV.ok?scV.why:'',scNoH:scV&&scV.noin?'لم نحسب مؤشرًا بعد':scV&&scV.low?'لا نعرض مؤشرًا لهذا المنتج':'لا تتوفر بيانات كافية للتقييم',scNoS:scV&&(scV.low||scV.noin)?'':' لا نعطي رقمًا لمنتج لا نعرف تركيبته كاملة.',scCovOn:scIn.length>0,scCovT:scKn+' من '+scIn.length,scCbg:scC?scC.bg:'#FFFFFF',scCl:scC?scC.l:'',scComp:scP?compRows(scP):[],scClose:()=>set({sc:null}),
prodBackAria:({alts:'رجوع إلى البدائل',hist:'رجوع إلى السجل',scan:'رجوع إلى المسح'})[c.pfrom]||'رجوع إلى نتائج البحث',prodBackL:({alts:'رجوع إلى البدائل',hist:'رجوع إلى السجل',scan:'رجوع إلى المسح'})[c.pfrom]||'رجوع إلى النتائج',
toShare:go('share',{shb:'routine',shs:'idle'}),toScan:go('scan',{scb:'products',sn:'idle',bcv:'',bce:'',bcver:null}),toHist:go('hist',{hsb:'products'}),toAvoidP:go('avoid',{avb:'products'}),toAvoid:go('avoid',{avb:'rcheck'}),hpNote:!!c.hp,avBtnL:'ما أتجنّبه ('+avList.length+')',
acAvL:avList.length?nTxt(avList.length,'مكوّن واحد','مكوّنان','مكوّنات','مكوّنًا'):'لم تحدّدي شيئًا بعد',toAvoidA:go('avoid',{avb:'account'}),toHistA:go('hist',{hsb:'account'}),toShareA:go('share',{shb:'account',shs:'idle'}),
rcAvOn:rcAvRows.length>0,rcAvT:nTxt(rcAvRows.length,'منتج في روتينك فيه ما تتجنّبينه','منتجان في روتينك فيهما ما تتجنّبينه','منتجات في روتينك فيها ما تتجنّبينه','منتجًا في روتينك فيه ما تتجنّبينه'),rcAvRows,
apB:ap.b||'',onApB:(e)=>setAp({b:e&&e.target?String(e.target.value).replace(/\D/g,'').slice(0,13):''}),apBErr:!!ap.b&&!validBc(ap.b),apScan:go('scan',{scb:'addp',sn:'idle',bcv:'',bce:'',bcver:null}),
apMks:[['sa','السعودي'],['ot','سوق آخر'],['un','لا أعرف']].map(([k,l])=>{const on=(ap.mk||null)===k;return {label:l,on,sbg:on?'#FFFFFF':'transparent',sh:on?'0 1px 3px rgba(63,43,78,.2)':'none',fw:on?600:500,pick:()=>setAp({mk:on?null:k})};}),
apPhOn:!!ap.ph,apPhNo:!ap.ph,apPhToggle:()=>setAp({ph:!ap.ph}),apDup:!!apDupP,apDupN:apDupP?apDupP.p.n:'',apDupWhy:apDupP?apDupP.why:'',apDupOpen:()=>{if(apDupP){set({screen:'product',pid:apDupP.p.id,pfrom:null});top();}},apDupNo:()=>setAp({dd:true}),
apCtOn:!!ap.ct,apCtToggle:()=>setAp({ct:!ap.ct}),...(()=>{const s=swvB(!!ap.ct);return {apCtTrack:s.track,apCtKnob:s.knob};})(),
toast:T?{msg:T.msg,hasUndo:!!T.undo,undo:T.undo||(()=>{}),keep:!!T.keep,role:T.keep?'alert':'status',live:T.keep?'assertive':'polite'}:null,
toastOff:()=>{clearTimeout(this._tt);this.setState({toast:null});}
};
}
}

