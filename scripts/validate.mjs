// Validates site/data/u*.js against the content schema.
// Usage: node scripts/validate.mjs [u1 u2 ...]  (default: every file in site/data)
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const requested = process.argv.slice(2);
const defaults = readdirSync(join(root, "site", "data")).filter((f) => f.endsWith(".js")).map((f) => f.slice(0, -3)).sort();
const files = (requested.length ? requested : defaults).map((u) =>
  join(root, "site", "data", `${u}.js`)
);

const errors = [];
const warn = [];
const ids = new Set();
let topicCount = 0;

const isStr = (v) => typeof v === "string" && v.trim().length > 0;

function checkMath(raw, where) {
  if (typeof raw !== "string") return;
  // KaTeX auto-render skips <code>/<pre>, so regex backslashes there are not math delimiters.
  const text = raw.replace(/<code>[\s\S]*?<\/code>/g, "");
  const opens = (text.match(/\\\(/g) || []).length;
  const closes = (text.match(/\\\)/g) || []).length;
  if (opens !== closes) errors.push(`${where}: unbalanced \\( \\) delimiters`);
  const dOpen = (text.match(/\\\[/g) || []).length;
  const dClose = (text.match(/\\\]/g) || []).length;
  if (dOpen !== dClose) errors.push(`${where}: unbalanced \\[ \\] delimiters`);
  if (/\t|\x08|\x0c/.test(text)) errors.push(`${where}: control char found (probably a single backslash before t/b/f, use \\\\)`);
}

function walkStrings(obj, where) {
  if (typeof obj === "string") return checkMath(obj, where);
  if (Array.isArray(obj)) return obj.forEach((v, i) => walkStrings(v, `${where}[${i}]`));
  if (obj && typeof obj === "object") for (const [k, v] of Object.entries(obj)) walkStrings(v, `${where}.${k}`);
}

for (const file of files) {
  if (!existsSync(file)) {
    errors.push(`missing file ${file}`);
    continue;
  }
  const sandbox = { window: {} };
  try {
    vm.runInNewContext(readFileSync(file, "utf8"), sandbox, { filename: file });
  } catch (e) {
    errors.push(`${file}: does not evaluate: ${e.message}`);
    continue;
  }
  const units = sandbox.window.COURSE_UNITS || [];
  if (units.length !== 1) errors.push(`${file}: expected exactly one unit pushed to window.COURSE_UNITS, got ${units.length}`);
  for (const unit of units) {
    const u = unit.id;
    for (const k of ["id", "title", "source"]) if (!isStr(unit[k])) errors.push(`${u}: unit.${k} missing`);
    if (typeof unit.number !== "number") errors.push(`${u}: unit.number must be a number`);
    if (!Array.isArray(unit.sections) || !unit.sections.length) errors.push(`${u}: sections missing`);
    for (const s of unit.sections || []) {
      for (const k of ["id", "number", "title"]) if (!isStr(s[k])) errors.push(`${u}/${s.id}: section.${k} missing`);
      if (ids.has(s.id)) errors.push(`duplicate id ${s.id}`);
      ids.add(s.id);
      for (const t of s.topics || []) {
        topicCount++;
        const w = `${u}/${t.id}`;
        if (ids.has(t.id)) errors.push(`duplicate id ${t.id}`);
        ids.add(t.id);
        for (const k of ["id", "code", "title", "summary"]) if (!isStr(t[k])) errors.push(`${w}: ${k} missing`);
        if (!Array.isArray(t.keyPoints) || t.keyPoints.length < 2) errors.push(`${w}: keyPoints needs >= 2 items`);
        for (const kp of t.keyPoints || []) if (!isStr(kp.term) || !isStr(kp.text)) errors.push(`${w}: keyPoint needs term and text`);
        if (t.formulas) for (const f of t.formulas) if (!isStr(f.label) || !isStr(f.tex)) errors.push(`${w}: formula needs label and tex`);
        if (t.table) {
          const { title, headers, rows } = t.table;
          if (!isStr(title) || !Array.isArray(headers) || !Array.isArray(rows)) errors.push(`${w}: table needs title, headers, rows`);
          else for (const r of rows) if (r.length !== headers.length) errors.push(`${w}: table row length ${r.length} != headers ${headers.length}`);
        }
        if (t.example) {
          if (!isStr(t.example.title) || !Array.isArray(t.example.steps) || !t.example.steps.length)
            errors.push(`${w}: example needs title and steps`);
        } else warn.push(`${w}: no worked example`);
        if (!isStr(t.examTip)) warn.push(`${w}: no examTip`);
        if (!Array.isArray(t.sources) || !t.sources.length) errors.push(`${w}: sources missing`);
        if (!Array.isArray(t.quiz) || t.quiz.length < 2) errors.push(`${w}: quiz needs >= 2 questions`);
        for (const [i, q] of (t.quiz || []).entries()) {
          if (!isStr(q.q) || !Array.isArray(q.options) || q.options.length < 3 || !isStr(q.explain))
            errors.push(`${w}: quiz[${i}] needs q, >=3 options, explain`);
          if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= (q.options || []).length)
            errors.push(`${w}: quiz[${i}].answer out of range`);
        }
        walkStrings(t, w);
      }
      if (!Array.isArray(s.topics) || !s.topics.length) errors.push(`${u}/${s.id}: topics missing`);
    }
  }
}

console.log(`topics: ${topicCount}`);
if (warn.length) console.log(`warnings (${warn.length}):\n  ` + warn.join("\n  "));
if (errors.length) {
  console.error(`ERRORS (${errors.length}):\n  ` + errors.join("\n  "));
  process.exit(1);
}
console.log("OK");
