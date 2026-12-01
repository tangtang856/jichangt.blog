import path from "node:path";

export const SITE = {
  name: "机场图鉴 · jichangt.blog",
  shortName: "jichangt.blog",
  domain: "jichangt.blog",
  baseUrl: "https://jichangt.blog",
  tagline: "客观、可核验的中文机场推荐、VPN 节点参数对比与使用教程门户",
  lastUpdated: "2026-12-01"
};

export function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function rel(fromFile, targetFile) {
  const fromDir = path.posix.dirname(fromFile);
  const out = path.posix.relative(fromDir === "." ? "" : fromDir, targetFile);
  return out || "index.html";
}

export function rootPrefix(fromFile) {
  const fromDir = path.posix.dirname(fromFile);
  if (fromDir === "." || fromDir === "") return "";
  const depth = fromDir.split("/").filter(Boolean).length;
  return "../".repeat(depth);
}

export function canonicalUrl(filePath) {
  if (filePath === "index.html") return `${SITE.baseUrl}/`;
  if (filePath === "404.html") return `${SITE.baseUrl}/404.html`;
  if (filePath.endsWith("/index.html")) {
    return `${SITE.baseUrl}/${filePath.slice(0, -"index.html".length)}`;
  }
  return `${SITE.baseUrl}/${filePath}`;
}

export function renderPager(fromFile, prev, next) {
  const prevHtml = prev
    ? `<a class="pager-card pager-prev" href="${esc(rel(fromFile, prev.file))}" title="${esc(prev.title)}">
        <span class="pager-label">← ${esc(prev.kicker || "上一篇")}</span>
        <span class="pager-title">${esc(prev.title)}</span>
      </a>`
    : `<span class="pager-card" style="opacity:0.55">
        <span class="pager-label">已是首篇</span>
        <span class="pager-title">当前栏目起点</span>
      </span>`;

  const nextHtml = next
    ? `<a class="pager-card pager-next" href="${esc(rel(fromFile, next.file))}" title="${esc(next.title)}">
        <span class="pager-label">${esc(next.kicker || "下一篇")} →</span>
        <span class="pager-title">${esc(next.title)}</span>
      </a>`
    : `<span class="pager-card pager-next" style="opacity:0.55">
        <span class="pager-label">已是末篇</span>
        <span class="pager-title">当前栏目终点</span>
      </span>`;

  return `<nav class="pager-nav" aria-label="文章前后篇导航">
    ${prevHtml}
    ${nextHtml}
  </nav>`;
}

export function renderRelatedBox(fromFile, heading, links) {
  if (!links || links.length === 0) return "";
  return `<div class="related-box">
    <h3>${esc(heading)}</h3>
    <ul class="related-links">
      ${links
        .map(
          (l) =>
            `<li><a href="${esc(rel(fromFile, l.file))}">${esc(l.label)}</a></li>`
        )
        .join("\n      ")}
    </ul>
  </div>`;
}

export function buildBreadcrumbSchema(breadcrumbs) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((b, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: b.label,
      item: canonicalUrl(b.file)
    }))
  };
}

