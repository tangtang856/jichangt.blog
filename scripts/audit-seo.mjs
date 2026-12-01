import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DOMAIN = "https://jichangt.blog";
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

function expectedCanonical(rel) {
  if (rel === "index.html") return `${DOMAIN}/`;
  if (rel === "404.html") return `${DOMAIN}/404.html`;
  if (rel.endsWith("/index.html")) return `${DOMAIN}/${rel.slice(0, -"index.html".length)}`;
  return `${DOMAIN}/${rel}`;
}

export function runSeoAudit() {
  const files = walkHtml(ROOT);
  const errors = [];
  const titles = new Map();
  const canonicals = new Set();

  for (const file of files) {
    const rel = relPath(file);
    const html = fs.readFileSync(file, "utf8");

    // 1. Unreplaced variables
    if (/\{\{[^}]+\}\}/.test(html)) {
      errors.push(`[${rel}] 发现未替换模板变量 {{...}}`);
    }

    // 2. Title check
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    if (!titleMatch || !titleMatch[1].trim()) {
      errors.push(`[${rel}] 缺失 <title>`);
    } else {
      const t = titleMatch[1].trim();
      if (titles.has(t)) {
        errors.push(`[${rel}] Title 与 [${titles.get(t)}] 重复: ${t}`);
      } else {
        titles.set(t, rel);
      }
    }

    // 3. Meta Description check
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    if (!descMatch || descMatch[1].trim().length < 20) {
      errors.push(`[${rel}] 缺失或过短的 Meta Description`);
    }

    // 4. Single H1 check
    const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || [];
    if (h1Matches.length !== 1) {
      errors.push(`[${rel}] H1 数量异常（应为 1 个，实际 ${h1Matches.length} 个）`);
    }

    // 5. Canonical check
    const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
    const expected = expectedCanonical(rel);
    if (!canonMatch || canonMatch[1] !== expected) {
      errors.push(`[${rel}] Canonical 错误：期望 ${expected}，实际 ${canonMatch?.[1] || "缺失"}`);
    } else if (/localhost|127\.0\.0\.1/.test(canonMatch[1])) {
      errors.push(`[${rel}] Canonical 包含本地测试域名`);
    } else if (rel !== "404.html") {
      canonicals.add(canonMatch[1]);
    }

    // 6. Robots check
    const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
    if (!robotsMatch) {
      errors.push(`[${rel}] 缺失 robots meta`);
    } else if (rel === "404.html" && !robotsMatch[1].includes("noindex")) {
      errors.push(`[${rel}] 404 页面必须包含 noindex`);
    } else if (rel !== "404.html" && robotsMatch[1].includes("noindex")) {
      errors.push(`[${rel}] 正式公开页面误设置 noindex`);
    }

    // 7. JSON-LD Schema validation
    const schemaMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    for (const m of schemaMatches) {
      try {
        const parsed = JSON.parse(m[1]);
        if (!parsed["@context"] || !parsed["@type"]) {
          errors.push(`[${rel}] JSON-LD 缺少 @context 或 @type`);
        }
      } catch (e) {
        errors.push(`[${rel}] JSON-LD 解析失败: ${e.message}`);
      }
    }
  }

  // 8. Sitemap & robots.txt validation
  const sitemapPath = path.join(ROOT, "sitemap.xml");
  const sitemapIndexPath = path.join(ROOT, "sitemap-index.xml");
  const robotsPath = path.join(ROOT, "robots.txt");

  if (!fs.existsSync(sitemapPath) || !fs.existsSync(sitemapIndexPath)) {
    errors.push("缺少 sitemap.xml 或 sitemap-index.xml");
  } else {
    const sm = fs.readFileSync(sitemapPath, "utf8");
    const locs = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    const locSet = new Set(locs);
    if (locs.length !== locSet.size) {
      errors.push("sitemap.xml 包含重复 URL");
    }
    if (locs.some((u) => u.includes("404.html") || u.includes("localhost"))) {
      errors.push("sitemap.xml 包含 404 或 localhost URL");
    }
    for (const c of canonicals) {
      if (!locSet.has(c)) {
        errors.push(`正式页面未收录于 sitemap.xml: ${c}`);
      }
    }
    const smIdx = fs.readFileSync(sitemapIndexPath, "utf8");
    if (!smIdx.includes(`${DOMAIN}/sitemap.xml`)) {
      errors.push("sitemap-index.xml 未指向正式 sitemap.xml");
    }
  }

  if (!fs.existsSync(robotsPath)) {
    errors.push("缺少 robots.txt");
  } else {
    const rb = fs.readFileSync(robotsPath, "utf8");
    if (!rb.includes(`Sitemap: ${DOMAIN}/sitemap-index.xml`)) {
      errors.push("robots.txt 未正确声明 Sitemap");
    }
    if (/Disallow:\s*\/(css|js)\b/i.test(rb)) {
      errors.push("robots.txt 误屏蔽静态资源目录");
    }
  }

  return {
    checkedPages: files.length,
    errors
  };
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, "/")}`) {
  const res = runSeoAudit();
  console.log(`[audit-seo] 检查页面数: ${res.checkedPages}, 错误数: ${res.errors.length}`);
  if (res.errors.length > 0) {
    res.errors.forEach((e) => console.error("  - " + e));
    process.exit(1);
  }
}
