# المساهمة في مناسبات · Contributing to Munasabat

شكرًا لاهتمامك! هذا المشروع يكبر بمساهمات المسوّقين والمطورين من كل بلد عربي.
أكثر مساهمة قيمة هي إضافة مناسبة أو بلد ناقص — ولا تحتاج خبرة برمجية كبيرة.

Thanks for your interest! This project grows through contributions from
marketers and developers across the Arab world. The most valuable
contribution is adding a missing occasion or country.

## إضافة مناسبة · Adding an occasion

1. افتح [`src/occasions.js`](src/occasions.js) وانسخ أي مناسبة موجودة كنقطة بداية.
2. املأ الحقول:
   - `id`: اسم قصير بالإنجليزية بحروف صغيرة وشرطات، مثل `morocco-throne-day`.
   - `name`: الاسم بالعربية والإنجليزية.
   - `countries`: رموز الدول (ISO alpha-2) مثل `["MA"]`، أو `["*"]` للجميع.
   - `category`: واحدة من `religious`، `national`، `commercial`، `seasonal`.
   - `rule`: كيف يتحدد التاريخ كل سنة:
     - `{ type: "fixed", month: 7, day: 30 }` تاريخ ميلادي ثابت.
     - `{ type: "hijri", month: 9, day: 1 }` تاريخ هجري.
     - `{ type: "nth-weekday", month: 11, weekday: 5, n: -1 }` آخر جمعة من الشهر.
     - `{ type: "monthly", day: 27 }` يوم ثابت كل شهر.
   - `durationDays`: كم يومًا تستمر المناسبة.
   - `leadDays`: كم يومًا قبلها يجب أن يبدأ فريق التسويق بالتجهيز.
   - `tags` و`note` (اختياري): وسوم وملاحظة عملية للمسوّقين.
3. اذكر مصدر التاريخ في وصف الـ Pull Request (جهة رسمية أو مصدر موثوق).
4. شغّل الاختبارات: `npm test`.

إذا لم تكن متأكدًا من التاريخ أو القاعدة، افتح Issue بقالب «إضافة مناسبة»
وسنساعدك.

## قواعد بسيطة · Ground rules

- التواريخ الرسمية فقط للمناسبات الوطنية والدينية، مع ذكر المصدر.
- إذا كانت المناسبة حساسة ثقافيًا في بعض الدول، أضف `note` يوضح ذلك
  وقيّد `countries` بالدول المناسبة.
- أبقِ المشروع بدون اعتماديات خارجية.

## الإبلاغ عن خطأ · Reporting bugs

افتح Issue واذكر: الأمر أو الكود الذي شغّلته، النتيجة المتوقعة، والنتيجة الفعلية.
