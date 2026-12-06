# خُزامى (Khuzama)

تطبيق عناية بالنفس بالعربية (RTL): روتين للوجه والشعر والجسم من أسئلة قليلة، مع سبب لكل خطوة.
هذا الفرع واجهات فقط (React + JavaScript). لا خادم ولا حسابات. بيانات المستخدمة تُحفظ على جهازها فقط (localStorage).

## التشغيل

```
npm install
npm run dev      # تطوير
npm run build    # بناء إلى dist
npm run preview  # معاينة البناء
```

## البنية

- `src/screens/Template.jsx` الواجهة (JSX) مولَّدة من ملف التصميم «واجهات خُزامى».
- `src/logic/KhuzamaLogic.js` منطق الشاشات والحالة.
- `src/logic/KhuzamaApp.js` الحفظ على الجهاز (localStorage، المفتاح `khuzama:v1`).
- `src/styles/app.css` الأنماط والخطوط (ثمانية سيريف ديسبلاي للعناوين، IBM Plex Sans Arabic للنص).
- `public/img` الشعار والصور، `public/fonts` الخطوط.

الملفان المولَّدان من ملف التصميم عبر `tools/port.mjs` (يحتاج `npm i parse5`)، وبعد التوليد تُعدَّل الأشياء يدويًا في المستودع، فاعتبري الكود هو المصدر من الآن.
