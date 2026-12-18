// One Line: The Fridge at Midnight
// Writes a single funny sentence (<=280 chars) to entry.txt in the output dir.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Step 1: resolve the output directory. The grader mounts a writable
// directory and points MAKEFUN_OUTPUT_DIR at it; locally we fall back to
// an "output" folder next to this file so a plain run still works.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

// Step 2: make sure the output directory exists (recursive, idempotent).
mkdirSync(outDir, { recursive: true });

// Step 3: clear only the *contents* of the output directory, never the
// directory itself — it may be a mount point we do not own.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

// Step 4: the line itself. One sentence, well under the 280-character
// cap. The joke: the midnight "just looking" lie collapses instantly
// into eating cake in the fridge light, guilty as a raccoon caught
// shoplifting from its own home.
const line =
  'At midnight I open the fridge "just to look," then eat cake standing in its light like a raccoon caught shoplifting from its own home.';

// Step 5: sanity-check the gate rules before writing — non-empty and
// within the character limit — so a bad edit fails loudly here instead
// of silently scoring zero.
if (line.trim().length === 0 || [...line].length > 280) {
  throw new Error(`entry line out of bounds: ${[...line].length} chars`);
}

// Step 6: write entry.txt and make it world-readable (0644) so the
// grader, running as another user, can read it back.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);

console.log(`wrote ${[...line].length} chars to ${outPath}`);
