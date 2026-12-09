---
name: khuzama-ux-flows
description: Use when changing a Khuzama journey (onboarding, questions, results, routine, search, product, skin analysis) to keep every step finishable and every state explained.
---
# khuzama-ux-flows

**متى:** أي تعديل في مسار أو زر ينقل بين الشاشات.

**افحص:**
1. الرحلة من نقطة الدخول الفعلية حتى النتيجة أو إضافة منتج للروتين، بأزرار التطبيق.
2. حالات: الانتظار، انقطاع الاتصال («تعذّر الوصول» + «حاولي مرة أخرى» ≠ «لا نتائج»)، رفض الكاميرا، لا نتائج، روتين فارغ. لكل حالة سبب وإجراء.
3. الرجوع يعيد للشاشة السابقة ويحفظ الإجابات والفلاتر.
4. أسماء الأزرار فعل يصف النتيجة («افتحي فحص روتيني» لا «التالي» حين يكون الوجهة معروفة).

**خطوات التعديل:** المنطق في `src/logic/KhuzamaLogic.js` (حالة `screen`)، الواجهة في `Template.jsx` أو مكوّنات `src/screens/*.jsx`. لا تترك شاشة بلا مدخل من زر حقيقي.

**القبول والتحقق:** سكربت Playwright يمر بالرحلة بدون أخطاء كونسول؛ اختبار فشل الشبكة بـ`page.route('**/*supabase*/**', r => r.abort())` يعرض رسالة الخطأ لا «لا نتائج».
