# مناسبات · Munasabat

**تقويم المناسبات التسويقية للعالم العربي — مكتبة وأداة سطر أوامر مفتوحة المصدر.**
**An Arabic-first marketing occasions calendar for the Arab world — open-source library & CLI.**

كل وكالة تسويق عربية تعيد بناء نفس الجدول كل سنة: متى رمضان؟ متى الجمعة البيضاء؟
متى نبدأ التجهيز لليوم الوطني؟ `munasabat` يحوّل هذا الجدول إلى بيانات وكود:
مناسبات دينية هجرية، أيام وطنية، ومواسم تجارية — مع تاريخ بدء التجهيز لكل مناسبة،
وتصدير تقويم `.ics` تستورده في Google Calendar أو Outlook.

Every Arab marketing team rebuilds the same spreadsheet every year: When is
Ramadan? When is White Friday? When should National Day prep start?
`munasabat` turns that spreadsheet into data and code: Hijri religious
occasions, national days, and commercial seasons — each with a preparation
start date, plus `.ics` export for Google Calendar or Outlook.

## جرّبها الآن · Quick start

بدون أي تثبيت (Node.js 18+):

```bash
npx munasabat upcoming --country SA --days 90
```

```
2026-12-27 → 2026-12-29  يوم الراتب (السعودية)  [قادم]  ·  التجهيز من 2026-12-24
2027-01-01  رأس السنة الميلادية  [وقت التجهيز]  ·  التجهيز من 2026-12-11
2027-02-08 → 2027-03-08  رمضان (تقريبي)  [قادم]  ·  التجهيز من 2026-12-25
2027-02-22  يوم التأسيس السعودي  [قادم]  ·  التجهيز من 2027-02-01
2027-03-09 → 2027-03-11  عيد الفطر (تقريبي)  [قادم]  ·  التجهيز من 2027-02-16
```

تصدير تقويم سنة كاملة لفريقك:

```bash
npx munasabat ics --country SA --year 2027 > saudi-marketing-2027.ics
```

كل حدث في التقويم يحمل تذكيرًا قبل بدء التجهيز (مثلًا: 45 يومًا قبل رمضان،
30 يومًا قبل اليوم الوطني).

## كمكتبة · As a library

```bash
npm install munasabat
```

```js
import { upcoming, nextOccasion, campaignWindow, toICS } from "munasabat";

// ما المناسبات القادمة في السعودية خلال 90 يومًا؟
const events = upcoming({ country: "SA", days: 90 });
for (const event of events) {
  console.log(event.name.ar, event.start, event.status); // ongoing | prep | upcoming
}

// خطة حملة من ثلاث مراحل حول مناسبة واحدة
const nationalDay = nextOccasion("saudi-national-day");
console.log(campaignWindow(nationalDay));
// (عند التشغيل في ديسمبر 2026)
// [
//   { phase: "preparation", start: "2027-08-24", end: "2027-09-22" },
//   { phase: "live",        start: "2027-09-23", end: "2027-09-23" },
//   { phase: "wrap-up",     start: "2027-09-24", end: "2027-09-26" },
// ]
```

## ما الذي تشمله البيانات؟ · What's included

- **مناسبات هجرية** تُحسب تلقائيًا لأي سنة (تقويم أم القرى): رمضان (بطوله
  الفعلي 29 أو 30 يومًا)، عيد الفطر، عيد الأضحى، رأس السنة الهجرية، المولد النبوي.
- **أيام وطنية**: السعودية (اليوم الوطني ويوم التأسيس)، الإمارات، الكويت،
  قطر، البحرين، ومصر.
- **مواسم تجارية**: الجمعة البيضاء (آخر جمعة من نوفمبر)، 11.11، عيد الأم،
  العودة إلى المدارس، رأس السنة، ويوم الراتب السعودي شهريًا.
- لكل مناسبة: الاسم بالعربية والإنجليزية، الدول، التصنيف، وسوم تسويقية،
  وعدد أيام التجهيز المقترحة قبلها.

> **ملاحظة عن التواريخ الهجرية:** تُحسب بتقويم أم القرى وتُعلَّم بـ
> `approximate: true`، لأن الإعلان الرسمي يعتمد على رؤية الهلال وقد يختلف
> بيوم واحد. خطّط حملتك على هذا الأساس.

## API

| الدالة | الوصف |
|---|---|
| `upcoming({ from, days, country })` | المناسبات الجارية والقادمة مع `daysUntil` و`status` |
| `occasionsInYear(year, { country })` | كل مناسبات سنة معينة مرتبة بالتاريخ |
| `nextOccasion(id, { from })` | أقرب موعد لمناسبة واحدة |
| `campaignWindow(event)` | مراحل الحملة: تجهيز، إطلاق، إغلاق |
| `toICS(events, { lang })` | تصدير iCalendar مع تذكيرات التجهيز |
| `listOccasions({ country })` | تعريفات المناسبات الخام |
| `OCCASIONS` | مجموعة البيانات كاملة |

كل التواريخ نصوص UTC بصيغة `YYYY-MM-DD`، فلا تتأثر النتائج بالمنطقة الزمنية لجهازك.
بدون أي اعتماديات خارجية.

## ساهم معنا · Contributing

أسهل مساهمة وأكثرها قيمة: **أضف بلدك أو مناسبة ناقصة**. البيانات في
[`src/occasions.js`](src/occasions.js) وكل مناسبة بضعة أسطر فقط.
راجع [CONTRIBUTING.md](CONTRIBUTING.md) — وافتح Issue إذا لم تكن متأكدًا من التاريخ.

The most valuable contribution is adding your country or a missing occasion.
The dataset lives in [`src/occasions.js`](src/occasions.js); each occasion is
a few lines. See [CONTRIBUTING.md](CONTRIBUTING.md).

## خارطة الطريق · Roadmap

- [ ] دول عربية إضافية (المغرب، الجزائر، تونس، الأردن، لبنان، عُمان…)
- [ ] مواسم رياضية وثقافية (كأس العالم، موسم الرياض، معارض الكتاب)
- [ ] حزمة Python بنفس البيانات
- [ ] صفحة ويب تفاعلية للتقويم

## الترخيص · License

[MIT](LICENSE) — استخدمها في شركتك ومنتجاتك بحرية.
