// مثال سريع: خطة الربع القادم لفريق تسويق في السعودية
// Run: node examples/basic.mjs
import { campaignWindow, nextOccasion, upcoming } from "../src/index.js";

console.log("المناسبات القادمة في السعودية (90 يومًا):\n");
for (const event of upcoming({ country: "SA", days: 90 })) {
  console.log(
    `- ${event.name.ar}: ${event.start} (بعد ${event.daysUntil} يوم، الحالة: ${event.status})`,
  );
}

const ramadan = nextOccasion("ramadan");
console.log(`\nخطة حملة رمضان القادم (يبدأ ${ramadan.start}):`);
for (const phase of campaignWindow(ramadan)) {
  console.log(`- ${phase.phase}: ${phase.start} → ${phase.end}`);
}
