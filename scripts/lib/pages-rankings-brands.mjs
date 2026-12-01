import { esc, rel, canonicalUrl, renderPager, renderRelatedBox } from "./layout.mjs";
import { BRAND_DEEP_CONTENT } from "./brand-deep-content.mjs";

function avgScore(a) {
  const s = a.scores;
  return ((s.transparency + s.privacy + s.flexibility + s.protocolModernity) / 4).toFixed(1);
}

function perGbValue(a) {
  return a.monthlyPriceForPerGb / a.monthlyTrafficGbForPerGb;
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
    { file: "ranking/stable/index.html", label: "专线与协议稳定性榜" }
  ];
  const rIdx = rankLinks.findIndex((r) => r.file === filePath);
  const prevRank =
    rIdx > 0
      ? { file: rankLinks[rIdx - 1].file, kicker: "上一张榜单", title: rankLinks[rIdx - 1].label }
      : { file: "recommend/index.html", kicker: "相关栏目", title: "按场景推荐专题中心" };
  const nextRank =
    rIdx >= 0 && rIdx < rankLinks.length - 1
      ? { file: rankLinks[rIdx + 1].file, kicker: "下一张榜单", title: rankLinks[rIdx + 1].label }
      : { file: "compare/index.html", kicker: "下一步 · 工具", title: "2–4 家品牌横向对比工具" };

  const allSources = Array.from(new Set(sortedAirports.flatMap((a) => a.sources)));

  return `
  <section class="page-head">
    <div class="container">
      <h1>${esc(h1)}</h1>
      <p class="section-subtitle">${esc(subtitle)}</p>
      <div class="page-meta">
        <span>更新日期：${esc(db.metadata.lastUpdated)}</span>
        <span>数据源：jichangt.blog 统一数据库（14 家机场）</span>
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

      <h2>14 家收录品牌对比表格</h2>
      <div class="table-wrap" style="margin:1rem 0 1.5rem">
        <table>
          <thead>
            <tr>
              <th>排名</th>
              <th>品牌</th>
              <th>${esc(scoreLabel)}</th>
              <th>参考价格</th>
              <th>月流量 / 线路</th>
              <th>适合人群</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${sortedAirports
              .map(
                (a, i) => `<tr>
              <td><strong>#${i + 1}</strong></td>
              <td><a href="${esc(rel(filePath, `airport/${a.slug}/index.html`))}"><strong>${esc(a.name)}</strong></a>${a.coupon ? `<br><span class="badge badge-verified">券: ${esc(a.coupon)}</span>` : ""}</td>
              <td>${esc(scoreFn(a))}</td>
              <td>${esc(a.billingCycleLabel)}</td>
              <td>${esc(a.trafficLabel)}<br><span style="font-size:0.8rem;color:var(--muted)">${esc(a.lineType)}</span></td>
              <td>${esc(a.suitableFor[0])}</td>
              <td class="cell-nowrap"><span class="table-actions"><a href="${esc(rel(filePath, `review/${a.slug}/index.html`))}">评测</a><span aria-hidden="true">·</span><a href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">官网</a></span></td>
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
        <h3>#${i + 1} ${esc(a.name)}（${esc(a.lineType)}）</h3>
        <p>${esc(a.description)}</p>
        <ul>
          <li><strong>适合人群：</strong>${esc(a.suitableFor.join("；"))}</li>
          <li><strong>每 GB 折算：</strong>${esc(a.perGbLabel)} · <strong>设备限制：</strong>${esc(a.deviceLimit)}</li>
          <li><strong>入口链接：</strong><a href="${esc(rel(filePath, `airport/${a.slug}/index.html`))}">品牌档案</a> · <a href="${esc(rel(filePath, `review/${a.slug}/index.html`))}">17 项深度评测</a> · <a href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow">直达官网</a></li>
        </ul>
      </section>`
        )
        .join("\n      ")}

      <h2>数据来源与核验时间</h2>
      <p>更新时间：${esc(db.metadata.lastUpdated)}。以下为全部 14 家品牌官方直达与核验入口：</p>
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1.25rem">
        ${sortedAirports
          .map(
            (a) =>
              `<a class="btn btn-outline btn-sm" href="${esc(a.affiliateUrl || a.officialUrl)}" rel="nofollow noopener noreferrer" target="_blank">立刻前往${esc(a.name.replace(/\s+[A-Za-z]+$/, ""))}</a>`
          )
          .join("\n        ")}
      </div>
      ${renderPager(filePath, prevRank, nextRank)}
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

  // 1. Overall Ranking (exact 1-14 curated order from data/airports.json)
  {
    const filePath = "ranking/overall/index.html";
    const sorted = [...airports];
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
      title: "VPN 机场综合排行榜：基于公开参考资料与参数透明度评估 | jichangt.blog",
      description: "完整收录 14 家机场品牌的综合评估排行榜（微风网络 Breezenet、暮光网络、飞猫云、无忧、灵猫、闪跃等），公开对比价格、流量与线路参数。",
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
        subtitle: "按本站收录顺位完整展示 14 家机场品牌，公开呈现价格、流量、每 GB 单价与注意事项，不虚构主观跑分。",
        quickConclusion:
          "本榜按本站既定收录顺位排列（#1 微风网络 Breezenet、#2 暮光网络、#3 飞猫云、#4 无忧、#5 灵猫、#6 闪跃 FlashLeap、#7 萤火虫、#8 跨界、#9 隐形人、#10 飞V、#11 梯子云 LadderCloud、#12 浪网 WaveNet、#13 灵动云、#14 全球云）。如需纯粹按每 GB 单价或起步价自动重排，可切换至「性价比排行榜」或「低预算排行榜」。",
        criteriaHtml: `<p>本榜展示与评估遵循以下公开原则：</p>
        <ul>
          <li><strong>顺位与透明展示</strong>：按数据库预设顺位 #1–#14 呈现，同时支持点击「性价比排行榜」按纯月付每 GB 单价自动重排。</li>
          <li><strong>套餐核对</strong>：清楚标明月付、年付折算与不限时流量包，并给出 1x 基准每 GB 成本。</li>
          <li><strong>反虚构原则</strong>：所有品牌在大陆三网的实时晚高峰速度与解锁表现均尚未独立采样，统一标注为「尚未核实」，不编造 9.x 评分。</li>
        </ul>`,
        sortedAirports: sorted,
        scoreLabel: "每 GB 基准折算",
        scoreFn: (a) => a.perGbLabel,
        db
      })
    });
  }

  // 2. Value Ranking (/ranking/value/index.html)
  {
    const filePath = "ranking/value/index.html";
    // Sort strictly by pure monthly per-GB cost!
    const sorted = [...airports].sort((a, b) => perGbValue(a) - perGbValue(b));

    const specialPlansHtml = `
      <h2>特别单列：年付折算档与不限时流量包（严禁直接与月付混排）</h2>
      <div class="table-wrap" style="margin-bottom:1.5rem">
        <table>
          <thead>
            <tr>
              <th>品牌</th>
              <th>特殊计费类型</th>
              <th>价格与流量</th>
              <th>核算说明</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><a href="${esc(rel(filePath, "airport/feimaoyun/index.html"))}"><strong>飞猫云</strong></a></td>
              <td>年付折算月均</td>
              <td>¥7/月起（150 GB/月）</td>
              <td>需按年预付；其纯月付畅享版为 ¥16/350GB（约 ¥0.046/GB），主榜已采用纯月付档参与排序。</td>
            </tr>
            <tr>
              <td><a href="${esc(rel(filePath, "airport/firefly/index.html"))}"><strong>萤火虫（Firefly）</strong></a></td>
              <td>年付折算月均</td>
              <td>¥8/月起（60 GB/月）</td>
              <td>需按年预付（¥0.133/GB）；其标准月付版为 ¥16/160GB（¥0.100/GB），主榜已采用标准月付档参与排序。</td>
            </tr>
            <tr>
              <td><a href="${esc(rel(filePath, "airport/feiv/index.html"))}"><strong>飞V</strong></a></td>
              <td>不限时流量包</td>
              <td>¥29 / 200 GB（永久不清零）</td>
              <td>一次性不限时消耗包（折合 ¥0.145/GB），无固定月重置日，不混入月付排行榜；主榜采用轻量月付 ¥4.9/100GB。</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>交互式：性价比机场每 GB 真实单价与倍率计算器</h2>
      <p>若节点存在 1.5x 或 2x 倍率消耗，请务必在下方输入常用节点倍率，核算真实每 GB 成本：</p>
      <div class="card card-muted" style="margin-bottom:1.5rem">
        <div class="grid grid-4" style="gap:0.75rem">
          <div>
            <label for="calc-price" style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:0.25rem">套餐实付价格（元）</label>
            <input id="calc-price" class="form-control" type="number" step="0.01" value="8" style="width:100%">
          </div>
          <div>
            <label for="calc-gb" style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:0.25rem">标称总流量（GB）</label>
            <input id="calc-gb" class="form-control" type="number" step="1" value="200" style="width:100%">
          </div>
          <div>
            <label for="calc-mult" style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:0.25rem">常用节点倍率（如 1 / 2）</label>
            <input id="calc-mult" class="form-control" type="number" step="0.1" value="1" style="width:100%">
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
      description: "按真实月付每 GB 单价对 14 家机场自动排序（微风网络 ¥0.040/GB、飞猫云月付 ¥0.046/GB、飞V ¥0.049/GB），严格区分年付折算与不限时流量包。",
      keywords: "性价比机场,每GB单价,机场性价比排行",
      navActive: "ranking",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "排行榜", file: "ranking/overall/index.html" },
        { label: "性价比排行榜", file: filePath }
      ],
      bodyHtml: rankingLayout({
        filePath,
        h1: "性价比机场与每 GB 成本核算排行榜",
        subtitle: "仅以「可按单月购买的月付套餐」计算每 GB 单价并排序，年付折算与不限时套餐单独列出。",
        quickConclusion:
          "按纯月付套餐（基准 1x 倍率）核算：微风网络 Breezenet（¥8/200GB ≈ ¥0.040/GB）、飞猫云畅享月付版（¥16/350GB ≈ ¥0.046/GB）与飞V 轻量入门版（¥4.9/100GB = ¥0.049/GB）处于第一性价比梯队；萤火虫标准月付（¥16/160GB = ¥0.100/GB）紧随其后。",
        criteriaHtml: `<p>核心核算准则：</p>
        <ul>
          <li><strong>计算公式</strong>：<code>每 GB 单价 = 纯月付价格 ÷（标称月流量 ÷ 基准倍率 1x）</code>。</li>
          <li><strong>月付与年付严格区分</strong>：飞猫云 ¥7/月与萤火虫 ¥8/月属年付折算价，在本榜主排序中改用二者对应的纯月付档（¥16/350GB 与 ¥16/160GB）参与公平对比。</li>
          <li><strong>不限时套餐单列</strong>：飞V ¥29/200GB 不限时包不参与月付排序。</li>
          <li><strong>倍率提示</strong>：部分机场个别专线或流媒体节点实际使用时可能存在更高倍率，最终消耗以官网控制面板为准（当前节点动态倍率标为尚未核实）。</li>
        </ul>`,
        sortedAirports: sorted,
        scoreLabel: "纯月付每 GB 单价",
        scoreFn: (a) => `¥${perGbValue(a).toFixed(3)} / GB`,
        extraMainHtml: specialPlansHtml,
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
      title: "低预算机场价格对比榜：月付、年付折算与不限时门槛 | jichangt.blog",
      description: "按起步标价从低到高排序 14 家机场，清楚标注 ¥4.9 纯月付、¥7 年付折算与 ¥20–¥30 专线起步门槛。",
      keywords: "便宜VPN排行榜,低预算机场,便宜梯子",
      navActive: "ranking",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "排行榜", file: "ranking/overall/index.html" },
        { label: "低预算排行榜", file: filePath }
      ],
      bodyHtml: rankingLayout({
        filePath,
        h1: "低预算机场与入门门槛对比排行榜",
        subtitle: "按官方起步价格升序排列，同时在表格与说明中标明是否属于年付折算。",
        quickConclusion:
          "纯月付起步最低的三家依次为：飞V（¥4.9/月起，100GB）、微风网络 Breezenet（¥8/月起，200GB，优惠码 weifeng90）、无忧（¥19/月起，100GB）。飞猫云（¥7/月起）与萤火虫（¥8/月起）标示的最低月均价需按年付结算，纯月付则为 ¥16/月。",
        criteriaHtml: `<p>本榜按各品牌公开最低标价由低到高排列，购买前请务必确认对应套餐是单月付还是年付折算，避免一次性支出超出预算。</p>`,
        sortedAirports: sorted,
        scoreLabel: "起步标价",
        scoreFn: (a) => `¥${a.startingPrice} / 月起`,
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
      title: "专线架构与协议稳定性对比榜 | jichangt.blog",
      description: "从 VLESS/Trojan 现代抗干扰协议支持与 IEPL/IPLC 专线架构标注维度对比 14 家机场潜力（实测网速标注尚未核实）。",
      keywords: "稳定机场排行榜,IEPL专线,VLESS协议",
      navActive: "ranking",
      breadcrumbs: [
        { label: "首页", file: "index.html" },
        { label: "排行榜", file: "ranking/overall/index.html" },
        { label: "稳定性排行榜", file: filePath }
      ],
      bodyHtml: rankingLayout({
        filePath,
        h1: "专线架构与传输协议透明度排行榜",
        subtitle: "依据传输协议现代性（VLESS/Trojan/双协议支持）与线路架构定位排序；实网晚高峰测速统一标为尚未核实。",
        quickConclusion:
          "全球云（VLESS + Trojan 双协议）、微风网络（IEPL/IPLC + VLESS）、浪网 WaveNet（VLESS 自研客户端）、暮光网络（专线 + VLESS）以及隐形人（IEPL 纯专线）在协议现代性与架构定位上表现较突出。",
        criteriaHtml: `<p>本榜仅评价公开标注的协议技术栈与线路定位，不代表本站对大陆特定地区/运营商的实测丢包承诺。</p>`,
        sortedAirports: sorted,
        scoreLabel: "协议现代性评分",
        scoreFn: (a) => `${a.scores.protocolModernity} / 100`,
        db
      })
    });
  }

  // 5. Brand Profile Pages (/airport/[slug]/index.html)
  for (let i = 0; i < airports.length; i++) {
    const a = airports[i];
    const deep = BRAND_DEEP_CONTENT[a.id];
    const filePath = `airport/${a.slug}/index.html`;
    const others = airports.filter((x) => x.id !== a.id);
    const affLink = a.affiliateUrl || a.officialUrl;
    const prevAirport =
      i === 0
        ? { file: "ranking/overall/index.html", kicker: "返回榜单", title: "14 家机场综合评估排行榜" }
        : { file: `airport/${airports[i - 1].slug}/index.html`, kicker: "上一个品牌档案", title: airports[i - 1].name };
    const nextAirport =
      i === airports.length - 1
        ? { file: `review/${airports[0].slug}/index.html`, kicker: "下一站 · 深度评测", title: `${airports[0].name} 深度评测` }
        : { file: `airport/${airports[i + 1].slug}/index.html`, kicker: "下一个品牌档案", title: airports[i + 1].name };
    const profileRelated = renderRelatedBox(filePath, "推荐延伸阅读", [
      { label: `${a.name} 17 项深度评测`, file: `review/${a.slug}/index.html` },
      { label: "性价比与每 GB 单价核算榜", file: "ranking/value/index.html" },
      { label: "新手四端配置使用教程", file: "guides/index.html" },
      { label: "节点倍率与流量计算规则", file: "glossary/node-multiplier/index.html" }
    ]);
    const speedTableHtml =
      Array.isArray(a.referenceBenchmarks) && a.referenceBenchmarks.length > 0
        ? `<h2>节点分布与测速参考表</h2>
        <p style="font-size:0.9rem;color:var(--muted)">以下区域机房与延迟/吞吐数值整理自公开基准参考数据，仅作横向对比参考；本站独立连续实测状态目前仍为<strong>「尚未核实」</strong>，建议 <a href="${esc(affLink)}" target="_blank" rel="nofollow noopener noreferrer"><strong>立刻前往${esc(a.name.replace(/\s+[A-Za-z]+$/, ""))}</strong></a> 按月付实测当地网络表现。</p>
        <div class="table-wrap" style="margin-bottom:1.25rem">
          <table>
            <thead>
              <tr>
                <th>区域节点</th>
                <th>机房参考</th>
                <th>参考延迟</th>
                <th>抖动 / 丢包</th>
                <th>参考峰值吞吐</th>
                <th>4K 速率参考</th>
                <th>适用场景</th>
              </tr>
            </thead>
            <tbody>
              ${a.referenceBenchmarks
                .map(
                  (r) => `<tr>
                <td><strong>${esc(r.region)}</strong></td>
                <td>${esc(r.datacenter)}</td>
                <td>${esc(r.ping)}</td>
                <td>${esc(r.jitter)} / ${esc(r.loss)}</td>
                <td>${esc(r.peakThroughput)}</td>
                <td>${esc(r.youtube4k)}</td>
                <td>${esc(r.scenario)}</td>
              </tr>`
                )
                .join("\n              ")}
            </tbody>
          </table>
        </div>`
        : "";

    const bodyHtml = `
    <section class="page-head">
      <div class="container">
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center">
          <span class="badge badge-official">价格与流量资料已核对 · 实测状态：尚未核实</span>
          ${a.coupon ? `<span class="badge badge-verified">专属优惠码：${esc(a.coupon)}</span>` : ""}
        </div>
        <h1 style="margin-top:0.5rem">${esc(a.name)} 品牌档案与核验参数</h1>
        <p class="section-subtitle">${esc(a.description)}</p>
        <div class="page-meta">
          <span>线路分类：${esc(a.lineType)}</span>
          <span>每 GB 折算：${esc(a.perGbLabel)}</span>
          <span>最后核对：${esc(a.lastVerified)}</span>
          <span>直达入口：<a href="${esc(affLink)}" rel="noopener noreferrer nofollow" target="_blank">注册 / 官网入口</a></span>
        </div>
      </div>
    </section>
    <div class="container article-layout">
      <div class="article-body">
        <div class="callout" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem">
          <div>
            <div class="callout-title">${esc(a.name)} 官网注册与优惠信息</div>
            <p style="margin:0;font-size:0.92rem">${a.coupon ? `结账可尝试使用优惠码 <code>${esc(a.coupon)}</code>；` : ""}本链接为推广直达入口（affiliate disclosure）。</p>
          </div>
          <a class="btn btn-primary" href="${esc(affLink)}" target="_blank" rel="noopener noreferrer nofollow">前往 ${esc(a.name)} 官网</a>
        </div>

        <h2>核心档案参数</h2>
        <ul class="spec-list" style="margin-bottom:1.25rem">
          <li><span class="spec-label">品牌名称</span><span class="spec-value">${esc(a.name)}</span></li>
          <li><span class="spec-label">收费方案</span><span class="spec-value">${esc(a.billingCycleLabel)}</span></li>
          <li><span class="spec-label">月度流量</span><span class="spec-value">${esc(a.trafficLabel)}</span></li>
          <li><span class="spec-label">每 GB 单价折算</span><span class="spec-value">${esc(a.perGbLabel)}</span></li>
          <li><span class="spec-label">线路架构</span><span class="spec-value">${esc(a.lineType)}</span></li>
          <li><span class="spec-label">支持协议</span><span class="spec-value">${esc(a.protocols.join("、"))}</span></li>
          <li><span class="spec-label">节点范围</span><span class="spec-value">${esc(a.regionCountLabel)}</span></li>
          <li><span class="spec-label">设备限制</span><span class="spec-value">${esc(a.deviceLimit)}</span></li>
          <li><span class="spec-label">AI 工具适配</span><span class="spec-value">${esc(a.aiSupport.join("；"))}</span></li>
          <li><span class="spec-label">流媒体适配</span><span class="spec-value">${esc(a.streamingSupport.join("；"))}</span></li>
        </ul>

        <h2>套餐价格与流量明细表</h2>
        <div class="table-wrap" style="margin-bottom:1.25rem">
          <table>
            <thead>
              <tr>
                <th>套餐名称</th>
                <th>计费周期</th>
                <th>套餐价格</th>
                <th>流量、带宽与设备</th>
                <th>备注</th>
              </tr>
            </thead>
            <tbody>
              ${a.plans
                .map(
                  (p) => `<tr>
                <td><strong>${esc(p.name)}</strong></td>
                <td>${esc(p.cycle)}</td>
                <td>¥${esc(p.price)}</td>
                <td>${esc(p.trafficNote)}（${esc(p.multiplierNote)}）</td>
                <td>${esc(p.notes)}</td>
              </tr>`
                )
                .join("\n              ")}
            </tbody>
          </table>
        </div>
        ${
          deep
            ? `<h2>档位选择与单价拆解</h2>
        <ul>${deep.planBreakdown.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <h2>协议支持与客户端配置建议</h2>
        <p>${esc(deep.protocolGuide)}</p>`
            : ""
        }

        ${speedTableHtml}

        <h2>优点与注意事项</h2>
        <div class="pros-cons" style="margin-bottom:1.25rem">
          <div class="pros-box">
            <strong>主要优点</strong>
            <ul>${a.advantages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          </div>
          <div class="cons-box">
            <strong>缺点与风险提示</strong>
            <ul>${a.disadvantages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          </div>
        </div>

        <h2>尚未核实的数据项（严禁虚构跑分）</h2>
        <div class="callout callout-warn">
          <div class="callout-title">未完成本站实测字段</div>
          <ul style="margin:0">${a.unverifiedFields.map((x) => `<li>${esc(x)}：<strong>尚未核实</strong></li>`).join("")}</ul>
        </div>

        <h2>适合人群与官方入口</h2>
        <ul>${a.suitableFor.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <p><strong>数据核对与官网直达：</strong> <a class="btn btn-primary btn-sm" href="${esc(affLink)}" rel="nofollow noopener noreferrer" target="_blank">立刻前往${esc(a.name.replace(/\s+[A-Za-z]+$/, ""))}</a></p>

        <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1.25rem">
          <a class="btn btn-primary" href="${esc(rel(filePath, `review/${a.slug}/index.html`))}">阅读 ${esc(a.name)} 17 项深度评测</a>
          <a class="btn btn-outline" href="${esc(rel(filePath, "compare/index.html"))}">加入横向对比工具</a>
        </div>
        ${profileRelated}
        ${renderPager(filePath, prevAirport, nextAirport)}
      </div>

      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>其他收录品牌（共 14 家）</h3>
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
      title: a.tdk?.profileTitle || `${a.name} 品牌档案：价格 ${a.billingCycleLabel}、流量与直达入口 | jichangt.blog`,
      description: a.tdk?.profileDescription || `查看 ${a.name} 的套餐价格（${a.billingCycleLabel}）、月度流量（${a.trafficLabel}）、每 GB 成本（${a.perGbLabel}）、设备限制与官网直达链接。`,
      keywords: a.tdk?.profileKeywords || `${a.name},机场档案,${a.name}价格,${a.name}怎么样`,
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
  for (let i = 0; i < airports.length; i++) {
    const a = airports[i];
    const deep = BRAND_DEEP_CONTENT[a.id];
    const filePath = `review/${a.slug}/index.html`;
    const others = airports.filter((x) => x.id !== a.id);
    const affLink = a.affiliateUrl || a.officialUrl;
    const prevReview =
      i === 0
        ? { file: "ranking/overall/index.html", kicker: "返回榜单", title: "14 家机场综合评估排行榜" }
        : { file: `review/${airports[i - 1].slug}/index.html`, kicker: "上一篇评测", title: `${airports[i - 1].name} 深度评测` };
    const nextReview =
      i === airports.length - 1
        ? { file: "compare/index.html", kicker: "下一步 · 横向对比", title: "多品牌参数横向对比工具" }
        : { file: `review/${airports[i + 1].slug}/index.html`, kicker: "下一篇评测", title: `${airports[i + 1].name} 深度评测` };
    const matchedCluster =
      a.startingPrice <= 16
        ? { label: "低预算与平价方案专题", file: "recommend/budget/index.html" }
        : a.deviceCount >= 5 || a.lineType.includes("专线")
        ? { label: "高端专线与跨境办公专题", file: "recommend/premium/index.html" }
        : { label: "高稳定性与多协议容灾专题", file: "recommend/stable/index.html" };
    const reviewRelated = renderRelatedBox(filePath, "延伸阅读与站内关联路径", [
      { label: `${a.name} 精简参数档案页`, file: `airport/${a.slug}/index.html` },
      matchedCluster,
      { label: "如何计算每 GB 真实单价", file: "blog/how-to-calculate-per-gb-cost/index.html" },
      { label: "IEPL 与 IPLC 专线技术解析", file: "glossary/iepl-iplc/index.html" },
      { label: "Windows 客户端配置教程", file: "guides/windows/index.html" },
      { label: "iOS / Shadowrocket 配置教程", file: "guides/ios/index.html" }
    ]);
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
        <span class="badge badge-official">评测说明：价格与流量核对整理 · 实测指标尚未核实</span>
        <h1 style="margin-top:0.5rem">${esc(a.name)} 深度评测与核验报告</h1>
        <p class="section-subtitle">严格区隔「参考价格与套餐资料」「编辑整理分析」「实际测试结果」与「尚未核实资料」，不把外部宣传当作本站实测。</p>
        <div class="page-meta">
          <span>最后核对日期：${esc(a.lastVerified)}</span>
          <span>档案页面：<a href="${esc(rel(filePath, `airport/${a.slug}/index.html`))}">${esc(a.name)} 资料页</a></span>
          <span>官网直达：<a href="${esc(affLink)}" rel="noopener noreferrer nofollow" target="_blank">注册购买入口</a></span>
        </div>
      </div>
    </section>

    <div class="container article-layout">
      <article class="article-body">
        <div class="callout">
          <div class="callout-title">4. 一句话结论</div>
          <p style="margin:0">${esc(a.name)} 属于「${esc(a.category)}」（${esc(a.lineType)}），核心参数为「${esc(a.billingCycleLabel)} · ${esc(a.trafficLabel)}」。按参考资料看，其突出特点在于<strong>${esc(a.advantages[0])}</strong>；但购买前需注意<strong>${esc(a.disadvantages[0])}</strong>。本站尚未执行大陆三网连续实测，实时测速与解锁表现统一标为<strong>「尚未核实」</strong>。</p>
        </div>

        <h2>5. 机场基本介绍与定位分析</h2>
        <p>${esc(a.description)}</p>
        ${deep ? `<p>${esc(deep.positioning)}</p>` : ""}
        <p>${a.coupon ? `当前参考可用优惠码：<code>${esc(a.coupon)}</code>。` : ""}直达入口：<a class="btn btn-primary btn-sm" href="${esc(affLink)}" target="_blank" rel="noopener noreferrer nofollow">立刻前往${esc(a.name.replace(/\s+[A-Za-z]+$/, ""))}</a> <span style="font-size:0.86rem;color:var(--muted)">（含本站推广追踪参数，价格与本站无利益加价）</span></p>

        <h2>6. 套餐价格表与定量成本拆解</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>套餐</th>
                <th>计费周期</th>
                <th>价格</th>
                <th>流量、带宽与设备限制</th>
              </tr>
            </thead>
            <tbody>
              ${a.plans
                .map(
                  (p) => `<tr>
                <td>${esc(p.name)}</td>
                <td>${esc(p.cycle)}</td>
                <td>¥${esc(p.price)}</td>
                <td>${esc(p.trafficNote)}</td>
              </tr>`
                )
                .join("\n              ")}
            </tbody>
          </table>
        </div>
        <p style="font-size:0.9rem;color:var(--muted);margin-top:0.65rem">每 GB 基准折算：${esc(a.perGbLabel)}。</p>
        ${deep ? `<ul>${deep.planBreakdown.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}

        <h2>7. 节点分布与测速参考信息</h2>
        <ul>
          <li><strong>线路定位（参考资料）</strong>：${esc(a.lineType)}；覆盖区域参考：${esc(a.regions.join("；"))}</li>
          <li><strong>传输协议（参考资料）</strong>：${esc(a.protocols.join("、"))}</li>
          <li><strong>本站独立实机测速（实际测试结果）</strong>：<span class="badge badge-unverified">尚未核实（未由本站连续抽测）</span></li>
        </ul>
        ${deep ? `<p>${esc(deep.benchmarkCommentary)}</p>` : ""}
        ${
          Array.isArray(a.referenceBenchmarks) && a.referenceBenchmarks.length > 0
            ? `<p style="font-size:0.9rem;color:var(--muted)">以下节点区域与延迟/吞吐参考值整理自公开基准资料，仅作横向参考；实际速率因本地运营商与时段而异，可点击 <a href="${esc(affLink)}" target="_blank" rel="nofollow noopener noreferrer"><strong>立刻前往${esc(a.name.replace(/\s+[A-Za-z]+$/, ""))}</strong></a> 了解实时套餐：</p>
        <div class="table-wrap" style="margin:0.75rem 0 1.25rem">
          <table>
            <thead>
              <tr>
                <th>区域节点</th>
                <th>机房参考</th>
                <th>参考延迟</th>
                <th>抖动 / 丢包</th>
                <th>参考峰值吞吐</th>
                <th>4K 速率参考</th>
              </tr>
            </thead>
            <tbody>
              ${a.referenceBenchmarks
                .map(
                  (r) => `<tr>
                <td><strong>${esc(r.region)}</strong></td>
                <td>${esc(r.datacenter)}</td>
                <td>${esc(r.ping)}</td>
                <td>${esc(r.jitter)} / ${esc(r.loss)}</td>
                <td>${esc(r.peakThroughput)}</td>
                <td>${esc(r.youtube4k)}</td>
              </tr>`
                )
                .join("\n              ")}
            </tbody>
          </table>
        </div>`
            : ""
        }

        <h2>8. 客户端支持与实操配置建议</h2>
        <p><strong>设备限制：</strong>${esc(a.deviceLimit)}。${deep ? esc(deep.protocolGuide) : `支持导入主流通用订阅客户端，详细步骤见教程中心。`} 完整四端图文设置可查阅 <a href="${esc(rel(filePath, "guides/index.html"))}">新手使用教程中心</a>。</p>

        <h2>9. AI 与流媒体支持（区分宣传与实测）</h2>
        <ul>
          <li><strong>AI 工具访问</strong>：${esc(a.aiSupport.join("；"))}</li>
          <li><strong>流媒体解锁</strong>：${esc(a.streamingSupport.join("；"))}</li>
        </ul>

        <h2>10. 优点分析（编辑整理资料）</h2>
        <ul>${a.advantages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>

        <h2>11. 缺点与风险分析（编辑整理资料）</h2>
        <ul>${a.disadvantages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>

        <h2>12. 适合人群</h2>
        <ul>${a.suitableFor.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>

        <h2>13. 购买前注意事项</h2>
        <ol>
          <li>首次购买建议优先选择纯月付套餐，先在自己常用的宽带与移动网络下晚高峰试用一周以上。</li>
          <li>登录控制台后首先确认各节点实际倍率（0.5x / 1x / 2x）及可用订阅协议。</li>
          <li>请使用独立备用邮箱注册，切勿复用银行或主力工作密码。</li>
        </ol>

        <h2>14. 常见问题（FAQ）</h2>
        <div class="faq-list">
          ${(deep?.faqs || [])
            .map(
              (f) => `<details class="faq-item" open>
            <summary>${esc(f.q)}</summary>
            <p>${esc(f.a)}</p>
          </details>`
            )
            .join("\n          ")}
          <details class="faq-item" open>
            <summary>${esc(a.name)} 起步多少钱、有多少流量？</summary>
            <p>参考套餐为 ${esc(a.billingCycleLabel)}，流量配额 ${esc(a.trafficLabel)}，按 1x 基准折算约为 ${esc(a.perGbLabel)}。</p>
          </details>
          <details class="faq-item" open>
            <summary>${esc(a.name)} 实际速度与 ChatGPT / 流媒体一定能用吗？</summary>
            <p><strong>尚未核实</strong>。本站尚未独立执行多时段测速与 IP 风控测试，请先以短周期月付在本地实测验证。</p>
          </details>
        </div>

        <h2>15. 相关机场比较</h2>
        <p>建议在 <a href="${esc(rel(filePath, "compare/index.html"))}">横向比较工具</a> 中将 ${esc(a.name)} 与 ${others
          .slice(0, 3)
          .map((o) => `<a href="${esc(rel(filePath, `review/${o.slug}/index.html`))}">${esc(o.name)}</a>`)
          .join("、")} 放在一起对比，或查看 <a href="${esc(rel(filePath, "ranking/value/index.html"))}">性价比每 GB 排行榜</a>。</p>

        <h2>16. 数据来源</h2>
        <p>以上套餐价格、流量配额与协议信息核对自公开官方渠道（核验日期：${esc(a.lastVerified)}）。</p>
        <p><a class="btn btn-primary btn-sm" href="${esc(affLink)}" rel="nofollow noopener noreferrer" target="_blank">立刻前往${esc(a.name.replace(/\s+[A-Za-z]+$/, ""))}</a></p>

        <h2>17. 最后核验日期与未核实汇总</h2>
        <p>最后核对日期：<strong>${esc(a.lastVerified)}</strong>。尚未核实清单：${esc(a.unverifiedFields.join("；"))}。</p>
        ${reviewRelated}
        ${renderPager(filePath, prevReview, nextReview)}
      </article>

      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>快捷操作</h3>
          <ul class="sidebar-links">
            <li><a href="${esc(affLink)}" target="_blank" rel="noopener noreferrer nofollow"><strong>前往 ${esc(a.name)} 官网 →</strong></a></li>
            <li><a href="${esc(rel(filePath, `airport/${a.slug}/index.html`))}">查看精简参数档案</a></li>
            <li><a href="${esc(rel(filePath, "compare/index.html"))}">多品牌横向对比工具</a></li>
            <li><a href="${esc(rel(filePath, "ranking/value/index.html"))}">性价比与单价核算榜</a></li>
          </ul>
        </div>
        <div class="sidebar-box">
          <h3>全部 14 家独立评测</h3>
          <ul class="sidebar-links">
            ${airports
              .map(
                (x) =>
                  `<li><a href="${esc(rel(filePath, `review/${x.slug}/index.html`))}"${
                    x.id === a.id ? ' style="font-weight:700"' : ""
                  }>${esc(x.name)}</a></li>`
              )
              .join("")}
          </ul>
        </div>
      </aside>
    </div>`;

    pages.push({
      filePath,
      title: a.tdk?.reviewTitle || `${a.name} 深度评测：${a.billingCycleLabel}、${a.trafficLabel}与注意事项 | jichangt.blog`,
      description: a.tdk?.reviewDescription || `${a.name} 客观评测：参考套餐（${a.billingCycleLabel}）、流量（${a.trafficLabel}）、每 GB 成本（${a.perGbLabel}）、优缺点分析与未核实测速提示。`,
      keywords: a.tdk?.reviewKeywords || `${a.name}评测,${a.name}怎么样,${a.name}官网`,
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
