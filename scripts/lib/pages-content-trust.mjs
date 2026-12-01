import { SITE, esc, rel, canonicalUrl, renderPager, renderRelatedBox } from "./layout.mjs";
import { TUTORIALS_30 } from "./catalog/tutorials-30.mjs";
import { ARTICLES_PART_1 } from "./catalog/articles-part1.mjs";
import { ARTICLES_PART_2 } from "./catalog/articles-part2.mjs";
import { ARTICLES_PART_3 } from "./catalog/articles-part3.mjs";
import { ARTICLES_PART_4 } from "./catalog/articles-part4.mjs";

export function buildContentAndTrustPages(db) {
  const pages = [];
  const pubDate = db.metadata.lastUpdated;

  // =========================================================
  // 1. GUIDES (Index + 30 Tutorials)
  // =========================================================
  const osGuides = TUTORIALS_30;
  const guideCategories = Array.from(new Set(osGuides.map((g) => g.category)));

  // Guides Index
  {
    const filePath = "guides/index.html";
    const bodyHtml = `
    <section class="page-head">
      <div class="container">
        <h1>新手使用教程中心（全平台 ${osGuides.length} 篇实战与排错指南）</h1>
        <p class="section-subtitle">覆盖 Windows、macOS、iOS、Android、软路由与排错技巧，共计 ${osGuides.length} 篇独立分步教程，点击分类即可快速筛选。</p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="toolbar" data-filter-bar="#guides-grid">
          <strong>按平台筛选：</strong>
          <button type="button" class="btn btn-primary btn-sm" data-filter-cat="all">全部 (${osGuides.length})</button>
          ${guideCategories
            .map(
              (cat) =>
                `<button type="button" class="btn btn-outline btn-sm" data-filter-cat="${esc(cat)}">${esc(cat)} (${osGuides.filter((x) => x.category === cat).length})</button>`
            )
            .join("\n          ")}
          <span data-filter-count style="margin-left:auto;font-size:0.86rem;color:var(--muted)">当前显示 ${osGuides.length} 篇</span>
        </div>
        <div id="guides-grid" class="grid grid-3">
          ${osGuides
            .map(
              (g, idx) => `<article class="card" data-category="${esc(g.category)}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem">
              <span class="badge badge-verified">${esc(g.category)}</span>
              <span class="num" style="font-size:0.78rem;color:var(--muted)">#${String(idx + 1).padStart(2, "0")}</span>
            </div>
            <h2 style="font-size:1.05rem"><a href="${esc(rel(filePath, `guides/${g.slug}/index.html`))}">${esc(g.h1)}</a></h2>
            <p style="font-size:0.88rem">${esc(g.summary)}</p>
            <div class="card-footer">
              <span style="font-size:0.8rem;color:var(--muted)">更新：${esc(pubDate)}</span>
              <a class="btn btn-primary btn-sm" href="${esc(rel(filePath, `guides/${g.slug}/index.html`))}">阅读教程</a>
            </div>
          </article>`
            )
            .join("\n          ")}
        </div>
        <div class="callout" style="margin-top:2rem">
          <div class="callout-title">教程前置知识与选型链接</div>
          <p style="margin:0">如果还没有选定服务商，建议先看 <a href="${esc(rel(filePath, "recommend/beginner/index.html"))}">新手梯子推荐专题</a>，并结合 <a href="${esc(rel(filePath, "glossary/index.html"))}">术语知识百科</a> 与 <a href="${esc(rel(filePath, "blog/index.html"))}">100 篇深度选型文章</a> 系统掌握配置思路。</p>
        </div>
      </div>
    </section>`;
    pages.push({
      filePath,
      title: "新手使用教程中心：30 篇全平台客户端配置与排错指南 | jichangt.blog",
      description: `收录 ${osGuides.length} 篇全平台代理与 VPN 使用教程：覆盖 Windows、macOS、iOS、Android、软路由配置、安全校验及常见断网排错。`,
      keywords: "梯子教程,VPN使用教程,Clash配置教程,Shadowrocket教程,客户端配置",
      navActive: "guides",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "使用教程", file: filePath }
      ],
      bodyHtml
    });
  }

  for (let i = 0; i < osGuides.length; i++) {
    const g = osGuides[i];
    const filePath = `guides/${g.slug}/index.html`;
    const prevGuide =
      i === 0
        ? { file: "guides/index.html", kicker: "返回总览", title: "新手使用教程中心（30 篇）" }
        : { file: `guides/${osGuides[i - 1].slug}/index.html`, kicker: "上一篇教程", title: osGuides[i - 1].h1 };
    const nextGuide =
      i === osGuides.length - 1
        ? { file: "glossary/iepl-iplc/index.html", kicker: "下一站 · 术语百科", title: "IEPL 与 IPLC 专线技术原理解析" }
        : { file: `guides/${osGuides[i + 1].slug}/index.html`, kicker: "下一篇教程", title: osGuides[i + 1].h1 };
    const sameCategoryGuides = osGuides.filter((x) => x.category === g.category);
    const guideRelated = renderRelatedBox(filePath, "教程关联推荐", [
      ...g.relatedGlossary,
      { label: "新手梯子推荐与选型专题", file: "recommend/beginner/index.html" },
      { label: "微风网络（¥8/月起）深度评测", file: "review/breezenet/index.html" },
      { label: "飞V（¥4.9/月起）深度评测", file: "review/feiv/index.html" },
      { label: "2026 机场与 VPN 选型 6 步清单", file: "blog/how-to-choose-airport-vpn/index.html" }
    ]);
    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.h1,
      datePublished: pubDate,
      dateModified: pubDate,
      author: { "@type": "Organization", name: "jichangt.blog 编辑部" },
      mainEntityOfPage: canonicalUrl(filePath)
    };
    const bodyHtml = `
    <section class="page-head">
      <div class="container">
        <span class="badge badge-verified">${esc(g.category)} · 第 ${i + 1} / ${osGuides.length} 篇</span>
        <h1 style="margin-top:0.45rem">${esc(g.h1)}</h1>
        <p class="section-subtitle">${esc(g.desc)}</p>
        <div class="page-meta">
          <span>栏目：使用教程（${esc(g.category)}）</span>
          <span>发布与更新：${esc(pubDate)}</span>
        </div>
      </div>
    </section>
    <div class="container article-layout">
      <article class="article-body">
        <div class="callout">
          <div class="callout-title">核心要点速览</div>
          <p style="margin:0">${esc(g.summary)}</p>
        </div>
        ${g.sections
          .map((s) => {
            let inner = `<h2>${esc(s.h2)}</h2>`;
            if (s.p) inner += `<p>${esc(s.p)}</p>`;
            if (s.list) inner += `<ul>${s.list.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>`;
            if (s.code) inner += `<pre><code>${esc(s.code)}</code></pre>`;
            return inner;
          })
          .join("\n        ")}
        <h2>相关基础知识与选型建议</h2>
        <ul>
          ${g.relatedGlossary.map((r) => `<li><a href="${esc(rel(filePath, r.file))}">${esc(r.label)}</a></li>`).join("")}
          <li><a href="${esc(rel(filePath, "guides/index.html"))}">浏览全部 ${osGuides.length} 篇教程目录</a></li>
        </ul>
        ${guideRelated}
        ${renderPager(filePath, prevGuide, nextGuide)}
      </article>
      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>本平台同系列教程</h3>
          <ul class="sidebar-links">
            ${sameCategoryGuides
              .map(
                (x) =>
                  `<li><a href="${esc(rel(filePath, `guides/${x.slug}/index.html`))}"${
                    x.slug === g.slug ? ' style="font-weight:700"' : ""
                  }>${esc(x.h1)}</a></li>`
              )
              .join("")}
          </ul>
        </div>
        <div class="sidebar-box">
          <h3>四大系统快速切换</h3>
          <ul class="sidebar-links">
            <li><a href="${esc(rel(filePath, "guides/windows/index.html"))}">Windows 教程专区</a></li>
            <li><a href="${esc(rel(filePath, "guides/macos/index.html"))}">macOS 教程专区</a></li>
            <li><a href="${esc(rel(filePath, "guides/ios/index.html"))}">iOS / Shadowrocket 专区</a></li>
            <li><a href="${esc(rel(filePath, "guides/android/index.html"))}">Android 教程专区</a></li>
            <li><a href="${esc(rel(filePath, "compare/index.html"))}">多品牌横向对比工具</a></li>
          </ul>
        </div>
      </aside>
    </div>`;
    pages.push({
      filePath,
      title: g.title,
      description: g.desc,
      keywords: g.kw,
      ogType: "article",
      navActive: "guides",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "使用教程", file: "guides/index.html" },
        { label: g.h1, file: filePath }
      ],
      schemas: [articleSchema],
      bodyHtml
    });
  }

  // =========================================================
  // 2. BLOG / SELECTION GUIDES (Index + 100 Deep Articles)
  // =========================================================
  const blogArticles = [
    ...ARTICLES_PART_1,
    ...ARTICLES_PART_2,
    ...ARTICLES_PART_3,
    ...ARTICLES_PART_4
  ];
  const blogCategories = Array.from(new Set(blogArticles.map((b) => b.category)));

  // Blog Index
  {
    const filePath = "blog/index.html";
    const bodyHtml = `
    <section class="page-head">
      <div class="container">
        <h1>深度选型文章与知识专栏（共 ${blogArticles.length} 篇）</h1>
        <p class="section-subtitle">涵盖选型避坑、14 品牌横向对比、协议与专线解析、AI 开发、流媒体流量核算及隐私安全排错，全量静态收录供检索与连续阅读。</p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="toolbar" data-filter-bar="#blog-grid">
          <strong>按专栏筛选：</strong>
          <button type="button" class="btn btn-primary btn-sm" data-filter-cat="all">全部 (${blogArticles.length})</button>
          ${blogCategories
            .map(
              (cat) =>
                `<button type="button" class="btn btn-outline btn-sm" data-filter-cat="${esc(cat)}">${esc(cat)} (${blogArticles.filter((x) => x.category === cat).length})</button>`
            )
            .join("\n          ")}
          <span data-filter-count style="margin-left:auto;font-size:0.86rem;color:var(--muted)">当前显示 ${blogArticles.length} 篇</span>
        </div>
        <div id="blog-grid" class="grid grid-3">
          ${blogArticles
            .map(
              (b, idx) => `<article class="card" data-category="${esc(b.category)}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem">
              <span class="badge badge-official">${esc(b.category)}</span>
              <span class="num" style="font-size:0.78rem;color:var(--muted)">#${String(idx + 1).padStart(3, "0")}</span>
            </div>
            <h2 style="font-size:1.03rem"><a href="${esc(rel(filePath, `blog/${b.slug}/index.html`))}">${esc(b.h1)}</a></h2>
            <p style="font-size:0.87rem">${esc(b.desc)}</p>
            <div class="card-footer">
              <span style="font-size:0.8rem;color:var(--muted)">更新：${esc(pubDate)}</span>
              <a class="btn btn-outline btn-sm" href="${esc(rel(filePath, `blog/${b.slug}/index.html`))}">阅读全文</a>
            </div>
          </article>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>`;
    pages.push({
      filePath,
      title: `深度选型文章与机场知识专栏（共 ${blogArticles.length} 篇）| jichangt.blog`,
      description: `阅读 jichangt.blog ${blogArticles.length} 篇原创机场与 VPN 深度文章：选型避坑、品牌横向对比、VLESS/Trojan 协议科普、AI 访问与流媒体流量实战。`,
      keywords: "机场文章,VPN指南,选型攻略,机场对比,节点科普",
      navActive: "blog",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "博客文章", file: filePath }
      ],
      bodyHtml
    });
  }

  for (let i = 0; i < blogArticles.length; i++) {
    const b = blogArticles[i];
    const filePath = `blog/${b.slug}/index.html`;
    const prevBlog =
      i === 0
        ? { file: "blog/index.html", kicker: "返回专栏", title: `深度选型文章列表（${blogArticles.length} 篇）` }
        : { file: `blog/${blogArticles[i - 1].slug}/index.html`, kicker: "上一篇文章", title: blogArticles[i - 1].h1 };
    const nextBlog =
      i === blogArticles.length - 1
        ? { file: "ranking/value/index.html", kicker: "下一步 · 实战比价", title: "性价比机场与每 GB 成本核算排行榜" }
        : { file: `blog/${blogArticles[i + 1].slug}/index.html`, kicker: "下一篇文章", title: blogArticles[i + 1].h1 };
    const sameCatArticles = blogArticles.filter((x) => x.category === b.category && x.slug !== b.slug).slice(0, 8);
    const blogRelated = renderRelatedBox(filePath, "相关评测与专题内链", [
      b.relatedRecommend,
      { label: "微风网络 Breezenet 深度评测", file: "review/breezenet/index.html" },
      { label: "飞猫云深度评测（¥16/350GB）", file: "review/feimaoyun/index.html" },
      { label: "隐形人 IEPL 纯专线深度评测", file: "review/yinxingren/index.html" },
      { label: "IEPL 与 IPLC 专线技术解析", file: "glossary/iepl-iplc/index.html" },
      { label: `全部 ${osGuides.length} 篇四端使用教程`, file: "guides/index.html" }
    ]);
    const blogSchema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: b.h1,
      description: b.desc,
      datePublished: pubDate,
      dateModified: pubDate,
      author: { "@type": "Organization", name: "jichangt.blog 编辑部" },
      publisher: { "@type": "Organization", name: "jichangt.blog" },
      mainEntityOfPage: canonicalUrl(filePath)
    };
    const bodyHtml = `
    <section class="page-head">
      <div class="container">
        <span class="badge badge-official">${esc(b.category)} · 第 ${i + 1} / ${blogArticles.length} 篇</span>
        <h1 style="margin-top:0.45rem">${esc(b.h1)}</h1>
        <p class="section-subtitle">${esc(b.desc)}</p>
        <div class="page-meta">
          <span>专栏：${esc(b.category)}</span>
          <span>发布日期：${esc(pubDate)}</span>
          <span>最近更新：${esc(pubDate)}</span>
        </div>
      </div>
    </section>
    <div class="container article-layout">
      <article class="article-body">
        <div class="callout">
          <div class="callout-title">直接结论</div>
          <p style="margin:0">${esc(b.directAnswer)}</p>
        </div>
        ${b.blocks
          .map((bl) => {
            let html = `<h2>${esc(bl.h2)}</h2>`;
            if (bl.p) html += `<p>${esc(bl.p)}</p>`;
            if (bl.list) html += `<ul>${bl.list.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>`;
            return html;
          })
          .join("\n        ")}
        <h2>相关专题与工具推荐</h2>
        <ul>
          <li><a href="${esc(rel(filePath, b.relatedRecommend.file))}">${esc(b.relatedRecommend.label)}</a></li>
          <li><a href="${esc(rel(filePath, "compare/index.html"))}">多品牌参数横向对比工具</a></li>
          <li><a href="${esc(rel(filePath, "blog/index.html"))}">浏览全部 ${blogArticles.length} 篇选型文章目录</a></li>
        </ul>
        ${blogRelated}
        ${renderPager(filePath, prevBlog, nextBlog)}
      </article>
      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>同专栏延伸文章（${esc(b.category)}）</h3>
          <ul class="sidebar-links">
            ${sameCatArticles
              .map((x) => `<li><a href="${esc(rel(filePath, `blog/${x.slug}/index.html`))}">${esc(x.h1)}</a></li>`)
              .join("")}
          </ul>
        </div>
        <div class="sidebar-box">
          <h3>热门专题入口</h3>
          <ul class="sidebar-links">
            <li><a href="${esc(rel(filePath, "recommend/index.html"))}">按场景推荐专题总览</a></li>
            <li><a href="${esc(rel(filePath, "ranking/value/index.html"))}">性价比与单价核算榜</a></li>
            <li><a href="${esc(rel(filePath, "guides/index.html"))}">30 篇客户端教程中心</a></li>
          </ul>
        </div>
      </aside>
    </div>`;
    pages.push({
      filePath,
      title: b.title,
      description: b.desc,
      keywords: b.kw,
      ogType: "article",
      navActive: "blog",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "博客文章", file: "blog/index.html" },
        { label: b.h1, file: filePath }
      ],
      schemas: [blogSchema],
      bodyHtml
    });
  }

  // =========================================================
  // 3. GLOSSARY (Index + 5 Entries)
  // =========================================================
  const glossaryEntries = [
    {
      slug: "iepl-iplc",
      title: "IEPL 与 IPLC 专线是什么意思？与普通公网线路的区别 | jichangt.blog",
      h1: "IEPL 与 IPLC 专线技术原理解析",
      desc: "解释机场宣传中常见的 IEPL 和 IPLC 专线到底是什么，它们与普通公网直连、BGP 中转在成本、延迟与过墙方式上的区别。",
      kw: "IEPL,IPLC专线,机场专线",
      answer: "IPLC（国际私有租用线路）与 IEPL（国际以太网专线）均指不经过常规公共互联网国际出口、由运营商点对点拉通的企业级内网跨境传输通道，成本远高于普通 VPS 公网。",
      detail: [
        "普通直连线路直接从国内公网穿过国际出口到达境外机房，晚高峰极易受到骨干网拥塞与波动影响；BGP 中转则通过国内云厂商多线入口服务器转发至境外。",
        "IEPL/IPLC 专线由于走物理或二层以太网专用通道，通常具备极低的抖动和稳定往返延迟，但其带宽采购成本昂贵，因此很多低价产品宣称的“全节点 IEPL”并不符合基本商业成本逻辑，需谨慎甄别。"
      ],
      guideLink: { label: "参考高端稳定与远程办公选型标准", file: "recommend/premium/index.html" }
    },
    {
      slug: "node-multiplier",
      title: "机场节点倍率是什么意思？0.5x 与 2x 倍率流量计算方法 | jichangt.blog",
      h1: "机场节点倍率与实际流量消耗计算规则",
      desc: "看懂机场节点名称后面的 0.5x、1x、2x、5x 倍率含义，掌握真实可用流量的正确换算方法。",
      kw: "节点倍率,机场流量计算,性价比机场",
      answer: "节点倍率（Multiplier）是指当你通过该节点传输 1GB 真实数据时，机场后台会按「1GB × 倍率」扣除你套餐中的可用流量额度。",
      detail: [
        "例如：你使用标注「2x」的专线节点下载了 10GB 视频，后台会扣除 20GB 套餐流量；如果使用标注「0.5x」的低成本节点下载 10GB，则仅扣除 5GB。",
        "因此，比较不同按流量计费机场的价格时，必须把常用节点的倍率除进总流量中（可用我们的性价比单价计算器直接换算）。"
      ],
      guideLink: { label: "前往每 GB 单价计算器与排行榜", file: "ranking/value/index.html" }
    },
    {
      slug: "tun-vs-system-proxy",
      title: "TUN 模式与系统代理有什么区别？适用场景与优缺点 | jichangt.blog",
      h1: "TUN 虚拟网卡模式与系统代理对比",
      desc: "用通俗语言对比 Windows/macOS 客户端中“系统代理”和“TUN 模式”的工作层级、兼容性与耗电差异。",
      kw: "TUN模式,系统代理区别,客户端设置",
      answer: "系统代理仅在操作系统里登记一个 HTTP/SOCKS 代理地址，是否遵循由每个软件自己决定；TUN 模式则创建一块虚拟网卡，从网络层强制接管几乎所有程序的流量。",
      detail: [
        "日常仅用浏览器查资料时，开启系统代理轻量且无需管理员权限；当你运行终端命令（git/npm/curl）、游戏客户端、UWP 应用或部分忽略系统设置的桌面工具时，必须开启 TUN 模式。",
        "注意：系统级商业 VPN 客户端默认工作的也是虚拟网卡隧道模式；在 Clash/Sing-box 中开启 TUN 模式即可获得同等的全局接管效果。"
      ],
      guideLink: { label: "查看 Windows 与 macOS 教程配置细节", file: "guides/windows/index.html" }
    },
    {
      slug: "bgp-transit-vs-direct",
      title: "VPN 节点线路解析：BGP 中转、直连与多区域分布说明 | jichangt.blog",
      h1: "VPN 节点中的 BGP 中转与直连线路解析",
      desc: "了解节点线路中的“直连”、“单线中转”和“BGP 多线中转”的含义，以及为什么不同运营商体验差异巨大。",
      kw: "vpn节点,BGP中转,直连线路",
      answer: "直连是指本地设备直接连向境外落地服务器；BGP 中转则是先连入境内支持多线 BGP 自治域优化的入口机房，再通过更高质量的国际出口转发至落地节点。",
      detail: [
        "由于电信、联通、移动三大运营商在国际出海路由上各自为政，同一台海外服务器对联通可能流畅、对移动却严重丢包。BGP 多线入口能够同时接入多条运营商线路并动态选路。",
        "对于本身没有国内入口机房的海外商业 VPN，其节点多属于公网直连模式，实际效果高度依赖用户当地宽带出口质量（这也是本站将其列为「尚未核实」的原因）。"
      ],
      guideLink: { label: "阅读节点协议技术对比长文", file: "blog/airport-node-protocols-compared/index.html" }
    },
    {
      slug: "dns-leak-and-routing",
      title: "DNS 泄露是什么？分流规则如何影响访问与隐私 | jichangt.blog",
      h1: "DNS 泄露原理与分流规则配置基础",
      desc: "解释什么是 DNS 泄露，为什么明明连了 VPN 节点仍可能暴露访问域名或打不开目标网站，以及基本防范原则。",
      kw: "DNS泄露,分流规则,VPN隐私保护",
      answer: "DNS 泄露是指你的网络流量虽然已经走上了加密隧道，但把“我要访问哪个域名”的 DNS 查询请求仍然明文发给了本地网络运营商，从而暴露访问意图或拿到错误的污染 IP。",
      detail: [
        "在 Clash、Shadowrocket 或 Sing-box 分流客户端中，需要正确配置 Fake-IP 或远程 DoH（DNS over HTTPS）分流规则以防止本地运营商泄露或污染解析。",
        "正确配置后，国内域名走本地解析保证秒开，境外域名统一交由远端安全解析。"
      ],
      guideLink: { label: "查看 iOS 与 Android 分流配置教程", file: "guides/ios/index.html" }
    }
  ];

  {
    const filePath = "glossary/index.html";
    const bodyHtml = `
    <section class="page-head">
      <div class="container">
        <h1>机场与 VPN 术语知识百科</h1>
        <p class="section-subtitle">用精准、通俗的技术语言解释 IEPL/IPLC、节点倍率、TUN 模式、BGP 中转与 DNS 泄露等核心概念。</p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="grid grid-2">
          ${glossaryEntries
            .map(
              (g) => `<article class="card">
            <h2><a href="${esc(rel(filePath, `glossary/${g.slug}/index.html`))}">${esc(g.h1)}</a></h2>
            <p>${esc(g.answer)}</p>
            <a href="${esc(rel(filePath, `glossary/${g.slug}/index.html`))}">查看完整词条 →</a>
          </article>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>`;
    pages.push({
      filePath,
      title: "机场与 VPN 术语知识百科：专线、倍率、TUN 与 DNS 解析 | jichangt.blog",
      description: "系统梳理机场节点与 VPN 领域高频技术名词：IEPL/IPLC 专线、节点倍率、TUN 模式、BGP 中转和 DNS 防泄露。",
      keywords: "机场百科,VPN术语,IEPL,节点倍率,TUN模式",
      navActive: "blog",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "知识百科", file: filePath }
      ],
      bodyHtml
    });
  }

  for (let i = 0; i < glossaryEntries.length; i++) {
    const g = glossaryEntries[i];
    const filePath = `glossary/${g.slug}/index.html`;
    const prevGloss =
      i === 0
        ? { file: "glossary/index.html", kicker: "返回百科", title: "机场与 VPN 术语知识百科" }
        : { file: `glossary/${glossaryEntries[i - 1].slug}/index.html`, kicker: "上一个词条", title: glossaryEntries[i - 1].h1 };
    const nextGloss =
      i === glossaryEntries.length - 1
        ? { file: "blog/how-to-choose-airport-vpn/index.html", kicker: "下一站 · 选型指南", title: "2026 机场与 VPN 选型完整核查清单" }
        : { file: `glossary/${glossaryEntries[i + 1].slug}/index.html`, kicker: "下一个词条", title: glossaryEntries[i + 1].h1 };
    const glossRelated = renderRelatedBox(filePath, "延伸实战与教程内链", [
      g.guideLink,
      { label: "商业 VPN 与代理机场本质区别", file: "blog/airport-vs-traditional-vpn/index.html" },
      { label: "节点常用协议（SS/Trojan/VLESS）解析", file: "blog/airport-node-protocols-compared/index.html" },
      { label: "Windows 客户端配置与分流教程", file: "guides/windows/index.html" }
    ]);
    const schema = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.h1,
      datePublished: pubDate,
      dateModified: pubDate,
      author: { "@type": "Organization", name: "jichangt.blog 编辑部" },
      mainEntityOfPage: canonicalUrl(filePath)
    };
    const bodyHtml = `
    <section class="page-head">
      <div class="container">
        <h1>${esc(g.h1)}</h1>
        <p class="section-subtitle">${esc(g.desc)}</p>
      </div>
    </section>
    <div class="container article-layout">
      <article class="article-body">
        <div class="callout">
          <div class="callout-title">一句话定义</div>
          <p style="margin:0">${esc(g.answer)}</p>
        </div>
        <h2>详细原理解析</h2>
        ${g.detail.map((p) => `<p>${esc(p)}</p>`).join("\n        ")}
        <h2>关联教程与实战页面</h2>
        <ul>
          <li><a href="${esc(rel(filePath, g.guideLink.file))}">${esc(g.guideLink.label)}</a></li>
          <li><a href="${esc(rel(filePath, "guides/index.html"))}">浏览全平台使用教程中心</a></li>
        </ul>
        ${glossRelated}
        ${renderPager(filePath, prevGloss, nextGloss)}
      </article>
      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>其他术语词条</h3>
          <ul class="sidebar-links">
            ${glossaryEntries
              .filter((x) => x.slug !== g.slug)
              .map((x) => `<li><a href="${esc(rel(filePath, `glossary/${x.slug}/index.html`))}">${esc(x.h1)}</a></li>`)
              .join("")}
          </ul>
        </div>
      </aside>
    </div>`;
    pages.push({
      filePath,
      title: g.title,
      description: g.desc,
      keywords: g.kw,
      ogType: "article",
      navActive: "blog",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "知识百科", file: "glossary/index.html" },
        { label: g.h1, file: filePath }
      ],
      schemas: [schema],
      bodyHtml
    });
  }

  // =========================================================
  // 4. TRUST, POLICY & 404 PAGES
  // =========================================================
  const trustPages = [
    {
      filePath: "about/index.html",
      title: "关于我们：jichangt.blog 的定位与核验原则 | jichangt.blog",
      h1: "关于 jichangt.blog",
      desc: "了解 jichangt.blog 的建站初衷、内容编撰方式以及严禁虚构评测数据的原则。",
      body: `
        <h2>我们的定位</h2>
        <p>jichangt.blog 是一个专注于中文网络代理与商业 VPN 资料整理、参数核算与客户端使用教程的独立资讯站。面对市面上大量同质化推广软文与真假难辨的“跑分图”，我们希望提供一份结构清晰、可追溯来源的参考底座。</p>
        <h2>透明声明（不虚构团队与经历）</h2>
        <p>本站当前由独立网站维护者基于公开官方文档与开源技术资料整理维护，<strong>不虚构所谓“十年资深测评实验室团队”或不存在的线下测试机房</strong>。凡未在真实环境中完成连续采样的指标，全部如实标为「尚未核实」。</p>
        <h2>项目开源与托管</h2>
        <p>本站静态源码与结构化数据库规则托管于 GitHub：<a href="https://github.com/tangtang856/jichangt.blog" rel="nofollow noopener" target="_blank">tangtang856/jichangt.blog</a>。</p>
      `
    },
    {
      filePath: "editorial-policy/index.html",
      title: "编辑政策与核验标准：数据来源、评分规则与商业披露 | jichangt.blog",
      h1: "编辑政策与信息核验标准",
      desc: "公开说明 jichangt.blog 的资料分级制度、排行榜计算方法、内容更新机制与商业推广披露原则。",
      body: `
        <h2>一、四级信息标注规范</h2>
        <ul>
          <li><strong>官方公开资料（official-data）</strong>：直接来自各品牌官网定价页、功能文档或服务条款（如价格、设备数、支持协议），并在页面底部附上原始出处链接。</li>
          <li><strong>编辑整理资料</strong>：基于公开技术架构归纳的优缺点与适用人群建议。</li>
          <li><strong>实际测试结果（tested）</strong>：仅当完成可复现的多时段实测后方可标注；当前阶段未进行此类采样。</li>
          <li><strong>尚未核实资料（unverified）</strong>：如中国大陆实时直连速率、晚高峰丢包、特定时段流媒体与 AI 风控通过率，统一标注为「尚未核实」。</li>
        </ul>
        <h2>二、排行榜与推荐标准</h2>
        <p>所有排行榜的加权维度全部在页面公开，不接受付费买榜，也不将未核实测速结果纳入排名分值。性价比排行榜坚持区分月付、年付、不限时流量包与节点倍率。</p>
        <h2>三、更新机制</h2>
        <p>每当官方套餐定价、协议或客户端发布重大变更时，优先同步更新统一数据源并重核对应档案及评测页面的核验日期。</p>
        <h2>四、商业合作与联盟推广披露</h2>
        <p>若本站未来引入任何商业联盟链接（Affiliate Links），将在对应按钮旁明确披露可能产生佣金，且任何推广合作均不影响客观参数的如实呈现与「尚未核实」标注。</p>
      `
    },
    {
      filePath: "contact/index.html",
      title: "联系方式与商务勘误通道（Gmail / Telegram）| jichangt.blog",
      h1: "联系我们与资料勘误",
      desc: "通过官方 Gmail（xintangtang888@gmail.com）或 Telegram（@xintangtang）向 jichangt.blog 提交价格勘误、品牌收录或商务合作咨询。",
      body: `
        <h2>官方直达联络方式</h2>
        <p>由于各品牌套餐定价、流量配额、优惠码与线路架构可能动态调整，如需提交<strong>价格勘误、品牌收录更新、死链反馈或商务合作咨询</strong>，请通过以下经过核验的官方渠道联络我们：</p>
        <div class="grid grid-2" style="margin:1.1rem 0">
          <div class="contact-channel">
            <div class="contact-channel-top">
              <strong>Gmail 官方邮箱</strong>
              <span class="badge badge-verified">正式函件 / 勘误首选</span>
            </div>
            <div class="contact-handle">xintangtang888@gmail.com</div>
            <p style="margin:0;font-size:0.86rem;color:var(--muted)">适合发送详细的套餐截图、官网变更依据与商务合作方案。</p>
            <div class="contact-actions">
              <a class="btn btn-primary btn-sm" href="mailto:xintangtang888@gmail.com?subject=%5Bjichangt.blog%5D%20%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C%2F%E8%B5%84%E6%96%99%E5%8B%98%E8%AF%AF%E8%81%94%E7%BB%9C">发送 Gmail 邮件</a>
              <button type="button" class="btn btn-outline btn-sm" data-copy-text="xintangtang888@gmail.com">复制邮箱地址</button>
            </div>
          </div>
          <div class="contact-channel">
            <div class="contact-channel-top">
              <strong>Telegram 即时联络（TG）</strong>
              <span class="badge badge-official">在线实时对接</span>
            </div>
            <div class="contact-handle">@xintangtang</div>
            <p style="margin:0;font-size:0.86rem;color:var(--muted)">适合快速沟通品牌信息同步、优惠码更新与站点合作。</p>
            <div class="contact-actions">
              <a class="btn btn-primary btn-sm" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer nofollow">打开 Telegram 对话</a>
              <button type="button" class="btn btn-outline btn-sm" data-copy-text="@xintangtang">复制 TG 账号</button>
            </div>
          </div>
        </div>
        <h2>反馈提交规范</h2>
        <ul>
          <li><strong>资料勘误时请注明</strong>：需修正的页面路径、当前显示内容、以及可核验的官方出处链接或最新套餐截图。</li>
          <li><strong>开源仓库反馈</strong>：亦可在 <a href="https://github.com/tangtang856/jichangt.blog/issues" rel="nofollow noopener" target="_blank">GitHub Issues</a> 公开提交改进建议。</li>
        </ul>
        <p>合规声明：本站仅作为中文机场与 VPN 资讯整理平台，不提供一对一付费代购、私下兜售账号或违反当地法律法规的网络接入服务。</p>
      `
    },
    {
      filePath: "privacy-policy/index.html",
      title: "隐私政策 | jichangt.blog",
      h1: "隐私政策",
      desc: "说明 jichangt.blog 作为纯静态资讯站点对访问数据的处理原则与第三方托管基础设施说明。",
      body: `
        <h2>纯静态站点的数据最小化原则</h2>
        <p>jichangt.blog 为纯静态 HTML 网站，不设用户注册系统、不收集姓名、手机号或支付信息。站内横向对比工具与站内搜索均完全在你的浏览器本地执行，不会将筛选内容上传至本站后台。</p>
        <h2>基础托管与安全日志</h2>
        <p>网站上线后托管于 Cloudflare Pages 静态边缘网络。为防御恶意攻击与保障可用性，边缘节点可能会按标准网络协议处理访问 IP 与基础 HTTP 请求头；具体数据处理遵循托管服务商的标准隐私条款。</p>
        <h2>外部链接说明</h2>
        <p>页面中包含指向各品牌官方网站及 GitHub 的外部链接，点击离开本站后适用目标网站的隐私政策。</p>
      `
    },
    {
      filePath: "disclaimer/index.html",
      title: "免责声明 | jichangt.blog",
      h1: "免责声明",
      desc: "jichangt.blog 资讯参考范围、价格变动提示、合法合规使用提醒与责任边界声明。",
      body: `
        <h2>一、资讯仅供参考</h2>
        <p>本站发布的所有参数整理、教程说明与价格对比仅作技术科普与选购参考之用，不构成任何投资、法律或消费保证。下单前请务必以各服务商官网结账页面的实时标价与服务条款为准。</p>
        <h2>二、网络环境差异与未核实指标</h2>
        <p>网络工具的连通率与速度高度受限于本地宽带运营商、时段拥塞及当地监管政策，本站标明「尚未核实」的实测指标不做任何可用性承诺。</p>
        <h2>三、合法合规使用</h2>
        <p>请用户严格遵守所在国家或地区适用的法律法规，仅将技术知识与安全通信工具用于合法的学术研究、隐私保护与正常业务开发。</p>
      `
    }
  ];

  for (const tp of trustPages) {
    pages.push({
      filePath: tp.filePath,
      title: tp.title,
      description: tp.desc,
      navActive: "",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: tp.h1, file: tp.filePath }
      ],
      bodyHtml: `
      <section class="page-head">
        <div class="container">
          <h1>${esc(tp.h1)}</h1>
          <p class="section-subtitle">${esc(tp.desc)}</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="article-body" style="max-width:820px">
            ${tp.body}
          </div>
        </div>
      </section>`
    });
  }

  // 404 page
  pages.push({
    filePath: "404.html",
    title: "页面未找到 (404) | jichangt.blog",
    description: "抱歉，您访问的页面不存在或链接已调整。请使用站内搜索或返回 jichangt.blog 首页、机场推荐与排行榜入口。",
    robots: "noindex, follow",
    navActive: "",
    bodyHtml: `
    <section class="section">
      <div class="container">
        <div class="empty-state" style="max-width:680px;margin:2rem auto;background:#fff">
          <h1>404 · 页面未找到</h1>
          <p>你访问的链接可能已调整或输入有误。你可以通过上方搜索框检索关键词，或返回以下常用入口：</p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem;margin-top:1.25rem">
            <a class="btn btn-primary" href="index.html">返回网站首页</a>
            <a class="btn btn-outline" href="recommend/index.html">机场推荐专题</a>
            <a class="btn btn-outline" href="ranking/overall/index.html">综合排行榜</a>
            <a class="btn btn-outline" href="compare/index.html">横向对比工具</a>
          </div>
        </div>
      </div>
    </section>`
  });

  return pages;
}
