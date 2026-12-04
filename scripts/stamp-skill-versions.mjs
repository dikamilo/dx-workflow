#!/usr/bin/env node
// Stamps package.json's version into every skills/dx-*/SKILL.md as frontmatter
// `metadata.version`. Idempotent; edits only the frontmatter, byte-for-byte elsewhere.

import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const SKILLS_DIR = join(ROOT, "skills");
const { version } = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
const stamp = `  version: "${version}"`;

function stampText(text) {
  const lines = text.split("\n"); // a CRLF file keeps its \r on each line
  const eol = lines[0].endsWith("\r") ? "\r" : "";
  if (lines[0].trimEnd() !== "---") return null;
  const end = lines.findIndex((l, i) => i > 0 && l.trimEnd() === "---");
  if (end === -1) return null;

  const meta = lines.findIndex((l, i) => i > 0 && i < end && l.trimEnd() === "metadata:");
  if (meta === -1) {
    lines.splice(end, 0, `metadata:${eol}`, stamp + eol);
    return lines.join("\n");
  }
  let last = meta; // last line of the indented metadata block
  while (last + 1 < end && /^\s+\S/.test(lines[last + 1])) last++;
  const existing = lines.findIndex((l, i) => i > meta && i <= last && /^\s+version:/.test(l));
  if (existing === -1) lines.splice(meta + 1, 0, stamp + eol);
  else lines[existing] = stamp + eol;
  return lines.join("\n");
}

const dirs = readdirSync(SKILLS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name.startsWith("dx-"))
  .map((d) => d.name)
  .sort();

let stamped = 0;
let changed = 0;
for (const name of dirs) {
  const file = join(SKILLS_DIR, name, "SKILL.md");
  if (!existsSync(file)) continue;
  const text = readFileSync(file, "utf8");
  const next = stampText(text);
  if (next === null) {
    console.error(`FAIL: ${name}/SKILL.md: no valid frontmatter block (must open and close with '---')`);
    process.exit(1);
  }
  stamped++;
  if (next !== text) {
    writeFileSync(file, next);
    changed++;
  }
}
console.log(`Stamped ${stamped} skill(s) with version ${version} (${changed} changed).`);
