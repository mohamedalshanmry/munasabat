import { OCCASIONS } from "./occasions.js";

export { OCCASIONS };

const DAY_MS = 24 * 60 * 60 * 1000;

// All dates in this library are UTC calendar dates ("2027-02-08") so results
// never depend on the machine's timezone.
function toUTCDate(value) {
  if (value instanceof Date) {
    return new Date(Date.UTC(value.getUTCFullYear(), value.getUTCMonth(), value.getUTCDate()));
  }
  if (typeof value === "string") {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) throw new TypeError(`Expected a date like "2027-02-08", got "${value}"`);
    return new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  }
  throw new TypeError("Expected a Date or a \"YYYY-MM-DD\" string");
}

function iso(date) {
  return date.toISOString().slice(0, 10);
}

function addDays(date, days) {
  return new Date(date.getTime() + days * DAY_MS);
}

function validateCountry(country) {
  if (country === undefined) return undefined;
  const code = String(country).toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) {
    throw new RangeError(`Country must be a 2-letter code like "SA", got "${country}"`);
  }
  return code;
}

function appliesTo(occasion, country) {
  if (!country) return true;
  return occasion.countries.includes("*") || occasion.countries.includes(country);
}

/** List occasion definitions, optionally filtered by country code. */
export function listOccasions({ country } = {}) {
  const code = validateCountry(country);
  return OCCASIONS.filter((occasion) => appliesTo(occasion, code));
}

// --- Hijri conversion -------------------------------------------------------
// Uses the runtime's built-in Umm al-Qura calendar (Intl). Official Hijri
// dates can shift by a day depending on moon sighting, so Hijri occasions
// are flagged `approximate: true`.
const hijriFormat = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
  day: "numeric",
  month: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function hijriParts(date) {
  const parts = {};
  for (const part of hijriFormat.formatToParts(date)) {
    if (part.type === "day" || part.type === "month" || part.type === "year") {
      parts[part.type] = Number(part.value);
    }
  }
  return parts;
}

function hijriDatesInYear(year, hijriMonth, hijriDay) {
  const matches = [];
  let cursor = new Date(Date.UTC(year, 0, 1));
  const end = new Date(Date.UTC(year, 11, 31));
  while (cursor <= end) {
    const parts = hijriParts(cursor);
    if (parts.month === hijriMonth && parts.day === hijriDay) {
      matches.push(new Date(cursor));
      // A Hijri date can occur twice in one Gregorian year, but never
      // within the next ~354 days, so skip ahead.
      cursor = addDays(cursor, 300);
    } else {
      cursor = addDays(cursor, 1);
    }
  }
  return matches;
}

// --- Rule resolution --------------------------------------------------------

function resolveRuleInYear(occasion, year) {
  const rule = occasion.rule;
  switch (rule.type) {
    case "fixed":
      return [new Date(Date.UTC(year, rule.month - 1, rule.day))];
    case "monthly":
      return Array.from({ length: 12 }, (_, month) => new Date(Date.UTC(year, month, rule.day)));
    case "nth-weekday": {
      const first = new Date(Date.UTC(year, rule.month - 1, 1));
      const last = new Date(Date.UTC(year, rule.month, 0));
      const daysInMonth = last.getUTCDate();
      let day;
      if (rule.n > 0) {
        const offset = (rule.weekday - first.getUTCDay() + 7) % 7;
        day = 1 + offset + (rule.n - 1) * 7;
      } else {
        const offset = (last.getUTCDay() - rule.weekday + 7) % 7;
        day = daysInMonth - offset + (rule.n + 1) * 7;
      }
      return day >= 1 && day <= daysInMonth
        ? [new Date(Date.UTC(year, rule.month - 1, day))]
        : [];
    }
    case "hijri":
      return hijriDatesInYear(year, rule.month, rule.day);
    default:
      throw new Error(`Unknown rule type "${rule.type}" for occasion "${occasion.id}"`);
  }
}

// Ramadan lasts 29 or 30 days depending on the year, so measure the actual
// Hijri month instead of assuming 30.
function hijriMonthLength(startDate) {
  const { month } = hijriParts(startDate);
  let cursor = startDate;
  while (hijriParts(cursor).month === month) cursor = addDays(cursor, 1);
  return Math.round((cursor - startDate) / DAY_MS);
}

function resolveOccasion(occasion, startDate) {
  const durationDays =
    occasion.id === "ramadan" ? hijriMonthLength(startDate) : occasion.durationDays;
  const endDate = addDays(startDate, durationDays - 1);
  return {
    id: occasion.id,
    name: occasion.name,
    category: occasion.category,
    countries: occasion.countries,
    tags: occasion.tags,
    note: occasion.note,
    start: iso(startDate),
    end: iso(endDate),
    durationDays,
    leadDays: occasion.leadDays,
    prepStart: iso(addDays(startDate, -occasion.leadDays)),
    approximate: occasion.rule.type === "hijri",
  };
}

