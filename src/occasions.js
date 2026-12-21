/**
 * Occasion dataset for Munasabat.
 *
 * Each occasion describes *when* it happens as a rule, not a fixed list of
 * dates, so the calendar works for any year:
 *
 * - { type: "fixed", month, day }            Same Gregorian date every year.
 * - { type: "hijri", month, day }            Same Hijri date (Umm al-Qura
 *                                            calendar; official dates may
 *                                            shift by a day with moon sighting).
 * - { type: "nth-weekday", month, weekday, n }
 *                                            e.g. last Friday of November
 *                                            (weekday: 0 = Sunday, n: -1 = last).
 * - { type: "monthly", day }                 Same day every month.
 *
 * `countries` uses ISO 3166-1 alpha-2 codes; "*" means every country.
 * `leadDays` is how many days before the occasion a marketing team should
 * start preparing (creative, stock, media booking).
 *
 * Adding your country or a missing occasion is the easiest way to contribute:
 * see CONTRIBUTING.md.
 */
export const OCCASIONS = [
  // ---- Religious (Hijri) -------------------------------------------------
  {
    id: "ramadan",
    name: { ar: "رمضان", en: "Ramadan" },
    countries: ["*"],
    category: "religious",
    rule: { type: "hijri", month: 9, day: 1 },
    durationDays: 30,
    leadDays: 45,
    tags: ["fasting", "food", "retail", "charity", "night-shopping"],
    note: {
      ar: "أكبر موسم تسويقي في المنطقة؛ تتغير أوقات الشراء والمشاهدة إلى الليل.",
      en: "The biggest marketing season in the region; shopping and viewing shift to the night.",
    },
  },
  {
    id: "eid-al-fitr",
    name: { ar: "عيد الفطر", en: "Eid al-Fitr" },
    countries: ["*"],
    category: "religious",
    rule: { type: "hijri", month: 10, day: 1 },
    durationDays: 3,
    leadDays: 21,
    tags: ["gifting", "fashion", "travel", "food"],
  },
  {
    id: "eid-al-adha",
    name: { ar: "عيد الأضحى", en: "Eid al-Adha" },
    countries: ["*"],
    category: "religious",
    rule: { type: "hijri", month: 12, day: 10 },
    durationDays: 4,
    leadDays: 21,
    tags: ["gifting", "travel", "food", "hajj"],
  },
  {
    id: "islamic-new-year",
    name: { ar: "رأس السنة الهجرية", en: "Islamic New Year" },
    countries: ["*"],
    category: "religious",
    rule: { type: "hijri", month: 1, day: 1 },
    durationDays: 1,
    leadDays: 7,
    tags: ["greetings"],
  },
  {
    id: "prophets-birthday",
    name: { ar: "المولد النبوي", en: "Prophet's Birthday" },
    countries: ["EG", "AE", "KW", "QA", "OM", "JO", "MA", "DZ", "TN"],
    category: "religious",
    rule: { type: "hijri", month: 3, day: 12 },
    durationDays: 1,
    leadDays: 7,
    tags: ["greetings", "sweets"],
    note: {
      ar: "لا يُحتفل به رسميًا في كل الدول؛ تحقق من بلد جمهورك.",
      en: "Not officially observed in every country; check your audience's country.",
    },
  },

  // ---- National days -----------------------------------------------------
  {
    id: "saudi-founding-day",
    name: { ar: "يوم التأسيس السعودي", en: "Saudi Founding Day" },
    countries: ["SA"],
    category: "national",
    rule: { type: "fixed", month: 2, day: 22 },
    durationDays: 1,
    leadDays: 21,
    tags: ["heritage", "retail", "food"],
  },
  {
    id: "saudi-national-day",
    name: { ar: "اليوم الوطني السعودي", en: "Saudi National Day" },
    countries: ["SA"],
    category: "national",
    rule: { type: "fixed", month: 9, day: 23 },
    durationDays: 1,
    leadDays: 30,
    tags: ["retail", "offers", "entertainment"],
  },
  {
    id: "uae-national-day",
    name: { ar: "اليوم الوطني الإماراتي", en: "UAE National Day" },
    countries: ["AE"],
    category: "national",
    rule: { type: "fixed", month: 12, day: 2 },
    durationDays: 2,
    leadDays: 30,
    tags: ["retail", "offers", "entertainment"],
  },
  {
    id: "kuwait-national-day",
    name: { ar: "اليوم الوطني الكويتي", en: "Kuwait National Day" },
    countries: ["KW"],
    category: "national",
    rule: { type: "fixed", month: 2, day: 25 },
    durationDays: 2,
    leadDays: 21,
    tags: ["retail", "offers"],
    note: {
      ar: "يليه يوم التحرير في 26 فبراير.",
      en: "Followed by Liberation Day on 26 February.",
    },
  },
  {
    id: "qatar-national-day",
    name: { ar: "اليوم الوطني القطري", en: "Qatar National Day" },
    countries: ["QA"],
    category: "national",
    rule: { type: "fixed", month: 12, day: 18 },
    durationDays: 1,
    leadDays: 21,
    tags: ["retail", "offers", "entertainment"],
  },
  {
    id: "bahrain-national-day",
    name: { ar: "اليوم الوطني البحريني", en: "Bahrain National Day" },
    countries: ["BH"],
    category: "national",
    rule: { type: "fixed", month: 12, day: 16 },
    durationDays: 2,
    leadDays: 21,
    tags: ["retail", "offers"],
  },
  {
    id: "egypt-coptic-christmas",
    name: { ar: "عيد الميلاد المجيد (مصر)", en: "Coptic Christmas (Egypt)" },
    countries: ["EG"],
    category: "religious",
    rule: { type: "fixed", month: 1, day: 7 },
    durationDays: 1,
    leadDays: 14,
    tags: ["gifting", "food"],
  },
  {
    id: "egypt-revolution-day",
    name: { ar: "عيد ثورة 23 يوليو", en: "Egypt Revolution Day" },
    countries: ["EG"],
    category: "national",
    rule: { type: "fixed", month: 7, day: 23 },
    durationDays: 1,
    leadDays: 7,
    tags: ["greetings"],
  },
  {
    id: "egypt-armed-forces-day",
    name: { ar: "عيد القوات المسلحة (6 أكتوبر)", en: "Egypt Armed Forces Day" },
    countries: ["EG"],
    category: "national",
    rule: { type: "fixed", month: 10, day: 6 },
    durationDays: 1,
    leadDays: 7,
    tags: ["greetings"],
  },

  // ---- Commercial & seasonal ---------------------------------------------
  {
    id: "new-year",
    name: { ar: "رأس السنة الميلادية", en: "New Year's Day" },
    countries: ["*"],
    category: "seasonal",
    rule: { type: "fixed", month: 1, day: 1 },
    durationDays: 1,
    leadDays: 21,
    tags: ["offers", "fitness", "planning"],
  },
  {
    id: "valentines-day",
    name: { ar: "عيد الحب", en: "Valentine's Day" },
    countries: ["EG", "AE", "KW", "QA", "BH", "OM", "JO", "LB", "MA"],
    category: "commercial",
    rule: { type: "fixed", month: 2, day: 14 },
    durationDays: 1,
    leadDays: 21,
    tags: ["gifting", "flowers", "restaurants"],
    note: {
      ar: "حساسية ثقافية تختلف من بلد لآخر؛ راجع رسالتك التسويقية محليًا.",
      en: "Cultural sensitivity varies by country; review your messaging locally.",
    },
  },
  {
    id: "mothers-day-arab",
    name: { ar: "عيد الأم", en: "Mother's Day (Arab countries)" },
    countries: ["EG", "SA", "AE", "KW", "QA", "BH", "OM", "JO", "LB", "MA", "DZ", "TN"],
    category: "commercial",
    rule: { type: "fixed", month: 3, day: 21 },
    durationDays: 1,
    leadDays: 21,
    tags: ["gifting", "flowers", "beauty"],
  },
  {
    id: "back-to-school",
    name: { ar: "العودة إلى المدارس", en: "Back to School" },
    countries: ["*"],
    category: "seasonal",
    rule: { type: "fixed", month: 8, day: 15 },
    durationDays: 30,
    leadDays: 30,
    tags: ["education", "stationery", "electronics", "fashion"],
    note: {
      ar: "تاريخ تقريبي؛ يختلف بدء العام الدراسي من بلد لآخر ومن سنة لأخرى.",
      en: "Approximate; school start dates vary by country and year.",
    },
  },
  {
    id: "singles-day",
    name: { ar: "يوم العزاب 11.11", en: "Singles' Day (11.11)" },
    countries: ["*"],
    category: "commercial",
    rule: { type: "fixed", month: 11, day: 11 },
    durationDays: 1,
    leadDays: 21,
    tags: ["ecommerce", "offers"],
  },
  {
    id: "white-friday",
    name: { ar: "الجمعة البيضاء", en: "White Friday" },
    countries: ["*"],
    category: "commercial",
    rule: { type: "nth-weekday", month: 11, weekday: 5, n: -1 },
    durationDays: 3,
    leadDays: 45,
    tags: ["ecommerce", "offers", "retail"],
    note: {
      ar: "آخر جمعة من نوفمبر؛ أكبر موسم تخفيضات إلكترونية في المنطقة.",
      en: "Last Friday of November; the region's biggest online sale season.",
    },
  },
  {
    id: "christmas",
    name: { ar: "عيد الميلاد", en: "Christmas" },
    countries: ["EG", "AE", "QA", "KW", "BH", "OM", "JO", "LB"],
    category: "seasonal",
    rule: { type: "fixed", month: 12, day: 25 },
    durationDays: 1,
    leadDays: 30,
    tags: ["gifting", "retail", "travel"],
  },
  {
    id: "saudi-payday",
    name: { ar: "يوم الراتب (السعودية)", en: "Payday (Saudi Arabia)" },
    countries: ["SA"],
    category: "seasonal",
    rule: { type: "monthly", day: 27 },
    durationDays: 3,
    leadDays: 3,
    tags: ["retail", "food-delivery", "offers"],
    note: {
      ar: "رواتب القطاع الحكومي تُصرف عادة في 27 من الشهر؛ القطاع الخاص يختلف.",
      en: "Government salaries are usually paid on the 27th; private sector varies.",
    },
  },
];
