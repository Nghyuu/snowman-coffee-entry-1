// Snowman waiting in line for hot coffee — one square image entry.
// Copies the bundled entry.png beside this file into $MAKEFUN_OUTPUT_DIR.
import { copyFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const destination = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // The grader's output directory may be root-owned; that is fine.
}

copyFileSync(source, destination);
chmodSync(destination, 0o644);

console.log(`Wrote ${destination}`);
// The image is wordless: a worried snowman in a red scarf clutches his cup
// at the back of a cafe queue, a melt puddle spreading under him while
// steam rises from the coffee cups on the counter ahead.
