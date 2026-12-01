import { SITE, esc, rel, canonicalUrl } from "./layout.mjs";

function avgScore(a) {
  const s = a.scores;
  return ((s.transparency + s.privacy + s.flexibility + s.protocolModernity) / 4).toFixed(1);
}

function rankingLayout({
  filePath,
  h1,
  subtitle,
  quickConclusion,
  criteriaHtml,
  sortedAirports,
  scoreLabel,
  scoreFn,
  extraMainHtml = "",
  db
}) {
  const rankLinks = [
    { file: "ranking/overall/index.html", label: "综合评估排行榜" },
    { file: "ranking/value/index.html", label: "性价比与单价核算榜" },
    { file: "ranking/budget/index.html", label: "低预算入门排行榜" },
    { file: "ranking/stable/index.html", label: "协议与架构稳定性榜" }
  ];

  const allSources = Array.from(new Set(sortedAirports.flatMap((a) => a.sources)));

  return `
  <section class="page-head">
    <div class="container">
      <h1>${esc(h1)}</h1>
      <p class="section-subtitle">${esc(subtitle)}</p>
      <div class="page-meta">
        <span>更新日期：${esc(db.metadata.lastUpdated)}</span>
        <span>数据源：jichangt.blog 统一核验库</span>
        <span>实测测速状态：尚未核实（不参与评分）</span>
      </div>
    </div>
  </section>
  <div class="container article-layout">
    <div class="article-body">
      <div class="callout">
        <div class="callout-title">快速结论</div>
        <p style="margin:0">${esc(quickConclusion)}</p>
      </div>

      <h2>排名依据与公开评分规则</h2>
      ${criteriaHtml}

      <h2>核验品牌对比表格</h2>
      <div class="table-wrap" style="margin:1rem 0 1.5rem">
        <table>
          <thead>
            <tr>
              <th>排名</th>
              <th>品牌</th>
              <th>${esc(scoreLabel)}</th>
              <th>官方定价</th>
              <th>设备限制</th>
              <th>适合人群</th>
              <th>相关评测</th>
            </tr>
          </thead>
          <tbody>
            ${sortedAirports
              .map(
                (a, i) => `<tr>
              <td><strong>#${i + 1}</strong></td>
              <td><a href="${esc(rel(filePath, `airport/${a.slug}/index.html`))}"><strong>${esc(a.name)}</strong></a></td>
              <td>${esc(scoreFn(a))}</td>
              <td>${esc(a.billingCycleLabel)}</td>
              <td>${esc(a.deviceLimit)}</td>
              <td>${esc(a.suitableFor[0])}</td>
              <td><a href="${esc(rel(filePath, `review/${a.slug}/index.html`))}">查看评测</a></td>
            </tr>`
              )
              .join("\n            ")}
          </tbody>
        </table>
      </div>

      ${extraMainHtml}

      <h2>各上榜品牌简介与适合人群</h2>
      ${sortedAirports
        .map(
          (a, i) => `<section style="margin-bottom:1.25rem;padding-bottom:1rem;border-bottom:1px solid var(--border)">
        <h3>#${i + 1} ${esc(a.name)}（${esc(a.category)}）</h3>
        <p>${esc(a.description)}</p>
        <ul>
          <li><strong>适合人群：</strong>${esc(a.suitableFor.join("；"))}</li>
          <li><strong>核心协议：</strong>${esc(a.protocols.join("、"))}</li>
          <li><strong>入口链接：</strong><a href="${esc(rel(filePath, `airport/${a.slug}/index.html`))}">品牌资料页</a> · <a href="${esc(rel(filePath, `review/${a.slug}/index.html`))}">17 项深度评测</a></li>
        </ul>
      </section>`
        )
        .join("\n      ")}

      <h2>数据来源与核验时间</h2>
      <p>更新时间：${esc(db.metadata.lastUpdated)}。本榜单所有价格、设备限制与协议字段均来自以下官方公开来源：</p>
      <ul>
        ${allSources.map((u) => `<li><a href="${esc(u)}" rel="nofollow noopener" target="_blank">${esc(u)}</a></li>`).join("\n        ")}
      </ul>
    </div>
    <aside class="sidebar">
      <div class="sidebar-box">
        <h3>四维排行榜导航</h3>
        <ul class="sidebar-links">
          ${rankLinks
            .map(
              (r) =>
                `<li><a href="${esc(rel(filePath, r.file))}"${
                  r.file === filePath ? ' style="font-weight:700"' : ""
                }>${esc(r.label)}</a></li>`
            )
            .join("\n          ")}
        </ul>
      </div>
      <div class="sidebar-box">
        <h3>交互对比与计算</h3>
        <ul class="sidebar-links">
          <li><a href="${esc(rel(filePath, "compare/index.html"))}">打开 2–4 品牌横向对比工具</a></li>
          <li><a href="${esc(rel(filePath, "blog/how-to-calculate-per-gb-cost/index.html"))}">每 GB 成本与倍率拆解文章</a></li>
        </ul>
      </div>
    </aside>
  </div>`;
}

