---
name: khuzama-release-qa
description: Use before opening or updating a Khuzama pull request, to run build, tests, browser journeys, accessibility scan and diff review.
---
# khuzama-release-qa

**شغّل بالترتيب:**
1. `npm ci && npm run build` (لا يوجد lint أو فحص أنواع في المستودع).
2. `npm test` (قواعد الاختيار + بيانات تقرير البشرة).
3. `npx vite preview` ثم Playwright: الرحلات الثلاث (مسار عناية بلا شراء، فحص الروتين، بحث مع فشل الاتصال) عند 320 و390 و1280، بلا أخطاء كونسول ولا تمرير أفقي.
4. axe-core على الشاشات المعدّلة = 0 مخالفات.
5. `git diff --stat` ومراجعة الفرق؛ لا تغييرات على `supabase/` تُطبّق على الإنتاج، ولا مفاتيح.

**اختبارات يجب ألا ترجع:** تبديل مؤشر اللمعان لا يغيّر القيم؛ رسالة «تعذّر الوصول» عند فشل الكتالوج؛ الريتينويدات تُستبعد مع الحمل.

**التسليم:** PR فيه: ما تغيّر، كيف يراجع، ما نجح فعلًا، وما بقي ولماذا.
