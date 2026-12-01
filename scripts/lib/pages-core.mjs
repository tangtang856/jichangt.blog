import { SITE, esc, rel, renderPager, renderRelatedBox } from "./layout.mjs";

function renderAirportCard(airport, fromFile) {
  const statusBadge =
    airport.testStatus === "official-data"
      ? '<span class="badge badge-official">参考资料已核对</span>'
      : '<span class="badge badge-unverified">尚未核实</span>';

  const affLink = airport.affiliateUrl || airport.officialUrl;
  const couponBadge = airport.coupon
    ? `<span class="badge badge-verified">优惠码：${esc(airport.coupon)}</span>`
    : "";

  return `<article class="card">
    <div class="card-header">
      <div>
        <h3 class="card-title"><a href="${esc(rel(fromFile, `airport/${airport.slug}/index.html`))}">${esc(airport.name)}</a></h3>
        <div style="font-size:0.84rem;color:var(--muted)">${esc(airport.lineType || airport.category)} · ${esc(airport.shortTag)}</div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:0.35rem;justify-content:flex-end">
        ${couponBadge}
        ${statusBadge}
      </div>
    </div>
    <p style="font-size:0.93rem;margin:0">${esc(airport.description)}</p>
    <ul class="spec-list">
      <li><span class="spec-label">起步价格</span><span class="spec-value">${esc(airport.billingCycleLabel)}</span></li>
      <li><span class="spec-label">套餐流量</span><span class="spec-value">${esc(airport.trafficLabel)}</span></li>
      <li><span class="spec-label">每 GB 折算</span><span class="spec-value">${esc(airport.perGbLabel)}</span></li>
      <li><span class="spec-label">线路 / 协议</span><span class="spec-value">${esc(airport.lineType)} · ${esc(airport.protocols.join(" / "))}</span></li>
      <li><span class="spec-label">设备限制</span><span class="spec-value">${esc(airport.deviceLimit)}</span></li>
      <li><span class="spec-label">适合人群</span><span class="spec-value">${esc(airport.suitableFor[0])}</span></li>
    </ul>
    <div class="pros-cons">
      <div class="pros-box">
        <strong>主要优点</strong>
        <ul>${airport.advantages.slice(0, 2).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>
      <div class="cons-box">
        <strong>注意事项</strong>
        <ul>${airport.disadvantages.slice(0, 2).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>
    </div>
    <div class="card-footer">
      <span style="font-size:0.8rem;color:var(--muted)">核对日期：${esc(airport.lastVerified)} · 实测：尚未核实</span>
      <div style="display:flex;flex-wrap:wrap;gap:0.45rem">
        <a class="btn btn-outline btn-sm" href="${esc(rel(fromFile, `review/${airport.slug}/index.html`))}">查看详情</a>
        <a class="btn btn-primary btn-sm" href="${esc(affLink)}" target="_blank" rel="noopener noreferrer nofollow">直达官网</a>
      </div>
    </div>
  </article>`;
}

