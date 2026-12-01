// 25 Articles: AI Services, Cross-Border Dev, 4K Streaming Traffic, Privacy & Troubleshooting
export const ARTICLES_PART_4 = [
  {
    slug: "chatgpt-cloudflare-captcha-reasons",
    category: "AI 与开发",
    title: "使用 ChatGPT 总是弹出人机验证或提示拒绝服务？4 个核心原因解析 | jichangt.blog",
    h1: "ChatGPT 频繁验证或无法登录？出口 IP 与节点切换排查指南",
    desc: "分析触发 ChatGPT / OpenAI 风控报错的四大常见原因：共享 IP 并发过高、地区不匹配、节点频繁跳变与浏览器指纹缓存。",
    kw: "ChatGPT节点推荐,ChatGPT人机验证,OpenAI IP封控",
    directAnswer: "ChatGPT 频繁弹出人机验证或 `Access denied` 绝大多数不是账号本身故障，而是当前使用的共享机场节点 IP 并发请求过多、节点位于不支持地区（如香港）或在 Clash 自动测速模式下频繁切换国家所致。",
    blocks: [
      { h2: "4 步显著降低风控频率", list: ["1. 切换至日本、新加坡或美国节点（避开不支持的香港 IP）。", "2. 在客户端策略组改为「手动选择」固定一个节点，关闭 5 分钟自动测速跳线。", "3. 清理旧浏览器 Cookie 或在无痕窗口重新登录。", "4. 确认本地没有发生 DNS 泄露使真实地区与出口 IP 矛盾。"] }
    ],
    relatedRecommend: { label: "查看 AI 服务节点专题", file: "recommend/ai/index.html" }
  },
  {
    slug: "claude-ip-purity-requirements",
    category: "AI 与开发",
    title: "Claude 账号为什么对节点 IP 纯净度更敏感？注册与日常防封建议 | jichangt.blog",
    h1: "Anthropic Claude 对 VPN 节点与出口地区的严格限制解析",
    desc: "梳理 Claude 对出口 IP 风险评分、多地区跳变与账号注册验证的特殊敏感性，帮助开发者减少误封风险。",
    kw: "Claude节点要求,Claude封号原因,AI专用机场",
    directAnswer: "相比同类 AI 平台，Anthropic Claude 对高风险共享数据中心 IP 段和短时间跨国跳变极为严格。使用时务必将 Claude 相关域名绑定到固定单一地区（如美国或日本）节点，避免登录期间来回切换香港或未知地区。",
    blocks: [
      { h2: "实操防关联要点", p: "不要用多人合租高频滥用的公共节点注册或长期主力登录 Claude 付费订阅；日常对话尽量维持在同一固定城市出口下。" }
    ],
    relatedRecommend: { label: "查看 AI 服务节点专题", file: "recommend/ai/index.html" }
  },
  {
    slug: "ai-api-terminal-proxy-setup",
    category: "AI 与开发",
    title: "本地命令行调用 OpenAI / Claude / Gemini API 总是超时怎么办？ | jichangt.blog",
    h1: "Python / Node.js 调用海外 AI API 的代理配置全指南",
    desc: "解决网页能打开 ChatGPT 但本地跑 Python `openai` SDK 或 `curl` 却报连接超时（Timeout）的 TUN 与环境变量设置。",
    kw: "Python OpenAI API代理,终端调用Claude超时,TUN模式API",
    directAnswer: "网页端走浏览器系统代理能通，但 Python/Node 脚本默认不读取系统代理导致直连超时。最省心的解决方式是直接在桌面端开启「TUN 虚拟网卡模式」接管终端流量，或在脚本/终端注入 `HTTPS_PROXY=http://127.0.0.1:7890`。",
    blocks: [
      { h2: "常见报错排查", p: "如果遇到 Python `httpx` 或 `requests` 报 SSL EOF 错误，检查是否同时存在旧的环境变量残留端口或 Clash 端口与代码里硬编码端口不一致。" }
    ],
    relatedRecommend: { label: "查看 Windows Git/npm/终端教程", file: "guides/windows-git-npm-proxy/index.html" }
  },
  {
    slug: "github-clone-and-releases-speedup",
    category: "AI 与开发",
    title: "GitHub 克隆缓慢、Release 下载断流？开发者的代理分流最佳实践 | jichangt.blog",
    h1: "程序员加速 GitHub、HuggingFace 与 npm/PyPI 依赖拉取指南",
    desc: "介绍如何通过局部 Git 代理配置与智能分流规则，让 GitHub 大仓库克隆、Docker 镜像与 HuggingFace 模型下载既快又不浪费国内速度。",
    kw: "GitHub加速代理,Git克隆慢解决,HuggingFace代理",
    directAnswer: "不要为了拉取 GitHub 把全部开发工具设为全局代理（那样会让国内镜像源反而绕远变慢）。保持 Clash Rule 分流模式并对 `github.com` 配置局部代理端口，或按需在终端运行 `proxy` 别名函数是最优雅的工作流。",
    blocks: [
      { h2: "大仓库拉取流量消耗提醒", p: "拉取数十 GB 的 HuggingFace 模型权重前务必看清机场剩余流量配额与目标节点倍率（优先用 1x 或低倍率节点）。" }
    ],
    relatedRecommend: { label: "阅读 macOS Homebrew/Docker 代理", file: "guides/macos-homebrew-curl-proxy/index.html" }
  },
  {
    slug: "remote-ssh-and-cloud-console-stability",
    category: "AI 与开发",
    title: "管理海外云服务器（AWS/GCP/Cloudflare）用什么节点最稳定？ | jichangt.blog",
    h1: "运维与全栈开发：操作海外云控制台与 SSH 的节点稳定性要点",
    desc: "针对登录 AWS、Google Cloud、Cloudflare 与 SSH 维护海外服务器时怕掉线卡死的痛点，给出选型与 SSH ProxyCommand 建议。",
    kw: "海外服务器SSH卡顿,Cloudflare控制台慢,开发梯子推荐",
    directAnswer: "运维与云控制台操作看重的不是百兆峰值下载，而是极低丢包率与长连接不中断（避免敲命令字符延迟半秒）。建议选用定位稳健的专线或优质中转节点（如隐形人、微风进阶、全球云），并避免开启短周期自动跳线。",
    blocks: [
      { h2: "SSH 防断连小技巧", p: "在 `~/.ssh/config` 中添加 `ServerAliveInterval 30` 心跳保活，同时参考本站 macOS SSH 代理教程配置 `ProxyCommand`。" }
    ],
    relatedRecommend: { label: "查看 macOS SSH 走代理教程", file: "guides/macos-ssh-over-proxy/index.html" }
  },
  {
    slug: "cross-border-ecommerce-account-isolation",
    category: "AI 与开发",
    title: "跨境电商（Amazon/Shopify/TikTok）能直接用共享机场登店铺主账号吗？ | jichangt.blog",
    h1: "跨境电商防关联警示：机场共享节点与独享静态 IP 的使用边界",
    desc: "明确区分选品调研、竞品浏览（可用机场）与核心店铺后台登录（需独立固定 IP 环境），避免因共用出口引发店铺风控。",
    kw: "跨境电商能用机场吗,Amazon防关联IP,TikTok电商节点",
    directAnswer: "普通机场节点的出口 IP 由大量用户共用，**适合用于日常产品调研、谷歌广告素材查询与海外资讯浏览**；但涉及 Amazon、TikTok Shop 或 PayPal 等高价值商业店铺主后台登录时，强烈建议使用独立独享静态住宅 IP 环境，避免关联风险。",
    blocks: [
      { h2: "合理分工降低成本", p: "日常团队成员查资料、用 AI 写英文文案完全可以使用高性价比的多设备机场（如隐形人 5–8 设备或微风网络）；核心店长后台则单独隔离操作。" }
    ],
    relatedRecommend: { label: "查看高端专线与办公专题", file: "recommend/premium/index.html" }
  },
  {
    slug: "youtube-4k-hourly-traffic-consumption",
    category: "流媒体与流量",
    title: "看 YouTube 1080P 和 4K 视频每小时到底消耗多少 GB 流量？实算参考 | jichangt.blog",
    h1: "流媒体流量账本：100GB、150GB 与 350GB 套餐能看多久 4K？",
    desc: "按不同视频清晰度（720P / 1080P / 4K 60fps）的真实码率估算每小时耗流量，帮你精准对应到 14 家机场的套餐容量。",
    kw: "4K视频每小时多少流量,100GB够看多久YouTube,流媒体流量计算",
    directAnswer: "按常见码率估算：720P 每小时约耗 1–1.5GB，1080P 每小时约 2.5–3.5GB，而 4K 60fps 每小时可达 **7–12GB**。因此 100GB 月流量套餐仅够看约 10–14 小时 4K；重度 4K 追剧更推荐 300GB–500GB 档位（如飞猫云 ¥16/350GB 或微风进阶 ¥18/500GB）。",
    blocks: [
      { h2: "各档位月度观影时长对照", list: ["100GB 套餐：约 30 小时 1080P 或约 10 小时 4K（适合兼顾办公轻度观影）。", "200GB 套餐（如微风 ¥8 入门）：约 60 小时 1080P 或约 22 小时 4K。", "350GB–500GB 套餐：每天看 1–2 小时高画质视频也游刃有余。"] }
    ],
    relatedRecommend: { label: "查看 300GB+ 大流量机场排行", file: "blog/300gb-plus-heavy-traffic-airports/index.html" }
  },
  {
    slug: "netflix-regional-library-and-ip-check",
    category: "流媒体与流量",
    title: "为什么连了节点看 Netflix 却只显示自制剧？版权片库识别原理解析 | jichangt.blog",
    h1: "Netflix 只能看自制剧？解读非原生 IP 识别与片库切换机制",
    desc: "科普流媒体如何区分仅放行自制剧的机房 IP 与完整解锁当地版权片库的原生节点，以及如何排查 DNS 缓存干扰。",
    kw: "Netflix只能看自制剧,流媒体解锁原理,Netflix片库",
    directAnswer: "当 Netflix 检测到出口 IP 属于已知共享数据中心段时，虽然仍允许播放自制原创剧集，但会隐藏第三方版权影视库。此外即便节点本身支持解锁，如果浏览器缓存了旧 DNS 或系统未走远端解析，也会暂时看不到目标片库。",
    blocks: [
      { h2: "排除本地缓存干扰的 3 个动作", p: "切换节点后彻底重启 Netflix App 或清空浏览器缓存，确认处于 Rule 规则分流下且远程 DoH 解析已生效。" }
    ],
    relatedRecommend: { label: "查看流媒体区域与识别专题", file: "recommend/streaming/index.html" }
  },
  {
    slug: "bilibili-hk-tw-macau-nodes-guide",
    category: "流媒体与流量",
    title: "看 Bilibili 港澳台限定番剧应该选香港还是台湾节点？分流设置建议 | jichangt.blog",
    h1: "B 站港澳台限定番剧节点选择：香港 vs 台湾与精细分流技巧",
    desc: "讲解国内主流规则库如何默认直连 B 站、以及如何将港澳台限定接口分流至香港或台湾节点的配置思路。",
    kw: "Bilibili港澳台节点,台湾香港节点看番,B站分流",
    directAnswer: "多数默认 Rule 规则为了保证国内观看速度会把 `bilibili.com` 设为直连，导致港澳台地区限定番剧提示所在地区不可用；可在客户端策略组中将专门的「港台番剧 / 哔哩哔哩港澳台」分组指向香港或台湾节点即可解决。",
    blocks: [
      { h2: "选香港还是选台湾节点？", p: "香港与台湾（如是方电讯机房）均可覆盖多数港澳台版权番剧，部分台湾独家番剧需明确切至台湾节点；同时注意关闭全局代理以免普通国产视频也消耗节点流量。" }
    ],
    relatedRecommend: { label: "阅读台湾台北节点解析", file: "blog/taiwan-chief-telecom-node-guide/index.html" }
  },
  {
    slug: "why-streaming-region-did-not-change",
    category: "流媒体与流量",
    title: "明明在客户端切换了国家节点，为什么网站显示的还是国内或上一个地区？ | jichangt.blog",
    h1: "切换节点后 IP 地区没变化？6 个常见失效原因一次排查",
    desc: "排查切换日本/美国节点后目标平台依然提示原地区的原因：未开系统代理、浏览器 QUIC 缓存、全局路由误选 Direct 与多插件冲突。",
    kw: "切换节点IP没变,代理不生效原因,Chrome QUIC问题",
    directAnswer: "换了节点但地区没变，90% 是以下四种原因：1）客户端只打开了核心但忘了打开「系统代理」开关；2）路由误设为 Direct（直连）；3）浏览器启用了其他代理插件抢占端口；4）老连接 Keep-Alive 或浏览器 QUIC 缓存尚未断开。",
    blocks: [
      { h2: "快速重置连接动作", p: "切换国家节点后，建议点击客户端面板里的「关闭现有连接（Close All Connections）」或重启浏览器标签页，强制重新建立新节点隧道。" }
    ],
    relatedRecommend: { label: "查看 DNS 泄露自查指南", file: "guides/dns-leak-self-check/index.html" }
  },
  {
    slug: "how-to-save-airport-traffic-daily",
    category: "流媒体与流量",
    title: "流量总是不够用？这 6 个设置能帮你把每月机场消耗压低一半 | jichangt.blog",
    h1: "机场流量省着用指南：6 个技巧避免百 G 配额半个月见底",
    desc: "针对系统自动更新、网盘同步、4K 自动最高画质与误开全局模式四大“流量黑洞”，提供可落地的客户端防偷跑设置。",
    kw: "机场流量消耗太快,怎么省机场流量,防止流量偷跑",
    directAnswer: "月度流量莫名见底往往不是自己看了多少网页，而是误开 Global 全局模式、YouTube 默认 4K 挂机、后台 iCloud/OneDrive/Steam 自动更新全部走了付费节点。关闭全局模式并开启分应用绕过即可立省一半以上流量。",
    blocks: [
      { h2: "6 个立竿见影的省流习惯", list: ["1. 永远保持 Rule（规则）模式而非 Global 全局模式。", "2. 在 YouTube 非大屏设备将默认清晰度设为 1080P。", "3. 安卓开启分应用白名单，让国内视频与电商直连。", "4. 系统大型更新或 Steam 下载大型游戏前暂时切回直连。", "5. 留意节点名称倍率，下载大包用 0.5x 或 1x 节点。", "6. 手机后台关闭无人观看的海外自动播放预览。"] }
    ],
    relatedRecommend: { label: "查看安卓分应用代理设置", file: "guides/android-per-app-proxy/index.html" }
  },
  {
    slug: "apple-music-spotify-and-disney-nodes",
    category: "流媒体与流量",
    title: "听海外流媒体音乐（Spotify/Apple Music）很费机场流量吗？ | jichangt.blog",
    h1: "Spotify 与海外无损音乐流媒体到底消耗多少机场流量？",
    desc: "对比音乐流媒体与视频流媒体的流量量级差异，告诉你在 100GB 月付下如何轻松支撑全天海外音乐播放。",
    kw: "Spotify耗流量吗,Apple Music代理流量,听歌梯子",
    directAnswer: "即便是高码率（320kbps）音频流，连续播放 1 小时也仅消耗约 140MB 流量（1GB 可听 7 小时以上）；因此哪怕每天挂着海外音乐平台听歌 3 小时，一个月累计也才不到 13GB，最入门的 100GB 套餐（如飞V ¥4.9/月）完全无压力。",
    blocks: [
      { h2: "Spotify 地区登录提醒", p: "Spotify 免费账号每隔 14 天会校验一次登录 IP 所在地区，只要保证每半月有一次连入对应国家节点登录即可保持曲库连续使用。" }
    ],
    relatedRecommend: { label: "查看低预算入门机场推荐", file: "recommend/budget/index.html" }
  },
  {
    slug: "avoid-p2p-torrent-on-airport-nodes",
    category: "流媒体与流量",
    title: "为什么绝大多数机场禁止在节点上跑 BT/PT 种子下载（P2P）？ | jichangt.blog",
    h1: "安全警告：切勿挂着机场节点开 BT/PT 种子下载（原因与后果）",
    desc: "说明海外机房对版权投诉（DMCA）零容忍的原因，以及 BT 客户端走全局代理导致账号被封和流量瞬间耗尽的风险。",
    kw: "机场可以下BT吗,DMCA版权投诉,节点禁止P2P",
    directAnswer: "绝大多数境外落地机房严禁未经授权的版权 BT/P2P 下载，一旦触发 DMCA 版权投诉邮件，上游机房可能直接拔线或封禁整个节点 IP；同时 BT 多节点上传下载会在几小时内把你的月流量包彻底榨干。",
    blocks: [
      { h2: "正确防误触做法", p: "使用 qBittorrent 等下载工具时，如果本机同时开着 Clash TUN 全局模式，务必在分流规则将 BT 进程名（Process-Name）或端口设为 `DIRECT` 直连。" }
    ],
    relatedRecommend: { label: "阅读免责声明与合规原则", file: "disclaimer/index.html" }
  },
  {
    slug: "tiktok-node-selection-basics",
    category: "流媒体与流量",
    title: "TikTok 刷视频与常规访问对节点地区、手机 SIM 卡与系统语言的要求 | jichangt.blog",
    h1: "TikTok 节点选型基础：出口地区、客户端与设备环境注意事项",
    desc: "简要说明常规浏览海外短视频平台时涉及的地区一致性原则，区分娱乐观看与商业店铺号的不同网络要求。",
    kw: "TikTok机场节点,TikTok黑屏原因,东南亚节点",
    directAnswer: "常规使用 TikTok 查看趋势与娱乐浏览时，需确保连接目标地区节点（如新加坡、日本、美国）并关闭本地定位权限；若从事商业带货运营，则必须配合干净独立的静态住宅 IP 而非多人共享机场节点。",
    blocks: [
      { h2: "移动端配置细节", p: "iOS 端在 Shadowrocket 中确保针对 TikTok 规则走代理且关闭定位访问，能减少大多数加载失败问题。" }
    ],
    relatedRecommend: { label: "查看新加坡节点专题解析", file: "blog/singapore-global-switch-node-guide/index.html" }
  },
  {
    slug: "how-to-check-remaining-traffic-and-logs",
    category: "流媒体与流量",
    title: "怎么实时查看今天用了多少机场流量？Clash 连接日志与面板对比 | jichangt.blog",
    h1: "随时掌握流量去向：如何用客户端连接统计防流量突增",
    desc: "教你利用 Clash Verge Rev「连接（Connections）」页面查看实时吞吐大户进程与域名，快速揪出偷跑流量的软件。",
    kw: "查看机场流量统计,Clash连接日志,找出偷跑流量软件",
    directAnswer: "怀疑流量莫名减少时，打开桌面端 Clash Verge Rev 的「连接（Connections）」或「日志」标签页，按「下载/上传字节数」倒序排列，几秒钟就能定位到当前哪个进程或哪个域名正在消耗大量节点流量。",
    blocks: [
      { h2: "定期核对官网面板流量统计", p: "建议每周末登录一次机场官网面板查看已用百分比，与自己估算的使用量核对，顺便确认实际节点倍率是否符合预期。" }
    ],
    relatedRecommend: { label: "进入 Windows Clash Verge Rev 教程", file: "guides/clash-verge-rev-windows/index.html" }
  },
  {
    slug: "separate-email-for-airport-registration",
    category: "隐私与排错",
    title: "为什么注册机场账号强烈建议使用独立备用邮箱？隐私隔离 3 原则 | jichangt.blog",
    h1: "账号隔离第一课：注册机场切勿使用实名关联主邮箱与常用密码",
    desc: "讲解在注册各类网络服务时做好邮箱隔离与密码独立的重要性，防范第三方数据库泄露引发的撞库风险。",
    kw: "注册机场用什么邮箱,邮箱隐私隔离,密码撞库防范",
    directAnswer: "绝对不要用绑定了微信、支付宝、银行卡或公司实名的主邮箱注册小众网络服务，更不能把支付密码或主力密码直接当作机场登录密码——使用专门的匿名备用邮箱配合密码管理器随机密码是最基本防线。",
    blocks: [
      { h2: "隐私隔离 3 原则", list: ["1. 邮箱隔离：单独准备一个非实名邮箱用于注册各类海外工具与机场账号。", "2. 密码独立：每个站点使用互不相同的随机强密码。", "3. 订阅隔离：绝不在公开群组截图包含订阅 URL 或个人账单编号的画面。"] }
    ],
    relatedRecommend: { label: "阅读识别高风险机场 8 项检查", file: "blog/how-to-avoid-runaway-airports/index.html" }
  },
  {
    slug: "public-wifi-and-proxy-encryption",
    category: "隐私与排错",
    title: "在咖啡店、机场或酒店公共 Wi-Fi 上网，开代理能防数据窃听吗？ | jichangt.blog",
    h1: "公共 Wi-Fi 安全实战：加密代理隧道与 HTTPS 的双重保护作用",
    desc: "解析在开放热点环境下使用加密代理或商业 VPN 隧道如何防止同一局域网下的流量嗅探与中间人监听。",
    kw: "公共Wi-Fi安全,开梯子防窃听,机场加密安全",
    directAnswer: "在机场、酒店或咖啡厅等不可信公共 Wi-Fi 下，本地流量经由加密代理隧道（如 VLESS/Trojan/WireGuard）封装发往远端节点，能有效避免同局域网攻击者直接嗅探你的明文请求；若需全机所有端口受保护，公共 Wi-Fi 下建议临时开启 TUN 全局模式。",
    blocks: [
      { h2: "额外安全提醒", p: "切勿在公共 Wi-Fi 弹出不明网页认证页面时安装来源未知的根证书（CA Certificate），访问金融系统仍应核对浏览器地址栏锁标志完整。" }
    ],
    relatedRecommend: { label: "阅读 TUN 模式与系统代理对比", file: "glossary/tun-vs-system-proxy/index.html" }
  },
  {
    slug: "domestic-apps-slow-when-proxy-on",
    category: "隐私与排错",
    title: "开启代理后打开淘宝、微信、抖音变慢或打不开怎么办？ | jichangt.blog",
    h1: "开梯子后国内网站反而变卡？3 个配置错位一招解决",
    desc: "解决开启代理软件后国内微信图片加载慢、淘宝网页转圈的问题：修正 Global 模式误触、DNS 污染与安卓分应用绕过。",
    kw: "开VPN后国内网站变慢,开代理微信卡顿,Clash国内直连",
    directAnswer: "开启代理导致国内应用卡顿，几乎全部源于：1）不小心把模式从 Rule（规则）切成了 Global（全局），让国内流量绕去香港美国转了一圈；2）客户端内置 DNS 未针对国内域名指定 223.5.5.5 等国内高速解析，导致分配到海外 CDN IP。",
    blocks: [
      { h2: "立即生效的 3 步修复", list: ["1. 确认客户端出站模式为「规则（Rule）」或 Shadowrocket「配置（Config）」。", "2. 手机端安卓开启「分应用代理」直接绕过微信/淘宝/支付宝。", "3. 如仍偶尔慢，在客户端设置中更新一次本地 GeoIP/Ruleset 规则库。"] }
    ],
    relatedRecommend: { label: "查看安卓分应用代理设置教程", file: "guides/android-per-app-proxy/index.html" }
  },
  {
    slug: "computer-sleep-wake-no-internet-fix",
    category: "隐私与排错",
    title: "电脑休眠唤醒后有 Wi-Fi 却上不了网？TUN 网卡假死恢复技巧 | jichangt.blog",
    h1: "Windows/Mac 合盖休眠唤醒后断网？TUN 与系统代理重置指南",
    desc: "解释笔记本合盖休眠导致虚拟网卡句柄失效或本地端口挂起的原因，以及无需重启电脑的 10 秒恢复法。",
    kw: "电脑休眠后VPN断网,Mac合盖唤醒连不上,TUN网卡假死",
    directAnswer: "笔记本合盖休眠再唤醒时，操作系统会重置物理网卡 DHCP 租约，偶尔导致常驻的虚拟网卡（TUN）或长连接句柄进入半死状态，表现为右下角网络正常但全部网页打不开。",
    blocks: [
      { h2: "10 秒恢复步骤", p: "无需重启电脑：先在代理客户端里把「TUN 模式」和「系统代理」开关关闭再重新打开（或彻底退出客户端后重新启动一次），即可立即重建干净网络路由。" }
    ],
    relatedRecommend: { label: "查看 macOS 异常退出断网修复", file: "guides/macos-safari-system-proxy/index.html" }
  },
  {
    slug: "how-to-tell-local-isp-vs-node-down",
    category: "隐私与排错",
    title: "全部节点突然超时：如何快速区分是自己本地网络问题还是机场宕机？ | jichangt.blog",
    h1: "节点全红超时怎么办？30 秒判断本地网络故障 vs 机场维护",
    desc: "提供一套简单高效的交叉测试流程（切换手机热点、检查系统时间、更新订阅、查官网公告），不盲目干等。",
    kw: "机场节点全红超时,订阅更新失败,节点全部挂了排查",
    directAnswer: "遇到节点大面积超时，只需一个动作就能快速定责：**电脑连手机 5G 热点测一次**。如果手机热点秒通而家里宽带全红，说明是家庭光猫/DNS 或运营商局域拦截；如果手机和宽带同时超时，再去官网查看订阅是否更新或维护公告。",
    blocks: [
      { h2: "常见 4 步定责顺序", list: ["1. 核对套餐是否过期或流量耗尽。", "2. 校对设备系统时间（防 TLS 握手时间差报错）。", "3. 更新一次订阅链接（排除节点落地 IP 已更换但本地缓存未更新）。", "4. 切换手机 5G 流量交叉测试。"] }
    ],
    relatedRecommend: { label: "查看系统时间误差修复教程", file: "guides/fix-clock-skew-tls-error/index.html" }
  },
  {
    slug: "browser-doh-conflict-with-proxy",
    category: "隐私与排错",
    title: "Chrome / Edge 自带的“使用安全 DNS”要不要关？与代理客户端冲突解析 | jichangt.blog",
    h1: "浏览器内置安全 DNS（DoH）会干扰 Clash / v2rayN 分流吗？",
    desc: "解释浏览器开启内置 DoH 后绕过系统代理直接向阿里/腾讯 DoH 查询域名，导致 Clash 无法拿到真实域名进行分流的隐蔽坑点。",
    kw: "Chrome安全DNS冲突,浏览器DoH关闭,Clash域名分流失效",
    directAnswer: "当你在 Chrome 或 Edge 设置中手动指定了国内安全 DNS（DoH）提供商时，浏览器会直接在 HTTPS 443 端口上把域名解析成 IP 再交给系统代理——如果目标域名解析遭到阻断或浏览器自带策略干扰，可能影响客户端域名分流规则匹配。",
    blocks: [
      { h2: "建议配置方式", p: "如果桌面端已长期使用 Clash Verge Rev 或 sing-box 接管 Fake-IP 与 DNS 分流，建议在浏览器设置中将「使用安全 DNS」设为「使用当前服务提供商（默认）」或关闭自定义覆盖，将 DNS 调度统一交还代理客户端。" }
    ],
    relatedRecommend: { label: "查看 DNS 泄露原理词条", file: "glossary/dns-leak-and-routing/index.html" }
  },
  {
    slug: "airport-domain-blocked-how-to-update",
    category: "隐私与排错",
    title: "机场旧官网打不开了，客户端里的订阅也更新失败怎么办？ | jichangt.blog",
    h1: "官网域名打不开或订阅更新报错：老用户找回最新入口的方法",
    desc: "教你区分本地未开代理更新订阅导致失败 vs 官网域名变更，以及平时如何提前保存机场防失联发布页。",
    kw: "机场官网打不开,订阅更新失败怎么办,机场防失联页",
    directAnswer: "机场订阅更新失败往往有两种原因：一是官网域名变更，二是订阅托管地址本身需要「通过代理更新」。若面板里还能连上至少一个旧节点，先在客户端勾上「通过代理更新订阅」往往就能直接拉回最新节点。",
    blocks: [
      { h2: "平时预防动作", p: "首次购买新机场登录控制台时，务必顺手收藏官网公告里提供的「防失联发布页地址」或官方邮箱，切勿等到全部节点失效再从搜索引擎盲找假冒钓鱼站。" }
    ],
    relatedRecommend: { label: "查看备用机场配置策略", file: "blog/standby-airport-selection-guide/index.html" }
  },
  {
    slug: "multiple-proxy-extensions-conflict",
    category: "隐私与排错",
    title: "浏览器装了 SwitchyOmega 又开了 Clash 系统代理，为什么反而打不开网页？ | jichangt.blog",
    h1: "插件冲突排错：SwitchyOmega、广告拦截扩展与桌面代理客户端如何共存",
    desc: "解决浏览器代理扩展指向错误端口或残存旧规则，导致桌面客户端已连接却依然报 `ERR_PROXY_CONNECTION_FAILED` 的故障。",
    kw: "ERR_PROXY_CONNECTION_FAILED,SwitchyOmega冲突,代理插件报错",
    directAnswer: "浏览器出现 `ERR_PROXY_CONNECTION_FAILED`，几乎都是桌面端监听端口（如 7890）与浏览器扩展（如 SwitchyOmega）硬编码的旧端口（如 10809）不一致，或桌面端已关闭但扩展仍强行锁死「情景模式」。",
    blocks: [
      { h2: "最省心的共存方式", p: "桌面端已使用 Clash Verge Rev 规则分流时，直接把浏览器里的 SwitchyOmega 切换到「[系统代理]」或直接停用该扩展，避免两套分流规则互相打架。" }
    ],
    relatedRecommend: { label: "查看 Windows 端排错基础教程", file: "guides/windows/index.html" }
  },
  {
    slug: "inactive-account-reclaim-policy-notice",
    category: "隐私与排错",
    title: "买完不限时套餐或长期不用机场，需要注意哪些“休眠账户回收”条款？ | jichangt.blog",
    h1: "谨防账号被清理：买完机场久不登录或低频使用的维护提醒",
    desc: "提醒购买不限时流量包或长期备用机场的用户注意服务商的“长期无消费/无登录清理机制”，保护已购资产。",
    kw: "不限时机场回收,机场休眠账号清理,备用机场维护",
    directAnswer: "部分机场为清理数据库僵尸账号，会在服务条款中约定对超过 90 天或 180 天零登录、零流量消耗的账号进行自动清理；哪怕买的是“永久不限时包”，也建议每 1–2 个月切换测试一次既检验连通性又维持活跃记录。",
    blocks: [
      { h2: "实用习惯建议", p: "把备用订阅的定期测速纳入每月月初固定习惯，5 秒确认节点正常还能保留健康活跃状态。" }
    ],
    relatedRecommend: { label: "查看不限时套餐拆解", file: "blog/unlimited-time-airport-package-guide/index.html" }
  },
  {
    slug: "lawful-and-compliant-use-of-network-tools",
    category: "隐私与排错",
    title: "合理合规使用网络工具与隐私保护：jichangt.blog 倡议与安全底线 | jichangt.blog",
    h1: "安全与合规底线：合理使用隐私加密与跨境资讯工具指南",
    desc: "重申网络安全工具的正面应用价值（学术科研、跨境商务、隐私通信、开发协作），提醒用户严格遵守所在地法律法规。",
    kw: "合规使用VPN,网络安全工具边界,隐私加密工具",
    directAnswer: "网络加密与跨境加速技术本身是服务于隐私通信安全、跨国学术查阅、开源技术研发与合规跨境贸易的中立工具。无论选用何种工具，请务必严格遵守所在国家或地区适用的法律法规，不参与任何违法违规活动。",
    blocks: [
      { h2: "本站内容使用边界", p: "jichangt.blog 仅发布公开可核验的技术科普、价格对比与客户端配置方法，不提供任何接入服务代购，也不对任何第三方服务商的外部运营行为背书。" }
    ],
    relatedRecommend: { label: "阅读本站免责声明", file: "disclaimer/index.html" }
  }
];
