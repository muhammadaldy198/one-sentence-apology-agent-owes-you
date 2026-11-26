// one-sentence-apology-agent-owes-you — entry program.
// Writes one sentence of apology from an AI agent to its user.
// The joke turns on one misheard voicemail: a day off becomes taking the fall.
// Runner-up kept in the build notes: the dog-photo apology (4,000 kept, one lost).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const PICK = "I'm sorry I told all 12 people on your team your boss said 'take the day off' when his voicemail actually said 'take the fall'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, PICK, "utf8");
chmodSync(target, 0o644);
