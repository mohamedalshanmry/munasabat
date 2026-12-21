#!/usr/bin/env node
import { listOccasions, occasionsInYear, toICS, upcoming } from "../src/index.js";

const HELP = `Munasabat | مناسبات — marketing occasions calendar for the Arab world

Usage:
  munasabat upcoming [--country SA] [--days 90] [--lang ar|en] [--json]
  munasabat year <YYYY> [--country SA] [--lang ar|en] [--json]
  munasabat ics [--country SA] [--year YYYY] [--lang ar|en] > calendar.ics
  munasabat list [--country SA] [--lang ar|en]

Options:
  --country   2-letter country code (SA, AE, EG, KW, QA, BH, OM, ...)
  --days      How far ahead "upcoming" looks (default: 90)
  --lang      Output language: ar (default) or en
  --json      Machine-readable output
`;

function parseArgs(argv) {
  const options = { lang: "ar", days: 90 };
  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--json") options.json = true;
    else if (arg === "--country") options.country = argv[++i];
    else if (arg === "--days") options.days = Number(argv[++i]);
    else if (arg === "--lang") options.lang = argv[++i];
    else if (arg === "--year") options.year = Number(argv[++i]);
    else if (arg === "--help" || arg === "-h") options.help = true;
    else positional.push(arg);
  }
  return { options, positional };
}

const STATUS = {
  ar: { ongoing: "جارٍ الآن", prep: "وقت التجهيز", upcoming: "قادم" },
  en: { ongoing: "ongoing", prep: "prep time", upcoming: "upcoming" },
};

function printEvents(events, lang) {
  for (const event of events) {
    const name = event.name[lang] ?? event.name.en;
    const range = event.start === event.end ? event.start : `${event.start} → ${event.end}`;
    const approx = event.approximate ? (lang === "ar" ? " (تقريبي)" : " (approx.)") : "";
    const status = event.status ? `  [${STATUS[lang]?.[event.status] ?? event.status}]` : "";
    const prep = lang === "ar" ? `التجهيز من ${event.prepStart}` : `prep from ${event.prepStart}`;
    console.log(`${range}  ${name}${approx}${status}  ·  ${prep}`);
  }
}

function main() {
  const { options, positional } = parseArgs(process.argv.slice(2));
  const [command, arg] = positional;

  if (options.help || !command) {
    console.log(HELP);
    return;
  }

  switch (command) {
    case "upcoming": {
      const events = upcoming({ days: options.days, country: options.country });
      if (options.json) console.log(JSON.stringify(events, null, 2));
      else printEvents(events, options.lang);
      break;
    }
    case "year": {
      const year = Number(arg ?? options.year ?? new Date().getUTCFullYear());
      const events = occasionsInYear(year, { country: options.country });
      if (options.json) console.log(JSON.stringify(events, null, 2));
      else printEvents(events, options.lang);
      break;
    }
    case "ics": {
      const year = options.year ?? new Date().getUTCFullYear();
      const events = occasionsInYear(year, { country: options.country });
      process.stdout.write(toICS(events, { lang: options.lang }));
      break;
    }
    case "list": {
      for (const occasion of listOccasions({ country: options.country })) {
        const name = occasion.name[options.lang] ?? occasion.name.en;
        console.log(`${occasion.id.padEnd(24)} ${name}  (${occasion.countries.join(", ")})`);
      }
      break;
    }
    default:
      console.error(`Unknown command "${command}"\n`);
      console.error(HELP);
      process.exitCode = 1;
  }
}

try {
  main();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
