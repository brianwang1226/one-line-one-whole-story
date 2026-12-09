import { mkdirSync, writeFileSync } from "node:fs";

// One line, one whole story: a tailor's twenty-year wait ends with him wearing his own name home.
// Output requirement: exactly 142 bytes, UTF-8, no trailing newline.
const setup =
  "For twenty years, Mr. Ade mended suits for men who never came back; ";
const turn =
  "last Tuesday he sewed his own name into the last jacket, and wore it home.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = [setup, turn].join("");

if (Buffer.byteLength(entry, "utf8") !== 142) {
  throw new Error(
    `entry must be exactly 142 bytes, got ${Buffer.byteLength(entry, "utf8")}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
