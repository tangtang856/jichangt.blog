import { SITE, esc, rel, canonicalUrl, renderPager, renderRelatedBox } from "./layout.mjs";

export function buildContentAndTrustPages(db) {
  const pages = [];
  const pubDate = db.metadata.lastUpdated;

  // =========================================================
  // 1. GUIDES (Index + 4 OS Tutorials)
  // =========================================================
  const osGuides = [
    {
      slug: "windows",
      title: "Windows VPN 与代理客户端使用教程：安装、分流与排错 | jichangt.blog",
      h1: "Windows 端配置与分流使用教程",
      desc: "Windows 10/11 使用商业 VPN 客户端或通用代理客户端的完整指南：系统代理与 TUN 模式切换、分流规则与防火墙排查。",
      kw: "Windows梯子教程,Windows VPN设置,Clash Verge TUN模式",
      summary: "Windows 桌面端的核心差异在于「官方专属 VPN 客户端」与「第三方多协议内核客户端（如 Clash Verge Rev / v2rayN）」。理解系统代理与虚拟网卡 TUN 模式的边界，能解决 90% 的终端、游戏或桌面应用不走代理问题。",
      sections: [
        {
          h2: "一、区分两类客户端：通用代理客户端 vs 自研客户端",
          p: "绝大多数机场节点（如微风网络、飞猫云、隐形人、闪跃、全球云等）都提供标准订阅链接，在 Windows 上推荐下载开源通用客户端 Clash Verge Rev 或 v2rayN 导入订阅即可使用；部分提供自研集成客户端的服务（如浪网 WaveNet）可直接登录软件使用，但闭源软件建议谨慎核查来源。"
        },
        {
          h2: "二、系统代理与 TUN 模式的正确切换时机",
          p: "浏览网页时，开启「系统代理（System Proxy）」即可让 Chrome、Edge 读取本地代理端口（常见为 7890 或 10808）；但命令行工具（git、npm、curl）、Docker、以及部分 UWP 应用并不遵循系统代理设置。此时应开启管理员权限下的「TUN 模式（虚拟网卡）」，将三层网络流量统一路由。"
        },
        {
          h2: "三、Windows 常见连接故障排查 4 步法",
          list: [
            "核对本地系统时间：TLS/Trojan/VLESS 协议通常要求设备时间与标准 UTC 误差不超过 60 秒，建议开启 Windows 自动同步时间。",
            "检查安全软件与多重代理冲突：同时开启两个 VPN 客户端、或浏览器残留旧的代理扩展（如 SwitchyOmega 冲突规则）会导致网页全部无法打开。",
            "排查 DNS 污染与泄露：在规则分流中确保境外域名使用 DoH/远程 DNS 解析，避免本地运营商返回错误 IP。",
            "验证出口连通性：确认不是订阅过期或节点端口在当地运营商网络被临时阻断。"
          ]
        }
      ],
      relatedGlossary: [
        { label: "TUN 模式与系统代理有什么区别？", file: "glossary/tun-vs-system-proxy/index.html" },
        { label: "DNS 泄露原理与分流规则基础", file: "glossary/dns-leak-and-routing/index.html" }
      ]
    },
    {
      slug: "android",
      title: "Android VPN 与手机客户端配置教程：后台保活与规则分流 | jichangt.blog",
      h1: "Android 端安装配置与保活教程",
      desc: "安卓手机安装与配置 VPN/代理客户端指南：安装包校验、电池优化白名单、分应用代理（Per-App VPN）与常见问题排查。",
      kw: "Android梯子教程,安卓VPN设置,安卓代理保活",
      summary: "Android 系统基于系统 VpnService 接口统一管理加密通道，天然支持「分应用代理（Per-App VPN）」，同时也是最容易因国产 ROM 后台杀进程而出现断连的平台。",
      sections: [
        {
          h2: "一、安全获取客户端：只从官方或开源发布页下载",
          p: "Android 安装包（APK）切忌通过不明网盘或搜索引擎广告位下载，以免遇到植入恶意代码的二次打包软件。商业 VPN 应从 Google Play 或官网验证页下载；开源代理客户端（如 Clash Meta for Android、v2rayNG、sing-box）应核对 GitHub Releases 官方发布签名。"
        },
        {
          h2: "二、必做的两项系统设置：分应用代理与后台保活",
          list: [
            "开启分应用代理（绕过模式/白名单）：让国内支付、银行、打车与外卖应用直连，既能减少延迟、避免风控弹窗，又能节省按流量计费机场的 GB 额度。",
            "关闭电池优化限制：在系统「设置 → 应用管理 → 电池优化」中将客户端设为「无限制/允许后台高耗电」，并在最近任务卡片中锁定该应用，防止锁屏 5 分钟后被系统强杀。"
          ]
        },
        {
          h2: "三、移动网络（4G/5G）与 Wi-Fi 切换掉线处理",
          p: "WireGuard 等无状态协议在 Wi-Fi 与蜂窝数据切换时通常可快速恢复；若使用基于长连接的 TCP 协议遇到卡死，可手动开关一次飞行模式或点击客户端内测速刷新连接。"
        }
      ],
      relatedGlossary: [
        { label: "机场节点倍率与实际流量消耗计算", file: "glossary/node-multiplier/index.html" },
        { label: "DNS 泄露与分流规则配置基础", file: "glossary/dns-leak-and-routing/index.html" }
      ]
    },
    {
      slug: "ios",
      title: "iOS / iPhone VPN 与客户端下载教程：外区 Apple ID 与配置 | jichangt.blog",
      h1: "iOS 端获取应用与配置指南",
      desc: "iPhone 与 iPad 使用 VPN 及 Shadowrocket/Stash/Surge 等客户端的安全指引：App Store 区域差异、账号安全与分流注意事项。",
      kw: "iOS梯子教程,iPhone VPN教程,外区Apple ID注意事项",
      summary: "由于中国大陆区 App Store 已下架绝大多数 VPN 与网络代理工具，iOS 用户通常需要使用海外区域（如美区、港区或日区）Apple ID 登录 App Store 下载官方客户端或 Shadowrocket 等工具。",
      sections: [
        {
          h2: "一、Apple ID 安全红线：绝不在「iCloud 系统设置」登录他人共享账号",
          p: "购买或借用第三方共享 Apple ID 时，最大的安全风险是误在系统「设置 → 顶部 Apple ID（iCloud）」登录，这会导致他人远程锁定设备（开启丢失模式勒索）或同步你的私密照片通讯录。正确做法是：仅在 App Store 右上角头像内退出并登录外区账号，或自行注册个人专属外区 Apple ID 并绑定双重认证。"
        },
        {
          h2: "二、客户端选择：Shadowrocket / Stash 等规则工具",
          p: "绝大多数按流量计费的机场订阅（VLESS / Trojan / Shadowsocks）在 iOS 端需使用外区 Apple ID 一次性购买 Shadowrocket、Stash 或 Quantumult X 等第三方规则工具，再复制机场控制台的一键订阅链接导入即可。若品牌提供独立封装客户端，也需从官网指引的合规渠道获取。"
        },
        {
          h2: "三、iOS 端省电与规则分流建议",
          p: "在通用工具中使用按域名/IP 规则分流（Rule 模式）比全局代理（Global）更省电且不会拖慢国内常用软件；开启「按需连接（Connect On Demand）」可在网络切换时自动重连。"
        }
      ],
      relatedGlossary: [
        { label: "TUN 虚拟网卡模式与系统代理对比", file: "glossary/tun-vs-system-proxy/index.html" },
        { label: "DNS 泄露原理与分流规则配置基础", file: "glossary/dns-leak-and-routing/index.html" }
      ]
    },
    {
      slug: "macos",
      title: "macOS VPN 与桌面代理设置教程：TUN 模式与终端变量 | jichangt.blog",
      h1: "macOS 端客户端配置与终端代理教程",
      desc: "MacBook（Apple Silicon 与 Intel）配置 VPN、增强模式以及 Terminal/zsh 命令行代理环境变量的完整步骤。",
      kw: "macOS梯子教程,Mac VPN设置,终端代理配置",
      summary: "macOS 是开发与设计群体使用频率最高的桌面系统之一。除了图形界面浏览器之外，Homebrew、Git、Python pip 与 Node.js 等命令行工具经常需要正确配置终端代理或开启增强（TUN）模式才能正常拉取依赖。",
      sections: [
        {
          h2: "一、选择原生 Apple Silicon 客户端",
          p: "使用 M1/M2/M3/M4 系列芯片的 Mac 用户，下载软件时优先选择「arm64 / Universal」版本，能大幅降低内存占用与发热。商业 VPN 均提供 macOS 通用包，开源代理客户端如 Clash Verge Rev、sing-box 与 Mihomo Party 也提供原生包。"
        },
        {
          h2: "二、两种方式让 Terminal 终端走代理",
          p: "方式 A：直接在客户端开启「增强模式 / TUN 模式」（首次需输入开机密码授权安装虚拟网卡驱动），开启后终端流量自动接管。方式 B：不开启全局 TUN 时，可在 ~/.zshrc 中添加临时快捷函数，按需在当前终端窗口注入代理变量（注意端口需与你的客户端一致）："
        },
        {
          h2: "三、macOS 示例终端环境变量",
          code: `export https_proxy=http://127.0.0.1:7890\nexport http_proxy=http://127.0.0.1:7890\nexport all_proxy=socks5://127.0.0.1:7890`
        }
      ],
      relatedGlossary: [
        { label: "TUN 模式与系统代理有什么区别？", file: "glossary/tun-vs-system-proxy/index.html" },
        { label: "BGP 中转与直连线路解析", file: "glossary/bgp-transit-vs-direct/index.html" }
      ]
    }
  ];

  // Guides Index
  {
    const filePath = "guides/index.html";
    const bodyHtml = `
    <section class="page-head">
      <div class="container">
        <h1>新手使用教程中心（全平台安装与排错指南）</h1>
        <p class="section-subtitle">覆盖 Windows、Android、iOS 与 macOS 四大系统，聚焦账号安全、客户端区分、分流规则与终端设置。</p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="grid grid-2">
          ${osGuides
            .map(
              (g) => `<article class="card">
            <h2><a href="${esc(rel(filePath, `guides/${g.slug}/index.html`))}">${esc(g.h1)}</a></h2>
            <p>${esc(g.summary)}</p>
            <div class="card-footer">
              <span style="font-size:0.84rem;color:var(--muted)">更新日期：${esc(pubDate)}</span>
              <a class="btn btn-primary btn-sm" href="${esc(rel(filePath, `guides/${g.slug}/index.html`))}">阅读教程</a>
            </div>
          </article>`
            )
            .join("\n          ")}
        </div>
        <div class="callout" style="margin-top:2rem">
          <div class="callout-title">教程前置知识与选型链接</div>
          <p style="margin:0">如果还没有选定服务商，建议先看 <a href="${esc(rel(filePath, "recommend/beginner/index.html"))}">新手梯子推荐专题</a>，并结合 <a href="${esc(rel(filePath, "glossary/index.html"))}">术语知识百科</a> 理解基本概念。</p>
        </div>
      </div>
    </section>`;
    pages.push({
      filePath,
      title: "新手使用教程中心：Windows/Android/iOS/macOS 客户端配置指南 | jichangt.blog",
      description: "完整的新手 VPN 与代理客户端使用教程：包含 Windows、Android、iOS 与 macOS 安装、安全红线、分流规则及终端代理配置。",
      keywords: "梯子教程,VPN使用教程,客户端配置",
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
        ? { file: "guides/index.html", kicker: "返回总览", title: "新手使用教程中心" }
        : { file: `guides/${osGuides[i - 1].slug}/index.html`, kicker: "上一篇教程", title: osGuides[i - 1].h1 };
    const nextGuide =
      i === osGuides.length - 1
        ? { file: "glossary/iepl-iplc/index.html", kicker: "下一站 · 术语百科", title: "IEPL 与 IPLC 专线技术原理解析" }
        : { file: `guides/${osGuides[i + 1].slug}/index.html`, kicker: "下一篇教程", title: osGuides[i + 1].h1 };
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
        <h1>${esc(g.h1)}</h1>
        <p class="section-subtitle">${esc(g.desc)}</p>
        <div class="page-meta">
          <span>栏目：使用教程</span>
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
          <li><a href="${esc(rel(filePath, "recommend/beginner/index.html"))}">返回新手梯子推荐与选型专题</a></li>
        </ul>
        ${guideRelated}
        ${renderPager(filePath, prevGuide, nextGuide)}
      </article>
      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>全平台教程切换</h3>
          <ul class="sidebar-links">
            ${osGuides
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
          <h3>推荐延伸阅读</h3>
          <ul class="sidebar-links">
            <li><a href="${esc(rel(filePath, "blog/how-to-choose-airport-vpn/index.html"))}">2026 机场与 VPN 选型清单</a></li>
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
  // 2. BLOG / SELECTION GUIDES (Index + 5 Deep Articles)
  // =========================================================
  const blogArticles = [
    {
      slug: "how-to-choose-airport-vpn",
      title: "机场和 VPN 怎么选？2026 新手选型 6 步核查清单 | jichangt.blog",
      h1: "2026 机场与 VPN 选型完整核查清单",
      desc: "不知道机场和 VPN 怎么选？按本文 6 步核查清单依次确认场景、协议、计费周期、设备数与隐私风险，大幅减少踩坑。",
      kw: "机场怎么选,VPN怎么选,梯子选型",
      directAnswer: "选择机场或 VPN 的核心原则是：先定需求（隐私办公 / AI 开发 / 轻量查阅），再定付费周期（首次永远优先月付或免费/周付试错），最后核验协议与设备限制，绝不因为宣传海报上的“不限速、永久用”一次性预付大额年费。",
      blocks: [
        {
          h2: "第一步：明确你是需要「纯月付平价机场」还是「IEPL/IPLC 专线机场」",
          p: "如果日常只是查资料与轻度视频，¥4.9–¥16/月的平价机场（如飞V、微风网络、飞猫云畅享月付版）即可满足；如果是高频率跨境办公或对晚高峰稳定性敏感，再重点比较隐形人、闪跃 FlashLeap、灵猫、跨界等专线定位方案。"
        },
        {
          h2: "第二步：核对同时在线设备与客户端生态",
          p: "统计自己手头常驻设备数量：手机 + 电脑通常至少需要 2 台，加上平板或备用机可能需要 4–6 台。例如飞V、萤火虫入门档为 3 台，微风、暮光、无忧等入门档为 4 台，隐形人与浪网 WaveNet 支持 5–8 台设备。"
        },
        {
          h2: "第三步：看懂真实账单周期，警惕“年付折算”文字游戏",
          p: "部分服务商标注的低起步价（如飞猫云 ¥7/月起、萤火虫 ¥8/月起）属于年付折算月均价；而纯月付（如微风网络 ¥8/月、飞V ¥4.9/月）才能真正做到按月低现金试错。"
        },
        {
          h2: "第四步：核验协议支持与抗干扰备份能力",
          p: "优先选择支持 VLESS、Trojan 或具备双协议切换（如全球云支持 VLESS / Trojan 双协议）的服务，以降低单一协议特征受限带来的断连风险。"
        },
        {
          h2: "第五步：检查优惠码、支付方式与账号安全",
          p: "结账前核对是否有可用优惠码（如 weifeng90、flycat888、wuyou666、shanyue、yxr888、tt88），并使用独立备用邮箱注册，避免复用核心个人密码。"
        },
        {
          h2: "第六步：小成本实测自己的本地网络",
          p: "由于国内不同城市、不同运营商（电信/联通/移动）以及小区宽带出口策略差异极大，任何第三方测速图都无法替代你自己在晚高峰（20:00–23:00）的真实试用。"
        }
      ],
      relatedRecommend: { label: "查看新手梯子推荐专题", file: "recommend/beginner/index.html" }
    },
    {
      slug: "airport-vs-traditional-vpn",
      title: "VPN 与代理机场有什么区别？架构、隐私与成本客观对比 | jichangt.blog",
      h1: "商业 VPN 与代理机场节点的本质区别",
      desc: "全面解析传统商业 VPN 与代理机场节点（SS/Trojan/VLESS）在底层网络原理、计费方式、安全性与适用人群上的区别。",
      kw: "vpn,vpn机场,机场和VPN区别",
      directAnswer: "商业 VPN 在系统层建立全局加密虚拟网卡（常用 WireGuard / OpenVPN / IKEv2），以订阅时长和不限流量计费；而“机场”是基于代理协议（Shadowsocks / VMess / VLESS / Trojan / Hysteria2）的多节点分发服务，主要按月流量 GB 计费并依赖第三方规则客户端分流。",
      blocks: [
        {
          h2: "1. 底层协议与系统接管方式不同",
          p: "商业 VPN 通常以三层 IP 隧道方式运作，安装官方客户端后接管整机流量；代理机场多在应用层（SOCKS5/HTTP）或通过客户端 TUN 虚拟网卡运作，擅长按域名列表做精细化国内外分流。"
        },
        {
          h2: "2. 计费模型与隐性成本差异",
          p: "商业 VPN 绝大多数提供不限月流量套餐，按月/年/两年付费，重点比较的是单月现金成本和设备数；机场则几乎全部按流量配额（如 100GB/月）计费，并且存在 0.5x、1x、2x 等节点倍率扣费机制。"
        },
        {
          h2: "3. 运营主体透明度与安全审计",
          p: "成熟商业 VPN 通常注册在隐私保护完善的司法辖区（如瑞典、瑞士），公开公司信息并接受独立安全审计与无盘服务器验证；相比之下，大量匿名机场的运营主体、服务器安全性和日志记录策略难以被外部核实。"
        },
        {
          h2: "4. 我该如何选？",
          p: "追求长期主体可信度、隐私匿名与一键省心客户端的用户，优先考虑经过核验的商业 VPN；如果确实需要自定义 Clash/sing-box 精细分流且能承受更高筛选与维护成本，则务必从短周期试起并注意隐私隔离。"
        }
      ],
      relatedRecommend: { label: "进入综合评估排行榜", file: "ranking/overall/index.html" }
    },
    {
      slug: "how-to-calculate-per-gb-cost",
      title: "性价比机场每 GB 成本怎么算？倍率折算与年付风险提示 | jichangt.blog",
      h1: "如何计算机场每 GB 真实单价与倍率成本",
      desc: "详细拆解性价比机场的单价核算公式，说明节点倍率折算、月付与年付区别以及不限时流量包的常见认知误区。",
      kw: "性价比机场,每GB单价计算,机场节点倍率",
      directAnswer: "评估按流量计费机场是否划算，不能只看标称的“10 元 200GB”，而必须套用公式：每 GB 真实成本 = 周期实付金额 ÷（标称流量 ÷ 常用节点倍率）。如果主力专线节点为 2x 倍率，200GB 实际上只相当于 100GB 真实可用额度。",
      blocks: [
        {
          h2: "一、标准计算公式与举例",
          p: "假设某套餐标价 24 元/月、标称 120GB 流量：如果全部使用 1x 倍率普通节点，单价为 24 ÷ 120 = 0.20 元/GB；如果你常连的专线节点标为 2x 倍率，那么实际可传输数据量为 120 ÷ 2 = 60GB，真实单价瞬间翻倍至 0.40 元/GB。"
        },
        {
          h2: "二、为什么月付和年付不能混为一谈？",
          p: "按年一次性预付往往表面单价更低，但一旦中途遇到线路质量下滑、节点被大面积封锁或服务商停止运营，剩余数月的预付款极难追回。核算风险收益比时，短周期试错的容错价值必须计入考量。"
        },
        {
          h2: "三、警惕“不限时流量包”的隐性陷阱",
          p: "部分服务商出售“不限时 200GB 套餐”，虽然流量不清零，但仍可能附带“超过 90 天未活跃自动回收账号”或“仅限低优先级中转节点”等条款。它属于一次性消耗包，绝不能直接与按月重置的订阅相比较。"
        },
        {
          h2: "四、不限时流量包适合哪类人？",
          p: "如果你已有主力节点、只是偶尔出差或低频应急，可以选择类似飞V ¥29/200GB 的不限时流量包，避免月租过期作废；但需留意不限时套餐通常不能直接按月付公式与其他包月产品混排。"
        }
      ],
      relatedRecommend: { label: "使用在线每 GB 成本计算器", file: "ranking/value/index.html" }
    },
    {
      slug: "airport-node-protocols-compared",
      title: "机场节点协议与线路解析：SS/Trojan/VLESS/WireGuard 对比 | jichangt.blog",
      h1: "机场节点常用协议与线路架构全解析",
      desc: "深入浅出讲解 Shadowsocks、Trojan、VLESS、Hysteria2 与 WireGuard 协议的工作特点与使用场景。",
      kw: "机场节点,vpn节点,Trojan协议,VLESS,WireGuard",
      directAnswer: "主流 VPN 与机场节点协议并无绝对“最强”之分：WireGuard 以极简代码、高吞吐与低功耗著称；Trojan 与 VLESS（配合 Reality/XTLS）注重伪装正常 HTTPS 流量特征；Hysteria2 基于 QUIC 优化高丢包弱网环境；而 Shadowsocks 则以轻量省电见长。",
      blocks: [
        {
          h2: "1. WireGuard（隧道级现代协议）",
          p: "特点是内核级转发效率高、移动切换无感、代码库极精简易于审计。弱点是原生 UDP 握手特征较明显，在严格限制 UDP 或深度包检测环境中往往需要搭配混淆层。"
        },
        {
          h2: "2. Trojan 与 VLESS + Reality",
          p: "这类代理协议的核心思路是把代理数据包裹在标准 TLS 1.3 加密流量中，模拟常规 HTTPS 网站访问特征（如微风网络、暮光、浪网、灵动云、全球云均有采用）。"
        },
        {
          h2: "3. Hysteria2（基于 QUIC / UDP）",
          p: "针对跨国长距离高丢包链路设计的拥塞控制方案，在晚高峰丢包严重的公网上往往能跑出更高的瞬时带宽；但部分地区运营商会对大流量 UDP 进行 QoS 限速，导致表现因地制宜。"
        },
        {
          h2: "4. Shadowsocks（轻量通用协议）",
          p: "如跨界、无忧等依然保留或支持 Shadowsocks/AEAD，优势在于几乎全平台客户端与软路由完美兼容、CPU 加密开销极低。"
        }
      ],
      relatedRecommend: { label: "查看高稳定性与抗干扰专题", file: "recommend/stable/index.html" }
    },
    {
      slug: "how-to-avoid-runaway-airports",
      title: "如何识别高风险机场？避免跑路与隐私泄露的 8 个检查点 | jichangt.blog",
      h1: "购前避坑：识别高风险机场的 8 个检查点",
      desc: "买机场或梯子前必读：从域名年龄、支付方式、超低价年付诱饵到客户端安全性，汇总 8 个可落地的风险识别信号。",
      kw: "机场跑路,梯子避坑,安全VPN选择",
      directAnswer: "高风险“跑路机场”通常具备四个共同特征：极度低廉的年付/终身套餐诱饵、完全匿名的客服渠道、强制要求关闭系统安全软件运行专用破解客户端，以及大量水军刷屏却没有任何可追溯的公开资料。",
      blocks: [
        {
          h2: "8 个购买前自查清单",
          list: [
            "1. 警惕“终身会员”或“10 元用一年不限流量”：带宽与服务器成本客观存在，违背常识的低价大概率靠超售或短期卷款维持。",
            "2. 拒绝来源不明的闭源“专用一键软件”：如果第三方机场不提供通用订阅、强制要求下载未知可执行文件且报毒，存在极高木马风险。",
            "3. 避免首次就买年付或两年付：哪怕再心仪，也先走最小周期（周付/月付）检验真实质量。",
            "4. 注册邮箱做隔离：不要使用绑定银行、工作账号或主手机号码的常用邮箱注册高风险小站。",
            "5. 警惕“返利佣金高于套餐价值”的软文：当全网某个小机场的推广返佣比例高达 40%–50% 时，你看到的评测很可能全是利益驱动。",
            "6. 检查退款条款是否清晰：正规商业服务通常明确写出 14 天或 30 天退款条件与例外项。",
            "7. 查看服务商历史透明记录：是否有独立安全审计、漏洞悬赏或服务器架构说明。",
            "8. 永远准备备用方案：不要把全部工作流寄托在单一节点商上。"
          ]
        }
      ],
      relatedRecommend: { label: "查看低预算与低试错成本方案", file: "recommend/budget/index.html" }
    }
  ];

  // Blog Index
  {
    const filePath = "blog/index.html";
    const bodyHtml = `
    <section class="page-head">
      <div class="container">
        <h1>深度选型文章与指南列表</h1>
        <p class="section-subtitle">所有文章均围绕真实搜索问题编写，不堆砌关键词、不抄袭洗稿、不虚构用户评价或测速结论。</p>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="grid grid-2">
          ${blogArticles
            .map(
              (b) => `<article class="card">
            <h2><a href="${esc(rel(filePath, `blog/${b.slug}/index.html`))}">${esc(b.h1)}</a></h2>
            <p>${esc(b.desc)}</p>
            <div class="card-footer">
              <span style="font-size:0.84rem;color:var(--muted)">发布/更新：${esc(pubDate)}</span>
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
      title: "深度选型文章与机场知识专栏 | jichangt.blog",
      description: "阅读 jichangt.blog 原创深度指南：机场和 VPN 区别、每 GB 成本核算、常用节点协议对比与防踩坑核查清单。",
      keywords: "机场文章,VPN指南,选型攻略",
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
        ? { file: "blog/index.html", kicker: "返回专栏", title: "深度选型文章与指南列表" }
        : { file: `blog/${blogArticles[i - 1].slug}/index.html`, kicker: "上一篇文章", title: blogArticles[i - 1].h1 };
    const nextBlog =
      i === blogArticles.length - 1
        ? { file: "ranking/value/index.html", kicker: "下一步 · 实战比价", title: "性价比机场与每 GB 成本核算排行榜" }
        : { file: `blog/${blogArticles[i + 1].slug}/index.html`, kicker: "下一篇文章", title: blogArticles[i + 1].h1 };
    const blogRelated = renderRelatedBox(filePath, "相关评测与专题内链", [
      b.relatedRecommend,
      { label: "微风网络 Breezenet 深度评测", file: "review/breezenet/index.html" },
      { label: "飞猫云深度评测（¥16/350GB）", file: "review/feimaoyun/index.html" },
      { label: "隐形人 IEPL 纯专线深度评测", file: "review/yinxingren/index.html" },
      { label: "IEPL 与 IPLC 专线技术解析", file: "glossary/iepl-iplc/index.html" },
      { label: "四端客户端使用教程中心", file: "guides/index.html" }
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
        <h1>${esc(b.h1)}</h1>
        <p class="section-subtitle">${esc(b.desc)}</p>
        <div class="page-meta">
          <span>栏目：选型指南</span>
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
          <li><a href="${esc(rel(filePath, "editorial-policy/index.html"))}">了解本站资料核验与编辑政策</a></li>
        </ul>
        ${blogRelated}
        ${renderPager(filePath, prevBlog, nextBlog)}
      </article>
      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>其他必读选型指南</h3>
          <ul class="sidebar-links">
            ${blogArticles
              .filter((x) => x.slug !== b.slug)
              .map((x) => `<li><a href="${esc(rel(filePath, `blog/${x.slug}/index.html`))}">${esc(x.h1)}</a></li>`)
              .join("")}
          </ul>
        </div>
        <div class="sidebar-box">
          <h3>热门专题入口</h3>
          <ul class="sidebar-links">
            <li><a href="${esc(rel(filePath, "recommend/index.html"))}">按场景推荐专题总览</a></li>
            <li><a href="${esc(rel(filePath, "ranking/value/index.html"))}">性价比与单价核算榜</a></li>
            <li><a href="${esc(rel(filePath, "guides/index.html"))}">四端使用教程中心</a></li>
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
