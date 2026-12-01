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

function relPath(abs) {
  return path.relative(ROOT, abs).replace(/\\/g, "/");
}

export function runLinkCheck() {
  const files = walkHtml(ROOT);
  const errors = [];
  const incomingCount = new Map();
  for (const f of files) {
    incomingCount.set(relPath(f), 0);
  }

  let checkedLinks = 0;

  for (const file of files) {
    const rel = relPath(file);
    const dir = path.dirname(file);
    const html = fs.readFileSync(file, "utf8");

    // Check href and src attributes (exclude canonical / og / external)
    const attrMatches = [...html.matchAll(/<(?:a|link|script|img)\b[^>]*?\s(?:href|src)="([^"]+)"[^>]*>/gi)];
    for (const m of attrMatches) {
      const fullTag = m[0];
      const target = m[1].trim();
      if (/rel="canonical"/i.test(fullTag)) continue;
      if (
        target.startsWith("#") ||
        target.startsWith("http://") ||
        target.startsWith("https://") ||
        target.startsWith("mailto:") ||
        target.startsWith("javascript:")
      ) {
        continue;
      }

      checkedLinks++;

      // Enforce strict relative paths (never start with '/')
      if (target.startsWith("/")) {
        errors.push(`[${rel}] 严禁使用根绝对路径: ${target}`);
        continue;
      }

      const cleanTarget = target.split("#")[0].split("?")[0];
      const resolved = path.resolve(dir, cleanTarget);
      if (!fs.existsSync(resolved)) {
        errors.push(`[${rel}] 失效相对路径: ${target}`);
        continue;
      }

      const targetRel = relPath(resolved);
      if (incomingCount.has(targetRel) && targetRel !== rel) {
        incomingCount.set(targetRel, incomingCount.get(targetRel) + 1);
      }
    }
  }

  // Check orphan pages (exclude 404.html)
  for (const [page, count] of incomingCount.entries()) {
    if (page !== "404.html" && count === 0) {
      errors.push(`[${page}] 孤岛页面：没有任何站内页面链接至此页`);
    }
  }

  return {
    checkedPages: files.length,
    checkedLinks,
    errors
  };
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, "/")}`) {
  const res = runLinkCheck();
  console.log(`[check-links] 检查页面: ${res.checkedPages}, 检查站内引用: ${res.checkedLinks}, 错误数: ${res.errors.length}`);
  if (res.errors.length > 0) {
    res.errors.forEach((e) => console.error("  - " + e));
    process.exit(1);
  }
}
