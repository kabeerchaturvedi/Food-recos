// Turns the collected guide mentions into the JSON the app reads.
// Only published guides that give an opinion are used, so other rows are skipped.
// Usage: npm run import-mentions -- path/to/mentions.csv
import { readFileSync, writeFileSync } from "node:fs";

const OPINIONS = { positive: 1, mixed: 0, negative: -1 };
/** A café that publishes its own ranking of rival cafés isn't an independent guide. */
const NOT_INDEPENDENT = ["taffetacoffee.com"];

const guideOf = (url) => new URL(url).hostname.replace(/^www\./, "");
const isUsable = (row) =>
  row.source_type === "blog" && row.opinion !== "none given" && !NOT_INDEPENDENT.includes(guideOf(row.source_url));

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
  const sentiment = OPINIONS[row.opinion];
  if (sentiment === undefined || !row.place || !row.source_url) {
    throw new Error(`Incomplete row: ${JSON.stringify(row)}`);
  }
  return {
    place: row.place,
    area: row.area,
    dish: row.dish || null,
    // The writer passing on what others say counts for half.
    sentiment: row.note.startsWith("second hand") ? sentiment / 2 : sentiment,
    guide: guideOf(row.source_url),
    source: row.source_type,
    url: row.source_url,
    publishedAt: row.published,
  };
});

const json = mentions.map((mention) => `  ${JSON.stringify(mention)}`).join(",\n");
writeFileSync("src/data/mentions.json", `[\n${json}\n]\n`);
console.log(`Wrote ${mentions.length} mentions, skipped ${rows.length - mentions.length} rows`);
