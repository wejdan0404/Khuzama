---
name: khuzama-catalog-performance
description: Use when touching Khuzama product search, filters, the Supabase catalog RPC or load performance.
---
# khuzama-catalog-performance

**التدفق:** `src/backend/catalog.js` → RPC `khuzama_catalog_search(q, bc, lim)` (مهاجرة `supabase/migrations/0006`) → `KhuzamaApp.kzSearch` → `registerCatalogProduct` → نتائج البحث في الواجهة.

**افحص:**
1. البحث يجري على الخادم في كامل جدول `products` (ilike على الاسم والعلامة)، لكن يرجع 20 فقط، والفلاتر (الوجه/الشعر/الجسم) تُطبّق في المتصفح على هذه الـ20.
2. الترتيب ثابت (أضف `id` لكسر التعادل) والفلتر قبل التقطيع.
3. حالات: تحميل (`catBusy`)، فشل (`catErr` → «تعذّر الوصول»)، نتائج محلية مع تنبيه.
4. الأداء: الحزمة ~1.2MB؛ المرشّح للتحميل المؤجّل `sknBoards.js` وشاشات التحليل.

**خطوات التعديل:** تغييرات قاعدة البيانات كمهاجرة جديدة في `supabase/migrations/` فقط، بدون تطبيق على الإنتاج إلا بموافقة المالكة.

**التحقق:** استعلام قراءة فقط عبر Supabase (`select count(*) ...`) لعدد السجلات المنشورة؛ بحث عربي وإنجليزي؛ منتج معروف خارج أول 20 بعبارة أدق؛ فشل الشبكة في Playwright.
