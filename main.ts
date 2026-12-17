import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Set up the job analogy, then explain its thankless success.
const setup = "As a cybersecurity analyst, Grandma, I'm a burglar alarm with eyes: ";
const finalClause = "I watch invisible front doors all night, and I'm only thanked when nothing happens.";
const entry = setup + finalClause;

if (entry.trim().length === 0) throw new Error("Entry must not be empty.");
// Reject ASCII and Unicode line-breaking characters.
if (/[\r\n\v\f\u0085\u2028\u2029]/u.test(entry)) throw new Error("Entry must not contain line breaks.");
if ([...entry].length > 200) throw new Error("Entry must not exceed 200 characters.");
if (entry.trim().split(/\s+/u).length > 25) throw new Error("Entry must not exceed 25 words.");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
