import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line = "For twenty years, Mr. Ade mended suits for men who never came back; last Tuesday he sewed his own name into the last jacket, and wore it home.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
