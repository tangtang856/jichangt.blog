import { SITE, esc, rel, renderPage, canonicalUrl } from "./layout.mjs";

function renderAirportCard(airport, fromFile) {
  const statusBadge =
    airport.testStatus === "official-data"
      ? '<span class="badge badge-official">官方公开资料已核验</span>'
      : '<span class="badge badge-unverified">尚未核实</span>';

  return `<article class="card">
    <div class="card-header">
      <div>
        <h3 class="card-title"><a href="${esc(rel(fromFile, `airport/${airport.slug}/index.html`))}">${esc(airport.name)}</a></h3>
        <div style="font-size:0.84rem;color:var(--muted)">${esc(airport.category)} · ${esc(airport.shortTag)}</div>
      </div>
      ${statusBadge}
    </div>
    <p style="font-size:0.93rem;margin:0">${esc(airport.description)}</p>
    <ul class="spec-list">
      <li><span class="spec-label">参考价格</span><span class="spec-value">${esc(airport.billingCycleLabel)}</span></li>
      <li><span class="spec-label">套餐流量</span><span class="spec-value">${esc(airport.trafficLabel)}</span></li>
      <li><span class="spec-label">支持协议</span><span class="spec-value">${esc(airport.protocols.slice(0, 3).join(" / "))}</span></li>
      <li><span class="spec-label">设备限制</span><span class="spec-value">${esc(airport.deviceLimit)}</span></li>
      <li><span class="spec-label">适合人群</span><span class="spec-value">${esc(airport.suitableFor[0])}</span></li>
    </ul>
    <div class="pros-cons">
      <div class="pros-box">
        <strong>核验优点</strong>
        <ul>${airport.advantages.slice(0, 2).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>
      <div class="cons-box">
        <strong>注意事项</strong>
        <ul>${airport.disadvantages.slice(0, 2).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>
    </div>
    <div class="card-footer">
      <span style="font-size:0.8rem;color:var(--muted)">核验日期：${esc(airport.lastVerified)} · 测速：尚未核实</span>
      <div style="display:flex;gap:0.5rem">
        <a class="btn btn-outline btn-sm" href="${esc(rel(fromFile, `airport/${airport.slug}/index.html`))}">品牌档案</a>
        <a class="btn btn-primary btn-sm" href="${esc(rel(fromFile, `review/${airport.slug}/index.html`))}">查看详情</a>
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
        q: "新手找机场推荐或 VPN 推荐，应该优先考虑商业 VPN 还是按流量计费的机场节点？",
        a: "两类服务架构不同：商业 VPN（如 Mullvad、Proton VPN、IVPN）拥有公开运营主体、独立审计客户端与不限流量套餐，适合重视隐私与跨平台易用性的用户；基于 Shadowsocks/VLESS/Trojan 的第三方机场节点按月流量计费，灵活度高但运营透明度差异大，购买前建议先从月付起试。"
      },
      {
        q: "为什么 jichangt.blog 不直接给出“大陆晚高峰实测速度排行榜”？",
        a: "根据我们的编辑政策，未在真实网络环境下完成多时段连续采样的数据一律标注为「尚未核实」，不将官方宣传速率或他人转发测速图当作本站实测，避免误导用户。"
      },
      {
        q: "性价比机场的每 GB 真实单价应该怎么计算？",
        a: "公式为：每 GB 真实成本 = 周期实际支付金额 ÷（套餐基础流量 ÷ 常用节点倍率）。同时必须区分月付与年付、不限时流量包与月重置流量，不能把 2 年预付均摊价直接当作单月成本。"
      },
      {
        q: "如果一台手机和一台电脑同时使用，购买前必须检查哪些参数？",
        a: "至少核对 4 项：1）同时在线设备数或 IP 限制；2）协议与客户端支持（iOS/Windows/macOS/Android）；3）是否支持按月短周期试用及退款条件；4）是否存在节点倍率扣费或隐性续费涨价。"
      }
    ];

    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE.name,
      url: `${SITE.baseUrl}/`,
      description: "聚焦机场推荐、VPN 节点参数核验、性价比单价核算与客户端配置教程的中文资讯平台。"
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

    // Ranking order by transparency + flexibility (strictly official-data only)
    const ranked = [...airports].sort(
      (a, b) =>
        b.scores.transparency + b.scores.flexibility - (a.scores.transparency + a.scores.flexibility)
    );

    const bodyHtml = `
    <!-- Section 2: Hero -->
    <section class="hero">
      <div class="container">
        <span class="hero-badge">2026 中文网络工具资讯 · 官方公开资料核验库</span>
        <h1>机场推荐与 VPN 节点客观选型指南</h1>
        <p class="hero-lead">
          无论你在寻找透明可靠的 <strong>VPN 推荐</strong>、按月灵活付费的<strong>梯子推荐</strong>，还是想对比<strong>性价比机场</strong>与不同<strong>机场节点</strong>协议的真实成本，本站通过结构化参数核验、单价计算工具与分平台教程，帮你在购买前看清协议、设备数、计费周期与风险边界。
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${esc(rel(filePath, "recommend/index.html"))}">按场景查看推荐专题</a>
          <a class="btn btn-outline" href="${esc(rel(filePath, "ranking/value/index.html"))}">性价比与单价核算榜</a>
          <a class="btn btn-outline" href="${esc(rel(filePath, "compare/index.html"))}">打开横向对比工具</a>
          <a class="btn btn-outline" href="${esc(rel(filePath, "guides/index.html"))}">新手使用教程</a>
        </div>
        <p class="hero-meta">
          核验原则：本站所有价格、设备数与协议均来源于各服务商公开官方页面（最近核验 ${esc(db.metadata.lastUpdated)}）。大陆地区当前直连速率、实时流媒体解锁状态等未完成实测的指标统一标注为<strong>「尚未核实」</strong>，绝不虚构跑分与测速表。
        </p>
      </div>
    </section>

    <!-- Section 3: Quick Answers -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>快速答案：选型前先搞懂这 4 个核心问题</h2>
            <p class="section-subtitle">把复杂术语压缩成可直接执行的判断标准，减少试错成本。</p>
          </div>
          <a href="${esc(rel(filePath, "blog/how-to-choose-airport-vpn/index.html"))}">完整 6 步选型清单 →</a>
        </div>
        <div class="grid grid-4">
          <div class="card">
            <h3>新手应该如何选择？</h3>
            <p>优先选择<strong>公开透明、支持月付或周付、带官方开源客户端</strong>的方案（例如支持免费入门档或固定月费的服务），避免首次就直接购买高价多年付或不明来源低价年付套餐。</p>
            <a href="${esc(rel(filePath, "recommend/beginner/index.html"))}">查看新手专题 →</a>
          </div>
          <div class="card">
            <h3>哪些因素最值得关注？</h3>
            <p>核心看四点：<strong>1）传输协议</strong>（WireGuard / Stealth / Trojan 等抗干扰能力）；<strong>2）同时在线设备数</strong>；<strong>3）计费周期与续费规则</strong>；<strong>4）运营主体与隐私政策</strong>。</p>
            <a href="${esc(rel(filePath, "blog/airport-node-protocols-compared/index.html"))}">协议技术对比 →</a>
          </div>
          <div class="card">
            <h3>如何判断套餐是否划算？</h3>
            <p>按流量计费的机场看<strong>每 GB 成本 = 价格 ÷ (流量 ÷ 节点倍率)</strong>；商业不限流量 VPN 看<strong>真实月均支出 ÷ 可用设备数</strong>，并单独核算首期折扣到期后的续费价。</p>
            <a href="${esc(rel(filePath, "ranking/value/index.html"))}">使用单价计算器 →</a>
          </div>
          <div class="card">
            <h3>购买前应该检查什么？</h3>
            <p>确认是否支持所需系统（Windows/iOS/macOS/Android）、是否允许退款、是否需要邮箱或实名信息、以及是否存在“不限时套餐”隐形有效期或设备共享封号条款。</p>
            <a href="${esc(rel(filePath, "blog/how-to-avoid-runaway-airports/index.html"))}">购前避坑 8 项检查 →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: Featured Recommendations -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>精选服务档案与核验推荐</h2>
            <p class="section-subtitle">以下条目全部读取自统一核验数据库，明确标注官方定价、协议与注意事项。</p>
          </div>
          <a href="${esc(rel(filePath, "recommend/index.html"))}">查看全部推荐专题 →</a>
        </div>
        <div class="grid grid-2">
          ${airports.slice(0, 4).map((a) => renderAirportCard(a, filePath)).join("\n          ")}
        </div>
      </div>
    </section>

    <!-- Section 5: Overall Ranking -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>综合评估排行榜（基于可核验官方维度）</h2>
            <p class="section-subtitle">评分仅依据透明度、隐私条款、计费灵活性与协议现代性，未将未核实测速纳入权重。</p>
          </div>
          <a href="${esc(rel(filePath, "ranking/overall/index.html"))}">查看完整榜单与评分规则 →</a>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>排名</th>
                <th>品牌</th>
                <th>官方套餐价格</th>
                <th>流量政策</th>
                <th>核心协议</th>
                <th>适合人群</th>
                <th>详情入口</th>
              </tr>
            </thead>
            <tbody>
              ${ranked
                .map(
                  (a, idx) => `<tr>
                <td><strong>#${idx + 1}</strong></td>
                <td><a href="${esc(rel(filePath, `airport/${a.slug}/index.html`))}"><strong>${esc(a.name)}</strong></a><br><span class="badge badge-official">官方资料</span></td>
                <td>${esc(a.billingCycleLabel)}</td>
                <td>${esc(a.trafficLabel)}</td>
                <td>${esc(a.protocols.slice(0, 3).join("、"))}</td>
                <td>${esc(a.suitableFor[0])}</td>
                <td><a href="${esc(rel(filePath, `review/${a.slug}/index.html`))}">评测</a> · <a href="${esc(rel(filePath, `airport/${a.slug}/index.html`))}">档案</a></td>
              </tr>`
                )
                .join("\n              ")}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Section 6: Choose by Need -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>按使用需求选择专题</h2>
            <p class="section-subtitle">每个专题对应独立的搜索意图与筛选逻辑，避免盲目对比。</p>
          </div>
        </div>
        <div class="grid grid-3">
          <div class="card">
            <h3>低预算与平价方案</h3>
            <p>控制月度开支、对比免费入门档与多年期均摊成本，识别低价陷阱。</p>
            <a href="${esc(rel(filePath, "recommend/budget/index.html"))}">进入低预算专题 →</a>
          </div>
          <div class="card">
            <h3>高端稳定与跨境办公</h3>
            <p>关注专线架构（IEPL/IPLC 概念）、多跳冗余、SLA 与商业级协议稳定性。</p>
            <a href="${esc(rel(filePath, "recommend/premium/index.html"))}">进入高端专题 →</a>
          </div>
          <div class="card">
            <h3>新手入门梯子指南</h3>
            <p>零基础也能看懂的客户端选型、付费周期选择与常见踩坑清单。</p>
            <a href="${esc(rel(filePath, "recommend/beginner/index.html"))}">进入新手专题 →</a>
          </div>
          <div class="card">
            <h3>稳定优先与抗干扰</h3>
            <p>聚焦 Stealth、NordWhisper、WireGuard 混淆等抗深度包检测协议方案。</p>
            <a href="${esc(rel(filePath, "recommend/stable/index.html"))}">进入稳定优先专题 →</a>
          </div>
          <div class="card">
            <h3>AI 服务与开发者访问</h3>
            <p>梳理 ChatGPT、Claude 与 API 对出口 IP 纯净度与地区一致性的要求。</p>
            <a href="${esc(rel(filePath, "recommend/ai/index.html"))}">进入 AI 节点专题 →</a>
          </div>
          <div class="card">
            <h3>流媒体区域与识别逻辑</h3>
            <p>解释流媒体平台如何识别商业 VPN 与共享 IP，以及官方声明与实测的边界。</p>
            <a href="${esc(rel(filePath, "recommend/streaming/index.html"))}">进入流媒体专题 →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 7: Compare CTA -->
    <section class="section">
      <div class="container">
        <div class="card card-muted">
          <div class="section-header" style="margin-bottom:0.75rem">
            <div>
              <h2>机场与 VPN 多维度横向对比工具</h2>
              <p class="section-subtitle">自由勾选 2–4 个品牌，同屏对比价格、设备限制、支持协议、优缺点与未核实字段。</p>
            </div>
            <a class="btn btn-primary" href="${esc(rel(filePath, "compare/index.html"))}">立即开始横向对比</a>
          </div>
          <p style="margin:0;font-size:0.93rem">支持桌面端与手机端横向滚动查看，所有对比参数实时同步自站内唯一数据源，绝不出现同一品牌在不同页面价格冲突的情况。</p>
        </div>
      </div>
    </section>

    <!-- Section 8: Latest Deep Reviews -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>最新独立深度评测</h2>
            <p class="section-subtitle">严格区分「官方公开资料」「编辑整理」与「尚未核实」的实测结果。</p>
          </div>
        </div>
        <div class="grid grid-3">
          ${airports
            .map(
              (a) => `<article class="card">
            <h3><a href="${esc(rel(filePath, `review/${a.slug}/index.html`))}">${esc(a.name)} 深度核验评测</a></h3>
            <p style="font-size:0.9rem">${esc(a.description)}</p>
            <div style="font-size:0.82rem;color:var(--muted)">最后核验：${esc(a.lastVerified)} · 实测状态：尚未核实</div>
          </article>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>

    <!-- Section 9: Tutorial Center -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>新手使用教程中心</h2>
            <p class="section-subtitle">覆盖四大主流操作系统的安装思路、分流规则与常见排错。</p>
          </div>
          <a href="${esc(rel(filePath, "guides/index.html"))}">全部使用教程 →</a>
        </div>
        <div class="grid grid-4">
          <div class="card">
            <h3><a href="${esc(rel(filePath, "guides/windows/index.html"))}">Windows 使用教程</a></h3>
            <p>系统代理与 TUN 模式切换、v2rayN/Clash Verge 思路与防火墙排查。</p>
          </div>
          <div class="card">
            <h3><a href="${esc(rel(filePath, "guides/android/index.html"))}">Android 使用教程</a></h3>
            <p>APK 校验来源、电池优化白名单与分应用代理（Per-App VPN）设置。</p>
          </div>
          <div class="card">
            <h3><a href="${esc(rel(filePath, "guides/ios/index.html"))}">iOS / iPhone 教程</a></h3>
            <p>外区 Apple ID 安全注意事项、Shadowrocket/官方客户端配置要点。</p>
          </div>
          <div class="card">
            <h3><a href="${esc(rel(filePath, "guides/macos/index.html"))}">macOS 使用教程</a></h3>
            <p>Apple Silicon 原生客户端、增强模式与 Terminal 终端代理环境变量设置。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 10: Knowledge Glossary -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>网络节点知识百科</h2>
            <p class="section-subtitle">看懂机场与 VPN 参数背后的真实技术含义，不再被营销术语绕晕。</p>
          </div>
          <a href="${esc(rel(filePath, "glossary/index.html"))}">浏览全部术语 →</a>
        </div>
        <div class="grid grid-3">
          <div class="card">
            <h3><a href="${esc(rel(filePath, "glossary/iepl-iplc/index.html"))}">IEPL 与 IPLC 专线是什么？</a></h3>
            <p>了解内网跨境专线、公网中转与直连线路在成本和延迟结构上的本质区别。</p>
          </div>
          <div class="card">
            <h3><a href="${esc(rel(filePath, "glossary/node-multiplier/index.html"))}">节点倍率与流量折算</a></h3>
            <p>为什么标称 100GB 的套餐在使用 2x 节点时实际只够用 50GB？</p>
          </div>
          <div class="card">
            <h3><a href="${esc(rel(filePath, "glossary/tun-vs-system-proxy/index.html"))}">TUN 模式 vs 系统代理</a></h3>
            <p>什么时候该开系统代理，什么时候必须启用虚拟网卡 TUN 模式接管全流量？</p>
          </div>
          <div class="card">
            <h3><a href="${esc(rel(filePath, "glossary/bgp-transit-vs-direct/index.html"))}">BGP 中转与直连线路</a></h3>
            <p>多线 BGP 入口如何改善跨网调度，以及宣传中常见的夸大话术辨别。</p>
          </div>
          <div class="card">
            <h3><a href="${esc(rel(filePath, "glossary/dns-leak-and-routing/index.html"))}">DNS 泄露与分流规则</a></h3>
            <p>为什么明明连上了节点却依然打不开目标网站或暴露真实解析请求？</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 11: Latest Articles -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>最新选型指南与深度文章</h2>
            <p class="section-subtitle">围绕关键词意图沉淀的长青深度内容，不含水文与堆砌词。</p>
          </div>
          <a href="${esc(rel(filePath, "blog/index.html"))}">全部文章 →</a>
        </div>
        <div class="grid grid-2">
          <article class="card">
            <h3><a href="${esc(rel(filePath, "blog/how-to-choose-airport-vpn/index.html"))}">2026 机场与 VPN 选型完整核查清单</a></h3>
            <p>从使用目的、协议类型、设备数量、计费周期到隐私风险的 6 步实操决策流程。</p>
          </article>
          <article class="card">
            <h3><a href="${esc(rel(filePath, "blog/airport-vs-traditional-vpn/index.html"))}">商业 VPN 与代理机场节点的本质区别</a></h3>
            <p>对比两者在公司主体、协议栈、计费模式、法律合规与折腾成本上的结构差异。</p>
          </article>
          <article class="card">
            <h3><a href="${esc(rel(filePath, "blog/how-to-calculate-per-gb-cost/index.html"))}">如何计算机场每 GB 真实单价与倍率成本</a></h3>
            <p>拆解月付/年付/不限时套餐的折算方法，帮你在选购性价比机场时不被表面低价误导。</p>
          </article>
          <article class="card">
            <h3><a href="${esc(rel(filePath, "blog/airport-node-protocols-compared/index.html"))}">机场节点常用协议解析：SS、Trojan、VLESS、Hysteria2 与 WireGuard</a></h3>
            <p>一文读懂不同加密与传输协议的设计初衷、特征及适用网络环境。</p>
          </article>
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
        "jichangt.blog 提供客观可核验的机场推荐、VPN 推荐、性价比机场每 GB 单价核算、VPN 节点协议解析与 Windows/iOS/Android/macOS 新手教程。",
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
        <p class="section-subtitle">不存在“唯一适合所有人”的机场或 VPN。本专题中心按预算、设备量、稳定诉求与业务场景划分 6 条清晰路径，帮你精准匹配最合适的核验方案。</p>
      </div>
    </section>
    <div class="container article-layout">
      <div class="article-body">
        <h2>如何根据自己的场景选择专题入口？</h2>
        <p>在搜索 <strong>VPN 推荐</strong> 或 <strong>梯子推荐</strong> 时，最常见的错误是把所有需求混为一谈。实际上，仅需浏览海外学术资料的新手、需要同时登录 10 台以上设备的跨端用户、对隐私匿名要求极高的开发者，各自看重的维度完全不同。</p>
        <div class="grid grid-2" style="margin:1.25rem 0">
          <div class="card">
            <h3><a href="${esc(rel(filePath, "recommend/budget/index.html"))}">1. 低预算与平价方案</a></h3>
            <p>聚焦固定低月费、正规免费体验档及多年均摊低成本方案。</p>
          </div>
          <div class="card">
            <h3><a href="${esc(rel(filePath, "recommend/premium/index.html"))}">2. 高端稳定与跨境办公</a></h3>
            <p>面向容错率低的远程办公人群，重视协议抗干扰与多设备协同。</p>
          </div>
          <div class="card">
            <h3><a href="${esc(rel(filePath, "recommend/beginner/index.html"))}">3. 新手入门梯子推荐</a></h3>
            <p>不用自己写配置文件，优先原生客户端与低风险试用机制。</p>
          </div>
          <div class="card">
            <h3><a href="${esc(rel(filePath, "recommend/stable/index.html"))}">4. 高稳定性与抗封锁协议</a></h3>
            <p>重点比较 Stealth、NordWhisper 与混淆路由等应对严苛网络的能力。</p>
          </div>
          <div class="card">
            <h3><a href="${esc(rel(filePath, "recommend/ai/index.html"))}">5. AI 工具访问节点专题</a></h3>
            <p>解析 ChatGPT、Claude 对节点 IP 纯净度与地区一致性的核心要求。</p>
          </div>
          <div class="card">
            <h3><a href="${esc(rel(filePath, "recommend/streaming/index.html"))}">6. 流媒体区域访问专题</a></h3>
            <p>客观看待官方流媒体声明与真实 IP 池识别变化，避免被绝对承诺误导。</p>
          </div>
        </div>
        <h2>下一步建议</h2>
        <ul>
          <li>如果你追求按单价或设备分摊比价，请前往 <a href="${esc(rel(filePath, "ranking/value/index.html"))}">性价比排行榜</a>。</li>
          <li>如果你已经锁定 2–4 个候选品牌，请直接打开 <a href="${esc(rel(filePath, "compare/index.html"))}">横向比较工具</a>。</li>
        </ul>
      </div>
      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>推荐榜单入口</h3>
          <ul class="sidebar-links">
            <li><a href="${esc(rel(filePath, "ranking/overall/index.html"))}">综合评估排行榜</a></li>
            <li><a href="${esc(rel(filePath, "ranking/value/index.html"))}">性价比与单价核算榜</a></li>
            <li><a href="${esc(rel(filePath, "ranking/budget/index.html"))}">低预算门槛对比榜</a></li>
            <li><a href="${esc(rel(filePath, "ranking/stable/index.html"))}">协议与透明度榜单</a></li>
          </ul>
        </div>
        <div class="sidebar-box">
          <h3>已核验品牌档案</h3>
          <ul class="sidebar-links">
            ${airports.map((a) => `<li><a href="${esc(rel(filePath, `airport/${a.slug}/index.html`))}">${esc(a.name)}</a></li>`).join("")}
          </ul>
        </div>
      </aside>
    </div>`;

    pages.push({
      filePath,
      title: "VPN 推荐与梯子选型中心：按预算与场景选择 | jichangt.blog",
      description: "按低预算、高端办公、新手入门、高稳定性、AI 工具与流媒体六大场景，快速筛选经过官方公开资料核验的 VPN 与机场方案。",
      keywords: "vpn推荐,梯子推荐,机场推荐",
      navActive: "recommend",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "机场推荐", file: "recommend/index.html" }
      ],
      bodyHtml
    });
  }

  // 3. Six Recommend Cluster Pages (distinct search intents)
  const clusters = [
    {
      slug: "budget",
      title: "低预算 VPN 与平价梯子选型建议：控制成本不踩坑 | jichangt.blog",
      h1: "低预算 VPN 与平价梯子选型方案",
      desc: "适合月度预算有限的学生和轻度用户：客观对比免费门槛、周付/月付透明度与长周期均摊成本。",
      kw: "低预算机场推荐,便宜VPN,平价梯子",
      intro: "预算有限时，最容易踩的坑是直接购买来路不明的超低价年付套餐。真正稳健的省钱方式是：先利用公开免费档或低门槛短周期档验证兼容性，再看真实月均成本与设备分摊数。",
      picks: ["proton-vpn", "ivpn", "mullvad-vpn", "surfshark"],
      checklist: [
        "Proton VPN Free 提供 0 元不限流量入门档（1 台设备、自动分配 10 国），适合零成本验证客户端。",
        "IVPN Standard 提供 $2 / 周试用，无需一次性预付高额年费。",
        "Mullvad VPN 固定 €5 / 月，没有必须买两年才便宜的捆绑套路。",
        "如果设备数量极多（如宿舍或工作室多设备），Surfshark Starter 2 年付折合约 $2.49 / 月起，但须留意首期后涨价。"
      ],
      nextLink: { label: "查看低预算入门排行榜", file: "ranking/budget/index.html" }
    },
    {
      slug: "premium",
      title: "高端稳定 VPN 与跨境办公方案选择标准 | jichangt.blog",
      h1: "高端稳定服务与远程办公选型标准",
      desc: "面向远程办公、技术研发与高频跨境协作场景，解析品牌透明度、安全审计、多跳路由与跨设备能力。",
      kw: "高端机场推荐,稳定VPN,跨境办公VPN",
      intro: "对专业用户和远程团队而言，服务掉线、账号风险或客户端存在安全隐患造成的隐性时间成本远高于几美元的月费差价。高端选型应优先考察安全审计、RAM-only 无盘架构、抗审查混淆协议与多设备管理能力。",
      picks: ["mullvad-vpn", "proton-vpn", "nordvpn", "ivpn"],
      checklist: [
        "关注全内存运行（RAM-only）服务器与独立第三方安全审计记录。",
        "优先具备成熟 WireGuard 变体（如 NordLynx）或抗流量分析（DAITA）能力的客户端。",
        "多设备或团队环境可重点评估 Proton VPN Plus（10 台设备）与 NordVPN（10 台设备 + Meshnet）。"
      ],
      nextLink: { label: "查看综合评估排行榜", file: "ranking/overall/index.html" }
    },
    {
      slug: "beginner",
      title: "新手梯子推荐与入门选型指南：避坑与客户端说明 | jichangt.blog",
      h1: "新手梯子推荐与首次选型避坑指南",
      desc: "写给第一次接触梯子或 VPN 的新手：如何避免复杂配置、识别套路并选择正规入门方案。",
      kw: "梯子推荐,新手VPN,第一次买机场",
      intro: "新手首次寻找梯子推荐时，最大的障碍往往不是网速慢，而是看不懂订阅链接、客户端导入失败以及不小心购买了无法退款的年付产品。建议优先选择自带官方一站式客户端且支持短周期或免费试用的服务。",
      picks: ["proton-vpn", "mullvad-vpn", "ivpn"],
      checklist: [
        "先看官网是否提供直接可安装的一键客户端（Windows / macOS / iOS / Android），降低学习成本。",
        "第一单只选免费版、周付（如 IVPN $2/周）或单月付（如 Mullvad €5/月），确认可用后再长期使用。",
        "务必阅读本站的新手使用教程与避坑清单，先理解再付款。"
      ],
      nextLink: { label: "进入新手使用教程中心", file: "guides/index.html" }
    },
    {
      slug: "stable",
      title: "高稳定性 VPN 与抗干扰协议选型指南 | jichangt.blog",
      h1: "高稳定性 VPN 与多协议容灾选型指南",
      desc: "从协议栈与基础设施透明角度分析稳定性：WireGuard、Stealth、NordWhisper 与混淆机制说明。",
      kw: "稳定VPN推荐,抗封锁协议,高稳定机场",
      intro: "真正的稳定性来自合理的协议容灾与清晰的网络架构，而不是广告页上的“永久不断连”口号。在复杂网络环境中，单一明文特征协议很容易受到干扰，具备多协议自动切换或混淆能力的客户端更具韧性。",
      picks: ["proton-vpn", "nordvpn", "ivpn", "mullvad-vpn"],
      checklist: [
        "Proton VPN 内置 Smart Protocol 与专门的 Stealth 抗审查协议，可在常规 UDP 受阻时回退。",
        "NordVPN 提供 NordLynx 与 NordWhisper 混淆方案以适应受限网络特征。",
        "IVPN 与 Mullvad 分别提供 Obfuscation 混淆与 Bridge 桥接模式；注：以上协议在大陆实网连通率目前仍标为「尚未核实」。"
      ],
      nextLink: { label: "查看协议与架构稳定性榜单", file: "ranking/stable/index.html" }
    },
    {
      slug: "ai",
      title: "AI 工具访问对 VPN 节点与 IP 纯净度的要求 | jichangt.blog",
      h1: "AI 工具访问对 VPN 节点与 IP 纯净度的要求",
      desc: "解析访问 ChatGPT、Claude 与海外 AI API 时为何容易触发风控验证，以及选节点时的核查要点。",
      kw: "AI专用VPN节点,ChatGPT节点,Claude VPN",
      intro: "越来越多用户寻找 VPN 节点是为了稳定使用海外 AI 工具与开发接口。然而 AI 平台对高并发共享出口 IP 极为敏感，频繁切换不同国家节点或使用高滥用率 IP 段容易触发账号风控或反复人机验证。",
      picks: ["proton-vpn", "nordvpn", "surfshark", "mullvad-vpn"],
      checklist: [
        "尽量固定使用同一合规国家/城市节点登录 AI 账号，避免短时间内跨洲跳跃。",
        "对开发接口调用与命令行工具，需在桌面端启用 TUN 模式或配置终端代理变量（参见 macOS/Windows 教程）。",
        "声明：由于 AI 平台风控名单每日动态变化，本站对各品牌节点当前的实际通过率统一标注为「尚未核实」。"
      ],
      nextLink: { label: "阅读 TUN 模式与系统代理区别", file: "glossary/tun-vs-system-proxy/index.html" }
    },
    {
      slug: "streaming",
      title: "流媒体平台对 VPN 节点与 IP 归属的识别逻辑 | jichangt.blog",
      h1: "流媒体平台对 VPN 节点与 IP 归属的识别逻辑",
      desc: "了解主流流媒体如何检测数据中心 IP 与 DNS 泄露，区分官方流媒体声明与真实未核实状态。",
      kw: "流媒体解锁VPN,Netflix节点,DNS防泄露",
      intro: "流媒体平台通常通过 ASN 归属库、IP 并发特征与 DNS 解析一致性来判断用户是否处于代理环境。隐私极客向品牌（如 Mullvad、IVPN）通常明确不以流媒体解锁为目标，而面向大众的商业 VPN（如 Proton VPN Plus、Surfshark、NordVPN）则在官网功能页中标注了流媒体支持。",
      picks: ["proton-vpn", "surfshark", "nordvpn"],
      checklist: [
        "区分“官方宣称支持”与“你所在网络当下实测可看 4K”——后者极易随版权风控波动，本站统一标注「尚未核实」。",
        "若遇到片库未切换，优先排查浏览器 WebRTC 或本地 DNS 是否泄露（参考 DNS 泄露百科）。",
        "对流媒体毫无需求、只重视隐私的用户，完全没必要为娱乐营销溢价买单。"
      ],
      nextLink: { label: "阅读 DNS 泄露与分流规则百科", file: "glossary/dns-leak-and-routing/index.html" }
    }
  ];

  for (const c of clusters) {
    const filePath = `recommend/${c.slug}/index.html`;
    const matchedAirports = c.picks
      .map((id) => airports.find((a) => a.id === id))
      .filter(Boolean);

    const bodyHtml = `
    <section class="page-head">
      <div class="container">
        <h1>${esc(c.h1)}</h1>
        <p class="section-subtitle">${esc(c.desc)}</p>
        <div class="page-meta">
          <span>栏目：专题推荐</span>
          <span>最后核验：${esc(db.metadata.lastUpdated)}</span>
          <span>数据说明：仅采信官方公开参数</span>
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
        <h2>候选参考档案（官方公开资料）</h2>
        <div class="grid grid-1" style="gap:1rem;margin:1rem 0">
          ${matchedAirports.map((a) => renderAirportCard(a, filePath)).join("\n          ")}
        </div>
        <div class="callout">
          <div class="callout-title">延伸对比建议</div>
          <p style="margin:0">建议结合 <a href="${esc(rel(filePath, c.nextLink.file))}">${esc(c.nextLink.label)}</a> 与 <a href="${esc(rel(filePath, "compare/index.html"))}">横向比较工具</a> 进一步核对具体套餐细节。</p>
        </div>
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
        <h1>VPN 与节点服务多维度横向比较工具</h1>
        <p class="section-subtitle">支持同时选择 2–4 个已核验品牌，实时对比价格、流量上限、支持协议、设备数量、AI/流媒体状态与优缺点。所有数据直接来自站内统一数据库。</p>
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
                <p style="margin:0">当前浏览器未启用脚本，请直接查看下方静态全量对比表。</p>
              </div>
            </noscript>
          </div>
        </div>

        <h2 style="margin-top:2.25rem">全量核验品牌静态总览表</h2>
        <p class="section-subtitle" style="margin-bottom:1rem">搜索引擎及无脚本环境下也可完整查阅以下结构化参数（手机端支持左右滑动）。</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>品牌</th>
                <th>官方参考价格</th>
                <th>流量上限</th>
                <th>节点地区</th>
                <th>协议</th>
                <th>设备限制</th>
                <th>AI / 流媒体状态</th>
              </tr>
            </thead>
            <tbody>
              ${airports
                .map(
                  (a) => `<tr>
                <td><a href="${esc(rel(filePath, `airport/${a.slug}/index.html`))}"><strong>${esc(a.name)}</strong></a></td>
                <td>${esc(a.billingCycleLabel)}</td>
                <td>${esc(a.trafficLabel)}</td>
                <td>${esc(a.regionCountLabel)}</td>
                <td>${esc(a.protocols.join("、"))}</td>
                <td>${esc(a.deviceLimit)}</td>
                <td>${esc(a.aiSupport[0])}</td>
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
      title: "VPN 与机场参数横向比较工具：价格、协议、设备数对比 | jichangt.blog",
      description: "在线横向对比 2–4 家 VPN 与节点服务，涵盖价格、套餐流量、节点地区、支持协议、设备数量、优缺点与未核实实测提示。",
      keywords: "VPN对比,机场对比,横向比较工具",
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
