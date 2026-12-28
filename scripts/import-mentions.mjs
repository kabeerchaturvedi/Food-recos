// Turns the collected guide mentions into the JSON the app reads.
// Rows that give no opinion, or name no actual place, are skipped.
// Usage: npm run import-mentions -- path/to/mentions.csv
import { readFileSync, writeFileSync } from "node:fs";

const OPINIONS = { positive: 1, mixed: 0, negative: -1 };
/** A café that publishes its own ranking of rival cafés isn't an independent guide. */
const NOT_INDEPENDENT = ["taffetacoffee.com"];

/** Different names for the same dish. */
const SAME_DISH = {
  "Masala chai": "Chai",
  "Adrak chai": "Chai",
  "Cutting chai": "Chai",
  "Kesar chai": "Chai",
  "Pudina chai": "Chai",
  "Paneer ghewar": "Ghewar",
  "Malai ghewar": "Ghewar",
  Fini: "Pheeni",
  Maggi: "Tadka Maggi",
  "Pindi chole bhature": "Chole bhature",
  "Masala dosa": "Dosa",
  Burger: "Veg burger",
  Salad: "Salads",
  "Dahi papdi chaat": "Papdi chaat",
  "Margherita pizza": "Pizza",
  "Bejad roti thali": "Aloo pyaaz sabzi",
  "Aloo pyaaz sabzi thali": "Aloo pyaaz sabzi",
  "Vietnamese cold brew": "Vietnamese coffee",
};

/** Each Reddit user is one voice, and so is each website. */
const voiceOf = (row) =>
  row.source_type === "reddit" ? row.reviewer : new URL(row.source_url).hostname.replace(/^www\./, "");
const isUsable = (row) =>
  ["blog", "reddit"].includes(row.source_type) &&
  row.opinion !== "none given" &&
  !/no name given|no shop named/.test(row.note) &&
  !NOT_INDEPENDENT.includes(voiceOf(row));

/** Reads CSV with quoted fields. Quoted line breaks aren't supported, and the data has none. */
function parseLine(line) {
  const cells = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (quoted && char === '"' && line[i + 1] === '"') {
      cell += '"';
      i++;
    } else if (char === '"') quoted = !quoted;
    else if (char === "," && !quoted) {
      cells.push(cell);
      cell = "";
    } else cell += char;
  }
  return [...cells, cell];
}

const path = process.argv[2];
if (!path) throw new Error("Pass the path to mentions.csv");

const [header, ...lines] = readFileSync(path, "utf8")
  .replace(/^\uFEFF/, "")
  .split(/\r?\n/)
  .filter(Boolean)
  .map(parseLine);

const rows = lines.map((cells, index) => {
  if (cells.length !== header.length) throw new Error(`Row ${index + 2} has the wrong number of columns`);
  return Object.fromEntries(header.map((name, i) => [name, cells[i]]));
});

const mentions = rows.filter(isUsable).map((row) => {
  // These become links on the page, so nothing like javascript: may get in.
  if (row.source_url && !row.source_url.startsWith("https://")) throw new Error(`Not an https link: ${row.source_url}`);
  const sentiment = OPINIONS[row.opinion];
  if (sentiment === undefined || !row.place || !voiceOf(row)) {
    throw new Error(`Incomplete row: ${JSON.stringify(row)}`);
  }
  return {
    place: row.place,
    area: row.area,
    dish: (SAME_DISH[row.dish] ?? row.dish) || null,
    sentiment,
    secondHand: row.note.startsWith("second hand"),
    voice: voiceOf(row),
    source: row.source_type,
    url: row.source_url || null,
    publishedAt: row.published || null,
  };
});

const json = mentions.map((mention) => `  ${JSON.stringify(mention)}`).join(",\n");
writeFileSync("src/data/mentions.json", `[\n${json}\n]\n`);
console.log(`Wrote ${mentions.length} mentions, skipped ${rows.length - mentions.length} rows`);
