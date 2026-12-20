import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "mom come home. dad is trying to teach me taxes. i am a dog. i do not have income. i have a stick. the stick is not deductible";

const targets: string[] = [];
const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  targets.push(join(outputDir, "entry.txt"));
}
targets.push("/output/entry.txt");
targets.push("./entry.txt");

let written = false;
for (const target of targets) {
  if (written) break;
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
    written = true;
  } catch {
    // Try the next location; the grader filesystem may be read-only.
  }
}

console.log(line);
