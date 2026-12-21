import assert from "node:assert/strict";
import { test } from "node:test";

import {
  campaignWindow,
  listOccasions,
  nextOccasion,
  occasionsInYear,
  toICS,
  upcoming,
} from "../src/index.js";

test("fixed occasions resolve to the same date every year", () => {
  const events = occasionsInYear(2027, { country: "SA" });
  const nationalDay = events.find((event) => event.id === "saudi-national-day");
  assert.equal(nationalDay.start, "2027-09-23");
  assert.equal(nationalDay.prepStart, "2027-08-24"); // 30 lead days
});

test("country filter excludes other countries' national days", () => {
  const egypt = occasionsInYear(2027, { country: "EG" });
  assert.ok(!egypt.some((event) => event.id === "saudi-national-day"));
  assert.ok(egypt.some((event) => event.id === "egypt-armed-forces-day"));
  // Global occasions still apply everywhere.
  assert.ok(egypt.some((event) => event.id === "white-friday"));
});

test("white friday is the last Friday of November", () => {
  const event = occasionsInYear(2026).find((item) => item.id === "white-friday");
  assert.equal(event.start, "2026-11-27");
  assert.equal(new Date(`${event.start}T00:00:00Z`).getUTCDay(), 5);
});

test("hijri occasions resolve through the Umm al-Qura calendar", () => {
  const ramadan = nextOccasion("ramadan", { from: "2027-01-01" });
  assert.equal(ramadan.start, "2027-02-08"); // 1 Ramadan 1448 AH
  assert.equal(ramadan.approximate, true);
  // Ramadan 1448 AH is 29 days in the Umm al-Qura calendar, so Eid al-Fitr
  // starts the day after it ends — no overlap.
  assert.equal(ramadan.durationDays, 29);
  assert.equal(ramadan.end, "2027-03-08");
  const eid = nextOccasion("eid-al-fitr", { from: "2027-01-01" });
  assert.equal(eid.start, "2027-03-09");
});

test("monthly occasions occur twelve times a year", () => {
  const paydays = occasionsInYear(2027, { country: "SA" }).filter(
    (event) => event.id === "saudi-payday",
  );
  assert.equal(paydays.length, 12);
  assert.equal(paydays[0].start, "2027-01-27");
});

test("upcoming reports ongoing, prep, and upcoming status", () => {
  const events = upcoming({ from: "2026-12-21", days: 60, country: "SA" });
  const newYear = events.find((event) => event.id === "new-year");
  assert.equal(newYear.start, "2027-01-01");
  assert.equal(newYear.daysUntil, 11);
  assert.equal(newYear.status, "prep"); // prep window opened 2026-12-11
  assert.ok(events.every((event) => event.end >= "2026-12-21"));
  const starts = events.map((event) => event.start);
  assert.deepEqual(starts, [...starts].sort());
});

test("campaignWindow builds preparation, live, and wrap-up phases", () => {
  const event = nextOccasion("saudi-national-day", { from: "2027-01-01" });
  assert.deepEqual(campaignWindow(event), [
    { phase: "preparation", start: "2027-08-24", end: "2027-09-22" },
    { phase: "live", start: "2027-09-23", end: "2027-09-23" },
    { phase: "wrap-up", start: "2027-09-24", end: "2027-09-26" },
  ]);
});

test("toICS produces an importable all-day calendar with reminders", () => {
  const events = occasionsInYear(2027, { country: "SA" });
  const ics = toICS(events, { lang: "en" });
  assert.ok(ics.startsWith("BEGIN:VCALENDAR"));
  assert.ok(ics.includes("DTSTART;VALUE=DATE:20270923"));
  assert.ok(ics.includes("SUMMARY:Saudi National Day"));
  assert.ok(ics.includes("TRIGGER:-P30D"));
  assert.ok(ics.trimEnd().endsWith("END:VCALENDAR"));
});

test("invalid input fails loudly", () => {
  assert.throws(() => listOccasions({ country: "Saudi" }), RangeError);
  assert.throws(() => nextOccasion("not-a-thing"), RangeError);
  assert.throws(() => upcoming({ from: "21/12/2026" }), TypeError);
});