export function renderPage({
  filePath,
  title,
  description,
  keywords = "",
  robots = "index, follow",
  ogType = "website",
  navActive = "",
  breadcrumbs = [],
  schemas = [],
  bodyHtml
}) {
  const prefix = rootPrefix(filePath);
  const cssHref = rel(filePath, "css/style.css");
  const siteDataSrc = rel(filePath, "js/site-data.js");
  const appJsSrc = rel(filePath, "js/app.js");
  const canon = canonicalUrl(filePath);

  const navItems = [
    { id: "home", label: "首页", file: "index.html" },
    { id: "recommend", label: "机场推荐", file: "recommend/index.html" },
    { id: "ranking", label: "机场排行", file: "ranking/overall/index.html" },
    { id: "review", label: "机场评测", file: "review/breezenet/index.html" },
    { id: "compare", label: "机场对比", file: "compare/index.html" },
    { id: "guides", label: "使用教程", file: "guides/index.html" },
    { id: "blog", label: "博客文章", file: "blog/index.html" }
  ];

  const allSchemas = [...schemas];
  if (breadcrumbs.length > 0) {
    allSchemas.push(buildBreadcrumbSchema(breadcrumbs));
  }

  const schemaScripts = allSchemas
    .map(
      (s) =>
        `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, "\\u003c")}</script>`
    )
    .join("\n  ");

  const breadcrumbHtml =
    breadcrumbs.length > 0
      ? `<nav class="breadcrumb container" aria-label="面包屑导航">${breadcrumbs
          .map((b, i) => {
            if (i === breadcrumbs.length - 1) {
              return `<span aria-current="page">${esc(b.label)}</span>`;
            }
            return `<a href="${esc(rel(filePath, b.file))}">${esc(b.label)}</a><span aria-hidden="true">/</span>`;
          })
          .join(" ")}</nav>`
      : "";

  return `<!DOCTYPE html>
<html lang="zh-CN" data-root="${esc(prefix)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  ${keywords ? `<meta name="keywords" content="${esc(keywords)}">` : ""}
  <meta name="robots" content="${esc(robots)}">
  <link rel="canonical" href="${esc(canon)}">
  <meta property="og:locale" content="zh_CN">
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canon)}">
  <meta property="og:site_name" content="${esc(SITE.name)}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <link rel="stylesheet" href="${esc(cssHref)}">
  ${schemaScripts}
</head>
<body>
  <a class="skip-link" href="#main-content">跳到主要内容</a>
  <div class="topbar">
    <div class="container topbar-inner">
      <span><span class="topbar-tag">INDEX // 2026-12-01</span> 14 家机场档案 · 100 篇选型文章 · 30 篇实操教程 · 纯静态秒开</span>
      <span>支持在线每 GB 单价核算 &amp; 2–4 品牌横向对比 · 实测状态透明标注</span>
    </div>
  </div>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-logo" href="${esc(rel(filePath, "index.html"))}">
        <span class="brand-mark" aria-hidden="true">JT</span>
        <span>机场图鉴</span>
        <span class="brand-domain">jichangt.blog</span>
      </a>
      <nav class="main-nav" id="main-nav" data-main-nav aria-label="主导航">
        ${navItems
          .map(
            (n) =>
              `<a class="nav-link${navActive === n.id ? " active" : ""}" href="${esc(
                rel(filePath, n.file)
              )}">${esc(n.label)}</a>`
          )
          .join("\n        ")}
      </nav>
      <div class="header-actions">
        <button type="button" class="btn btn-primary btn-sm" data-open-contact aria-haspopup="dialog" aria-controls="site-contact-modal">联络我们</button>
        <button type="button" class="btn btn-outline btn-sm" data-open-search aria-label="站内搜索">搜索</button>
        <button type="button" class="menu-toggle" data-menu-toggle aria-expanded="false" aria-controls="main-nav">菜单</button>
      </div>
    </div>
  </header>

  <main id="main-content">
    ${breadcrumbHtml}
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h3>${esc(SITE.name)}</h3>
          <p>专注机场推荐、VPN 节点参数核验、每 GB 成本核算与客户端教程的中文资讯站。所有数据严格区分官方公开资料与未核实实测项，不虚构测速与排行评分。</p>
        </div>
        <div>
          <h4>核心频道</h4>
          <ul class="footer-links">
            <li><a href="${esc(rel(filePath, "index.html"))}">网站首页</a></li>
            <li><a href="${esc(rel(filePath, "recommend/index.html"))}">机场与 VPN 推荐</a></li>
            <li><a href="${esc(rel(filePath, "ranking/overall/index.html"))}">综合排行榜</a></li>
            <li><a href="${esc(rel(filePath, "ranking/value/index.html"))}">性价比排行榜</a></li>
            <li><a href="${esc(rel(filePath, "compare/index.html"))}">横向对比工具</a></li>
          </ul>
        </div>
        <div>
          <h4>教程与百科</h4>
          <ul class="footer-links">
            <li><a href="${esc(rel(filePath, "guides/index.html"))}">新手使用教程中心</a></li>
            <li><a href="${esc(rel(filePath, "blog/index.html"))}">深度选型文章</a></li>
            <li><a href="${esc(rel(filePath, "glossary/index.html"))}">术语知识百科</a></li>
            <li><a href="${esc(rel(filePath, "sitemap-index.xml"))}">XML 站点地图</a></li>
          </ul>
        </div>
        <div>
          <h4>站点规范与政策</h4>
          <ul class="footer-links">
            <li><a href="${esc(rel(filePath, "editorial-policy/index.html"))}">编辑与核验政策</a></li>
            <li><a href="${esc(rel(filePath, "about/index.html"))}">关于我们</a></li>
            <li><a href="${esc(rel(filePath, "contact/index.html"))}">联系方式</a></li>
            <li><a href="${esc(rel(filePath, "privacy-policy/index.html"))}">隐私政策</a></li>
            <li><a href="${esc(rel(filePath, "disclaimer/index.html"))}">免责声明</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 jichangt.blog · 数据最后核验：${esc(SITE.lastUpdated)}</span>
        <span>官方公开资料核验为主 · 未经实测指标统一标注「尚未核实」</span>
      </div>
    </div>
  </footer>

  <div class="search-modal" id="site-search-modal" aria-hidden="true" role="dialog" aria-label="站内搜索">
    <div class="search-dialog">
      <div class="search-head">
        <input id="site-search-input" type="search" placeholder="搜索关键词：性价比机场、微风网络、飞猫云、iOS 教程..." aria-label="输入搜索词">
        <button type="button" class="btn btn-outline btn-sm" data-close-search>关闭</button>
      </div>
      <div class="search-results" id="site-search-results"></div>
    </div>
  </div>

  <div class="search-modal" id="site-contact-modal" aria-hidden="true" role="dialog" aria-label="联络编辑部">
    <div class="contact-dialog">
      <div class="contact-head">
        <h3>联络我们 · 编辑部与商务对接通道</h3>
        <button type="button" class="btn btn-outline btn-sm" style="border-color:#fff;color:#fff;background:transparent" data-close-contact>关闭</button>
      </div>
      <div class="contact-body">
        <p style="margin:0;font-size:0.9rem">欢迎就<strong>套餐价格勘误、品牌收录申请、商务合作或站点建议</strong>与我们取得联系。请优先选择下方官方通道，并附带对应页面链接或核验出处：</p>
        <div class="contact-channel">
          <div class="contact-channel-top">
            <strong>Gmail 官方邮箱</strong>
            <span class="badge badge-verified">商务 / 勘误首选</span>
          </div>
          <div class="contact-handle">xintangtang888@gmail.com</div>
          <div class="contact-actions">
            <a class="btn btn-primary btn-sm" href="mailto:xintangtang888@gmail.com?subject=%5Bjichangt.blog%5D%20%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C%2F%E8%B5%84%E6%96%99%E5%8B%98%E8%AF%AF%E8%81%94%E7%BB%9C">发送 Gmail 邮件</a>
            <button type="button" class="btn btn-outline btn-sm" data-copy-text="xintangtang888@gmail.com">复制邮箱地址</button>
          </div>
        </div>
        <div class="contact-channel">
          <div class="contact-channel-top">
            <strong>Telegram 即时联络（TG）</strong>
            <span class="badge badge-official">快速沟通响应</span>
          </div>
          <div class="contact-handle">@xintangtang</div>
          <div class="contact-actions">
            <a class="btn btn-primary btn-sm" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer nofollow">打开 Telegram 对话</a>
            <button type="button" class="btn btn-outline btn-sm" data-copy-text="@xintangtang">复制 TG 账号</button>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.83rem;color:var(--muted);border-top:1px solid var(--border);padding-top:0.65rem">
          <span>不提供代购或私下兜售服务</span>
          <a href="${esc(rel(filePath, "contact/index.html"))}">完整联络规范 →</a>
        </div>
      </div>
    </div>
  </div>

  <script src="${esc(siteDataSrc)}" defer></script>
  <script src="${esc(appJsSrc)}" defer></script>
</body>
</html>`;
}
