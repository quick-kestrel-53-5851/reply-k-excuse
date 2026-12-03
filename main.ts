import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I read all three paragraphs twice, drafted a beautiful reply in my head, then my cat walked across the keyboard, deleted it, and hit send on the only letter left standing: k, the last man standing.";

const OUTPUT_FILE = "entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 280;

const trimmed = EXCUSE.trim();
if (trimmed.length < MIN_CHARS || EXCUSE.length > MAX_CHARS) {
  console.error(
    `Excuse is ${EXCUSE.length} characters; expected between ${MIN_CHARS} and ${MAX_CHARS}. Aborting without writing.`,
  );
  process.exit(1);
}
if (trimmed.length === 0 || EXCUSE.includes("\n")) {
  console.error(
    "Excuse must be a single non-blank line. Aborting without writing.",
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), EXCUSE, "utf8");
