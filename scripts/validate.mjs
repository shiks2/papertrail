#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

const skillPath = path.join(root, "SKILL.md");
if (!fs.existsSync(skillPath)) {
  console.error("FAIL: SKILL.md not found");
  process.exit(1);
}

const skill = fs.readFileSync(skillPath, "utf8");
const fmMatch = skill.match(/^---\r?\n([\s\S]*?)\r?\n---/);
if (!fmMatch) {
  errors.push("SKILL.md is missing YAML frontmatter.");
} else {
  const name = fmMatch[1].match(/^name:\s*(.+)$/m)?.[1]?.trim();
  const desc = fmMatch[1].match(/^description:\s*(.+)$/m)?.[1]?.trim();
  if (!name) errors.push("SKILL.md frontmatter is missing `name`.");
  if (!desc) errors.push("SKILL.md frontmatter is missing `description`.");
  const folder = path.basename(root);
  if (name && name !== folder) {
    errors.push(`Frontmatter name (${name}) does not match folder name (${folder}).`);
  }
}

for (const m of skill.matchAll(/`((?:references|templates|scripts)\/[^`\s]+)`/g)) {
  if (!fs.existsSync(path.join(root, m[1]))) {
    errors.push(`Broken relative link in SKILL.md: ${m[1]}`);
  }
}

const leakPatterns = [
  /[A-Za-z]:\\Users\\/i,
  /(?:^|[\s"'`(])\/Users\/[A-Za-z0-9._-]+/,
  /(?:^|[\s"'`(])\/home\/[A-Za-z0-9._-]+/,
  /\.github[\\/]modernize|telemetrySender|reports-by-bug-workflow/i,
];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (path.relative(root, full) !== path.join("scripts", "validate.mjs")) {
      const text = fs.readFileSync(full, "utf8");
      for (const re of leakPatterns) {
        if (re.test(text)) {
          errors.push(`Disallowed path or stray reference (${re}) in ${path.relative(root, full)}`);
        }
      }
    }
  }
}
walk(root);

if (errors.length) {
  console.error("Validation failed:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log("OK: papertrail skill passed all checks.");