export function buildRankingsAndBrandPages(db) {
  const pages = [];
  const airports = db.airports;

  // 1. Overall Ranking
  {
    const filePath = "ranking/overall/index.html";
    const sorted = [...airports].sort((a, b) => Number(avgScore(b)) - Number(avgScore(a)));
    const itemListSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "VPN 与机场服务综合评估排行榜",
      itemListElement: sorted.map((a, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: a.name,
        url: canonicalUrl(`review/${a.slug}/index.html`)
      }))
    };

    pages.push({
      filePath,
      title: "VPN 机场综合排行榜：基于公开官方资料与透明度评估 | jichangt.blog",
      description: "公开透明的 VPN 与机场服务综合排行榜：仅使用价格透明度、隐私审计、计费灵活性与协议现代性四项可核验维度，严禁虚构测速。",
      keywords: "vpn机场,机场排行,VPN排行榜",
      navActive: "ranking",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "综合排行榜", file: filePath }
      ],
      schemas: [itemListSchema],
      bodyHtml: rankingLayout({
        filePath,
        h1: "VPN 与机场服务综合评估排行榜",
        subtitle: "不卖榜、不虚构跑分：所有名次均按公开可核验四维指标加权得出。",
        quickConclusion:
          "在当前已核验的 5 个服务中，Mullvad VPN（95.3 分）与 IVPN（95.3 分，按透明/匿名加权并列第一梯队）在价格透明度和无捆绑月付灵活度上表现突出；Proton VPN（92.5 分）兼具免费档、140+ 国家覆盖与 Stealth 抗审查协议；Surfshark 与 NordVPN 则适合需要多设备与长周期折扣的用户。",
        criteriaHtml: `<p>综合分由以下 4 项可核验客观维度等权平均（各 25%）：</p>
        <ul>
          <li><strong>定价透明度（25%）</strong>：是否明码标价、是否存在续费大幅涨价或复杂捆绑套路。</li>
          <li><strong>隐私与无日志架构（25%）</strong>：匿名注册能力、RAM-only 无盘服务器及公开审计记录。</li>
          <li><strong>计费灵活性（25%）</strong>：是否支持周付/月付或免费入门，而不是强制绑定 2 年。</li>
          <li><strong>协议现代性（25%）</strong>：是否原生支持 WireGuard、抗审查混淆（如 Stealth）或抗量子加密。</li>
        </ul>
        <p class="callout callout-warn">注意：由于未对上述品牌在大陆三网环境下执行连续实测，<strong>实测网速、丢包率与实时流媒体解锁均不参与评分（标注为「尚未核实」）</strong>。</p>`,
        sortedAirports: sorted,
        scoreLabel: "公开维度均分",
        scoreFn: (a) => `${avgScore(a)} / 100`,
        db
      })
    });
  }

  // 2. Value Ranking (/ranking/value/index.html)
  {
    const filePath = "ranking/value/index.html";
    const sorted = [...airports].sort((a, b) => a.startingPrice - b.startingPrice);
    const calcHtml = `
      <h2>交互式：性价比机场每 GB 真实单价计算器</h2>
      <p>很多按流量计费的机场在宣传时会混淆“月付/年付”、“节点倍率”和“不限时流量包”。你可以在下方输入任意套餐参数，即时核算真实每 GB 成本：</p>
      <div class="card card-muted" style="margin-bottom:1.5rem">
        <div class="grid grid-4" style="gap:0.75rem">
          <div>
            <label for="calc-price" style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:0.25rem">套餐实付价格（元/美元）</label>
            <input id="calc-price" class="form-control" type="number" step="0.01" value="20" style="width:100%">
          </div>
          <div>
            <label for="calc-gb" style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:0.25rem">标称总流量（GB）</label>
            <input id="calc-gb" class="form-control" type="number" step="1" value="100" style="width:100%">
          </div>
          <div>
            <label for="calc-mult" style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:0.25rem">常用节点倍率（如 1 / 2）</label>
            <input id="calc-mult" class="form-control" type="number" step="0.1" value="1.5" style="width:100%">
          </div>
          <div>
            <label for="calc-cycle" style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:0.25rem">计费周期类型</label>
            <select id="calc-cycle" style="width:100%">
              <option value="monthly">月付周期</option>
              <option value="annual">年付周期</option>
              <option value="unlimited-time">不限时流量包</option>
            </select>
          </div>
        </div>
        <div style="margin-top:0.85rem;display:flex;flex-wrap:wrap;gap:0.75rem;align-items:center">
          <button type="button" id="gb-calc-btn" class="btn btn-primary btn-sm">立即计算每 GB 成本</button>
          <span id="gb-calc-result" style="font-size:0.93rem"></span>
        </div>
      </div>`;

    pages.push({
      filePath,
      title: "性价比机场与单价核算排行榜：月付/年付/倍率对比 | jichangt.blog",
      description: "提供官方性价比排行与每 GB 成本核算工具：严格区分月付、年付、不限时流量包与节点倍率折算，不将未核实套餐强行排序。",
      keywords: "性价比机场,每GB单价,VPN性价比排行",
      navActive: "ranking",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "排行榜", file: "ranking/overall/index.html" },
        { label: "性价比排行榜", file: filePath }
      ],
      bodyHtml: rankingLayout({
        filePath,
        h1: "性价比机场与每 GB 成本核算排行榜",
        subtitle: "用透明公式识别真实成本：区分月付、年付、不限流量与倍率流量陷阱。",
        quickConclusion:
          "本站当前已核验的 5 个商业 VPN 均采用「不限月流量」模型（无按 GB 计费档，故不虚构每 GB 数值）。若按单设备月均摊成本看：Proton VPN 免费版（$0/1 台）门槛最低；Surfshark 2 年付（约 $2.49/月不限设备）在多设备摊薄下最低；月付党性价比最高的是固定 €5/月的 Mullvad 与 $6/月的 IVPN。",
        criteriaHtml: `<p>核心核算准则（符合《编辑政策》）：</p>
        <ul>
          <li><strong>公式</strong>：<code>每 GB 单价 = 周期实付价格 ÷（标称可用流量 ÷ 节点倍率）</code>。</li>
          <li><strong>月付与年付严格区分</strong>：禁止用 2 年预付均摊单价冒充“月付价格”。</li>
          <li><strong>不限时套餐单列</strong>：不限时一次性流量包无固定月重置期，不得与月付套餐混排。</li>
          <li><strong>未核实套餐禁入排序</strong>：第三方代理机场若未完成套餐与倍率核验，绝不参与自动排榜。</li>
        </ul>`,
        sortedAirports: sorted,
        scoreLabel: "入门起步价（已区分周期）",
        scoreFn: (a) => (a.startingPrice === 0 ? "$0（免费入门档）" : `${a.currency} ${a.startingPrice}`),
        extraMainHtml: calcHtml,
        db
      })
    });
  }

  // 3. Budget Ranking
  {
    const filePath = "ranking/budget/index.html";
    const sorted = [...airports].sort((a, b) => a.startingPrice - b.startingPrice);
    pages.push({
      filePath,
      title: "低预算 VPN 价格对比榜：月付与长期方案门槛整理 | jichangt.blog",
      description: "按真实起步门槛与单月现金支出排序的低预算 VPN 榜单，清楚区分 0 元免费档、$2 周付、€5 月付与 2 年预付门槛。",
      keywords: "便宜VPN排行榜,低预算机场",
      navActive: "ranking",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "排行榜", file: "ranking/overall/index.html" },
        { label: "低预算排行榜", file: filePath }
      ],
      bodyHtml: rankingLayout({
        filePath,
        h1: "低预算 VPN 与入门门槛对比排行榜",
        subtitle: "看清首次掏钱需要多少现金，避免被“折合每月 2 美元、实则一次预付两年”的话术误导。",
        quickConclusion:
          "零现金尝试首选 Proton VPN Free（$0）；短周期低现金支出首选 IVPN Standard 周付（$2/周）或 Mullvad 单月付（€5/月）；若能接受一次预付 2 年且有多台设备共享需求，Surfshark（约 $2.49/月起）和 NordVPN Basic（约 $2.88–$3.49/月起）均摊月费较低。",
        criteriaHtml: `<p>本榜按“官方最低标价门槛”升序排列，并在表格中同时注明其真实计费周期（免费 / 周付 / 月付 / 2 年预付）。</p>`,
        sortedAirports: sorted,
        scoreLabel: "最低起步标价",
        scoreFn: (a) => (a.startingPrice === 0 ? "$0 / Free" : `${a.currency} ${a.startingPrice}`),
        db
      })
    });
  }

  // 4. Stability Ranking
  {
    const filePath = "ranking/stable/index.html";
    const sorted = [...airports].sort((a, b) => b.scores.protocolModernity - a.scores.protocolModernity);
    pages.push({
      filePath,
      title: "VPN 协议与基础架构稳定性对比榜 | jichangt.blog",
      description: "从 WireGuard 架构、Stealth/NordWhisper 抗审查混淆协议、RAM-only 无盘节点维度对比稳定性潜力（注明实测尚未核实）。",
      keywords: "稳定机场排行榜,抗干扰VPN协议",
      navActive: "ranking",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "排行榜", file: "ranking/overall/index.html" },
        { label: "稳定性排行榜", file: filePath }
      ],
      bodyHtml: rankingLayout({
        filePath,
        h1: "协议安全与基础架构透明度排行榜",
        subtitle: "依据公开协议栈、混淆支持与无盘服务器架构排序；实际大陆联通率统一标注为尚未核实。",
        quickConclusion:
          "Proton VPN（95 分）凭借 WireGuard + Smart Protocol + 专用 Stealth 抗审查协议位居协议容灾前列；NordVPN（93 分）具备 NordLynx 与 NordWhisper 混淆及后量子加密；Mullvad（92 分）提供 DAITA 抗流量分析与 Bridge 桥接。",
        criteriaHtml: `<p>本榜衡量的是“客户端与服务端在协议设计上的容灾与抗干扰能力”，而非主观宣传的“永不断线”。真实网络丢包受本地运营商出口影响巨大，需用户结合自身网络验证。</p>`,
        sortedAirports: sorted,
        scoreLabel: "协议现代性评分",
        scoreFn: (a) => `${a.scores.protocolModernity} / 100`,
        db
      })
    });
  }

  // 5. Brand Profile Pages (/airport/[slug]/index.html)
  for (const a of airports) {
    const filePath = `airport/${a.slug}/index.html`;
    const others = airports.filter((x) => x.id !== a.id);
    const bodyHtml = `
    <section class="page-head">
      <div class="container">
        <span class="badge badge-official">官方公开资料已核验 · 实测状态：尚未核实</span>
        <h1 style="margin-top:0.5rem">${esc(a.name)} 品牌档案与核验参数</h1>
        <p class="section-subtitle">${esc(a.description)}</p>
        <div class="page-meta">
          <span>分类：${esc(a.category)}</span>
          <span>最后核验日期：${esc(a.lastVerified)}</span>
          <span>官方来源：<a href="${esc(a.officialUrl)}" rel="nofollow noopener" target="_blank">${esc(a.officialUrl)}</a></span>
        </div>
      </div>
    </section>
    <div class="container article-layout">
      <div class="article-body">
        <h2>核心档案参数</h2>
        <ul class="spec-list" style="margin-bottom:1.25rem">
          <li><span class="spec-label">品牌名称</span><span class="spec-value">${esc(a.name)}</span></li>
          <li><span class="spec-label">收费模式</span><span class="spec-value">${esc(a.billingCycleLabel)}</span></li>
          <li><span class="spec-label">流量限制</span><span class="spec-value">${esc(a.trafficLabel)}</span></li>
          <li><span class="spec-label">支持协议</span><span class="spec-value">${esc(a.protocols.join("、"))}</span></li>
          <li><span class="spec-label">节点范围</span><span class="spec-value">${esc(a.regionCountLabel)}</span></li>
          <li><span class="spec-label">设备限制</span><span class="spec-value">${esc(a.deviceLimit)}</span></li>
          <li><span class="spec-label">AI 工具适配状态</span><span class="spec-value">${esc(a.aiSupport.join("；"))}</span></li>
          <li><span class="spec-label">流媒体适配状态</span><span class="spec-value">${esc(a.streamingSupport.join("；"))}</span></li>
        </ul>

        <h2>官方套餐明细表</h2>
        <div class="table-wrap" style="margin-bottom:1.25rem">
          <table>
            <thead>
              <tr>
                <th>套餐名称</th>
                <th>计费周期</th>
                <th>官方价格</th>
                <th>流量与倍率说明</th>
                <th>备注</th>
              </tr>
            </thead>
            <tbody>
              ${a.plans
                .map(
                  (p) => `<tr>
                <td><strong>${esc(p.name)}</strong></td>
                <td>${esc(p.cycle)}</td>
                <td>${esc(p.currency)} ${esc(p.price)}</td>
                <td>${esc(p.trafficNote)}（${esc(p.multiplierNote)}）</td>
                <td>${esc(p.notes)}</td>
              </tr>`
                )
                .join("\n              ")}
            </tbody>
          </table>
        </div>

        <h2>优点与注意事项</h2>
        <div class="pros-cons" style="margin-bottom:1.25rem">
          <div class="pros-box">
            <strong>主要优点（官方可核验）</strong>
            <ul>${a.advantages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          </div>
          <div class="cons-box">
            <strong>缺点与风险提示</strong>
            <ul>${a.disadvantages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          </div>
        </div>

        <h2>尚未核实的数据项（严禁脑补）</h2>
        <div class="callout callout-warn">
          <div class="callout-title">未完成实测字段清单</div>
          <ul style="margin:0">${a.unverifiedFields.map((x) => `<li>${esc(x)}：<strong>尚未核实</strong></li>`).join("")}</ul>
        </div>

        <h2>适合人群与来源</h2>
        <ul>${a.suitableFor.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <p><strong>参考来源：</strong></p>
        <ul>${a.sources.map((s) => `<li><a href="${esc(s)}" rel="nofollow noopener" target="_blank">${esc(s)}</a></li>`).join("")}</ul>

        <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1.25rem">
          <a class="btn btn-primary" href="${esc(rel(filePath, `review/${a.slug}/index.html`))}">阅读 ${esc(a.name)} 17 项深度评测</a>
          <a class="btn btn-outline" href="${esc(rel(filePath, "compare/index.html"))}">加入横向对比工具</a>
        </div>
      </div>

      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>其他已核验品牌</h3>
          <ul class="sidebar-links">
            ${others.map((o) => `<li><a href="${esc(rel(filePath, `airport/${o.slug}/index.html`))}">${esc(o.name)}</a></li>`).join("")}
          </ul>
        </div>
        <div class="sidebar-box">
          <h3>相关排行榜</h3>
          <ul class="sidebar-links">
            <li><a href="${esc(rel(filePath, "ranking/overall/index.html"))}">综合排行榜</a></li>
            <li><a href="${esc(rel(filePath, "ranking/value/index.html"))}">性价比排行榜</a></li>
            <li><a href="${esc(rel(filePath, "ranking/budget/index.html"))}">低预算排行榜</a></li>
          </ul>
        </div>
      </aside>
    </div>`;

    pages.push({
      filePath,
      title: `${a.name} 品牌资料页：官方价格、设备限制与协议清单 | jichangt.blog`,
      description: `查看 ${a.name} 的官方公开价格（${a.billingCycleLabel}）、支持协议（${a.protocols.join("/")}）、设备限制与尚未核实字段清单。`,
      keywords: `${a.name},VPN资料,${a.name}价格`,
      navActive: "review",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "品牌档案", file: "ranking/overall/index.html" },
        { label: a.name, file: filePath }
      ],
      bodyHtml
    });
  }

  // 6. Deep Independent Reviews (/review/[slug]/index.html) - Strict 17-section template
  for (const a of airports) {
    const filePath = `review/${a.slug}/index.html`;
    const others = airports.filter((x) => x.id !== a.id);
    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: `${a.name} 深度评测与核验报告`,
      datePublished: a.lastVerified,
      dateModified: a.lastVerified,
      author: { "@type": "Organization", name: "jichangt.blog 编辑部" },
      publisher: { "@type": "Organization", name: "jichangt.blog" },
      mainEntityOfPage: canonicalUrl(filePath)
    };

    const bodyHtml = `
    <section class="page-head">
      <div class="container">
        <span class="badge badge-official">评测类型：官方公开资料核验 + 编辑结构化整理</span>
        <h1 style="margin-top:0.5rem">${esc(a.name)} 深度评测与核验报告</h1>
        <p class="section-subtitle">本评测严格区隔「官方公开资料」「编辑整理资料」「实际测试结果」与「尚未核实资料」，绝不把官方宣传当作实测。</p>
        <div class="page-meta">
          <span>核验状态：${esc(a.testStatus)}</span>
          <span>最后核验日期：${esc(a.lastVerified)}</span>
          <span>品牌档案：<a href="${esc(rel(filePath, `airport/${a.slug}/index.html`))}">${esc(a.name)} 资料页</a></span>
        </div>
      </div>
    </section>

    <div class="container article-layout">
      <article class="article-body">
        <div class="callout">
          <div class="callout-title">4. 一句话结论</div>
          <p style="margin:0">${esc(a.name)} 属于「${esc(a.category)}」，核心标签为「${esc(a.shortTag)}」。按官方公开资料看，它在<strong>${esc(a.advantages[0])}</strong>方面优势明确；但在购买前必须留意<strong>${esc(a.disadvantages[0])}</strong>。本站尚未完成其在大陆当前网络环境下的连续测速，因此测速与实时流媒体表现标注为<strong>「尚未核实」</strong>。</p>
        </div>

        <h2>5. 服务基本介绍（官方公开资料）</h2>
        <p>${esc(a.description)}</p>
        <p>资料分级说明：以下基础定价、设备数量与协议描述均来源于 <a href="${esc(a.officialUrl)}" rel="nofollow noopener" target="_blank">${esc(a.officialUrl)}</a> 的公开文档；优缺点归类与场景适配为编辑整理资料。</p>

        <h2>6. 套餐价格表（官方公开资料）</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>套餐</th>
                <th>计费周期</th>
                <th>官方标价</th>
                <th>流量与设备说明</th>
              </tr>
            </thead>
            <tbody>
              ${a.plans
                .map(
                  (p) => `<tr>
                <td>${esc(p.name)}</td>
                <td>${esc(p.cycle)}</td>
                <td>${esc(p.currency)} ${esc(p.price)}</td>
                <td>${esc(p.trafficNote)}</td>
              </tr>`
                )
                .join("\n              ")}
            </tbody>
          </table>
        </div>

        <h2>7. 节点与线路资料</h2>
        <ul>
          <li><strong>覆盖范围（官方资料）</strong>：${esc(a.regions.join("；"))}</li>
          <li><strong>传输协议（官方资料）</strong>：${esc(a.protocols.join("、"))}</li>
          <li><strong>大陆三网晚高峰延迟与丢包（实际测试结果）</strong>：<span class="badge badge-unverified">尚未核实（未执行实网采样）</span></li>
        </ul>

        <h2>8. 客户端与平台支持</h2>
        <p><strong>设备限制：</strong>${esc(a.deviceLimit)}。主流桌面（Windows / macOS / Linux）与移动系统（iOS / Android）均以官网分发独立客户端为主，配置方法可结合本站 <a href="${esc(rel(filePath, "guides/index.html"))}">新手使用教程中心</a>。</p>

        <h2>9. AI 与流媒体支持（严格区分声明与实测）</h2>
        <ul>
          <li><strong>AI 工具访问</strong>：${esc(a.aiSupport.join("；"))}</li>
          <li><strong>流媒体解锁</strong>：${esc(a.streamingSupport.join("；"))}</li>
        </ul>

        <h2>10. 优点分析（编辑整理资料）</h2>
        <ul>${a.advantages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>

        <h2>11. 缺点与局限性分析（编辑整理资料）</h2>
        <ul>${a.disadvantages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>

        <h2>12. 适合人群</h2>
        <ul>${a.suitableFor.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>

        <h2>13. 购买前注意事项</h2>
        <ol>
          <li>确认退款条款适用条件与支付渠道差异（例如部分隐私支付方式不支持原路退款）。</li>
          <li>区分首期促销折扣与后续自动续费标准价，按需关闭不需要的自动续费。</li>
          <li>若处于高度受限网络环境，建议先通过低成本短周期（或免费体验档）验证当地运营商可用性，勿盲目大额预付。</li>
        </ol>

        <h2>14. 常见问题（FAQ）</h2>
        <div class="faq-list">
          <details class="faq-item" open>
            <summary>${esc(a.name)} 是否有限制每月 GB 流量？</summary>
            <p>根据官方公开说明，${esc(a.trafficLabel)}，不存在传统代理机场常见的 1.5x/2x 节点倍率扣费机制。</p>
          </details>
          <details class="faq-item" open>
            <summary>${esc(a.name)} 在中国大陆今天一定能直连使用吗？</summary>
            <p><strong>尚未核实</strong>。本站未在近期于大陆三网环境下进行连续采样，且受本地运营商策略动态变化影响，无法承诺任何时刻的直连可用率。</p>
          </details>
        </div>

        <h2>15. 相关机场与品牌比较</h2>
        <p>你可以将 ${esc(a.name)} 与 ${others
          .slice(0, 3)
          .map((o) => `<a href="${esc(rel(filePath, `review/${o.slug}/index.html`))}">${esc(o.name)}</a>`)
          .join("、")} 一起放进 <a href="${esc(rel(filePath, "compare/index.html"))}">横向比较工具</a> 同屏对比，或查看 <a href="${esc(rel(filePath, "ranking/overall/index.html"))}">综合排行榜</a>。</p>

        <h2>16. 数据来源</h2>
        <ul>${a.sources.map((s) => `<li><a href="${esc(s)}" rel="nofollow noopener" target="_blank">${esc(s)}</a></li>`).join("")}</ul>

        <h2>17. 最后核验日期与资料状态汇总</h2>
        <p>最后核验日期：<strong>${esc(a.lastVerified)}</strong>。尚未核实清单：${esc(a.unverifiedFields.join("；"))}。</p>
      </article>

      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>本评测目录</h3>
          <ul class="sidebar-links">
            <li><a href="${esc(rel(filePath, `airport/${a.slug}/index.html`))}">${esc(a.name)} 参数速查档案</a></li>
            <li><a href="${esc(rel(filePath, "compare/index.html"))}">多品牌横向对比工具</a></li>
            <li><a href="${esc(rel(filePath, "ranking/value/index.html"))}">性价比与单价核算榜</a></li>
          </ul>
        </div>
        <div class="sidebar-box">
          <h3>全部独立评测</h3>
          <ul class="sidebar-links">
            ${airports
              .map(
                (x) =>
                  `<li><a href="${esc(rel(filePath, `review/${x.slug}/index.html`))}"${
                    x.id === a.id ? ' style="font-weight:700"' : ""
                  }>${esc(x.name)} 评测</a></li>`
              )
              .join("")}
          </ul>
        </div>
      </aside>
    </div>`;

    pages.push({
      filePath,
      title: `${a.name} 深度资料评测与核验报告 | jichangt.blog`,
      description: `${a.name} 客观评测：官方套餐价格（${a.billingCycleLabel}）、协议架构、设备限制、优缺点、购买注意事项及未核实实测提示。`,
      keywords: `${a.name}评测,${a.name}怎么样,${a.name}价格`,
      ogType: "article",
      navActive: "review",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "深度评测", file: "ranking/overall/index.html" },
        { label: `${a.name} 评测`, file: filePath }
      ],
      schemas: [articleSchema],
      bodyHtml
    });
  }

  return pages;
}
