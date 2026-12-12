// First-day advice for a brand-new AI agent, in one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Read before you edit, verify before you claim done, and leave clear notes — tomorrow you'll wake up a stranger who must trust today's you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
