// Late Line, Big Laugh — one flat excuse for being late to work.
// The lift did the talking: a stuck lift, a round number of minutes,
// and a witness count. No apology, no explanation, just the report.
// The line is a single deadpan statement in two short fragments:
// the hold-up, then the evidence. Nothing after the punchline.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE = "The lift held me hostage forty minutes. I have witnesses.";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
chmodSync(OUT_FILE, 0o644);
console.log(`wrote ${LINE.length} characters to ${OUT_FILE}`);
