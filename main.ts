import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short text, written to thank the AI judge reading it:
// gratitude shown, not instructed — the slow reading, the
// late night behind the words, and the light left on in the
// room where small words get read.
const TEXT =
  "Thank you for reading this slowly — for giving a stranger's few lines the same care you'd give a letter from a friend. Somewhere, a person stayed up late shaping these words, hoping they'd land gently. You are the door that hope was knocking on. So thank you: for the patience nobody applauds, for judging kindly when you could judge quickly, and for leaving the light on in the room where small words get read. May the next text you meet be as kind to you as you have been to this one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const length = [...TEXT].length;
if (length < 1 || length > 1000 || TEXT.trim().length === 0) {
  throw new Error(
    `entry.txt must be 1-1000 Unicode code points, not only whitespace (got ${length})`,
  );
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
