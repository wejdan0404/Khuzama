---
name: khuzama-accessibility
description: Use before shipping any Khuzama UI change, to check WCAG 2.2 AA, RTL, keyboard, focus, contrast, 320px reflow and reduced motion.
---
# khuzama-accessibility

**افحص:**
1. تباين 4.5:1 للنص العادي، 3:1 للكبير وحدود العناصر الوظيفية؛ المعنى ليس باللون وحده (شكل + نص لكل مؤشر).
2. أهداف لمس 44×44 CSS px.
3. HTML دلالي، أسماء للأزرار الأيقونية (`aria-label`)، `role="radio"` للاختيار الفردي، `role="dialog" aria-modal` للنوافذ مع Esc وإعادة التركيز، `role="status"/"alert"` للرسائل.
4. `dir="rtl" lang="ar"`، تكبير 200%، عرض 320 بلا تمرير أفقي، `prefers-reduced-motion`.
5. الشريط السفلي الثابت لا يغطي العنصر المركّز (`scroll-padding-bottom`).
6. معلومات شبكة الوجه متاحة نصيًا (قائمة المناطق + أشرطة التوزيع) والمؤشرات من قائمة قابلة للوصول.

**التحقق:** axe-core عبر Playwright (`runOnly: wcag2a, wcag2aa, wcag21aa, wcag22aa`) = 0 مخالفات على الشاشات الأساسية عند 390 و1280؛ تجربة Tab/Enter/Esc يدويًا.
