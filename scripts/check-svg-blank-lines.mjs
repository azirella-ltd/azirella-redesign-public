#!/usr/bin/env node
// Detects blank lines inside the inline-SVG figure wrappers used by blog posts.
//
// Per CommonMark, a blank line inside a block-level HTML element terminates the
// block, and Astro's parser then re-parses subsequent SVG markup as Markdown
// text. The published page renders the wrapper as an empty white box with the
// SVG <text> content spilled out below as plain prose. See CLAUDE.md's Diagram
// Standards section.
//
// Usage:
//   node scripts/check-svg-blank-lines.mjs                  # scan all .md under src/content
//   node scripts/check-svg-blank-lines.mjs path/to/post.md  # scan specific files (used by pre-commit hook)
//
// Exits 0 on clean, 1 on any finding.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const FIGURE_OPEN = /^<div class="my-\d+\s+rounded-2xl/;
const FIGURE_CLOSE = /^<\/div>\s*$/;

function findMdFiles(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) findMdFiles(full, out);
    else if (entry.endsWith('.md') || entry.endsWith('.mdx')) out.push(full);
  }
  return out;
}

function checkFile(path) {
  const issues = [];
  let inWrapper = false;
  let wrapperStart = 0;
  let hasSvg = false;
  let pendingBlanks = [];
  const lines = readFileSync(path, 'utf8').split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!inWrapper && FIGURE_OPEN.test(line)) {
      inWrapper = true;
      wrapperStart = i + 1;
      hasSvg = false;
      pendingBlanks = [];
      continue;
    }
    if (inWrapper && FIGURE_CLOSE.test(line)) {
      inWrapper = false;
      if (hasSvg) issues.push(...pendingBlanks);
      continue;
    }
    if (inWrapper) {
      if (line.includes('<svg')) hasSvg = true;
      if (line.trim() === '') pendingBlanks.push({ line: i + 1, wrapperStart });
    }
  }
  return issues;
}

const args = process.argv.slice(2);
let filesToCheck;
if (args.length > 0) {
  filesToCheck = args.filter((f) => (f.endsWith('.md') || f.endsWith('.mdx')) && existsSync(f));
} else {
  filesToCheck = findMdFiles('src/content');
}

let bad = 0;
for (const f of filesToCheck) {
  const issues = checkFile(f);
  for (const issue of issues) {
    console.error(`${f}:${issue.line}: blank line inside SVG figure wrapper (opened at line ${issue.wrapperStart})`);
    bad++;
  }
}

if (bad > 0) {
  console.error(
    `\n${bad} blank line(s) inside HTML figure wrappers across ${filesToCheck.length} file(s) scanned.\n` +
      `Per CommonMark, a blank line terminates the block-level HTML element, and Astro re-parses the rest of\n` +
      `the SVG as Markdown text (empty white box on the live page). Remove the blank lines and re-stage.`,
  );
  process.exit(1);
}
console.log(`OK: ${filesToCheck.length} file(s) scanned, no blank lines inside SVG figure wrappers.`);
process.exit(0);
