window.SITE_DATA = {
  "lastUpdated": "2026-12-01",
  "airports": [
    {
      "id": "mullvad-vpn",
      "name": "Mullvad VPN",
      "slug": "mullvad-vpn",
      "category": "商业隐私 VPN",
      "shortTag": "固定月费 · 极简隐私",
      "description": "瑞典隐私导向商业 VPN 服务，采用 €5/月固定费率制度，不设长期锁定折扣，支持无邮箱随机账号编号注册与现金/加密货币匿名支付。",
      "officialUrl": "https://mullvad.net/pricing",
      "startingPrice": 5,
      "currency": "EUR",
      "billingCycleLabel": "€5 / 月（固定单价）",
      "trafficLabel": "官方不限月流量（无 GB 上限）",
      "plans": [
        {
          "name": "标准月付（统一费率）",
          "cycle": "monthly",
          "price": 5,
          "currency": "EUR",
          "trafficGB": null,
          "trafficNote": "不限流量（受公平使用规范约束）",
          "multiplierNote": "无倍率机制（1:1 全节点通用）",
          "notes": "使用比特币、比特币现金或门罗币支付可享 10% 折扣；支持 14 天退款保障（现金支付除外）"
        }
      ],
      "protocols": [
        "WireGuard",
        "OpenVPN",
        "DAITA（抗流量分析）",
        "Bridge 模式"
      ],
      "regions": [
        "官方服务器列表覆盖欧美及亚太多个国家/城市（具体实时在线节点见官网 servers 页面）"
      ],
      "regionCountLabel": "多国节点（实时状态见官网）",
      "deviceLimit": "最多 5 台设备同时在线",
      "deviceCount": 5,
      "aiSupport": [
        "尚未核实（未实测各地区节点对 ChatGPT/Claude 风控拦截率）"
      ],
      "streamingSupport": [
        "尚未核实（Mullvad 官方不以流媒体解锁作为核心卖点）"
      ],
      "advantages": [
        "定价极度透明：月付即 €5，无需捆绑 2 年预付即可获得最低单价",
        "极简匿名注册：无需邮箱或手机号，系统生成随机数字账号即可使用",
        "全 RAM-only 无盘服务器架构，支持 WireGuard 与现金/XMR 支付"
      ],
      "disadvantages": [
        "国内直连或复杂防火墙环境下的实时连通率尚未核实",
        "同时在线设备限制为 5 台，多设备家庭用户略显紧凑",
        "不主打流媒体区域库解锁，客服无实时在线聊天窗口"
      ],
      "suitableFor": [
        "重视隐私合规、讨厌复杂续费套路的月付用户",
        "只需要 1–5 台设备短期或按月灵活使用的开发者",
        "不依赖第三方流媒体解锁、注重开源客户端审计的人群"
      ],
      "sources": [
        "https://mullvad.net/pricing",
        "https://mullvad.net/en/servers",
        "https://mullvad.net/en/help/about-our-servers"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "中国大陆三网实时延迟与丢包率",
        "当前时段 Netflix / ChatGPT 具体节点通过率"
      ],
      "scores": {
        "transparency": 96,
        "privacy": 98,
        "flexibility": 95,
        "protocolModernity": 92
      }
    },
    {
      "id": "proton-vpn",
      "name": "Proton VPN",
      "slug": "proton-vpn",
      "category": "瑞士安全 VPN",
      "shortTag": "免费版可用 · Stealth 抗审查",
      "description": "由瑞士 Proton AG 运营的开源商业 VPN，提供不限流量的免费入门版本（覆盖 10 国自动分配），Plus 付费版解锁 140+ 国家、10 台设备与 Stealth 抗审查协议。",
      "officialUrl": "https://protonvpn.com/pricing",
      "startingPrice": 0,
      "currency": "USD",
      "billingCycleLabel": "免费版 $0 / Plus 月付 $9.99（长周期约 $2.99–$4.49/月）",
      "trafficLabel": "官方不限月流量（Free 与 Plus 均无流量上限）",
      "plans": [
        {
          "name": "Proton VPN Free（免费版）",
          "cycle": "free",
          "price": 0,
          "currency": "USD",
          "trafficGB": null,
          "trafficNote": "不限流量，1 台设备，自动分配 10 个国家节点（不可手动切换国家）",
          "multiplierNote": "无倍率机制",
          "notes": "适合轻量体验客户端功能；不含流媒体解锁与 P2P 支持"
        },
        {
          "name": "Proton VPN Plus（月付）",
          "cycle": "monthly",
          "price": 9.99,
          "currency": "USD",
          "trafficGB": null,
          "trafficNote": "不限流量，最多 10 台设备，140+ 国家手动选服",
          "multiplierNote": "无倍率机制",
          "notes": "支持 30 天退款保障，含 Stealth 协议、NetShield 与 Secure Core"
        },
        {
          "name": "Proton VPN Plus（年付/多年付折算）",
          "cycle": "annual-multi",
          "price": 4.49,
          "currency": "USD",
          "trafficGB": null,
          "trafficNote": "按官方促销周期折合约 $2.99–$4.49/月（需一次性预付周期费用）",
          "multiplierNote": "无倍率机制",
          "notes": "具体促销折扣随官方活动浮动，续费价格请以结算页为准"
        }
      ],
      "protocols": [
        "WireGuard",
        "OpenVPN (TCP/UDP)",
        "Stealth（抗审查混淆）",
        "IKEv2",
        "Smart Protocol"
      ],
      "regions": [
        "Plus 版官方覆盖 140+ 国家与地区；免费版覆盖美、荷、日、新、瑞士等 10 国"
      ],
      "regionCountLabel": "Plus 140+ 国家 / 免费版 10 国",
      "deviceLimit": "Plus 最多 10 台设备（免费版 1 台）",
      "deviceCount": 10,
      "aiSupport": [
        "尚未核实（未实测各地区节点对 AI 工具的风控表现）"
      ],
      "streamingSupport": [
        "官方标注 Plus 支持主流流媒体（实际大陆访问表现尚未核实）"
      ],
      "advantages": [
        "拥有罕见的真·不限流量免费套餐，零成本验证客户端兼容性",
        "提供开源客户端与独立安全审计，并专门研发了 Stealth 抗审查协议",
        "Plus 版覆盖 140+ 国家且支持最多 10 台设备同时在线"
      ],
      "disadvantages": [
        "Plus 单月订阅 $9.99 门槛偏高，需通过长周期方案降低月均成本",
        "免费版无法手动选择国家节点且仅限 1 台设备",
        "中国大陆复杂网络环境下 Stealth 协议实测稳定性尚未核实"
      ],
      "suitableFor": [
        "希望先用正规免费档测试兼容性再决定是否付费的新手",
        "需要大范围国家覆盖（140+ 国家）与瑞士司法管辖背景的用户",
        "需要 WireGuard 与抗审查协议自动切换的跨平台使用者"
      ],
      "sources": [
        "https://protonvpn.com/pricing",
        "https://protonvpn.com/features"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "中国大陆三网直连/Stealth 成功率实测",
        "特定冷门流媒体地区库实测"
      ],
      "scores": {
        "transparency": 92,
        "privacy": 95,
        "flexibility": 88,
        "protocolModernity": 95
      }
    },
    {
      "id": "surfshark",
      "name": "Surfshark",
      "slug": "surfshark",
      "category": "多设备商业 VPN",
      "shortTag": "不限设备数 · 2 年付低月均",
      "description": "主打不限同时连接设备数的商业 VPN 服务，覆盖 100 个国家 4,500+ RAM-only 服务器，提供 Starter、One 与 One+ 三档长期折扣套餐。",
      "officialUrl": "https://surfshark.com/",
      "startingPrice": 2.49,
      "currency": "USD",
      "billingCycleLabel": "2 年付折合约 $2.49/月起（月付 Starter 约 $16.45/月）",
      "trafficLabel": "官方不限月流量（无 GB 上限）",
      "plans": [
        {
          "name": "Surfshark Starter（月付）",
          "cycle": "monthly",
          "price": 16.45,
          "currency": "USD",
          "trafficGB": null,
          "trafficNote": "不限流量，不限同时在线设备数量",
          "multiplierNote": "无倍率机制",
          "notes": "单月价格较高，仅适合极短期应急"
        },
        {
          "name": "Surfshark Starter（1 年付折算）",
          "cycle": "annual",
          "price": 3.39,
          "currency": "USD",
          "trafficGB": null,
          "trafficNote": "不限流量，不限设备（预付 1 年）",
          "multiplierNote": "无倍率机制",
          "notes": "含基础 VPN 与广告拦截"
        },
        {
          "name": "Surfshark Starter（2 年付折算）",
          "cycle": "biennial",
          "price": 2.49,
          "currency": "USD",
          "trafficGB": null,
          "trafficNote": "不限流量，不限设备（预付 2 年，常附赠额外月份）",
          "multiplierNote": "无倍率机制",
          "notes": "首期促销价，续费将按官网届时标准费率执行"
        }
      ],
      "protocols": [
        "WireGuard",
        "OpenVPN",
        "IKEv2/IPsec"
      ],
      "regions": [
        "官方覆盖 100 个国家/地区、4,500+ 台 10Gbps RAM-only 服务器"
      ],
      "regionCountLabel": "100 个国家 · 4,500+ 服务器",
      "deviceLimit": "官方不限同时连接设备数",
      "deviceCount": 999,
      "aiSupport": [
        "尚未核实（未对共享 IP 触发 AI 验证频率做实测）"
      ],
      "streamingSupport": [
        "尚未核实（官方宣传支持流媒体，具体地区稳定性未实测）"
      ],
      "advantages": [
        "不限同时在线设备数量，适合多台电脑、手机、平板及家庭共享",
        "2 年期 Starter 首购折合月均约 $2.49，长周期单月分摊成本低",
        "全网采用 10Gbps 端口与 100% RAM-only 无盘架构"
      ],
      "disadvantages": [
        "单月按月购买价格高昂（约 $16.45/月），灵活性差",
        "2 年期首购优惠到期后续费价格通常会明显上调",
        "在中国大陆受限网络下的实际连接可用性尚未核实"
      ],
      "suitableFor": [
        "拥有超过 10 台设备需要同时联网的海外或跨境工作室用户",
        "愿意一次性预付 2 年换取较低月均单价的用户",
        "需要 WireGuard 与 100 国常规 IP 覆盖的常规隐私场景"
      ],
      "sources": [
        "https://surfshark.com/",
        "https://surfshark.com/features"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "中国大陆网络穿透率与晚高峰测速",
        "续费实际扣款汇率与税费地区差异"
      ],
      "scores": {
        "transparency": 82,
        "privacy": 85,
        "flexibility": 76,
        "protocolModernity": 88
      }
    },
    {
      "id": "nordvpn",
      "name": "NordVPN",
      "slug": "nordvpn",
      "category": "老牌商业 VPN",
      "shortTag": "NordLynx · 10 台设备",
      "description": "知名老牌商业 VPN，自研基于 WireGuard 的 NordLynx 协议并引入混淆协议 NordWhisper 与后量子加密支持，单个账号支持 10 台设备。",
      "officialUrl": "https://nordvpn.com/",
      "startingPrice": 2.88,
      "currency": "USD",
      "billingCycleLabel": "2 年付 Basic 约 $2.88–$3.49/月（月付约 $12.99–$14.99/月）",
      "trafficLabel": "官方不限月流量（无 GB 上限）",
      "plans": [
        {
          "name": "NordVPN Basic（月付）",
          "cycle": "monthly",
          "price": 12.99,
          "currency": "USD",
          "trafficGB": null,
          "trafficNote": "不限流量，最多 10 台设备",
          "multiplierNote": "无倍率机制",
          "notes": "不同地区结账页可能含税费，月付约 $12.99–$14.99"
        },
        {
          "name": "NordVPN Basic（1 年付折算）",
          "cycle": "annual",
          "price": 4.59,
          "currency": "USD",
          "trafficGB": null,
          "trafficNote": "不限流量，最多 10 台设备（预付 1 年）",
          "multiplierNote": "无倍率机制",
          "notes": "含 30 天退款保障"
        },
        {
          "name": "NordVPN Basic（2 年付折算）",
          "cycle": "biennial",
          "price": 2.99,
          "currency": "USD",
          "trafficGB": null,
          "trafficNote": "不限流量，最多 10 台设备（预付 2 年，范围约 $2.88–$3.49/月）",
          "multiplierNote": "无倍率机制",
          "notes": "不含 Plus 密码管理器与云盘附加组件"
        }
      ],
      "protocols": [
        "NordLynx (WireGuard)",
        "OpenVPN (UDP/TCP)",
        "NordWhisper（混淆协议）",
        "Post-Quantum Encryption"
      ],
      "regions": [
        "官方全球服务器网络覆盖多国多区域（具体节点数随官网动态调整）"
      ],
      "regionCountLabel": "全球多国区域（含专门混淆节点）",
      "deviceLimit": "最多 10 台设备同时在线（Meshnet 免费支持最多 60 台关联设备）",
      "deviceCount": 10,
      "aiSupport": [
        "尚未核实（未实测各节点对 AI 服务风控稳定性）"
      ],
      "streamingSupport": [
        "尚未核实（官方提供流媒体优化说明，实际表现未实测）"
      ],
      "advantages": [
        "NordLynx 基于 WireGuard 架构并解决双 NAT 隐私问题，协议成熟度高",
        "提供 NordWhisper 与专门混淆服务器配置应对深度包检测",
        "客户端覆盖全平台与路由器，并自带免费 Meshnet 组网"
      ],
      "disadvantages": [
        "套餐层级繁多（Basic/Plus/Complete/Prime），新手容易误选高价捆绑包",
        "月付门槛高，且首期 2 年优惠到期后续费成本显著提升",
        "受限网络环境下实时连通情况尚未核实"
      ],
      "suitableFor": [
        "海外办公、跨国出差或已具备稳定基础网络的长期用户",
        "需要最多 10 台设备及 Meshnet 异地组网功能的个人或小团队",
        "偏好成熟桌面/移动端一体化界面、不愿手动折腾配置文件的用户"
      ],
      "sources": [
        "https://nordvpn.com/",
        "https://nordvpn.com/features/"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "中国大陆三网直连可用性",
        "高并发时段跨境传输速度"
      ],
      "scores": {
        "transparency": 83,
        "privacy": 87,
        "flexibility": 79,
        "protocolModernity": 93
      }
    },
    {
      "id": "ivpn",
      "name": "IVPN",
      "slug": "ivpn",
      "category": "高透明度商业 VPN",
      "shortTag": "支持周付 · 多跳混淆",
      "description": "专注隐私与极简透明度的商业 VPN 服务，提供罕见的 $2/周试用档、无邮箱匿名注册与多跳（Multi-hop）路由，全线支持抗量子 WireGuard。",
      "officialUrl": "https://www.ivpn.net/pricing/",
      "startingPrice": 2,
      "currency": "USD",
      "billingCycleLabel": "Standard 1 周 $2 / 月付 $6 / 年付 $60（$5/月）",
      "trafficLabel": "官方不限月流量（无 GB 上限）",
      "plans": [
        {
          "name": "IVPN Standard（1 周）",
          "cycle": "weekly",
          "price": 2,
          "currency": "USD",
          "trafficGB": null,
          "trafficNote": "不限流量，最多 5 台设备",
          "multiplierNote": "无倍率机制",
          "notes": "适合低成本短期测试与临时差旅"
        },
        {
          "name": "IVPN Standard（月付）",
          "cycle": "monthly",
          "price": 6,
          "currency": "USD",
          "trafficGB": null,
          "trafficNote": "不限流量，最多 5 台设备",
          "multiplierNote": "无倍率机制",
          "notes": "支持 WireGuard、OpenVPN、Multi-hop、混淆与 SOCKS5"
        },
        {
          "name": "IVPN Standard（年付）",
          "cycle": "annual",
          "price": 60,
          "currency": "USD",
          "trafficGB": null,
          "trafficNote": "折合 $5.00/月，不限流量，最多 5 台设备",
          "multiplierNote": "无倍率机制",
          "notes": "支持 Bitcoin、Monero 与现金等隐私支付方式"
        },
        {
          "name": "IVPN Pro Suite（月付/年付）",
          "cycle": "monthly",
          "price": 10,
          "currency": "USD",
          "trafficGB": null,
          "trafficNote": "最多 10 台设备，年付 $100（$8.33/月），含扩展安全套件",
          "multiplierNote": "无倍率机制",
          "notes": "适合需要多台设备及进阶网络组件的用户"
        }
      ],
      "protocols": [
        "WireGuard（支持抗量子密钥）",
        "OpenVPN",
        "Multi-hop 多跳",
        "Obfuscation 混淆",
        "SOCKS5"
      ],
      "regions": [
        "欧美及亚太主流公开托管节点（官方坚持自建/高透明标准，节点总量少于泛娱乐 VPN）"
      ],
      "regionCountLabel": "精选公开节点（非海量节点路线）",
      "deviceLimit": "Standard 5 台设备 / Pro Suite 最多 10 台设备",
      "deviceCount": 5,
      "aiSupport": [
        "尚未核实（未实测各节点对 AI 服务的识别情况）"
      ],
      "streamingSupport": [
        "尚未核实（IVPN 官方明确不承诺绕过流媒体版权地区限制）"
      ],
      "advantages": [
        "罕见提供 $2/周低门槛短期档，月付 $6 价格稳定无续费涨价陷阱",
        "无需邮箱即可生成账户，支持门罗币/比特币/现金支付",
        "原生内置 Multi-hop 双跳、AntiTracker、混淆协议与 SOCKS5 代理"
      ],
      "disadvantages": [
        "节点国家数量明显少于 Proton VPN 与 Surfshark",
        "不针对流媒体解锁优化，娱乐追剧体验尚未核实且非其定位",
        "中国大陆直接连接及混淆协议抗封锁成功率尚未核实"
      ],
      "suitableFor": [
        "需要低成本周付测试、反感自动续费套路的技术用户",
        "重视多跳链路、开源审计与匿名支付的高隐私需求人群",
        "不追求解锁海外影视平台、仅需要干净安全通道的用户"
      ],
      "sources": [
        "https://www.ivpn.net/pricing/"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "中国大陆各运营商连通率实测",
        "亚太节点晚高峰吞吐量实测"
      ],
      "scores": {
        "transparency": 97,
        "privacy": 97,
        "flexibility": 96,
        "protocolModernity": 91
      }
    }
  ],
  "pages": [
    {
      "path": "index.html",
      "title": "机场推荐与 VPN 节点选型指南（2026 客观核验版）",
      "keywords": "机场推荐,机场节点,性价比机场,梯子推荐,vpn,vpn机场,vpn节点,vpn推荐",
      "category": "核心频道",
      "summary": "jichangt.blog 提供客观可核验的机场推荐、VPN 推荐、性价比机场每 GB 单价核算、VPN 节点协议解析与 Windows/iOS/Android/macOS 新手教程。"
    },
    {
      "path": "recommend/index.html",
      "title": "VPN 推荐与梯子选型中心：按预算与场景选择",
      "keywords": "vpn推荐,梯子推荐,机场推荐",
      "category": "机场推荐",
      "summary": "按低预算、高端办公、新手入门、高稳定性、AI 工具与流媒体六大场景，快速筛选经过官方公开资料核验的 VPN 与机场方案。"
    },
    {
      "path": "recommend/budget/index.html",
      "title": "低预算 VPN 与平价梯子选型建议：控制成本不踩坑",
      "keywords": "低预算机场推荐,便宜VPN,平价梯子",
      "category": "机场推荐",
      "summary": "适合月度预算有限的学生和轻度用户：客观对比免费门槛、周付/月付透明度与长周期均摊成本。"
    },
    {
      "path": "recommend/premium/index.html",
      "title": "高端稳定 VPN 与跨境办公方案选择标准",
      "keywords": "高端机场推荐,稳定VPN,跨境办公VPN",
      "category": "机场推荐",
      "summary": "面向远程办公、技术研发与高频跨境协作场景，解析品牌透明度、安全审计、多跳路由与跨设备能力。"
    },
    {
      "path": "recommend/beginner/index.html",
      "title": "新手梯子推荐与入门选型指南：避坑与客户端说明",
      "keywords": "梯子推荐,新手VPN,第一次买机场",
      "category": "机场推荐",
      "summary": "写给第一次接触梯子或 VPN 的新手：如何避免复杂配置、识别套路并选择正规入门方案。"
    },
    {
      "path": "recommend/stable/index.html",
      "title": "高稳定性 VPN 与抗干扰协议选型指南",
      "keywords": "稳定VPN推荐,抗封锁协议,高稳定机场",
      "category": "机场推荐",
      "summary": "从协议栈与基础设施透明角度分析稳定性：WireGuard、Stealth、NordWhisper 与混淆机制说明。"
    },
    {
      "path": "recommend/ai/index.html",
      "title": "AI 工具访问对 VPN 节点与 IP 纯净度的要求",
      "keywords": "AI专用VPN节点,ChatGPT节点,Claude VPN",
      "category": "机场推荐",
      "summary": "解析访问 ChatGPT、Claude 与海外 AI API 时为何容易触发风控验证，以及选节点时的核查要点。"
    },
    {
      "path": "recommend/streaming/index.html",
      "title": "流媒体平台对 VPN 节点与 IP 归属的识别逻辑",
      "keywords": "流媒体解锁VPN,Netflix节点,DNS防泄露",
      "category": "机场推荐",
      "summary": "了解主流流媒体如何检测数据中心 IP 与 DNS 泄露，区分官方流媒体声明与真实未核实状态。"
    },
    {
      "path": "compare/index.html",
      "title": "VPN 与机场参数横向比较工具：价格、协议、设备数对比",
      "keywords": "VPN对比,机场对比,横向比较工具",
      "category": "机场对比",
      "summary": "在线横向对比 2–4 家 VPN 与节点服务，涵盖价格、套餐流量、节点地区、支持协议、设备数量、优缺点与未核实实测提示。"
    },
    {
      "path": "ranking/overall/index.html",
      "title": "VPN 机场综合排行榜：基于公开官方资料与透明度评估",
      "keywords": "vpn机场,机场排行,VPN排行榜",
      "category": "综合排行榜",
      "summary": "公开透明的 VPN 与机场服务综合排行榜：仅使用价格透明度、隐私审计、计费灵活性与协议现代性四项可核验维度，严禁虚构测速。"
    },
    {
      "path": "ranking/value/index.html",
      "title": "性价比机场与单价核算排行榜：月付/年付/倍率对比",
      "keywords": "性价比机场,每GB单价,VPN性价比排行",
      "category": "排行榜",
      "summary": "提供官方性价比排行与每 GB 成本核算工具：严格区分月付、年付、不限时流量包与节点倍率折算，不将未核实套餐强行排序。"
    },
    {
      "path": "ranking/budget/index.html",
      "title": "低预算 VPN 价格对比榜：月付与长期方案门槛整理",
      "keywords": "便宜VPN排行榜,低预算机场",
      "category": "排行榜",
      "summary": "按真实起步门槛与单月现金支出排序的低预算 VPN 榜单，清楚区分 0 元免费档、$2 周付、€5 月付与 2 年预付门槛。"
    },
    {
      "path": "ranking/stable/index.html",
      "title": "VPN 协议与基础架构稳定性对比榜",
      "keywords": "稳定机场排行榜,抗干扰VPN协议",
      "category": "排行榜",
      "summary": "从 WireGuard 架构、Stealth/NordWhisper 抗审查混淆协议、RAM-only 无盘节点维度对比稳定性潜力（注明实测尚未核实）。"
    },
    {
      "path": "airport/mullvad-vpn/index.html",
      "title": "Mullvad VPN 品牌资料页：官方价格、设备限制与协议清单",
      "keywords": "Mullvad VPN,VPN资料,Mullvad VPN价格",
      "category": "品牌档案",
      "summary": "查看 Mullvad VPN 的官方公开价格（€5 / 月（固定单价））、支持协议（WireGuard/OpenVPN/DAITA（抗流量分析）/Bridge 模式）、设备限制与尚未核实字段清单。"
    },
    {
      "path": "airport/proton-vpn/index.html",
      "title": "Proton VPN 品牌资料页：官方价格、设备限制与协议清单",
      "keywords": "Proton VPN,VPN资料,Proton VPN价格",
      "category": "品牌档案",
      "summary": "查看 Proton VPN 的官方公开价格（免费版 $0 / Plus 月付 $9.99（长周期约 $2.99–$4.49/月））、支持协议（WireGuard/OpenVPN (TCP/UDP)/Stealth（抗审查混淆）/IKEv2/Smart Protocol）、设备限制与尚未核实字段清单。"
    },
    {
      "path": "airport/surfshark/index.html",
      "title": "Surfshark 品牌资料页：官方价格、设备限制与协议清单",
      "keywords": "Surfshark,VPN资料,Surfshark价格",
      "category": "品牌档案",
      "summary": "查看 Surfshark 的官方公开价格（2 年付折合约 $2.49/月起（月付 Starter 约 $16.45/月））、支持协议（WireGuard/OpenVPN/IKEv2/IPsec）、设备限制与尚未核实字段清单。"
    },
    {
      "path": "airport/nordvpn/index.html",
      "title": "NordVPN 品牌资料页：官方价格、设备限制与协议清单",
      "keywords": "NordVPN,VPN资料,NordVPN价格",
      "category": "品牌档案",
      "summary": "查看 NordVPN 的官方公开价格（2 年付 Basic 约 $2.88–$3.49/月（月付约 $12.99–$14.99/月））、支持协议（NordLynx (WireGuard)/OpenVPN (UDP/TCP)/NordWhisper（混淆协议）/Post-Quantum Encryption）、设备限制与尚未核实字段清单。"
    },
    {
      "path": "airport/ivpn/index.html",
      "title": "IVPN 品牌资料页：官方价格、设备限制与协议清单",
      "keywords": "IVPN,VPN资料,IVPN价格",
      "category": "品牌档案",
      "summary": "查看 IVPN 的官方公开价格（Standard 1 周 $2 / 月付 $6 / 年付 $60（$5/月））、支持协议（WireGuard（支持抗量子密钥）/OpenVPN/Multi-hop 多跳/Obfuscation 混淆/SOCKS5）、设备限制与尚未核实字段清单。"
    },
    {
      "path": "review/mullvad-vpn/index.html",
      "title": "Mullvad VPN 深度资料评测与核验报告",
      "keywords": "Mullvad VPN评测,Mullvad VPN怎么样,Mullvad VPN价格",
      "category": "深度评测",
      "summary": "Mullvad VPN 客观评测：官方套餐价格（€5 / 月（固定单价））、协议架构、设备限制、优缺点、购买注意事项及未核实实测提示。"
    },
    {
      "path": "review/proton-vpn/index.html",
      "title": "Proton VPN 深度资料评测与核验报告",
      "keywords": "Proton VPN评测,Proton VPN怎么样,Proton VPN价格",
      "category": "深度评测",
      "summary": "Proton VPN 客观评测：官方套餐价格（免费版 $0 / Plus 月付 $9.99（长周期约 $2.99–$4.49/月））、协议架构、设备限制、优缺点、购买注意事项及未核实实测提示。"
    },
    {
      "path": "review/surfshark/index.html",
      "title": "Surfshark 深度资料评测与核验报告",
      "keywords": "Surfshark评测,Surfshark怎么样,Surfshark价格",
      "category": "深度评测",
      "summary": "Surfshark 客观评测：官方套餐价格（2 年付折合约 $2.49/月起（月付 Starter 约 $16.45/月））、协议架构、设备限制、优缺点、购买注意事项及未核实实测提示。"
    },
    {
      "path": "review/nordvpn/index.html",
      "title": "NordVPN 深度资料评测与核验报告",
      "keywords": "NordVPN评测,NordVPN怎么样,NordVPN价格",
      "category": "深度评测",
      "summary": "NordVPN 客观评测：官方套餐价格（2 年付 Basic 约 $2.88–$3.49/月（月付约 $12.99–$14.99/月））、协议架构、设备限制、优缺点、购买注意事项及未核实实测提示。"
    },
    {
      "path": "review/ivpn/index.html",
      "title": "IVPN 深度资料评测与核验报告",
      "keywords": "IVPN评测,IVPN怎么样,IVPN价格",
      "category": "深度评测",
      "summary": "IVPN 客观评测：官方套餐价格（Standard 1 周 $2 / 月付 $6 / 年付 $60（$5/月））、协议架构、设备限制、优缺点、购买注意事项及未核实实测提示。"
    },
    {
      "path": "guides/index.html",
      "title": "新手使用教程中心：Windows/Android/iOS/macOS 客户端配置指南",
      "keywords": "梯子教程,VPN使用教程,客户端配置",
      "category": "使用教程",
      "summary": "完整的新手 VPN 与代理客户端使用教程：包含 Windows、Android、iOS 与 macOS 安装、安全红线、分流规则及终端代理配置。"
    },
    {
      "path": "guides/windows/index.html",
      "title": "Windows VPN 与代理客户端使用教程：安装、分流与排错",
      "keywords": "Windows梯子教程,Windows VPN设置,Clash Verge TUN模式",
      "category": "使用教程",
      "summary": "Windows 10/11 使用商业 VPN 客户端或通用代理客户端的完整指南：系统代理与 TUN 模式切换、分流规则与防火墙排查。"
    },
    {
      "path": "guides/android/index.html",
      "title": "Android VPN 与手机客户端配置教程：后台保活与规则分流",
      "keywords": "Android梯子教程,安卓VPN设置,安卓代理保活",
      "category": "使用教程",
      "summary": "安卓手机安装与配置 VPN/代理客户端指南：安装包校验、电池优化白名单、分应用代理（Per-App VPN）与常见问题排查。"
    },
    {
      "path": "guides/ios/index.html",
      "title": "iOS / iPhone VPN 与客户端下载教程：外区 Apple ID 与配置",
      "keywords": "iOS梯子教程,iPhone VPN教程,外区Apple ID注意事项",
      "category": "使用教程",
      "summary": "iPhone 与 iPad 使用 VPN 及 Shadowrocket/Stash/Surge 等客户端的安全指引：App Store 区域差异、账号安全与分流注意事项。"
    },
    {
      "path": "guides/macos/index.html",
      "title": "macOS VPN 与桌面代理设置教程：TUN 模式与终端变量",
      "keywords": "macOS梯子教程,Mac VPN设置,终端代理配置",
      "category": "使用教程",
      "summary": "MacBook（Apple Silicon 与 Intel）配置 VPN、增强模式以及 Terminal/zsh 命令行代理环境变量的完整步骤。"
    },
    {
      "path": "blog/index.html",
      "title": "深度选型文章与机场知识专栏",
      "keywords": "机场文章,VPN指南,选型攻略",
      "category": "博客文章",
      "summary": "阅读 jichangt.blog 原创深度指南：机场和 VPN 区别、每 GB 成本核算、常用节点协议对比与防踩坑核查清单。"
    },
    {
      "path": "blog/how-to-choose-airport-vpn/index.html",
      "title": "机场和 VPN 怎么选？2026 新手选型 6 步核查清单",
      "keywords": "机场怎么选,VPN怎么选,梯子选型",
      "category": "博客文章",
      "summary": "不知道机场和 VPN 怎么选？按本文 6 步核查清单依次确认场景、协议、计费周期、设备数与隐私风险，大幅减少踩坑。"
    },
    {
      "path": "blog/airport-vs-traditional-vpn/index.html",
      "title": "VPN 与代理机场有什么区别？架构、隐私与成本客观对比",
      "keywords": "vpn,vpn机场,机场和VPN区别",
      "category": "博客文章",
      "summary": "全面解析传统商业 VPN 与代理机场节点（SS/Trojan/VLESS）在底层网络原理、计费方式、安全性与适用人群上的区别。"
    },
    {
      "path": "blog/how-to-calculate-per-gb-cost/index.html",
      "title": "性价比机场每 GB 成本怎么算？倍率折算与年付风险提示",
      "keywords": "性价比机场,每GB单价计算,机场节点倍率",
      "category": "博客文章",
      "summary": "详细拆解性价比机场的单价核算公式，说明节点倍率折算、月付与年付区别以及不限时流量包的常见认知误区。"
    },
    {
      "path": "blog/airport-node-protocols-compared/index.html",
      "title": "机场节点协议与线路解析：SS/Trojan/VLESS/WireGuard 对比",
      "keywords": "机场节点,vpn节点,Trojan协议,VLESS,WireGuard",
      "category": "博客文章",
      "summary": "深入浅出讲解 Shadowsocks、Trojan、VLESS、Hysteria2 与 WireGuard（含 NordLynx/Stealth）的工作特点与使用场景。"
    },
    {
      "path": "blog/how-to-avoid-runaway-airports/index.html",
      "title": "如何识别高风险机场？避免跑路与隐私泄露的 8 个检查点",
      "keywords": "机场跑路,梯子避坑,安全VPN选择",
      "category": "博客文章",
      "summary": "买机场或梯子前必读：从域名年龄、支付方式、超低价年付诱饵到客户端安全性，汇总 8 个可落地的风险识别信号。"
    },
    {
      "path": "glossary/index.html",
      "title": "机场与 VPN 术语知识百科：专线、倍率、TUN 与 DNS 解析",
      "keywords": "机场百科,VPN术语,IEPL,节点倍率,TUN模式",
      "category": "知识百科",
      "summary": "系统梳理机场节点与 VPN 领域高频技术名词：IEPL/IPLC 专线、节点倍率、TUN 模式、BGP 中转和 DNS 防泄露。"
    },
    {
      "path": "glossary/iepl-iplc/index.html",
      "title": "IEPL 与 IPLC 专线是什么意思？与普通公网线路的区别",
      "keywords": "IEPL,IPLC专线,机场专线",
      "category": "知识百科",
      "summary": "解释机场宣传中常见的 IEPL 和 IPLC 专线到底是什么，它们与普通公网直连、BGP 中转在成本、延迟与过墙方式上的区别。"
    },
    {
      "path": "glossary/node-multiplier/index.html",
      "title": "机场节点倍率是什么意思？0.5x 与 2x 倍率流量计算方法",
      "keywords": "节点倍率,机场流量计算,性价比机场",
      "category": "知识百科",
      "summary": "看懂机场节点名称后面的 0.5x、1x、2x、5x 倍率含义，掌握真实可用流量的正确换算方法。"
    },
    {
      "path": "glossary/tun-vs-system-proxy/index.html",
      "title": "TUN 模式与系统代理有什么区别？适用场景与优缺点",
      "keywords": "TUN模式,系统代理区别,客户端设置",
      "category": "知识百科",
      "summary": "用通俗语言对比 Windows/macOS 客户端中“系统代理”和“TUN 模式”的工作层级、兼容性与耗电差异。"
    },
    {
      "path": "glossary/bgp-transit-vs-direct/index.html",
      "title": "VPN 节点线路解析：BGP 中转、直连与多区域分布说明",
      "keywords": "vpn节点,BGP中转,直连线路",
      "category": "知识百科",
      "summary": "了解节点线路中的“直连”、“单线中转”和“BGP 多线中转”的含义，以及为什么不同运营商体验差异巨大。"
    },
    {
      "path": "glossary/dns-leak-and-routing/index.html",
      "title": "DNS 泄露是什么？分流规则如何影响访问与隐私",
      "keywords": "DNS泄露,分流规则,VPN隐私保护",
      "category": "知识百科",
      "summary": "解释什么是 DNS 泄露，为什么明明连了 VPN 节点仍可能暴露访问域名或打不开目标网站，以及基本防范原则。"
    },
    {
      "path": "about/index.html",
      "title": "关于我们：jichangt.blog 的定位与核验原则",
      "keywords": "",
      "category": "关于 jichangt.blog",
      "summary": "了解 jichangt.blog 的建站初衷、内容编撰方式以及严禁虚构评测数据的原则。"
    },
    {
      "path": "editorial-policy/index.html",
      "title": "编辑政策与核验标准：数据来源、评分规则与商业披露",
      "keywords": "",
      "category": "编辑政策与信息核验标准",
      "summary": "公开说明 jichangt.blog 的资料分级制度、排行榜计算方法、内容更新机制与商业推广披露原则。"
    },
    {
      "path": "contact/index.html",
      "title": "联系方式与勘误反馈渠道",
      "keywords": "",
      "category": "联系我们与资料勘误",
      "summary": "如何向 jichangt.blog 提交价格变动勘误、死链反馈或编辑政策咨询。"
    },
    {
      "path": "privacy-policy/index.html",
      "title": "隐私政策",
      "keywords": "",
      "category": "隐私政策",
      "summary": "说明 jichangt.blog 作为纯静态资讯站点对访问数据的处理原则与第三方托管基础设施说明。"
    },
    {
      "path": "disclaimer/index.html",
      "title": "免责声明",
      "keywords": "",
      "category": "免责声明",
      "summary": "jichangt.blog 资讯参考范围、价格变动提示、合法合规使用提醒与责任边界声明。"
    }
  ]
};
