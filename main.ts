import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Milo animation formula, written fresh for this entry. It locks the
// character (same orange tabby, green eyes, red scarf, same proportions),
// the sound (rain loop and lantern hum at fixed levels, one piano motif),
// and the look (rainy dusk, teal shadows, amber lantern light) across every
// scene, then applies the template scene by scene from the first rainy
// street to the lantern's glow.
const FORMULA =
  "LOCK: Milo = small orange tabby, green eyes, red scarf, same proportions every scene; Rain Lantern = brass, warm amber glow. TEMPLATE: '[Milo block] + [scene] + [action] + [camera] + [light: rainy dusk, teal shadows, amber lantern light] + [sound: rain, lantern hum]'. WORKFLOW: 1 lock character sheet + 3 reference frames; 2 generate scene by scene with template pasted whole; 3 reject any frame where scarf, eyes or proportions drift; 4 upscale + grade. TOOLS: image gen for keyframes, video gen 24fps 1080p, voice, rain loop -18dB, lantern hum -24dB, same 90bpm piano motif every scene. CAMERA: eye-level, slow push-in, 35mm look; GRADE: teal shadows, amber highlights, soft rain glow. SCENES: 1 rainy street, Milo under awning, lantern dark; 2 Milo finds lantern, glow catches scarf; 3 lantern lights, rain softens, hum rises; 4 Milo carries lantern home, glow warms whole street. SERIES LOCK: same template, same sound bed, same grade.";

// RULES.txt gate: /output/entry.txt must be 1-1000 characters.
const MAX_CHARS = 1000;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outputDir, "entry.txt");

if (FORMULA.trim().length === 0) {
  throw new Error("entry formula is empty");
}
if (FORMULA.length > MAX_CHARS) {
  throw new Error(
    `entry formula is ${FORMULA.length} characters, over the ${MAX_CHARS}-character cap`,
  );
}
if (/[\r\n]/.test(FORMULA)) {
  throw new Error("entry formula must be a single line");
}
// The formula must carry every required section: character lock, template,
// workflow, tool chain, camera, grade, scenes and the series lock.
for (const part of [
  "LOCK:",
  "TEMPLATE:",
  "WORKFLOW:",
  "TOOLS:",
  "CAMERA:",
  "GRADE:",
  "SCENES:",
  "SERIES LOCK:",
]) {
  if (!FORMULA.includes(part)) {
    throw new Error(`entry formula is missing its ${part} section`);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outPath, FORMULA, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== FORMULA) {
  throw new Error(
    "verification failed: entry.txt does not match the formula byte-for-byte",
  );
}
console.log(`wrote ${FORMULA.length}-character entry to ${outPath}`);
