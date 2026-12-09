---
name: khuzama-recommendations
description: Use when changing how Khuzama suggests care options, ingredients or routine changes, so observation, option and reason stay separate and evidence-bound.
---
# khuzama-recommendations

**متى:** تعديل `src/logic/skinCareChoices.js`، `SkinCareGuide.jsx`، أولويات العناية في التقرير، أو قواعد التعارض.

**افحص:**
1. الفصل: الملاحظة (من الفحص) ≠ الخيار ≠ سبب الاقتراح («ليش؟»).
2. كل خيار يعرض نفس الحقول: الفايدة، انتبهي (القيد)، وأثره على الروتين. «أتابع بدون تغيير» متاح دائمًا.
3. الإحالة لمختص عند بقعة تتغيّر/تنزف، والعلاج الموصوف يتقدّم على أي اقتراح، والحمل/الرضاعة يستبعد الريتينويدات.
4. أي مكوّن من مصدر موثّق (`docs/skin-care-research.md`، JAAD 2025 Delphi: 8 مكوّنات من الملخص فقط). لا وعود بالتحسّن، لا درجات جمال.
5. قبل إضافة منتج للروتين تمر قواعد التعارض الحالية.

**القبول والتحقق:** `npm test` (8 اختبارات للقواعد)؛ رحلة: هدف ← أسئلة ← خيارات ← «اختاري لي يا خُزامى» ← خطوة تالية تفتح فحص الروتين أو الملاحظة.
