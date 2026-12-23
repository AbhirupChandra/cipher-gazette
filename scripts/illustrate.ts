/**
 * Makes a lead illustration with Nano Banana through Antigravity's `agy` command,
 * using the Google account signed in there (no API key).
 *   npm run illustrate -- <slug> "<what the picture shows>"
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const [slug, scene] = process.argv.slice(2);
if (!slug || !scene) throw new Error('Usage: npm run illustrate -- <slug> "<scene>"');

const HOUSE_STYLE =
  "A vintage 19th-century newspaper engraving, dark brown-black ink with fine cross-hatching on plain warm cream newsprint. " +
  "Wide landscape composition, uncluttered, background fading to blank paper at the edges. " +
  "Absolutely no text, letters, numbers or signature anywhere.";

const out = execFileSync(
  "agy",
  [
    "-p",
    `Use your image generation tool once now, wait for it to finish, and use no other tool (no shell commands, no file edits). ` +
      `Image: ${HOUSE_STYLE} Scene: ${scene} After the image exists, reply with the path where it was stored.`,
    "--output-format", "json", "--print-timeout", "120s",
  ],
  { encoding: "utf8", input: "", stdio: ["pipe", "pipe", "inherit"] },
);

const { conversation_id: id, response } = JSON.parse(out);
const dir = join(homedir(), ".gemini/antigravity-cli/brain", id);
const image = existsSync(dir) && readdirSync(dir).find((f) => /\.(jpe?g|png|webp)$/i.test(f));
if (!image) throw new Error(`No image was made. agy said: ${response || "(nothing)"}`);

// A replacement gets a new name, because resized copies are cached by address.
let target = join("public/art", `${slug}.jpg`);
for (let n = 2; existsSync(target); n++) target = join("public/art", `${slug}-${n}.jpg`);
// Pure ink on the site's own paper colour, so the picture has no visible edges on the page.
execFileSync("magick", [
  join(dir, image), "-colorspace", "Gray", "-level", "5%,80%", "-fuzz", "4%", "-trim", "+repage",
  "-resize", "1400x", "-colorspace", "sRGB", "+level-colors", "#2b241c,#f4ebd9", "-strip", "-quality", "82", target,
]);
const size = execFileSync("magick", ["identify", "-format", "%w x %h", target], { encoding: "utf8" });
console.log(`Saved ${target} (${size}). Put the size in meta.json, and the file name in art.file if it is a replacement.`);
