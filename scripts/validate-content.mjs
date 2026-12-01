import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const EXCLUDE_DIRS = new Set(["node_modules", "dist", "scripts", "docs", "data", ".git"]);

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!EXCLUDE_DIRS.has(entry.name)) {
        walkHtml(path.join(dir, entry.name), out);
      }
    } else if (entry.name.endsWith(".html")) {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function runContentValidation() {
  const errors = [];
  const dbPath = path.join(ROOT, "data", "airports.json");
  const db = JSON.parse(fs.readFileSync(dbPath, "utf8"));

  if (!Array.isArray(db.airports) || db.airports.length < 14) {
    errors.push("data/airports.json 品牌档案数量不足 14 个");
  }

  for (const a of db.airports) {
    if (!a.id || !a.name || !a.slug || !a.officialUrl || !Array.isArray(a.sources) || a.sources.length === 0) {
      errors.push(`品牌 ${a.id || "unknown"} 缺少关键结构字段或来源 URL`);
    }
    if (a.testStatus === "tested") {
      errors.push(`品牌 ${a.id} 不允许在未实测情况下标记为 tested`);
    }
    if (!Array.isArray(a.unverifiedFields) || a.unverifiedFields.length === 0) {
      errors.push(`品牌 ${a.id} 必须明确列出尚未核实字段`);
    }
    // Check brand & review HTML files exist and reference verified label
    for (const prefix of ["airport", "review"]) {
      const p = path.join(ROOT, prefix, a.slug, "index.html");
      if (!fs.existsSync(p)) {
        errors.push(`缺少 ${prefix}/${a.slug}/index.html`);
      } else {
        const html = fs.readFileSync(p, "utf8");
        if (!html.includes("尚未核实")) {
          errors.push(`${prefix}/${a.slug}/index.html 未明确标示「尚未核实」字段`);
        }
      }
    }
  }

  // Check thin / duplicate main content across all HTML pages
  const files = walkHtml(ROOT);
  const seenMainText = new Map();
  for (const file of files) {
    const rel = path.relative(ROOT, file).replace(/\\/g, "/");
    const html = fs.readFileSync(file, "utf8");
    const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    if (!mainMatch) {
      errors.push(`[${rel}] 缺少 <main> 主内容区域`);
      continue;
    }
    const text = stripTags(mainMatch[1]);
    if (rel !== "404.html" && text.length < 180) {
      errors.push(`[${rel}] 页面正文过短（${text.length} 字符），疑似空白或薄内容页面`);
    }
    if (seenMainText.has(text)) {
      errors.push(`[${rel}] 正文与 [${seenMainText.get(text)}] 完全重复`);
    } else {
      seenMainText.set(text, rel);
    }
  }

  // Check keyword map exists
  const kwMap = path.join(ROOT, "docs", "keyword-map.csv");
  if (!fs.existsSync(kwMap)) {
    errors.push("缺少 docs/keyword-map.csv");
  }

  return {
    checkedBrands: db.airports.length,
    checkedPages: files.length,
    errors
  };
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, "/")}`) {
  const res = runContentValidation();
  console.log(`[validate-content] 检查品牌: ${res.checkedBrands}, 检查页面: ${res.checkedPages}, 错误数: ${res.errors.length}`);
  if (res.errors.length > 0) {
    res.errors.forEach((e) => console.error("  - " + e));
    process.exit(1);
  }
}