export function buildCorePages(db) {
  const pages = [];
  const airports = db.airports;

  // 1. Homepage (Strict 13-section order)
  {
    const filePath = "index.html";
    const faqItems = [
      {
        q: "新手找机场推荐或梯子推荐，应该优先月付还是年付？",
        a: "强烈建议首次购买优先选择纯月付（例如微风网络 ¥8/月起、飞V ¥4.9/月起、飞猫云月付 ¥16/350GB 等），确认当地宽带与晚高峰线路质量稳定后再考虑长周期方案，切忌盲目一次预付高额年费。"
      },
      {
        q: "为什么 jichangt.blog 不直接给出“大陆晚高峰实测速度跑分”？",
        a: "根据我们的编辑政策，未由本站团队在真实网络环境下完成多时段连续采样的测速数值一律标注为「尚未核实」，绝不复制第三方跑分表冒充本站实测结果。"
      },
      {
        q: "性价比机场的每 GB 真实单价应该怎么计算？",
        a: "公式为：每 GB 真实成本 = 周期实际支付金额 ÷（套餐基础流量 ÷ 常用节点倍率）。同时必须严格区分月付、年付折算（如飞猫云 ¥7/月起、萤火虫 ¥8/月属于年付折算）以及不限时流量包（如飞V ¥29/200GB）。"
      },
      {
        q: "购买机场节点前应该检查哪些关键项？",
        a: "至少核对 4 项：1）传输协议与客户端是否匹配（VLESS / Trojan / Shadowsocks 与 Clash Verge Rev / Shadowrocket）；2）同时在线设备数（如 3–8 台）；3）是否有优惠码及实际结账周期；4）节点倍率与退款说明。"
      }
    ];

    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE.name,
      url: `${SITE.baseUrl}/`,
      description: "聚焦机场推荐、机场节点参数核对、性价比机场每 GB 单价核算与客户端配置教程的中文资讯平台。"
    };
    const orgSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "jichangt.blog 编辑部",
      url: `${SITE.baseUrl}/`,
      sameAs: ["https://github.com/tangtang856/jichangt.blog"]
    };
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a }
      }))
    };

    // Preserve the exact 1-14 order configured in data/airports.json
    const ranked = [...airports];
    const featured = airports.slice(0, 6);

    const bodyHtml = `
    <!-- Section 2: Split Editorial Hero + Quick Index Ledger -->
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <span class="hero-kicker">jichangt.blog // 2026 中文节点与 VPN 资料库</span>
          <h1>机场推荐与 VPN 节点客观选型指南</h1>
          <p class="hero-lead">
            聚焦<strong>机场推荐</strong>、<strong>机场节点</strong>架构对比与<strong>性价比机场</strong>真实单价核算。我们把 14 家机场的套餐价格、月流量、线路协议与优惠信息浓缩为可查账本，配合每 GB 成本计算器与四端配置教程，帮你避开“年付套路”和虚构跑分。
          </p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${esc(rel(filePath, "recommend/index.html"))}">按场景筛选推荐</a>
            <a class="btn btn-outline" href="${esc(rel(filePath, "ranking/value/index.html"))}">每 GB 单价排行榜</a>
            <a class="btn btn-outline" href="${esc(rel(filePath, "compare/index.html"))}">2–4 家横向对比</a>
            <a class="btn btn-outline" href="${esc(rel(filePath, "guides/index.html"))}">新手配置教程</a>
          </div>
          <p class="hero-meta">
            <strong>核验口径：</strong>价格、流量与节点测速参考表提取自公开参考资料（最近核对 ${esc(db.metadata.lastUpdated)}，含推广链接披露）；本站独立连续实测目前标为「尚未核实」。
          </p>
        </div>

        <aside class="hero-panel" aria-label="本期核心品牌速查账本">
          <div class="hero-panel-head">
            <span>速查账本 · TOP 6 收录顺位</span>
            <a href="${esc(rel(filePath, "ranking/overall/index.html"))}">全部 14 家 →</a>
          </div>
          ${ranked
            .slice(0, 6)
            .map(
              (a, i) => `<div class="ledger-row">
            <span class="ledger-rank">#${i + 1}</span>
            <div style="flex:1;min-width:0">
              <a href="${esc(rel(filePath, `review/${a.slug}/index.html`))}"><strong>${esc(a.name)}</strong></a>
              <div style="font-size:0.78rem;color:var(--muted)">${esc(a.lineType)} · ${esc(a.trafficLabel)}</div>
            </div>
            <span class="ledger-price">¥${esc(a.startingPrice)}/月起</span>
          </div>`
            )
            .join("\n          ")}
          <div style="margin-top:auto;padding-top:0.75rem;display:flex;justify-content:space-between;font-size:0.82rem">
            <span style="color:var(--muted)">纯月付最低：<strong class="num">¥4.9/月</strong>（飞V）</span>
            <a href="${esc(rel(filePath, "ranking/value/index.html"))}">单价低至 ¥0.040/GB →</a>
          </div>
        </aside>
      </div>
    </section>

    <!-- Section 3: Quick Answers (4-Column Numbered Editorial Strip) -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>快速答案：选型前先搞懂这 4 个核心问题</h2>
            <p class="section-subtitle">横向编号速读区——把复杂术语压缩成可直接执行的判断标准。</p>
          </div>
          <a href="${esc(rel(filePath, "blog/how-to-choose-airport-vpn/index.html"))}">完整 6 步选型清单 →</a>
        </div>
        <div class="strip-4">
          <div class="strip-cell">
            <span class="strip-num">01</span>
            <h3>新手应该如何选择？</h3>
            <p style="font-size:0.9rem">优先纯月付低门槛方案（飞V ¥4.9/月、微风网络 ¥8/月或飞猫云月付 ¥16/350GB），本地网络试跑稳定后再考虑年付。</p>
            <a href="${esc(rel(filePath, "recommend/beginner/index.html"))}">新手入门专题 →</a>
          </div>
          <div class="strip-cell">
            <span class="strip-num">02</span>
            <h3>哪些因素最值得关注？</h3>
            <p style="font-size:0.9rem">依次看四项：线路架构（IEPL/IPLC 专线 vs 中转）、传输协议（VLESS/Trojan/SS）、同时在线设备数及真实结算周期。</p>
            <a href="${esc(rel(filePath, "blog/airport-node-protocols-compared/index.html"))}">协议技术对比 →</a>
          </div>
          <div class="strip-cell">
            <span class="strip-num">03</span>
            <h3>如何判断套餐是否划算？</h3>
            <p style="font-size:0.9rem">套用公式 <code>每GB成本 = 价格 ÷ (流量 ÷ 倍率)</code>。严格区分“年付折算月均”与“不限时包”，不拿年付均价和月付混比。</p>
            <a href="${esc(rel(filePath, "ranking/value/index.html"))}">单价计算器 →</a>
          </div>
          <div class="strip-cell">
            <span class="strip-num">04</span>
            <h3>购买前应该检查什么？</h3>
            <p style="font-size:0.9rem">确认客户端适配（Clash Verge Rev / Shadowrocket）、设备并发上限（3–8 台）与优惠码，并使用独立备用邮箱注册。</p>
            <a href="${esc(rel(filePath, "blog/how-to-avoid-runaway-airports/index.html"))}">避坑 8 项检查 →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: Featured Recommendations -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>精选推荐品牌档案（按收录顺位 #1–#6）</h2>
            <p class="section-subtitle">展示价格、流量、每 GB 折算、线路类型与注意事项，点击即可查看详细测评或官网直达。</p>
          </div>
          <a href="${esc(rel(filePath, "ranking/overall/index.html"))}">查看全部 14 家排行 →</a>
        </div>
        <div class="grid grid-2">
          ${featured.map((a) => renderAirportCard(a, filePath)).join("\n          ")}
        </div>
      </div>
    </section>

    <!-- Section 5: Overall Ranking -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>14 家机场综合评估排行榜</h2>
            <p class="section-subtitle">按本站编辑收录顺位（#1–#14）展示全部 14 家机场的价格、流量、线路与直达入口；未核实实测速度不虚构跑分。</p>
          </div>
          <a href="${esc(rel(filePath, "ranking/overall/index.html"))}">进入综合榜单页 →</a>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>排名</th>
                <th>品牌</th>
                <th>套餐价格</th>
                <th>月度流量</th>
                <th>线路类型</th>
                <th>适合人群</th>
                <th>详情 / 官网</th>
              </tr>
            </thead>
            <tbody>
              ${ranked
                .map(
                  (a, idx) => `<tr>
                <td class="num"><strong>#${idx + 1}</strong></td>
                <td><a href="${esc(rel(filePath, `airport/${a.slug}/index.html`))}"><strong>${esc(a.name)}</strong></a>${a.coupon ? `<br><span class="badge badge-verified">券: ${esc(a.coupon)}</span>` : ""}</td>
                <td class="num">${esc(a.billingCycleLabel)}</td>
                <td>${esc(a.trafficLabel)}<br><span class="num" style="font-size:0.8rem;color:var(--muted)">${esc(a.perGbLabel)}</span></td>
                <td>${esc(a.lineType)}</td>
                <td>${esc(a.suitableFor[0])}</td>
                <td class="cell-nowrap"><span class="table-actions"><a href="${esc(rel(filePath, `review/${a.slug}/index.html`))}">评测</a><span aria-hidden="true">·</span><a href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">官网</a></span></td>
              </tr>`
                )
                .join("\n              ")}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Section 6: Choose by Need (Bento Grid) -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>按使用需求选择专题</h2>
            <p class="section-subtitle">每个专题对应独立搜索意图，直接进入对应筛选清单。</p>
          </div>
        </div>
        <div class="bento-grid">
          <div class="bento-item">
            <h3>低预算与平价方案</h3>
            <p style="font-size:0.9rem;margin:0">涵盖 ¥4.9–¥16 月付起步与年付折算低门槛方案，控制月度开支。</p>
            <a href="${esc(rel(filePath, "recommend/budget/index.html"))}">进入低预算专题 →</a>
          </div>
          <div class="bento-item">
            <h3>高端专线与跨境办公</h3>
            <p style="font-size:0.9rem;margin:0">聚焦 IEPL / IPLC 纯专线架构与 5–8 台多设备并发。</p>
            <a href="${esc(rel(filePath, "recommend/premium/index.html"))}">进入高端专线专题 →</a>
          </div>
          <div class="bento-item">
            <h3>新手入门梯子推荐</h3>
            <p style="font-size:0.9rem;margin:0">低试错月付起步与 Clash / Shadowrocket / 自研客户端适配。</p>
            <a href="${esc(rel(filePath, "recommend/beginner/index.html"))}">进入新手专题 →</a>
          </div>
          <div class="bento-item">
            <h3>稳定优先与抗干扰</h3>
            <p style="font-size:0.9rem;margin:0">聚焦 VLESS、Trojan 现代传输协议与双协议切换容灾思路。</p>
            <a href="${esc(rel(filePath, "recommend/stable/index.html"))}">进入稳定优先专题 →</a>
          </div>
          <div class="bento-item">
            <h3>AI 服务与开发者访问</h3>
            <p style="font-size:0.9rem;margin:0">梳理 ChatGPT、Claude 与 API 对节点 IP 纯净度与地区一致性的要求。</p>
            <a href="${esc(rel(filePath, "recommend/ai/index.html"))}">进入 AI 节点专题 →</a>
          </div>
          <div class="bento-item">
            <h3>流媒体区域与识别逻辑</h3>
            <p style="font-size:0.9rem;margin:0">解析流媒体共享 IP 与 DNS 识别原理，理性看待解锁宣传。</p>
            <a href="${esc(rel(filePath, "recommend/streaming/index.html"))}">进入流媒体专题 →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 7: Compare CTA -->
    <section class="section">
      <div class="container">
        <div class="toolbar" style="justify-content:space-between">
          <div>
            <h2 style="margin-bottom:0.25rem">14 家机场多维度横向对比工具</h2>
            <p class="section-subtitle">自由勾选 2–4 个品牌同屏对比价格、月流量、每 GB 成本、协议、设备限制与官网直达入口。</p>
          </div>
          <a class="btn btn-primary" href="${esc(rel(filePath, "compare/index.html"))}">打开横向对比工具</a>
        </div>
      </div>
    </section>

    <!-- Section 8: Latest Deep Reviews -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>独立深度评测目录（全部 14 家）</h2>
            <p class="section-subtitle">点击任意品牌查看「价格流量明细 + 节点测速参考 + 17 项核验评估」。</p>
          </div>
        </div>
        <div class="grid grid-3">
          ${airports
            .map(
              (a) => `<article class="card">
            <h3 class="card-title"><a href="${esc(rel(filePath, `review/${a.slug}/index.html`))}">${esc(a.name)} 怎么样？</a></h3>
            <p style="font-size:0.88rem;margin:0">${esc(a.billingCycleLabel)} · ${esc(a.trafficLabel)} · ${esc(a.lineType)}</p>
            <div style="font-size:0.8rem;color:var(--muted);display:flex;justify-content:space-between">
              <span>${esc(a.perGbLabel)}</span>
              <a href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">官网直达 →</a>
            </div>
          </article>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>

    <!-- Section 9, 10, 11: 3-Column Magazine Digest (Tutorials + Glossary + Articles) -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>教程中心 · 知识百科 · 深度选型文章</h2>
            <p class="section-subtitle">三栏杂志索引布局，一站直达客户端配置教程、术语解释与避坑长文。</p>
          </div>
        </div>
        <div class="digest-3">
          <div class="digest-col">
            <div class="digest-col-head">
              <h3 style="margin:0">9. 客户端教程（30 篇）</h3>
              <a href="${esc(rel(filePath, "guides/index.html"))}" style="font-size:0.84rem">全部 30 篇 →</a>
            </div>
            <ul class="digest-list">
              <li>
                <strong><a href="${esc(rel(filePath, "guides/windows/index.html"))}">Windows 端配置与分流教程</a></strong>
                <span>Clash Verge Rev / v2rayN、系统代理与 TUN 模式切换</span>
              </li>
              <li>
                <strong><a href="${esc(rel(filePath, "guides/android/index.html"))}">Android 端安装与保活教程</a></strong>
                <span>APK 来源核验、电池白名单与分应用代理</span>
              </li>
              <li>
                <strong><a href="${esc(rel(filePath, "guides/ios/index.html"))}">iOS / iPhone 客户端配置指南</a></strong>
                <span>外区 Apple ID 安全红线与 Shadowrocket 规则分流</span>
              </li>
              <li>
                <strong><a href="${esc(rel(filePath, "guides/macos/index.html"))}">macOS 客户端与终端代理设置</a></strong>
                <span>Apple Silicon 原生端与 zsh 代理环境变量</span>
              </li>
            </ul>
          </div>

          <div class="digest-col">
            <div class="digest-col-head">
              <h3 style="margin:0">10. 术语知识百科</h3>
              <a href="${esc(rel(filePath, "glossary/index.html"))}" style="font-size:0.84rem">全部 →</a>
            </div>
            <ul class="digest-list">
              <li>
                <strong><a href="${esc(rel(filePath, "glossary/iepl-iplc/index.html"))}">IEPL 与 IPLC 专线技术解析</a></strong>
                <span>内网跨境专线、公网中转与直连的成本和延迟差异</span>
              </li>
              <li>
                <strong><a href="${esc(rel(filePath, "glossary/node-multiplier/index.html"))}">节点倍率与实际流量计算规则</a></strong>
                <span>看懂 0.5x / 1x / 2x 倍率扣费，防止流量莫名见底</span>
              </li>
              <li>
                <strong><a href="${esc(rel(filePath, "glossary/tun-vs-system-proxy/index.html"))}">TUN 虚拟网卡 vs 系统代理</a></strong>
                <span>浏览器代理与全局三层接管的适用场景对比</span>
              </li>
              <li>
                <strong><a href="${esc(rel(filePath, "glossary/bgp-transit-vs-direct/index.html"))}">BGP 中转与直连线路解析</a></strong>
                <span>多线 BGP 入口如何改善跨网调度</span>
              </li>
              <li>
                <strong><a href="${esc(rel(filePath, "glossary/dns-leak-and-routing/index.html"))}">DNS 泄露与分流规则基础</a></strong>
                <span>Fake-IP 与远程 DoH 防泄露原理</span>
              </li>
            </ul>
          </div>

          <div class="digest-col">
            <div class="digest-col-head">
              <h3 style="margin:0">11. 选型文章（100 篇）</h3>
              <a href="${esc(rel(filePath, "blog/index.html"))}" style="font-size:0.84rem">全部 100 篇 →</a>
            </div>
            <ul class="digest-list">
              <li>
                <strong><a href="${esc(rel(filePath, "blog/how-to-choose-airport-vpn/index.html"))}">2026 机场与 VPN 选型 6 步清单</a></strong>
                <span>从预算、协议、设备并发到隐私风险的决策流</span>
              </li>
              <li>
                <strong><a href="${esc(rel(filePath, "blog/airport-vs-traditional-vpn/index.html"))}">商业 VPN 与代理机场的本质区别</a></strong>
                <span>计费模型、协议栈与运营透明度深度对比</span>
              </li>
              <li>
                <strong><a href="${esc(rel(filePath, "blog/how-to-calculate-per-gb-cost/index.html"))}">如何计算机场每 GB 真实单价</a></strong>
                <span>拆解月付、年付折算与不限时套餐陷阱</span>
              </li>
              <li>
                <strong><a href="${esc(rel(filePath, "blog/airport-node-protocols-compared/index.html"))}">SS/Trojan/VLESS/WireGuard 全解析</a></strong>
                <span>不同传输协议设计特点与适用网络环境</span>
              </li>
              <li>
                <strong><a href="${esc(rel(filePath, "blog/how-to-avoid-runaway-airports/index.html"))}">识别高风险机场的 8 个检查点</a></strong>
                <span>购前自查，远离低价跑路与恶意软件风险</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 12: FAQ -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>常见问题（FAQ）</h2>
            <p class="section-subtitle">针对新手在检索机场推荐、VPN 节点与套餐计费时的高频疑问。</p>
          </div>
        </div>
        <div class="faq-list">
          ${faqItems
            .map(
              (f) => `<details class="faq-item" open>
            <summary>${esc(f.q)}</summary>
            <p>${esc(f.a)}</p>
          </details>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>
    `;

    pages.push({
      filePath,
      title: "机场推荐与 VPN 节点选型指南（2026 客观核验版）| jichangt.blog",
      description:
        "jichangt.blog 收录 14 家机场节点价格与流量资料，提供客观的机场推荐、性价比机场每 GB 单价核算、VPN 节点协议解析与全平台新手教程。",
      keywords: "机场推荐,机场节点,性价比机场,梯子推荐,vpn,vpn机场,vpn节点,vpn推荐",
      navActive: "home",
      schemas: [websiteSchema, orgSchema, faqSchema],
      bodyHtml
    });
  }

  // 2. Recommend Pillar Page
  {
    const filePath = "recommend/index.html";
    const bodyHtml = `
    <section class="page-head">
      <div class="container">
        <h1>VPN 推荐与多场景梯子选型中心</h1>
        <p class="section-subtitle">不存在“唯一适合所有人”的机场或 VPN。本专题中心按预算、专线稳定诉求与业务场景划分 6 条清晰路径，帮你从 14 个品牌中精准筛选。</p>
      </div>
    </section>
    <div class="container article-layout">
      <div class="article-body">
        <h2>如何根据自己的场景选择专题入口？</h2>
        <p>在搜索 <strong>VPN 推荐</strong> 或 <strong>梯子推荐</strong> 时，预算、月度流量与是否需要 IEPL/IPLC 专线决定了完全不同的选择方向。请先点击下方最符合你当前情况的场景专题：</p>
        <div class="grid grid-2" style="margin:1.25rem 0">
          <div class="bento-item">
            <h3><a href="${esc(rel(filePath, "recommend/budget/index.html"))}">1. 低预算与平价方案</a></h3>
            <p>聚焦 ¥4.9–¥16 月付起步与低单价高流量套餐（飞V、微风网络、飞猫云、萤火虫）。</p>
          </div>
          <div class="bento-item">
            <h3><a href="${esc(rel(filePath, "recommend/premium/index.html"))}">2. 高端专线与跨境办公</a></h3>
            <p>聚焦 IEPL / IPLC 纯专线架构与 5–8 台多设备并发（隐形人、闪跃、灵猫、跨界、梯子云）。</p>
          </div>
          <div class="bento-item">
            <h3><a href="${esc(rel(filePath, "recommend/beginner/index.html"))}">3. 新手入门梯子推荐</a></h3>
            <p>低试错月付方案、自带客户端选项与新手避坑清单（微风网络、飞V、浪网等）。</p>
          </div>
          <div class="bento-item">
            <h3><a href="${esc(rel(filePath, "recommend/stable/index.html"))}">4. 高稳定性与多协议容灾</a></h3>
            <p>重点比较 VLESS、Trojan 等现代传输协议与专线/双协议线路结构。</p>
          </div>
          <div class="bento-item">
            <h3><a href="${esc(rel(filePath, "recommend/ai/index.html"))}">5. AI 工具访问节点专题</a></h3>
            <p>解析 ChatGPT、Claude 对节点 IP 纯净度与地区一致性的核心要求。</p>
          </div>
          <div class="bento-item">
            <h3><a href="${esc(rel(filePath, "recommend/streaming/index.html"))}">6. 流媒体区域访问专题</a></h3>
            <p>客观看待流媒体解锁宣传与真实 IP 池识别变化，避免被绝对承诺误导。</p>
          </div>
        </div>
        <h2>下一步建议</h2>
        <ul>
          <li>如果你追求按每 GB 单价排序，请前往 <a href="${esc(rel(filePath, "ranking/value/index.html"))}">性价比排行榜</a>。</li>
          <li>如果你已经锁定 2–4 个候选品牌，请直接打开 <a href="${esc(rel(filePath, "compare/index.html"))}">横向比较工具</a>。</li>
        </ul>
        ${renderPager(
          filePath,
          { file: "index.html", kicker: "返回入口", title: "jichangt.blog 首页" },
          { file: "recommend/budget/index.html", kicker: "第一个场景专题", title: "低预算机场与平价梯子选型方案" }
        )}
      </div>
      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>推荐榜单入口</h3>
          <ul class="sidebar-links">
            <li><a href="${esc(rel(filePath, "ranking/overall/index.html"))}">综合评估排行榜</a></li>
            <li><a href="${esc(rel(filePath, "ranking/value/index.html"))}">性价比与单价核算榜</a></li>
            <li><a href="${esc(rel(filePath, "ranking/budget/index.html"))}">低预算门槛对比榜</a></li>
            <li><a href="${esc(rel(filePath, "ranking/stable/index.html"))}">专线与协议稳定性榜单</a></li>
          </ul>
        </div>
        <div class="sidebar-box">
          <h3>全部 14 家品牌档案</h3>
          <ul class="sidebar-links">
            ${airports.map((a) => `<li><a href="${esc(rel(filePath, `airport/${a.slug}/index.html`))}">${esc(a.name)}</a></li>`).join("")}
          </ul>
        </div>
      </aside>
    </div>`;

    pages.push({
      filePath,
      title: "VPN 推荐与梯子选型中心：按预算与场景选择 | jichangt.blog",
      description: "按低预算、高端专线、新手入门、高稳定性、AI 工具与流媒体六大场景，快速从 14 家机场节点品牌中筛选适合自己的方案。",
      keywords: "vpn推荐,梯子推荐,机场推荐",
      navActive: "recommend",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "机场推荐", file: "recommend/index.html" }
      ],
      bodyHtml
    });
  }

  // 3. Six Recommend Cluster Pages
  const clusters = [
    {
      slug: "budget",
      title: "低预算梯子与平价机场选型建议：控制成本不踩坑 | jichangt.blog",
      h1: "低预算机场与平价梯子选型方案",
      desc: "适合月度预算有限的学生和轻度用户：筛选 ¥4.9–¥16 起步的月付及年付折算低门槛方案。",
      kw: "低预算机场推荐,便宜VPN,平价梯子",
      intro: "预算有限时，既要看每 GB 单价，也要看首次下单实际需要支付的现金门槛。在本次收录的 14 个品牌中，飞V（¥4.9/月）、微风网络（¥8/月）属于超低门槛纯月付；飞猫云（¥16/350GB 月付，年付折算 ¥7/月起）和萤火虫（¥16/160GB 月付，年付折算 ¥8/月）则兼顾了低成本。",
      picks: ["feiv", "breezenet", "feimaoyun", "firefly", "wuyou"],
      checklist: [
        "纯月付最低门槛：飞V 轻量入门版 ¥4.9/月（100GB）、微风网络入门版 ¥8/月（200GB，折合 ¥0.040/GB）。",
        "高流量平价月付：飞猫云畅享月付版 ¥16/月含 350GB（约 ¥0.046/GB），不强制年付。",
        "低频备用需求：飞V 提供 ¥29/200GB 不限时流量包，适合偶尔使用、避免月租浪费的用户。",
        "注意区分：飞猫云 ¥7/月与萤火虫 ¥8/月属于“年付折算月均价”，建议新手先用月付试跑后再考虑长周期。"
      ],
      nextLink: { label: "查看低预算入门排行榜", file: "ranking/budget/index.html" }
    },
    {
      slug: "premium",
      title: "高端稳定专线机场与跨境办公方案选择标准 | jichangt.blog",
      h1: "高端专线机场与远程办公选型标准",
      desc: "面向远程办公、跨境电商与高频团队协作场景，聚焦 IEPL/IPLC 纯专线与高并发设备档位。",
      kw: "高端机场推荐,IEPL专线机场,跨境办公VPN",
      intro: "对于跨境电商运营、海外团队远程协作等低容错场景，通常更关注 IEPL/IPLC 纯专线架构与较高的设备并发上限（5–8 台）。",
      picks: ["yinxingren", "flashleap", "lingmao", "kuajiecloud", "laddercloud", "wavenet"],
      checklist: [
        "多设备并发优选：隐形人（5–8 台设备，¥24/144GB 起）与浪网 WaveNet（5–8 台设备，¥30/150GB 起）。",
        "IPLC/IEPL 纯专线定位：闪跃 FlashLeap（¥24/150GB 起）、灵猫（¥25/150GB 起）、跨界（¥20/120GB 起）。",
        "大流量弹性：梯子云 LadderCloud 最高支持 500GB 方案。",
        "注：所有专线占比与实际晚高峰丢包均尚未由本站独立采样，建议先买 1 个月实测。"
      ],
      nextLink: { label: "查看综合评估排行榜", file: "ranking/overall/index.html" }
    },
    {
      slug: "beginner",
      title: "新手梯子推荐与入门选型指南：避坑与客户端说明 | jichangt.blog",
      h1: "新手梯子推荐与首次选型避坑指南",
      desc: "写给第一次接触机场与梯子的新手：推荐低试错纯月付入门方案并讲解客户端下载与防踩坑要点。",
      kw: "梯子推荐,新手VPN,第一次买机场",
      intro: "新手第一次购买机场时，最容易踩的坑是直接买高价年付或不会配置订阅链接。建议从纯月付低价格起步，并配合本站的 Windows/Android/iOS/macOS 四端教程上手。",
      picks: ["breezenet", "feiv", "feimaoyun", "wavenet", "quanqiuyun"],
      checklist: [
        "低试错入门：微风网络 Breezenet（¥8/月 200GB，优惠码 weifeng90）与飞V（¥4.9/月 100GB）。",
        "如果完全不想自己安装 Clash/Shadowrocket：可评估带自研客户端集成的浪网 WaveNet（¥30/月起，但须注意闭源客户端风险）。",
        "下单前务必阅读《购前避坑 8 项检查》，使用独立备用邮箱注册。"
      ],
      nextLink: { label: "进入新手使用教程中心", file: "guides/index.html" }
    },
    {
      slug: "stable",
      title: "高稳定性 VPN 与抗干扰协议选型指南 | jichangt.blog",
      h1: "高稳定性机场与多协议容灾选型指南",
      desc: "从 VLESS、Trojan 等现代传输协议及双协议容灾设计角度分析抗干扰能力，注明实测尚未核实。",
      kw: "稳定VPN推荐,抗封锁协议,高稳定机场",
      intro: "长期使用中的稳定性不仅取决于线路本身，也取决于客户端与服务端是否具备现代抗识别协议（如 VLESS、Trojan）以及多协议冗余切换能力。",
      picks: ["quanqiuyun", "breezenet", "muguang", "lingdongcloud", "yinxingren"],
      checklist: [
        "双协议切换：全球云同时提供 VLESS 与 Trojan 双主流协议（¥20/120GB 起，优惠码 tt88）。",
        "VLESS 协议阵营：微风网络、暮光网络、萤火虫、浪网 WaveNet。",
        "Trojan TLS 伪装阵营：灵动云、全球云。",
        "透明提示：不同运营商对 UDP/TCP 策略动态调整，本站尚未执行大陆多省市连续采样（尚未核实）。"
      ],
      nextLink: { label: "查看专线与协议稳定性榜单", file: "ranking/stable/index.html" }
    },
    {
      slug: "ai",
      title: "AI 工具访问对 VPN 节点与 IP 纯净度的要求 | jichangt.blog",
      h1: "AI 工具访问对 VPN 节点与 IP 纯净度的要求",
      desc: "解析访问 ChatGPT、Claude 与海外 AI API 时为何容易触发风控验证，以及挑选机场节点时的注意事项。",
      kw: "AI专用VPN节点,ChatGPT节点,Claude VPN",
      intro: "使用 ChatGPT、Claude 及各类海外 AI 开发接口时，平台对出口 IP 的地区一致性与并发风控尤为敏感。即便同一家机场，不同时间段不同节点的 IP 质量也会浮动。",
      picks: ["yinxingren", "breezenet", "lingmao", "muguang"],
      checklist: [
        "优先固定使用日本、新加坡或美国等目标地区的单一稳定节点，避免同一账号几分钟内跨多个大洲切换。",
        "终端调用 AI API（curl / Python SDK / Claude Code）时，需在桌面端启用 TUN 模式或配置终端代理变量。",
        "声明：本站未对上述品牌各节点当前的实际 AI 拦截率进行实测，统一标注为「尚未核实」。"
      ],
      nextLink: { label: "阅读 TUN 模式与系统代理区别", file: "glossary/tun-vs-system-proxy/index.html" }
    },
    {
      slug: "streaming",
      title: "流媒体平台对 VPN 节点与 IP 归属的识别逻辑 | jichangt.blog",
      h1: "流媒体平台对 VPN 节点与 IP 归属的识别逻辑",
      desc: "了解 Netflix、YouTube 等流媒体如何检测数据中心 IP 与 DNS 泄露，理性看待解锁宣传。",
      kw: "流媒体解锁VPN,Netflix节点,DNS防泄露",
      intro: "参考资料中部分机场标注了港/日/新/台地区流媒体或 4K 播放适用场景，但版权流媒体平台会持续更新 IP 黑名单库，任何第三方宣称的“永久全解锁”都应理性看待。",
      picks: ["breezenet", "feimaoyun", "lingmao", "flashleap", "laddercloud"],
      checklist: [
        "看 4K 视频流量消耗极大（每小时约 7GB–10GB），若常看高画质流媒体，建议优先考虑月度流量 300GB+ 且单价低的方案（如飞猫云畅享月付 ¥16/350GB、微风进阶版 ¥18/500GB）。",
        "遇到地区片库不匹配时，优先检查本地客户端 DNS 分流规则是否发生泄露。",
        "真实解锁状态随时波动，本站将所有即时解锁结果标注为「尚未核实」。"
      ],
      nextLink: { label: "阅读 DNS 泄露与分流规则百科", file: "glossary/dns-leak-and-routing/index.html" }
    }
  ];

  for (let i = 0; i < clusters.length; i++) {
    const c = clusters[i];
    const filePath = `recommend/${c.slug}/index.html`;
    const matchedAirports = c.picks
      .map((id) => airports.find((a) => a.id === id))
      .filter(Boolean);

    const prevCluster =
      i === 0
        ? { file: "recommend/index.html", kicker: "返回总览", title: "VPN 推荐与多场景梯子选型中心" }
        : { file: `recommend/${clusters[i - 1].slug}/index.html`, kicker: "上一个专题", title: clusters[i - 1].h1 };
    const nextCluster =
      i === clusters.length - 1
        ? { file: "ranking/overall/index.html", kicker: "下一步 · 排行榜", title: "VPN 与机场服务综合评估排行榜" }
        : { file: `recommend/${clusters[i + 1].slug}/index.html`, kicker: "下一个专题", title: clusters[i + 1].h1 };

    const relatedBox = renderRelatedBox(filePath, "延伸阅读与跨栏目内链", [
      { label: c.nextLink.label, file: c.nextLink.file },
      { label: "性价比与每 GB 成本核算榜", file: "ranking/value/index.html" },
      { label: "2026 机场与 VPN 选型 6 步清单", file: "blog/how-to-choose-airport-vpn/index.html" },
      { label: "新手四端使用教程中心", file: "guides/index.html" }
    ]);

    const bodyHtml = `
    <section class="page-head">
      <div class="container">
        <h1>${esc(c.h1)}</h1>
        <p class="section-subtitle">${esc(c.desc)}</p>
        <div class="page-meta">
          <span>栏目：专题推荐</span>
          <span>最后核对：${esc(db.metadata.lastUpdated)}</span>
          <span>数据说明：价格与流量提取自参考站公开条目，实测指标标注「尚未核实」</span>
        </div>
      </div>
    </section>
    <div class="container article-layout">
      <div class="article-body">
        <h2>核心选型逻辑</h2>
        <p>${esc(c.intro)}</p>
        <h2>本场景重点核查要点</h2>
        <ul>
          ${c.checklist.map((item) => `<li>${esc(item)}</li>`).join("\n          ")}
        </ul>
        <h2>匹配本场景的候选品牌</h2>
        <div class="grid grid-1" style="gap:1rem;margin:1rem 0">
          ${matchedAirports.map((a) => renderAirportCard(a, filePath)).join("\n          ")}
        </div>
        <div class="callout">
          <div class="callout-title">延伸对比建议</div>
          <p style="margin:0">建议结合 <a href="${esc(rel(filePath, c.nextLink.file))}">${esc(c.nextLink.label)}</a> 与 <a href="${esc(rel(filePath, "compare/index.html"))}">横向比较工具</a> 进一步核对具体套餐细节。</p>
        </div>
        ${relatedBox}
        ${renderPager(filePath, prevCluster, nextCluster)}
      </div>
      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>其他需求专题</h3>
          <ul class="sidebar-links">
            ${clusters
              .filter((x) => x.slug !== c.slug)
              .map((x) => `<li><a href="${esc(rel(filePath, `recommend/${x.slug}/index.html`))}">${esc(x.h1)}</a></li>`)
              .join("\n            ")}
          </ul>
        </div>
        <div class="sidebar-box">
          <h3>相关榜单与工具</h3>
          <ul class="sidebar-links">
            <li><a href="${esc(rel(filePath, "ranking/overall/index.html"))}">综合排行榜</a></li>
            <li><a href="${esc(rel(filePath, "ranking/value/index.html"))}">性价比排行榜</a></li>
            <li><a href="${esc(rel(filePath, "compare/index.html"))}">多品牌横向对比</a></li>
          </ul>
        </div>
      </aside>
    </div>`;

    pages.push({
      filePath,
      title: c.title,
      description: c.desc,
      keywords: c.kw,
      navActive: "recommend",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "机场推荐", file: "recommend/index.html" },
        { label: c.h1, file: filePath }
      ],
      bodyHtml
    });
  }

  // 4. Interactive Compare Page (/compare/index.html)
  {
    const filePath = "compare/index.html";
    const bodyHtml = `
    <section class="page-head">
      <div class="container">
        <h1>机场与节点服务多维度横向比较工具</h1>
        <p class="section-subtitle">支持从 14 个收录品牌中自由选择 2–4 家，同屏对比价格、月流量、每 GB 成本、线路类型、协议、设备限制与官网直达入口。</p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div id="compare-app">
          <div class="toolbar">
            <label for="compare-select"><strong>选择品牌加入对比（2–4 家）：</strong></label>
            <select id="compare-select"></select>
            <button type="button" id="compare-add-btn" class="btn btn-primary btn-sm">添加对比</button>
          </div>
          <div id="compare-chips" class="chip-list"></div>
          <div id="compare-table-wrap">
            <noscript>
              <div class="callout callout-warn">
                <div class="callout-title">静态表格降级视图</div>
                <p style="margin:0">当前浏览器未启用脚本，请直接查看下方 14 家全量静态对比表。</p>
              </div>
            </noscript>
          </div>
        </div>

        <h2 style="margin-top:2.25rem">14 家收录品牌全量参数总览表</h2>
        <p class="section-subtitle" style="margin-bottom:1rem">搜索引擎及无脚本环境下也可完整查阅以下结构化参数（手机端支持左右滑动）。</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>品牌</th>
                <th>套餐价格</th>
                <th>月度流量</th>
                <th>每 GB 成本</th>
                <th>线路与协议</th>
                <th>设备限制</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              ${airports
                .map(
                  (a) => `<tr>
                <td><a href="${esc(rel(filePath, `airport/${a.slug}/index.html`))}"><strong>${esc(a.name)}</strong></a>${a.coupon ? `<br><span class="badge badge-verified">券: ${esc(a.coupon)}</span>` : ""}</td>
                <td>${esc(a.billingCycleLabel)}</td>
                <td>${esc(a.trafficLabel)}</td>
                <td>${esc(a.perGbLabel)}</td>
                <td>${esc(a.lineType)} · ${esc(a.protocols.join("、"))}</td>
                <td>${esc(a.deviceLimit)}</td>
                <td class="cell-nowrap"><span class="table-actions"><a href="${esc(rel(filePath, `review/${a.slug}/index.html`))}">评测</a><span aria-hidden="true">·</span><a href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达</a></span></td>
              </tr>`
                )
                .join("\n              ")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`;

    pages.push({
      filePath,
      title: "机场与 VPN 参数横向比较工具：价格、流量、每 GB 成本对比 | jichangt.blog",
      description: "在线横向对比 14 家机场节点服务（2–4 家同屏），涵盖价格、流量、每 GB 单价、专线/中转线路、协议、设备限制与官网直达链接。",
      keywords: "机场对比,VPN对比,横向比较工具",
      navActive: "compare",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "机场对比", file: filePath }
      ],
      bodyHtml
    });
  }

  return pages;
}
