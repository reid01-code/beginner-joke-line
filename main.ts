// A beginner-friendly joke, checked like it owes us money.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "I put my phone on airplane mode, and now it just sits there refusing to explain the baggage fees.";

function insist(condition: boolean, complaint: string): void {
  if (!condition) throw new Error(complaint);
}

// One sentence, one breath, no sneaky second punchline hiding after a period.
insist(line.length >= 40 && line.length <= 200, "joke is the wrong size");
insist(!line.includes("\n"), "joke must stay on one line");
insist(/^[\x20-\x7E]+$/.test(line), "joke must be plain ASCII");
insist(/[.!?]$/.test(line), "joke must end with punctuation");
insist((line.match(/[.!?]/g) ?? []).length === 1, "exactly one sentence, please");
insist(line.includes("airplane mode"), "the setup went missing");
insist(line.includes("baggage fees"), "the punchline went missing");
insist(line.startsWith("I "), "keep it first-person and friendly");
insist(line === line.trim() && !line.includes("  "), "no stray spaces in the cabin");
insist(line.indexOf("airplane mode") < line.indexOf("baggage fees"), "setup first, fees second");
insist(!line.includes("http") && !line.includes("@"), "no links or handles in the joke");

// Retired beginner-joke furniture: no chickens, no knock-knocks, no dad groans.
for (const cliche of ["knock knock", "cross the road", "why did the", "dad joke"]) {
  insist(!line.toLowerCase().includes(cliche), `cliche detected: ${cliche}`);
}

const outDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");

mkdirSync(outDir, { recursive: true });
const payload: string = line + "\n";
const target: string = join(outDir, "entry.txt");
writeFileSync(target, payload, "utf8");

// Read it back: trust, but verify, especially before a flight.
const reread: string = readFileSync(target, "utf8");
insist(reread === payload, "entry.txt does not match the joke we wrote");

process.stdout.write(payload);
