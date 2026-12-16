// Kitchen Candle: inspired by Mahogany Teakwood (make.fun entry)
// Rebuilt after the competition opened; blend uses only the public
// notes: rich mahogany, black teakwood, dark oak, frosted lavender.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// One 250g soy candle at a 7% fragrance load. The three woods do
// the heavy lifting; the small lavender share is the frost on top,
// noticeable in the first minute and gone before it turns soapy.
const ENTRY = [
  "One 250g soy candle inspired by Mahogany Teakwood's public notes.",
  "Weigh out soy wax 232.5g and fragrance oils 17.5g: rich mahogany 7g, black teakwood 6g, dark oak 3g, frosted lavender 1.5g. Fix a cotton wick for an 8cm jar dead centre with a glue dot.",
  "Melt the wax in a water bath to 70C, take it off the heat, and at 62C stir the oils in for a slow count of 120 so they bind through the wax.",
  "Pour at 57C in one steady stream, tap the jar twice to lift bubbles, centre the wick with chopsticks, and leave it alone for a day. Cure 10 days before lighting; the teakwood settles last.",
  "Safety: trim the wick to 5mm before each burn, keep burns under 4 hours on a heatproof mat, and never leave the flame unattended.",
].join("\n");

const MAX_CHARS = 1000;
const MIN_CHARS = 1;
function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${n}`);
  }
}
validateEntry(ENTRY);

// The batch must add up: 232.5g wax plus 17.5g oils is 250g, 7% load.
const OIL_GRAMS = [7, 6, 3, 1.5];
const oilTotal = OIL_GRAMS.reduce((a, b) => a + b, 0);
if (Math.abs(oilTotal - 17.5) > 0.001 || Math.abs(232.5 + oilTotal - 250) > 0.001) {
  throw new Error(`candle weights do not sum to a 250g batch: oils ${oilTotal}g`);
}

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
