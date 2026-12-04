#!/usr/bin/env node
// Mechanical enforcement of CLAUDE.md's "Authoring rules" over skills/dx-*.
// See context/standards/global/skill-authoring.md for the rules this checks.
// Checks: 1-3 frontmatter shape, description quoting, body size; 4 dx-references topics;
// 5 docs-sync; 6 metadata.version matches package.json (fix: npm run stamp:skills).

import { readdirSync, readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const SKILLS_DIR = join(ROOT, "skills");
const DOCS_FILE = join(ROOT, "docs/reference/skills.md");
const REFERENCES_DIR = join(SKILLS_DIR, "dx-references/references");

const PKG_VERSION = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).version;

let failed = false;

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  failed = true;
}

function parseFrontmatter(text) {
  const lines = text.split("\n");
  if (lines[0].trim() !== "---") return null;
  const end = lines.indexOf("---", 1);
  if (end === -1) return null;
  const fields = {};
  for (const line of lines.slice(1, end)) {
    if (!line.trim()) continue;
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    fields[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
  }
  return { fields, body: lines.slice(end + 1) };
}

function isFullyQuoted(value) {
  return (
    (value.startsWith('"') && value.endsWith('"') && value.length >= 2) ||
    (value.startsWith("'") && value.endsWith("'") && value.length >= 2)
  );
}

const skillNames = readdirSync(SKILLS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name.startsWith("dx-"))
  .map((d) => d.name)
  .sort();

const referenceTopics = new Set(
  readdirSync(REFERENCES_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""))
);

// Checks 1-3 (+6): frontmatter shape, description quoting, body size (advisory), metadata.version.
const bodySizes = [];
for (const name of skillNames) {
  const skillPath = join(SKILLS_DIR, name, "SKILL.md");
  if (!existsSync(skillPath)) {
    fail(`${name}: missing SKILL.md`);
    continue;
  }
  const text = readFileSync(skillPath, "utf8");
  const parsed = parseFrontmatter(text);
  if (!parsed) {
    fail(`${name}/SKILL.md: no valid frontmatter block (must open and close with '---')`);
    continue;
  }
  const { fields, body } = parsed;
  const loc = `${name}/SKILL.md`;

  if (!fields.name) {
    fail(`${loc}: missing required frontmatter key 'name'`);
  } else if (fields.name !== name) {
    fail(`${loc}: frontmatter name '${fields.name}' does not match folder '${name}'`);
  }

  if (!fields.description) {
    fail(`${loc}: missing required frontmatter key 'description'`);
  } else if (!isFullyQuoted(fields.description) && fields.description.includes(": ")) {
    fail(`${loc}: description contains unquoted ': ' — quote the whole value or remove the colon`);
  }

  if ("disable-model-invocation" in fields && "user-invocable" in fields) {
    fail(`${loc}: sets both 'disable-model-invocation' and 'user-invocable' — pick one shape`);
  }

  // Check 6: `metadata:` block with an indented `version:` equal to package.json's version.
  const fmLines = text.split("\n").slice(1, text.split("\n").indexOf("---", 1));
  const metaIdx = fmLines.findIndex((l) => l.trimEnd() === "metadata:");
  const versionLine =
    metaIdx === -1
      ? undefined
      : fmLines.slice(metaIdx + 1).find((l, i, arr) => /^\s+version:/.test(l) && arr.slice(0, i).every((p) => /^\s/.test(p)));
  if (!versionLine) {
    fail(`${loc}: missing metadata.version (expected "${PKG_VERSION}") — run npm run stamp:skills`);
  } else {
    const value = versionLine.split(":")[1].trim().replace(/^["']|["']$/g, "");
    if (value !== PKG_VERSION) {
      fail(`${loc}: metadata.version "${value}" does not match package.json version "${PKG_VERSION}" — run npm run stamp:skills`);
    }
  }

  const bodyText = body.join("\n").trim();
  const lineCount = bodyText ? bodyText.split("\n").length : 0;
  // Rough chars/4 heuristic, not an actual tokenizer — good enough for a relative comparison.
  const estTokens = Math.round(bodyText.length / 4);
  bodySizes.push([name, lineCount, estTokens]);
}

// Check 4: every `dx-references` call site resolves to an existing reference topic.
// Only call sites of the form "dx-references` with [topic ]`<topic>`" are recognized —
// looser phrasing (e.g. "with each topic") isn't mechanically checkable and is skipped.
const callSitePattern = /dx-references`\s*\*{0,2}\s*with\s+(?:topic\s+)?`([a-z][a-z-]*)`/g;
for (const name of skillNames) {
  if (name === "dx-references") continue;
  const skillPath = join(SKILLS_DIR, name, "SKILL.md");
  if (!existsSync(skillPath)) continue;
  const text = readFileSync(skillPath, "utf8");
  for (const match of text.matchAll(callSitePattern)) {
    const topic = match[1];
    if (!referenceTopics.has(topic)) {
      fail(`${name}/SKILL.md: invokes dx-references with topic '${topic}', which has no skills/dx-references/references/${topic}.md`);
    }
  }
}

// Check 5: docs-sync between skills/dx-* and docs/reference/skills.md headings.
const docsText = existsSync(DOCS_FILE) ? readFileSync(DOCS_FILE, "utf8") : "";
const docHeadings = new Set(
  [...docsText.matchAll(/^### `\/?(dx-[a-z-]+)`/gm)].map((m) => m[1])
);

for (const name of skillNames) {
  if (!docHeadings.has(name)) {
    fail(`${name}: no matching heading in docs/reference/skills.md`);
  }
}
for (const heading of docHeadings) {
  if (!skillNames.includes(heading)) {
    fail(`docs/reference/skills.md: heading for '${heading}' has no matching skills/${heading} folder`);
  }
}

// Report body sizes (advisory only — no cap exists yet).
console.log("Body size (lines / est. tokens, chars/4 heuristic), advisory only:");
for (const [name, lines, tokens] of bodySizes.sort((a, b) => b[1] - a[1])) {
  console.log(`  ${lines}\t${tokens}\t${name}`);
}

if (failed) {
  process.exit(1);
} else {
  console.log("OK: all skill lint checks passed.");
}
