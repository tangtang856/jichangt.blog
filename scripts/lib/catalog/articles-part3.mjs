// 25 Articles: Node Protocols, Dedicated Lines, Global Data Centers & Network Metrics
export const ARTICLES_PART_3 = [
  {
    slug: "vless-vs-trojan-protocol-detail",
    category: "协议与线路",
    title: "VLESS 与 Trojan 协议深度对比：握手开销、伪装机制与客户端支持 | jichangt.blog",
    h1: "VLESS vs Trojan：两大主流加密传输协议有什么区别？",
    desc: "从加密冗余、TLS 依赖与客户端兼容度对比 VLESS 和 Trojan 协议，帮你理解全球云等双协议机场的技术意义。",
    kw: "VLESS和Trojan区别,Trojan协议原理,VLESS优势",
    directAnswer: "Trojan 与 VLESS 都是将代理数据封装进标准 TLS 通道以避免特征识别的现代协议：Trojan 简洁且生态极稳，但要求服务端配置真实域名与证书；VLESS（配合 Reality）则去除了双重加解密开销与自建域名证书依赖。",
    blocks: [
      { h2: "普通用户日常使用感受差异大吗？", p: "在同等级中转或专线承载下，两者日常网页打开与 4K 播放体感差异极小；具备双协议切换（如全球云）的最大意义在于当局部运营商临时干扰某一协议时多一条备用通道。" }
    ],
    relatedRecommend: { label: "查看高稳定性与抗干扰专题", file: "recommend/stable/index.html" }
  },
  {
    slug: "vless-reality-technology-explained",
    category: "协议与线路",
    title: "VLESS + Reality 是什么技术？为什么不用自己申请域名证书？ | jichangt.blog",
    h1: "VLESS + Reality 原理解析：下一代抗主动探测传输思路",
    desc: "用通俗语言解释 Reality 如何在不暴露自有域名 TLS 证书指纹的前提下，伪装成正常大厂 HTTPS 站点握手。",
    kw: "VLESS Reality原理,XTLS Reality,抗探测协议",
    directAnswer: "传统 TLS 伪装需要服务器持有一个域名和 SSL 证书，容易因特征指纹被主动探测识别；Reality 通过向真实海外大型网站（如常见科技/CDN 站点）借用 TLS 握手特征，使外部探测器几乎无法区分节点与正常服务。",
    blocks: [
      { h2: "使用 Reality 节点需要注意的客户端版本", p: "必须确保你使用 Clash Verge Rev（Mihomo 内核）、v2rayN（Xray/sing-box 内核）或新版 Shadowrocket，早已停止维护的原版 Clash 无法解析 Reality 参数。" }
    ],
    relatedRecommend: { label: "进入 sing-box 内核指南", file: "guides/sing-box-client-overview/index.html" }
  },
  {
    slug: "hysteria2-quic-protocol-explained",
    category: "协议与线路",
    title: "Hysteria2 协议有什么优缺点？适合高丢包弱网吗？ | jichangt.blog",
    h1: "Hysteria2（QUIC）协议解析：为什么弱网速度快但有时被限流",
    desc: "分析基于 UDP/QUIC 的 Hysteria2 协议拥塞控制原理，解释其在跨国直连丢包环境提速显著却怕运营商 UDP QoS 的原因。",
    kw: "Hysteria2协议,QUIC代理,UDP限速",
    directAnswer: "Hysteria2 改用基于 UDP 的 QUIC 传输与自研暴力发包/自适应拥塞控制，在跨太平洋直连高丢包环境下往往能跑出数倍于传统 TCP 的带宽；但弱点是部分省市运营商在晚高峰会对大流量 UDP 做严格 QoS 限速或阻断。",
    blocks: [
      { h2: "实用搭配建议", p: "遇到机场同时提供 TCP 类（VLESS/Trojan）与 Hysteria2 节点时，家用宽带若支持良好可用 Hysteria2 跑大带宽，遇到移动/校园网 UDP 限速立刻切回 VLESS/Trojan。" }
    ],
    relatedRecommend: { label: "阅读协议对比长文", file: "blog/airport-node-protocols-compared/index.html" }
  },
  {
    slug: "shadowsocks-aead-vs-legacy",
    category: "协议与线路",
    title: "Shadowsocks 在 2026 年过时了吗？AEAD 与专线结合的定位 | jichangt.blog",
    h1: "Shadowsocks 现状分析：裸连过时但搭配专线仍具轻量优势",
    desc: "客观评价 Shadowsocks 协议在当前网络环境下的适用边界：为何公网直连不推荐，而全专线架构与软路由依然使用它。",
    kw: "Shadowsocks还能用吗,SS AEAD加密,软路由协议",
    directAnswer: "直接把 Shadowsocks 暴露在公网直连环境下确实极易被识别阻断；但在全 IEPL/IPLC 内网专线架构中（如跨界全专线 SS），流量经过国内入口加密隧道转发过境，SS 反而凭借超低 CPU 占用与极佳硬件兼容性发挥优势。",
    blocks: [
      { h2: "加密套件检查提醒", p: "确保订阅使用的是 `aes-128-gcm`、`aes-256-gcm`、`chacha20-ietf-poly1305` 或 `2022-blake3` 等现代 AEAD 加密，切勿使用已被淘汰的 `rc4-md5` 或老式无认证套件。" }
    ],
    relatedRecommend: { label: "查看跨界全专线 SS 评测", file: "review/kuajiecloud/index.html" }
  },
  {
    slug: "wireguard-strengths-and-limits",
    category: "协议与线路",
    title: "WireGuard 协议为什么速度快但直连受限？架构与适用场景解析 | jichangt.blog",
    h1: "WireGuard 协议科普：内核级性能与特征识别的另一面",
    desc: "解析 WireGuard 代码精简、移动切换快的设计亮点，以及在严格深度包检测环境中需要外层混淆封装的原因。",
    kw: "WireGuard协议,WireGuard能翻墙吗,VPN协议区别",
    directAnswer: "WireGuard 运行在操作系统内核空间、密钥交换极快且代码量仅数千行，是局域网组网与常规商用 VPN 的黄金标准；但其固定的明文 UDP 握手报文特征在受限跨境网络下容易被快速阻断，通常需额外混淆层配合。",
    blocks: [
      { h2: "日常家用与异地组网怎么选？", p: "如果你在海外出差或两台个人服务器之间组建私有内网，WireGuard 几乎是最佳协议；若是国内访问海外资源，主流机场更依赖 VLESS、Trojan 或专线中转的 Shadowsocks。" }
    ],
    relatedRecommend: { label: "对比商业 VPN 与代理机场差异", file: "blog/airport-vs-traditional-vpn/index.html" }
  },
  {
    slug: "hongkong-mega-i-datacenter-guide",
    category: "协议与线路",
    title: "机场常见“香港 Mega-i”机房是什么来头？为什么延迟能低至十几毫秒？ | jichangt.blog",
    h1: "香港柴湾/沙田 Mega-i BGP 机房解析：亚太互联的核心枢纽",
    desc: "介绍机场节点列表中高频出现的香港 Mega-i 数据中心：地理位置优势、BGP 网络互联密度与常见使用场景。",
    kw: "香港Mega-i机房,香港机场节点延迟,亚太BGP枢纽",
    directAnswer: "位于香港柴湾的 Mega-i（iAdvantage）是亚太区网络运营商接入密度最高的核心数据中心之一，大量国际海缆与内地三大运营商直连带宽在此交汇，因此经过优质中转或专线到达 Mega-i 往往能实现 15–30ms 的低延迟体验。",
    blocks: [
      { h2: "香港节点的优势与常见局限", p: "香港节点优势是距离华南极近、网页响应极快且支持港台区流媒体；但要注意部分香港数据中心 IP 段常受到 OpenAI / Claude 等 AI 平台地区限制，用 AI 工具更建议切到日本、新加坡或美国节点。" }
    ],
    relatedRecommend: { label: "查看微风网络节点参考数据", file: "airport/breezenet/index.html" }
  },
  {
    slug: "japan-tokyo-equinix-ty8-guide",
    category: "协议与线路",
    title: "日本东京节点（Equinix TY8）适合什么用途？AI、日服与流媒体解析 | jichangt.blog",
    h1: "日本东京机场节点（Equinix TY8）用途与风控特性分析",
    desc: "分析东京机房节点为什么是 ChatGPT/Claude、动画疯、日服游戏与华北/华东用户的高频主力选择。",
    kw: "日本机场节点,Equinix TY8,ChatGPT日本节点",
    directAnswer: "日本东京与华东、华北地理距离近，跨海直连或专线延迟通常在 30–60ms 之间，且属于主流 AI 服务（ChatGPT / Claude / Gemini）完整支持地区，常作为兼顾低延迟与 AI 使用的核心亚洲节点。",
    blocks: [
      { h2: "挑选日本节点的注意事项", p: "同一地区下如果包含多条日本线路，若用于登录 AI 账号建议选定一条后长期保持，不要每天更换不同机房 IP。" }
    ],
    relatedRecommend: { label: "进入 AI 服务节点选择专题", file: "recommend/ai/index.html" }
  },
  {
    slug: "singapore-global-switch-node-guide",
    category: "协议与线路",
    title: "新加坡节点（Global Switch）特点：东南亚电商与 AI 备选枢纽 | jichangt.blog",
    h1: "新加坡机场节点解析：东南亚跨境电商与亚太备份通道",
    desc: "解析新加坡机房节点在东南亚 TikTok 运营、AI 访问以及华南用户备用低丢包路由中的核心作用。",
    kw: "新加坡机场节点,Global Switch节点,东南亚节点",
    directAnswer: "新加坡是连接东南亚与欧美海缆的枢纽，虽然延迟比香港高约 20–40ms（参考约 39–60ms），但对东南亚电商业务、ChatGPT/Claude 支持以及当香港线路拥堵时作为亚太分流备选都非常实用。",
    blocks: [
      { h2: "东南亚 TikTok 与双 ISP 注意事项", p: "真正从事跨境电商重度运营的店铺账号建议搭配独立静态住宅 IP，机场公共共享新加坡节点更适合日常浏览调研与常规资料检索。" }
    ],
    relatedRecommend: { label: "查看全球云多协议中转评测", file: "review/quanqiuyun/index.html" }
  },
  {
    slug: "taiwan-chief-telecom-node-guide",
    category: "协议与线路",
    title: "台湾台北节点（是方电讯 Chief Telecom）适合看什么？繁体内容与港澳台番剧 | jichangt.blog",
    h1: "台湾机场节点解析：是方电讯（Chief Telecom）与繁中生态",
    desc: "说明台湾节点在 Bilibili 港澳台限定、巴哈姆特动画疯、繁中资讯及近距离低延迟浏览中的独特价值。",
    kw: "台湾机场节点,是方电讯,港澳台限定节点",
    directAnswer: "台北是方电讯是台湾重要的国际交换中心（TPIX）所在地，距离福建与华东非常近，参考延迟仅约 17–30ms，是追 Bilibili 港澳台限定番剧、巴哈姆特动画疯以及台湾本地新闻资讯的专属节点。",
    blocks: [
      { h2: "节点可用率提醒", p: "由于台湾合规 IP 池资源相对港日较少，部分平价机场的台湾节点数量有限且容易被高并发抢占，选购时需结合晚高峰实际连通情况判断。" }
    ],
    relatedRecommend: { label: "查看流媒体区域访问专题", file: "recommend/streaming/index.html" }
  },
  {
    slug: "us-los-angeles-one-wilshire-guide",
    category: "协议与线路",
    title: "美国洛杉矶节点（One Wilshire）延迟 120ms+ 为什么依然必不可少？ | jichangt.blog",
    h1: "美国节点（洛杉矶枢纽）深度解析：延迟虽高但风控最宽松",
    desc: "解释为什么美国西海岸节点延迟在 115–150ms 左右，却依然是美区 Apple ID、PayPal、OpenAI 与学术科研不可或缺的节点。",
    kw: "美国机场节点,One Wilshire,美区AI节点",
    directAnswer: "跨太平洋物理光缆距离决定了国内到美国西海岸的物理延迟下限在 115–150ms 左右；虽然不及港日十几毫秒响应敏捷，但美国原生 IP 在 OpenAI/Claude 最新模型测试资格、美区 App Store、PayPal 与海量北美学术库中拥有最高兼容度。",
    blocks: [
      { h2: "如何解决美国节点看图/视频慢？", p: "可在分流规则中设定：日常网页、GitHub、YouTube 走香港/日本低延迟节点，仅将需要美国地区权限的 AI 与美区账号域名绑定到美国策略组。" }
    ],
    relatedRecommend: { label: "查看 Clash 策略组搭配教程", file: "guides/rule-group-auto-select/index.html" }
  },
  {
    slug: "europe-frankfurt-london-node-guide",
    category: "协议与线路",
    title: "欧洲节点（德国法兰克福 / 英国伦敦）适合哪些特定场景？ | jichangt.blog",
    h1: "德国与英国机场节点使用场景：欧洲合规业务与科研库访问",
    desc: "分析欧洲节点（参考延迟 129–171ms）在外贸独立站欧洲客户视角预览、欧盟合规服务与学术期刊检索中的实用价值。",
    kw: "欧洲机场节点,德国英国节点,Telehouse机房",
    directAnswer: "欧洲节点（法兰克福 DE-CIX / 伦敦 Telehouse 等枢纽）物理延迟通常高于 130ms，并非用来日常刷视频的主力；但它对于欧洲跨境独立站定价核查、欧服软件验证以及 GDPR 区域限定网站不可或缺。",
    blocks: [
      { h2: "检查是否包含冷门地区节点", p: "如果在欧洲有业务需求，购买前可在品牌档案核对区域范围是否明确覆盖德/英等欧区枢纽。" }
    ],
    relatedRecommend: { label: "进入 14 家品牌横向对比工具", file: "compare/index.html" }
  },
  {
    slug: "iepl-vs-iplc-cost-difference",
    category: "协议与线路",
    title: "为什么真正的 IEPL / IPLC 专线机场很难做到 5 元无限流量？ | jichangt.blog",
    h1: "算算机房成本账：IEPL 与 IPLC 专线的真实带宽价格逻辑",
    desc: "从企业级跨境专线月租成本科普为什么“超低价无限流量真专线”违背商业常识，教你识别合理的专线定价区间。",
    kw: "IEPL专线成本,IPLC为什么贵,专线机场定价",
    directAnswer: "真正的 IEPL/IPLC 跨境以太网或私有租用线路带宽采购成本按 Mbps 计价且远高于普通公网 VPS，因此正规专线通常具备严格月度流量限额（如 100GB–350GB）与合理单价，不可能出现“几块钱无限流量真专线”。",
    blocks: [
      { h2: "平价标称 IEPL 怎么做到低价？", p: "部分平价混合品牌通过将少数高峰节点或高倍率节点配置在专线、其余普通节点分流至优质公网中转，从而在控制成本的同时给用户较低入门门槛。" }
    ],
    relatedRecommend: { label: "阅读 IEPL 与 IPLC 百科词条", file: "glossary/iepl-iplc/index.html" }
  },
  {
    slug: "ping-jitter-loss-metrics-explained",
    category: "协议与线路",
    title: "机场测速表里的延迟 Ping、抖动 Jitter 与丢包率 Loss 哪个更关键？ | jichangt.blog",
    h1: "读懂网络三大指标：Ping（延迟）、Jitter（抖动）与 Loss（丢包）",
    desc: "为什么有时 50ms 低延迟节点反而卡顿，而 120ms 节点视频丝滑？一文讲透延迟、抖动与丢包率对体验的真实权重。",
    kw: "网络抖动Jitter,丢包率Loss,延迟Ping怎么看",
    directAnswer: "影响日常上网与视频流畅度的排序通常是：**丢包率（Loss）> 抖动（Jitter）> 绝对延迟（Ping）**。一个 0% 丢包、抖动小于 2ms 的 120ms 节点，浏览与 4K 观影体验远胜于丢包 5% 的 20ms 节点。",
    blocks: [
      { h2: "不同场景的指标敏感度", list: ["即时竞技游戏与 SSH 敲命令：极度敏感 Ping（希望 <60ms）与 Jitter。", "4K 流媒体播放：允许 100ms+ 延迟，但要求低丢包率与稳定单线程吞吐。", "网页浏览与 AI 对话：关注首次 TLS 握手成功率与零丢包。"] }
    ],
    relatedRecommend: { label: "查看高稳定性机场专题", file: "recommend/stable/index.html" }
  },
  {
    slug: "tcp-vs-udp-cross-border-behavior",
    category: "协议与线路",
    title: "跨境网络下 TCP 与 UDP 传输的区别：为什么游戏加速器与机场不同？ | jichangt.blog",
    h1: "代理节点走 TCP 还是 UDP？解析两者在跨国链路的表现差异",
    desc: "讲解网页/视频默认依赖 TCP/QUIC 与外服联机游戏依赖 UDP 转发的区别，说明普通机场能否替代专业游戏加速器。",
    kw: "机场打游戏可以吗,TCP和UDP代理,UDP转发",
    directAnswer: "普通机场主要针对基于 TCP/HTTPS 的网页、视频与开发请求优化；虽然支持开启 TUN/UDP 转发后理论上可加速部分外服游戏，但因缺少针对特定游戏区服的精细路由和 SLA，竞技类联机游戏仍建议优先使用专业游戏加速器。",
    blocks: [
      { h2: "如果你用机场玩轻度日服/台服游戏", p: "需要确保客户端已开启 TUN 模式与节点支持 UDP 转发（部分机场默认屏蔽或限制大流量 UDP 以防止 P2P 下载滥用）。" }
    ],
    relatedRecommend: { label: "查看闪跃 FlashLeap 评测", file: "review/flashleap/index.html" }
  },
  {
    slug: "cn2-gia-vs-bgp-transit-explained",
    category: "协议与线路",
    title: "CN2 GIA、9929、CMIN2 与普通 BGP 中转线路有什么区别？ | jichangt.blog",
    h1: "优质跨境线路术语扫盲：CN2 GIA、联通 9929 与 BGP 中转",
    desc: "梳理自建 VPS 与商业机场常提及的三大运营商高端精品网名称，以及它们与国内机房转发（中转）的架构差异。",
    kw: "CN2 GIA是什么,联通9929,BGP中转线路",
    directAnswer: "CN2 GIA（电信高端商用网）、AS9929（联通精品网）和 CMIN2（移动精品网）属于运营商直连国际的高优先级公网路由；而现代机场更多采用「国内多线 BGP 云主机入口 + 隧道/专线」转发过境，一次解决三大运营商互通难题。",
    blocks: [
      { h2: "普通用户的选型建议", p: "不必盲目背诵单一线路名词，更实际的做法是结合自身宽带（电信/联通/移动）挑选带有中转或专线架构的月付服务实地验证晚高峰效果。" }
    ],
    relatedRecommend: { label: "阅读 BGP 中转与直连百科", file: "glossary/bgp-transit-vs-direct/index.html" }
  },
  {
    slug: "single-thread-vs-multi-thread-speed",
    category: "协议与线路",
    title: "测速跑分几百兆，为什么下载单个文件只有几 MB/s？单线程瓶颈解析 | jichangt.blog",
    h1: "单线程速度 vs 多线程测速：看片与下载慢的真正原因",
    desc: "解释 Speedtest 多线程并发拉满与 YouTube/GitHub 单线程传输之间的带宽调度差异，以及 BBR 拥塞控制的作用。",
    kw: "单线程速度慢,机场多线程测速,TCP BBR优化",
    directAnswer: "测速工具常开启 8–16 条并行 TCP 连接将峰值拉满，而浏览器下载单个压缩包或视频起播依赖「单线程传输速率」——当链路存在轻微丢包或服务端未开启 BBR 拥塞控制时，单线程速度会远低于多线程测速值。",
    blocks: [
      { h2: "如何快速提升大文件单线程下载体验？", p: "若下载海外镜像或大文件，可使用支持分片多线程下载的工具（如 aria2 / IDM）配合代理端口，或选用高稳定低丢包专线节点。" }
    ],
    relatedRecommend: { label: "查看如何科学测试新机场", file: "blog/how-to-test-new-airport-in-first-week/index.html" }
  },
  {
    slug: "tls-sni-and-ech-privacy-basics",
    category: "协议与线路",
    title: "什么是 SNI 域名嗅探与 TLS 1.3？现代加密代理如何隐蔽访问域名？ | jichangt.blog",
    h1: "SNI 嗅探与 TLS 1.3 科普：节点加密如何保护访问目标域名",
    desc: "科普为什么普通 HTTPS 依然会在握手阶段明文暴露你访问的域名（SNI），以及通过代理隧道封装如何解决该问题。",
    kw: "SNI嗅探,TLS1.3原理,HTTPS代理隐私",
    directAnswer: "即使直接访问 HTTPS 网站，传统 TLS 握手阶段的 SNI（Server Name Indication）字段仍是明文传输的，网络中间节点能看到你正在连接哪个域名；通过加密代理隧道后，外层仅表现为与节点入口通信，内部 SNI 被安全包裹。",
    blocks: [
      { h2: "配合远程 DNS 防泄露更完整", p: "除了隧道加密外，配合客户端 Fake-IP 或远程 DoH 解析，才能确保域名查询阶段同样不向本地运营商泄露目标站点。" }
    ],
    relatedRecommend: { label: "阅读 DNS 泄露与分流百科", file: "glossary/dns-leak-and-routing/index.html" }
  },
  {
    slug: "ws-vs-grpc-transport-layer",
    category: "协议与线路",
    title: "订阅节点里的 WS（WebSocket）和 gRPC 传输层是什么意思？ | jichangt.blog",
    h1: "代理传输层对比：WebSocket（WS）vs gRPC vs 原生 TCP",
    desc: "解释节点名称中偶尔出现的 WS、gRPC 标识的含义：它们决定流量如何穿过 CDN 或反向代理层到达落地机。",
    kw: "WebSocket代理,gRPC传输,节点传输层",
    directAnswer: "WS（WebSocket）和 gRPC 是加载在 HTTP/TLS 之上的底层传输载体，常用于配合 Nginx 或 CDN 转发代理流量。WS 兼容性最广、几乎零报错；gRPC 基于 HTTP/2 多路复用，在并发多小请求网页加载时响应更利落。",
    blocks: [
      { h2: "客户端设置提醒", p: "这些传输参数已全部写入机场自动下发的订阅链接中，普通用户导入后无需手动改动它们。" }
    ],
    relatedRecommend: { label: "查看节点协议全解析", file: "blog/airport-node-protocols-compared/index.html" }
  },
  {
    slug: "mux-multiplexing-pros-and-cons",
    category: "协议与线路",
    title: "客户端里的 MUX（多路复用）开关要不要开？优缺点与副作用解析 | jichangt.blog",
    h1: "代理客户端 MUX 多路复用要开启吗？盲目开启反而降速的原因",
    desc: "解释 MUX 将多个小请求合并入一条 TCP 隧道的原理，以及为什么对高吞吐 4K 视频或弱网环境下不建议强开 MUX。",
    kw: "Clash MUX开启吗,v2rayN Mux设置,多路复用缺点",
    directAnswer: "MUX 能减少同时打开数十个网页小图标时的频繁握手延迟，但在传输大流量 4K 视频或轻微丢包环境下，单条底层连接阻塞会拖慢所有并发流（队头阻塞），导致总体网速下降。现代客户端默认保持关闭即可。",
    blocks: [
      { h2: "判断原则", p: "除非节点说明明确要求开启 MUX 或仅用于低频纯文本高并发小包请求，否则日常使用一律遵循订阅默认配置（关闭）。" }
    ],
    relatedRecommend: { label: "查看 v2rayN Windows 配置教程", file: "guides/v2rayn-windows-guide/index.html" }
  },
  {
    slug: "native-ip-vs-datacenter-ip",
    category: "协议与线路",
    title: "什么是“原生 IP / 双 ISP 住宅 IP”与普通“机房 IP（IDC）”？ | jichangt.blog",
    h1: "原生 IP、双 ISP 与普通机房 IP 的本质区别与选购避坑",
    desc: "剖析机场宣传中高频出现的“原生住宅落地”、“双 ISP”概念，说明它们在流媒体/AI 风控中的作用以及虚标辨别。",
    kw: "原生IP是什么意思,双ISP IP,机房IP区别",
    directAnswer: "机房 IP（Datacenter IP）由云厂商/托管机房批量分配，容易被流媒体和 AI 平台批量识别；原生 IP 指 IP 注册地与所在机房地理国家完全一致；而双 ISP/住宅 IP 则由当地宽带运营商分配，在流媒体与 AI 风控评分上更像真实家庭用户。",
    blocks: [
      { h2: "保持理性预期", p: "即便是标注了原生住宅落地的机场节点，由于多名用户共享同一出口 IP，在高并发下依然可能触发临时风控，不能等同于独享家庭宽带静态 IP。" }
    ],
    relatedRecommend: { label: "查看流媒体区域与识别逻辑", file: "recommend/streaming/index.html" }
  },
  {
    slug: "evening-peak-congestion-why-it-happens",
    category: "协议与线路",
    title: "为什么机场总在晚上 8 点到 11 点变慢？晚高峰国际出口拥塞原理 | jichangt.blog",
    h1: "晚高峰 20:00–23:00 掉速之谜：骨干网拥塞与超售双重叠加",
    desc: "从物理国际海缆容量与机场共享带宽池两方面，科学解释每晚黄金时段代理速度下降、延迟飙升的原因。",
    kw: "机场晚高峰卡顿,晚上8点梯子慢,国际出口拥塞",
    directAnswer: "晚上 20:00–23:00 是家庭宽带集中追剧、游戏和跨境访问的峰值时段：普通公网国际出口物理带宽饱和导致高丢包，同时部分超售严重的机场也在此时耗尽单台节点带宽上限，两重因素叠加导致晚高峰卡顿。",
    blocks: [
      { h2: "如何减轻晚高峰影响？", p: "除了升级更稳健的中转/专线架构，也可以在晚高峰手动切换到负载相对较低的冷门地区节点（例如新加坡、台湾或美西备用节点），避开拥挤的单一热门香港节点。" }
    ],
    relatedRecommend: { label: "查看稳定优先专题", file: "recommend/stable/index.html" }
  },
  {
    slug: "airport-relay-vs-direct-vps-selfhost",
    category: "协议与线路",
    title: "自己租 VPS 买服务器搭节点，还是直接买现成机场划算？全账对比 | jichangt.blog",
    h1: "自建 VPS 搭梯子 vs 购买成熟机场：成本、IP 风险与维护账对比",
    desc: "对比个人租用海外 VPS（如 $5/月）自建节点与购买 ¥8–¥25/月机场在带宽质量、换 IP 成本与运维精力上的巨大差距。",
    kw: "自建VPS和买机场哪个好,自建梯子成本,VPS搭节点",
    directAnswer: "普通个人租用 $5/月（约 ¥36）的海外单台 VPS 不仅缺乏国内 BGP 中转与专线加速（晚高峰直连极慢），一旦 IP 被阻断换一次 IP 还需额外付费且只有一个地区可选；同价位下购买机场每月可同时拥有港/日/新/台/美/欧数十个中转/专线节点且免去维护。",
    blocks: [
      { h2: "什么时候才适合自建？", p: "只有当你需要**完全独享纯净固定 IP**（例如严格防关联的海外商业账号或公司内网开发专线）且具备运维排查能力时，才考虑独立高配 VPS 或中转配合自建。" }
    ],
    relatedRecommend: { label: "查看性价比机场每 GB 排行榜", file: "ranking/value/index.html" }
  },
  {
    slug: "anycast-and-cdn-in-proxy-networks",
    category: "协议与线路",
    title: "部分机场说的“Anycast 任播入口”和 CDN 优选 IP 是什么意思？ | jichangt.blog",
    h1: "Anycast 任播入口与 CDN 中转在代理节点中的作用",
    desc: "解释为什么有的节点接入点能自动就近连入最近边缘机房，以及 CDN 中转作为“应急保底节点”的速度局限。",
    kw: "Anycast节点,CDN优选IP,机场应急节点",
    directAnswer: "Anycast（任播）让不同城市的用户访问同一个入口 IP 时自动路由至地理最近的边缘接入点；而 CDN 中转通常在普通线路受限时期用作兜底保活通道，稳定性高但带宽和延迟通常不如正常专线或优质直连。",
    blocks: [
      { h2: "实用定位", p: "在节点列表中若发现标明 CDN/CF 备用的线路，把它留在列表里作为极端时段应急备用即可，日常主力仍选常规低延迟专线或中转。" }
    ],
    relatedRecommend: { label: "阅读 BGP 中转与直连解析", file: "glossary/bgp-transit-vs-direct/index.html" }
  },
  {
    slug: "dns-fake-ip-vs-redir-host",
    category: "协议与线路",
    title: "Clash 配置中的 Fake-IP 与 Redir-Host 模式有什么区别？ | jichangt.blog",
    h1: "深入分流内核：Clash Fake-IP 模式 vs Redir-Host 模式",
    desc: "对比两种 DNS 拦截处理机制在首包响应速度、局部内网域名冲突与系统代理兼容性上的差异。",
    kw: "Clash Fake-IP和Redir-Host区别,Fake-IP缺点,DNS分流模式",
    directAnswer: "Fake-IP 模式在收到本地 DNS 请求时立刻返回一个保留假 IP（如 198.18.x.x）并把真实域名交给远端服务器解析，响应最快且天然防 DNS 泄露；Redir-Host 则在本地真实拿到解析结果后再匹配 IP 规则，兼容性更强但速度略慢。",
    blocks: [
      { h2: "日常建议", p: "普通桌面与手机上网使用机场默认下发的 Fake-IP 配置即可；如果遇到某些公司内网 OA 系统、局域网 NAS 解析异常，再将其域名加入 `fake-ip-filter` 排除列表。" }
    ],
    relatedRecommend: { label: "查看 DNS 泄露原理词条", file: "glossary/dns-leak-and-routing/index.html" }
  },
  {
    slug: "how-to-check-node-multiplier-in-client",
    category: "协议与线路",
    title: "怎么看节点名称后面的 0.5x、1x、2x、5x？流量扣费实战案例 | jichangt.blog",
    h1: "节点倍率实战：看懂节点名后缀并算出真实剩余可用流量",
    desc: "结合日常 4K 视频与下载场景，演示 0.5x 下载节点、1x 常规节点与 2x 高级专线节点的流量扣减实算。",
    kw: "机场节点倍率怎么算,0.5x节点,2x倍率扣除",
    directAnswer: "节点后缀标示的倍率直接乘以你实际传输的数据字节数扣减月配额：用 2x 节点看 10GB 视频会扣掉 20GB 流量；若下大文件时特意切到标注 0.5x 的低倍率下载节点传输 10GB，后台只扣除 5GB。",
    blocks: [
      { h2: "省流量的黄金技巧", p: "平时查资料与开网页用 1x 节点即可；下载动辄几十 GB 的大型游戏更新包或开源数据集时，有意识切换到 0.5x 节点能成倍延长套餐使用周期。" }
    ],
    relatedRecommend: { label: "前往每 GB 单价与倍率计算器", file: "ranking/value/index.html" }
  }
];