/**
 * Every occasion that starts in `year`, resolved to real dates and sorted.
 * Hijri occasions may appear zero, one, or two times in a Gregorian year.
 */
export function occasionsInYear(year, { country } = {}) {
  if (!Number.isInteger(year)) throw new TypeError(`Year must be an integer, got "${year}"`);
  return listOccasions({ country })
    .flatMap((occasion) =>
      resolveRuleInYear(occasion, year).map((start) => resolveOccasion(occasion, start)),
    )
    .sort((a, b) => a.start.localeCompare(b.start) || a.id.localeCompare(b.id));
}

/**
 * Occasions that are ongoing on `from` or start within the next `days` days.
 * Each result adds `daysUntil` (0 while ongoing) and `status`:
 * "ongoing" | "prep" (inside the preparation window) | "upcoming".
 */
export function upcoming({ from = new Date(), days = 90, country } = {}) {
  const fromDate = toUTCDate(from);
  const until = addDays(fromDate, days);
  const years = [fromDate.getUTCFullYear() - 1, fromDate.getUTCFullYear(), until.getUTCFullYear()];
  const seen = new Set();
  const results = [];

  for (const year of [...new Set(years)]) {
    for (const event of occasionsInYear(year, { country })) {
      const key = `${event.id}@${event.start}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const start = toUTCDate(event.start);
      const end = toUTCDate(event.end);
      if (end < fromDate || start > until) continue;
      const daysUntil = Math.max(0, Math.round((start - fromDate) / DAY_MS));
      const status =
        fromDate >= start ? "ongoing" : fromDate >= toUTCDate(event.prepStart) ? "prep" : "upcoming";
      results.push({ ...event, daysUntil, status });
    }
  }
  return results.sort((a, b) => a.start.localeCompare(b.start) || a.id.localeCompare(b.id));
}

/** The next occurrence of one occasion on or after `from`, or null. */
export function nextOccasion(id, { from = new Date() } = {}) {
  const occasion = OCCASIONS.find((item) => item.id === id);
  if (!occasion) throw new RangeError(`Unknown occasion id "${id}"`);
  const fromDate = toUTCDate(from);
  for (let year = fromDate.getUTCFullYear() - 1; year <= fromDate.getUTCFullYear() + 2; year++) {
    for (const start of resolveRuleInYear(occasion, year)) {
      const event = resolveOccasion(occasion, start);
      if (toUTCDate(event.end) >= fromDate) return event;
    }
  }
  return null;
}

/**
 * A simple three-phase campaign plan around a resolved occasion:
 * preparation (leadDays before), live (the occasion itself), and wrap-up.
 */
export function campaignWindow(event) {
  const start = toUTCDate(event.start);
  const end = toUTCDate(event.end);
  return [
    { phase: "preparation", start: event.prepStart, end: iso(addDays(start, -1)) },
    { phase: "live", start: event.start, end: event.end },
    { phase: "wrap-up", start: iso(addDays(end, 1)), end: iso(addDays(end, 3)) },
  ];
}

// --- iCalendar export -------------------------------------------------------

function escapeICS(text) {
  return String(text).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

function icsDate(isoDate) {
  return isoDate.replace(/-/g, "");
}

/**
 * Render resolved occasions as an .ics calendar (all-day events) that can be
 * imported into Google Calendar, Outlook, or Apple Calendar. Each event
 * carries a reminder `leadDays` before it starts.
 */
export function toICS(events, { calendarName = "Munasabat", lang = "ar" } = {}) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Munasabat//Marketing Calendar//EN",
    `X-WR-CALNAME:${escapeICS(calendarName)}`,
  ];
  for (const event of events) {
    const title = event.name[lang] ?? event.name.en;
    const description = event.note?.[lang] ?? event.note?.en ?? "";
    lines.push(
      "BEGIN:VEVENT",
      `UID:${event.id}-${event.start}@munasabat`,
      `DTSTART;VALUE=DATE:${icsDate(event.start)}`,
      // iCalendar all-day DTEND is exclusive.
      `DTEND;VALUE=DATE:${icsDate(iso(addDays(toUTCDate(event.end), 1)))}`,
      `SUMMARY:${escapeICS(title)}${event.approximate ? " (تقريبي)" : ""}`,
    );
    if (description) lines.push(`DESCRIPTION:${escapeICS(description)}`);
    if (event.leadDays > 0) {
      lines.push(
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        `DESCRIPTION:${escapeICS(title)}`,
        `TRIGGER:-P${event.leadDays}D`,
        "END:VALARM",
      );
    }
    lines.push("END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}
