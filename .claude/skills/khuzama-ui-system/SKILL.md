---
name: khuzama-ui-system
description: Use when adding or restyling any Khuzama screen or component, to keep colours, type, spacing, buttons, cards and states on the shared system.
---
# khuzama-ui-system

**متى:** أي شاشة أو مكوّن جديد أو تعديل بصري في خُزامى.

**المرجع:** `docs/ui-rules.md` و`src/styles/app.css` (الكلاسات `.btn.bp/.bs/.bt`، `.card`، `.seg`، `.ib`).

**افحص:**
1. الألوان من الهوية فقط (`#77629A`، `#3F2B4E`، `#675674`، أسطح `#F7F5FA/#F3F0F8/#EEE9F4`، حدود `#E8E2EE`)، الخلفية بيضاء.
2. المسافات: هامش الشاشة 20px (16px تحت 360px)، 8px بين العنوان وشرحه، 12–16px داخل البطاقة، 18–24px بين الأقسام.
3. إجراء رئيسي واحد (`.btn.bp`) لكل خطوة؛ الباقي `.bs` أو `.bt`.
4. حالات العنصر: عادي، مختار (`aria-pressed`/`aria-checked`)، تركيز (`outline 3px #77629A`)، معطّل، تحميل، خطأ.
5. نص عربي طويل واسم منتج إنجليزي داخل `<bdi>`.

**خطوات التعديل:** أعد استخدام الكلاسات الموجودة قبل إنشاء جديد؛ أي قيمة جديدة تُضاف كقاعدة في `docs/ui-rules.md`.

**القبول والتحقق:** `npm run build` ينجح؛ لقطة Playwright عند 320 و390 و1280 بلا تمرير أفقي (`scrollWidth === innerWidth`)؛ لا ألوان hex خارج القائمة في الفرق (`git diff | grep -o '#[0-9A-Fa-f]\{6\}'`).
