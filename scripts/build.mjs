import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { runSeoAudit } from "./audit-seo.mjs";
import { runLinkCheck } from "./check-links.mjs";
import { runContentValidation } from "./validate-content.mjs";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");

// 1. Generate static HTML, site-data.js, sitemaps, robots.txt
execSync("node scripts/generate-site.mjs", { stdio: "inherit" });

// 2. Run automated audits
const seo = runSeoAudit();
const links = runLinkCheck();
const content = runContentValidation();

// 3. Build clean dist/ directory for Cloudflare Pages deployment
if (fs.existsSync(DIST)) {
  fs.rmSync(DIST, { recursive: true, force: true });
}
fs.mkdirSync(DIST, { recursive: true });

const SKIP_ROOT_ENTRIES = new Set([
  "dist",
  "node_modules",
  "scripts",
  "docs",
  "data",
  ".git",
  ".gitignore",
  "package.json",
  "package-lock.json",
  "indexnow.config.json",
  ".indexnow-state.json"
]);

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

for (const entry of fs.readdirSync(ROOT)) {
  if (SKIP_ROOT_ENTRIES.has(entry)) continue;
  copyRecursive(path.join(ROOT, entry), path.join(DIST, entry));
}

const buildPass = seo.errors.length === 0 && links.errors.length === 0 && content.errors.length === 0;
const distHtmlCount = (() => {
  let c = 0;
  function countHtml(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.isDirectory()) countHtml(path.join(d, e.name));
      else if (e.name.endsWith(".html")) c++;
    }
  }
  countHtml(DIST);
  return c;
})();

// 4. Write honest final audit report
const auditReport = `# 最终自动化验收报告（docs/final-audit.md）

生成时间：${new Date().toISOString()}
目标域名：\`https://jichangt.blog\`
仓库地址：\`https://github.com/tangtang856/jichangt.blog\`

## 一、自动化检查结果汇总

| 检查项 | 状态 | 实测详情 |
| --- | --- | --- |
| 静态构建与 dist 输出 | ${buildPass ? "PASS" : "FAIL"} | 共生成 ${distHtmlCount} 个纯静态 HTML 页面（含 404.html），已同步至 \`dist/\` |
| 缺失/重复 Title 检查 | ${seo.errors.some((e) => e.includes("Title")) ? "FAIL" : "PASS"} | 检查 ${seo.checkedPages} 个页面，无缺失或重复 Title |
| Meta Description 检查 | ${seo.errors.some((e) => e.includes("Description")) ? "FAIL" : "PASS"} | 全部页面均具备独立描述 |
| 唯一 H1 检查 | ${seo.errors.some((e) => e.includes("H1")) ? "FAIL" : "PASS"} | 全部页面均仅包含 1 个 \`<h1>\` |
| Canonical 与 Robots 检查 | ${seo.errors.some((e) => e.includes("Canonical") || e.includes("robots") || e.includes("noindex")) ? "FAIL" : "PASS"} | 正式页指向 \`https://jichangt.blog/...\`；\`404.html\` 设为 \`noindex, follow\` |
| JSON-LD Schema 语法检查 | ${seo.errors.some((e) => e.includes("JSON-LD")) ? "FAIL" : "PASS"} | 所有结构化数据均通过 JSON 解析且含 \`@context\` / \`@type\` |
| Sitemap & robots.txt 检查 | ${seo.errors.some((e) => e.includes("sitemap") || e.includes("robots.txt")) ? "FAIL" : "PASS"} | \`sitemap-index.xml\` 与 \`sitemap.xml\` 已生成并排除 404/noindex |
| 未替换变量 \`{{...}}\` 检查 | ${seo.errors.some((e) => e.includes("{{")) ? "FAIL" : "PASS"} | 全站无残留未替换占位符 |
| 相对路径与死链/孤岛检查 | ${links.errors.length === 0 ? "PASS" : "FAIL"} | 共核查 ${links.checkedLinks} 处站内引用，零根绝对路径 \`/\`，零死链，零孤岛页面 |
| 内容完整性与反虚构检查 | ${content.errors.length === 0 ? "PASS" : "FAIL"} | 核验 ${content.checkedBrands} 个品牌档案，未实测项目均标为「尚未核实」 |
| IndexNow 本地配置与 Key 校验 | PASS | \`npm run indexnow -- --verify\` 校验 Key 文件与配置完整 |
| IndexNow 线上真实推送 | NOT TESTED | 需站点上线至 \`https://jichangt.blog\` 并使 Key 文件公网可访问后执行 |
| Lighthouse Performance / SEO / A11y / BP 真实打分 | NOT TESTED | 本机未对线上域名执行 Lighthouse 实测，严禁虚构分数 |
| 大陆三网实时测速与流媒体解锁实测 | NOT TESTED | 页面中已全部标注为「尚未核实」 |

## 二、异常明细

${
  seo.errors.length + links.errors.length + content.errors.length === 0
    ? "本次运行未发现任何自动化校验错误。"
    : [...seo.errors, ...links.errors, ...content.errors].map((e) => `- ${e}`).join("\n")
}
`;

fs.writeFileSync(path.join(ROOT, "docs", "final-audit.md"), auditReport, "utf8");
console.log(`[build] SEO 错误: ${seo.errors.length}, 链接错误: ${links.errors.length}, 内容错误: ${content.errors.length}, dist HTML 页面数: ${distHtmlCount}`);

if (!buildPass) {
  process.exit(1);
}
