#!/usr/bin/env node
/**
 * Zero-dependency integrity and compliance validator for opvia/open-qmsr-csa-templates.
 * Runs cleanly on Node.js >= 18 and Bun.
 *
 * Verifies:
 * 1. All 5 required templates, README.md, LICENSE (CC0-1.0), and CITATION.cff exist and are substantive.
 * 2. Required regulatory clauses, sections, and verified statistics are present in each document.
 * 3. Zero em dashes (U+2014) across all repository text files.
 * 4. Zero placeholder stub tokens (TODO, TBD, Lorem ipsum) or disallowed terms.
 * 5. Zero broken relative internal links or anchor references.
 * 6. Structural markdown table integrity (consistent column counts and valid separator rows).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const errors = [];
const warnings = [];

function fail(message) {
  errors.push(message);
}

function warn(message) {
  warnings.push(message);
}

function readUtf8(relPath) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    fail(`Missing required file: ${relPath}`);
    return null;
  }
  return fs.readFileSync(fullPath, "utf8");
}

function slugifyHeading(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[`*_~]/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function collectHeadingSlugs(markdown) {
  const slugs = new Set();
  const counts = new Map();
  let inCodeBlock = false;
  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;
    const match = /^(#{1,6})\s+(.+)$/.exec(line);
    if (!match) continue;
    const base = slugifyHeading(match[2]);
    const prev = counts.get(base) || 0;
    counts.set(base, prev + 1);
    slugs.add(prev === 0 ? base : `${base}-${prev}`);
  }
  return slugs;
}

function splitMarkdownTableRow(line) {
  const trimmed = line.trim();
  const inner = trimmed.replace(/^\|/, "").replace(/\|$/, "");
  const cells = [];
  let current = "";
  let escaped = false;
  for (let i = 0; i < inner.length; i += 1) {
    const ch = inner[i];
    if (escaped) {
      current += ch;
      escaped = false;
      continue;
    }
    if (ch === "\\") {
      escaped = true;
      current += ch;
      continue;
    }
    if (ch === "|") {
      cells.push(current.trim());
      current = "";
      continue;
    }
    current += ch;
  }
  cells.push(current.trim());
  return cells;
}

function validateMarkdownTables(relPath, content) {
  const lines = content.split(/\r?\n/);
  let inCodeBlock = false;
  let tableCount = 0;

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      inCodeBlock = !inCodeBlock;
      i += 1;
      continue;
    }
    if (inCodeBlock) {
      i += 1;
      continue;
    }

    if (/^\s*\|.+\|\s*$/.test(line)) {
      const startLine = i + 1;
      const tableLines = [];
      while (i < lines.length && /^\s*\|.+\|\s*$/.test(lines[i])) {
        tableLines.push({ num: i + 1, text: lines[i] });
        i += 1;
      }
      tableCount += 1;

      if (tableLines.length < 2) {
        fail(`${relPath}:${startLine}: Markdown table has fewer than 2 rows.`);
        continue;
      }

      const headerCols = splitMarkdownTableRow(tableLines[0].text).length;
      const sepCells = splitMarkdownTableRow(tableLines[1].text);
      if (sepCells.length !== headerCols) {
        fail(
          `${relPath}:${tableLines[1].num}: Table separator has ${sepCells.length} columns; expected ${headerCols}.`,
        );
      }
      for (const cell of sepCells) {
        if (!/^:?-{3,}:?$/.test(cell)) {
          fail(
            `${relPath}:${tableLines[1].num}: Invalid markdown table separator cell "${cell}".`,
          );
        }
      }

      for (let r = 2; r < tableLines.length; r += 1) {
        const rowCols = splitMarkdownTableRow(tableLines[r].text).length;
        if (rowCols !== headerCols) {
          fail(
            `${relPath}:${tableLines[r].num}: Table row has ${rowCols} columns; expected ${headerCols}.`,
          );
        }
      }
      continue;
    }

    i += 1;
  }

  return tableCount;
}

function validateInternalLinks(relPath, content, headingCache) {
  const lines = content.split(/\r?\n/);
  let inCodeBlock = false;
  const linkRegex = /(?<!!)\[[^\]]+\]\(([^)]+)\)/g;

  for (let idx = 0; idx < lines.length; idx += 1) {
    const line = lines[idx];
    if (/^\s*```/.test(line)) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    for (const match of line.matchAll(linkRegex)) {
      const rawTarget = match[1].trim().split(/\s+/)[0];
      if (
        rawTarget.startsWith("http://") ||
        rawTarget.startsWith("https://") ||
        rawTarget.startsWith("mailto:")
      ) {
        continue;
      }

      const [targetFile, targetAnchor] = rawTarget.split("#");
      const resolvedPath = targetFile
        ? path.resolve(path.dirname(path.join(ROOT, relPath)), targetFile)
        : path.join(ROOT, relPath);

      if (!fs.existsSync(resolvedPath)) {
        fail(
          `${relPath}:${idx + 1}: Broken internal link "${rawTarget}" (missing ${path.relative(ROOT, resolvedPath)}).`,
        );
        continue;
      }

      if (targetAnchor && resolvedPath.endsWith(".md")) {
        const relTarget = path.relative(ROOT, resolvedPath);
        if (!headingCache.has(relTarget)) {
          headingCache.set(
            relTarget,
            collectHeadingSlugs(fs.readFileSync(resolvedPath, "utf8")),
          );
        }
        if (!headingCache.get(relTarget).has(targetAnchor.toLowerCase())) {
          fail(
            `${relPath}:${idx + 1}: Broken anchor "#${targetAnchor}" in link "${rawTarget}".`,
          );
        }
      }
    }
  }
}

const REQUIRED_FILES = [
  {
    path: "README.md",
    minBytes: 3500,
    minTables: 1,
    requiredPatterns: [
      { label: "CC0-1.0 license reference", regex: /CC0-1\.0/ },
      { label: "State of GxP 2026 link", regex: /https:\/\/seal\.run\/reports\/state-of-gxp-2026/ },
      { label: "FY26 Clause 7.1 count (132)", regex: /\b132\b/ },
      { label: "FY26 Clause 8.5.2 count (113)", regex: /\b113\b/ },
      { label: "FY26 Clause 8.2.2 count (106)", regex: /\b106\b/ },
      { label: "FY26 Internal Audits 8.2.4 count (36)", regex: /8\.2\.4[\s\S]{0,30}\b36\b/ },
      { label: "FY26 Management Review count (32)", regex: /5\.6\.1[\s\S]{0,40}\b32\b/ },
      { label: "471 CRLs and 74.1% operational", regex: /471[\s\S]{0,120}74\.1%/ },
      { label: "89 EU/UK NCRs and +74%", regex: /89[\s\S]{0,120}\+74%/ },
      { label: "opvia/ai-native-gxp-benchmark link", regex: /https:\/\/github\.com\/opvia\/ai-native-gxp-benchmark/ },
      { label: "opvia/fda-gxp-datasets link", regex: /https:\/\/github\.com\/opvia\/fda-gxp-datasets/ },
      { label: "opvia/seal-gxp-mcp link", regex: /https:\/\/github\.com\/opvia\/seal-gxp-mcp/ },
      { label: "seal.run/validation link", regex: /https:\/\/seal\.run\/validation/ },
      { label: "seal.run/partners link", regex: /https:\/\/seal\.run\/partners/ },
    ],
  },
  {
    path: "templates/01-fda-qmsr-iso13485-gap-assessment.md",
    minBytes: 12000,
    minTables: 8,
    requiredPatterns: [
      { label: "21 CFR Part 820 / QMSR", regex: /21 CFR Part 820/i },
      { label: "ISO 13485:2016", regex: /ISO 13485:2016/ },
      { label: "ISO 14971 risk management", regex: /ISO 14971/ },
      { label: "Internal Audits 8.2.4", regex: /8\.2\.4/ },
      { label: "Management Review 5.6.1 / 5.6.2", regex: /5\.6\.1[\s\S]*5\.6\.2/ },
      { label: "Supplier Controls 7.4.1", regex: /7\.4\.1/ },
      { label: "Process Validation 7.5.6", regex: /7\.5\.6/ },
      { label: "CAPA 8.5.2", regex: /8\.5\.2/ },
      { label: "eDHR / Traceability 7.5.9", regex: /7\.5\.9/ },
      { label: "21 CFR 820.180(c) removal", regex: /820\.180\(c\)/ },
      { label: "21 CFR 820.35 records overlay", regex: /820\.35/ },
      { label: "Sign-off section", regex: /Sign-Off/i },
    ],
  },
  {
    path: "templates/02-fda-csa-urs-and-risk-matrix.md",
    minBytes: 12000,
    minTables: 7,
    requiredPatterns: [
      { label: "FDA CSA guidance reference", regex: /Computer Software Assurance/i },
      { label: "GAMP 5 2nd Edition", regex: /GAMP 5 \(2nd Ed/i },
      { label: "Direct vs Supporting Intended Use", regex: /Direct[\s\S]*Supporting/i },
      { label: "GAMP Category 1/3/4/5 table", regex: /Category 1[\s\S]*Category 3[\s\S]*Category 4[\s\S]*Category 5/ },
      { label: "Scripted vs Unscripted / Ad-Hoc testing", regex: /Scripted[\s\S]*Unscripted[\s\S]*Ad-Hoc/i },
      { label: "Exploratory / Error-Guessing", regex: /Exploratory[\s\S]*Error-Guessing|Error-Guessing[\s\S]*Exploratory/i },
      { label: "URS-001 through URS-012", regex: /URS-001[\s\S]*URS-012/ },
      { label: "21 CFR 211.68", regex: /21 CFR 211\.68/ },
      { label: "ISO 13485 4.1.6", regex: /4\.1\.6/ },
      { label: "Sign-off section", regex: /Sign-Off/i },
    ],
  },
  {
    path: "templates/03-21-cfr-part-11-and-eu-annex-11-assessment.md",
    minBytes: 12000,
    minTables: 5,
    requiredPatterns: [
      ...[
        "11.10(a)",
        "11.10(b)",
        "11.10(c)",
        "11.10(d)",
        "11.10(e)",
        "11.10(f)",
        "11.10(g)",
        "11.10(h)",
        "11.10(i)",
        "11.10(j)",
        "11.10(k)",
        "11.30",
        "11.50",
        "11.70",
        "11.100",
        "11.200",
        "11.300",
      ].map((clause) => ({
        label: `21 CFR Part 11 clause ${clause}`,
        regex: new RegExp(clause.replace(/[().]/g, "\\$&")),
      })),
      ...Array.from({ length: 17 }, (_, i) => i + 1).map((sec) => ({
        label: `EU GMP Annex 11 §${sec}`,
        regex: new RegExp(`§${sec}\\b`),
      })),
      { label: "ALCOA+ section", regex: /ALCOA\+/ },
      { label: "Sign-off section", regex: /Sign-Off/i },
    ],
  },
  {
    path: "templates/04-eu-gmp-annex-22-ai-governance-model-card.md",
    minBytes: 10000,
    minTables: 8,
    requiredPatterns: [
      { label: "Draft EU GMP Annex 22", regex: /Annex 22/ },
      { label: "FDA 7-Step AI Credibility", regex: /7-Step/i },
      { label: "Context of Use", regex: /Context of Use/i },
      { label: "Static vs Dynamic model classification", regex: /Static[\s\S]*Dynamic/i },
      { label: "Independent Test Dataset separation", regex: /Independent Test Dataset/i },
      { label: "Human-in-the-Loop QA/QP disposition", regex: /Human-in-the-Loop/i },
      { label: "Input-Drift monitoring log", regex: /Input-Drift/i },
      { label: "Immutable AI invocation audit log", regex: /invocation_id/ },
      { label: "Sign-off section", regex: /Sign-Off/i },
    ],
  },
  {
    path: "templates/05-gxp-vendor-live-demo-scorecard.md",
    minBytes: 10000,
    minTables: 6,
    requiredPatterns: [
      { label: "opvia/ai-native-gxp-benchmark reference", regex: /opvia\/ai-native-gxp-benchmark/ },
      { label: "Verified Seal comparison guide URL", regex: /https:\/\/seal\.run\/compare\/best\/ai-native-gxp-platform/ },
      ...["T1", "T2", "T3", "T4", "T5", "T6", "T7"].map((t) => ({
        label: `Benchmark test ${t}`,
        regex: new RegExp(`\\b${t}\\b`),
      })),
      { label: "5 Hard Gates", regex: /5\s*\/\s*5/ },
      { label: "21 CFR 211.192", regex: /211\.192/ },
      { label: "5-Day Pilot Protocol", regex: /5-Day/i },
      { label: "Sign-off section", regex: /Sign-Off/i },
    ],
  },
];

const FORBIDDEN_PATTERNS = [
  { label: "Em dash (U+2014)", regex: /\u2014/ },
  { label: "Disallowed entity name (MiAlgae)", regex: /\bmialgae\b/i },
  { label: "Placeholder stub (Lorem ipsum)", regex: /lorem ipsum/i },
  { label: "Placeholder stub (TODO / TBD)", regex: /\b(TODO|TBD)\b/ },
  { label: "Known 404 benchmark URL", regex: /seal\.run\/tools\/ai-native-gxp-benchmark/ },
  { label: "ARR / cARR metric mention", regex: /\b(cARR|ARR)\b/ },
];

const headingCache = new Map();
let totalTables = 0;

for (const spec of REQUIRED_FILES) {
  const content = readUtf8(spec.path);
  if (content === null) continue;

  const bytes = Buffer.byteLength(content, "utf8");
  if (bytes < spec.minBytes) {
    fail(`${spec.path}: File size ${bytes} bytes is below minimum ${spec.minBytes} bytes.`);
  }

  for (const req of spec.requiredPatterns) {
    if (!req.regex.test(content)) {
      fail(`${spec.path}: Missing required section/reference: ${req.label}.`);
    }
  }

  const tables = validateMarkdownTables(spec.path, content);
  totalTables += tables;
  if (tables < spec.minTables) {
    fail(`${spec.path}: Found ${tables} markdown tables; expected at least ${spec.minTables}.`);
  }

  validateInternalLinks(spec.path, content, headingCache);
}

// Validate LICENSE and CITATION.cff
const licenseText = readUtf8("LICENSE");
if (licenseText && !/CC0 1\.0 Universal/.test(licenseText)) {
  fail("LICENSE: Does not contain CC0 1.0 Universal legal text.");
}

const citationText = readUtf8("CITATION.cff");
if (citationText) {
  for (const token of [
    "cff-version: 1.2.0",
    "license: CC0-1.0",
    "https://github.com/opvia/open-qmsr-csa-templates",
    "https://seal.run/reports/state-of-gxp-2026",
  ]) {
    if (!citationText.includes(token)) {
      fail(`CITATION.cff: Missing required field "${token}".`);
    }
  }
}

// Scan all repo text files for forbidden patterns
function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (/\.(md|yml|yaml|cff|mjs|json)$/.test(entry.name) || entry.name === "LICENSE") {
      results.push(path.relative(ROOT, full));
    }
  }
  return results;
}

const allFiles = walkFiles(ROOT);
for (const relPath of allFiles) {
  if (relPath === "scripts/validate-templates.mjs") continue;
  const content = fs.readFileSync(path.join(ROOT, relPath), "utf8");
  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.regex.test(content)) {
      fail(`${relPath}: Forbidden pattern detected (${rule.label}).`);
    }
  }
}

// Also verify this validator script itself contains zero em dashes
const selfText = fs.readFileSync(__filename, "utf8");
if (selfText.includes("\u2014")) {
  fail("scripts/validate-templates.mjs: Contains literal em dash.");
}

if (warnings.length > 0) {
  for (const w of warnings) {
    console.warn(`WARN: ${w}`);
  }
}

if (errors.length > 0) {
  console.error(`Validation FAILED with ${errors.length} error(s):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `PASS: Validated ${REQUIRED_FILES.length} markdown documents (${totalTables} structured tables), LICENSE (CC0-1.0), CITATION.cff, and ${allFiles.length} total text files. Zero em dashes, zero broken links, all regulatory clause checks green.`,
);
