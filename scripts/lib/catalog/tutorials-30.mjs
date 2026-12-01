// 30 distinct, practical tutorials across Windows, macOS, iOS, Android, and Routers/Troubleshooting
export const TUTORIALS_30 = [
  // === Group 1: Windows (6) ===
  {
    slug: "windows",
    category: "Windows 教程",
    title: "Windows VPN 与代理客户端使用教程：安装、分流与排错 | jichangt.blog",
    h1: "Windows 端配置与分流使用教程",
    desc: "Windows 10/11 使用通用代理客户端的完整指南：Clash Verge Rev 与 v2rayN 安装、系统代理与 TUN 模式切换及排错。",
    kw: "Windows梯子教程,Windows代理设置,Clash Verge教程",
    summary: "Windows 桌面端的核心在于区分「系统代理（System Proxy）」与「TUN 虚拟网卡模式」。正确配置分流规则，能同时兼顾浏览器访问海外资料与命令行/桌面软件的网络需求。",
    sections: [
      {
        h2: "一、客户端选型：Clash Verge Rev 与 v2rayN",
        p: "目前 14 家主流机场均提供标准订阅链接。Windows 用户推荐优先使用开源活跃维护的 Clash Verge Rev（Mihomo 内核）或 v2rayN，它们支持 VLESS、Trojan、Shadowsocks 与 Hysteria2 等协议，切忌从广告弹窗下载来源不明的安装包。"
      },
      {
        h2: "二、系统代理与 TUN 模式如何选择",
        p: "仅使用 Chrome、Edge 浏览网页时，打开「系统代理」即可（常见端口 7890 或 10808）；若需让 Git、npm、Python、Docker 或游戏客户端走代理，需以管理员身份启动 Clash Verge Rev 并开启「TUN 模式」与「服务模式」。"
      },
      {
        h2: "三、Windows 常见连不上排查 4 步法",
        list: [
          "同步系统时钟：TLS/Trojan/VLESS 要求系统时间误差不超过 60 秒。",
          "关闭冲突扩展：卸载或禁用浏览器里残留的旧代理插件（如 SwitchyOmega 冲突规则）。",
          "检查安全软件拦截：确认 Windows Defender 或第三方防火墙未阻止内核网络权限。",
          "测试节点延迟与流量余量：确认不是订阅到期或套餐流量耗尽。"
        ]
      }
    ],
    relatedGlossary: [
      { label: "TUN 模式与系统代理有什么区别？", file: "glossary/tun-vs-system-proxy/index.html" },
      { label: "DNS 泄露原理与分流规则基础", file: "glossary/dns-leak-and-routing/index.html" }
    ]
  },
  {
    slug: "clash-verge-rev-windows",
    category: "Windows 教程",
    title: "Clash Verge Rev Windows 安装与订阅导入详解 | jichangt.blog",
    h1: "Clash Verge Rev Windows 安装与订阅导入教程",
    desc: "手把手讲解 Windows 10/11 下载安装 Clash Verge Rev、导入机场订阅链接、切换 Rule 分流与测速选节点流程。",
    kw: "Clash Verge Rev教程,Windows导入订阅,Clash配置",
    summary: "Clash Verge Rev 是目前替代已停更原版 Clash for Windows 的主流开源桌面客户端。掌握「订阅导入 → 规则模式 → 延迟测速 → 系统代理」四步，5 分钟即可完成基础配置。",
    sections: [
      {
        h2: "一、核对版本并完成安装",
        p: "64 位 Windows 电脑下载 x64 安装包（.exe），安装时建议选择「仅当前用户」或默认路径；如后续需要使用 TUN 模式，建议右键以管理员身份运行一次并安装系统服务。"
      },
      {
        h2: "二、导入机场订阅与自动更新间隔",
        list: [
          "登录机场官网控制台，点击「复制 Clash 订阅链接」。",
          "打开 Clash Verge Rev 左侧「订阅（Profiles）」，粘贴 URL 后点击「导入」。",
          "右键订阅卡片进入设置，将更新周期设为 12–24 小时，确保节点 IP 变更时自动同步。"
        ]
      },
      {
        h2: "三、选择 Rule（规则）模式并开启系统代理",
        p: "在「代理（Proxies）」页保持「规则（Rule）」模式（切勿长期开 Global 全局模式，否则访问国内网站也会消耗套餐流量并变慢），点击闪电图标测速选定香港、日本或新加坡低延迟节点，最后在「设置」中打开「系统代理」开关。"
      }
    ],
    relatedGlossary: [
      { label: "节点倍率与实际流量消耗计算", file: "glossary/node-multiplier/index.html" },
      { label: "TUN 虚拟网卡与系统代理区别", file: "glossary/tun-vs-system-proxy/index.html" }
    ]
  },
  {
    slug: "v2rayn-windows-guide",
    category: "Windows 教程",
    title: "v2rayN Windows 客户端配置、内核切换与路由规则教程 | jichangt.blog",
    h1: "v2rayN Windows 客户端配置与路由教程",
    desc: "详解 Windows 轻量老牌工具 v2rayN 的下载版本区分（含内核 vs 不含内核）、订阅分组更新与绕过大陆路由配置。",
    kw: "v2rayN教程,Windows v2rayN设置,Xray sing-box内核",
    summary: "v2rayN 体积小巧、支持 Xray 与 sing-box 双核心，尤其擅长处理 VLESS + Reality、Trojan 与 Shadowsocks 订阅，是偏好极简界面 Windows 用户的常见选择。",
    sections: [
      {
        h2: "一、下载完整版压缩包",
        p: "在官方 Releases 页面注意选择带有 Core 的完整发行包（如 v2rayN-With-Core.zip），避免只下载主程序导致提示缺少 Xray/sing-box 内核文件；解压到非中文路径目录后运行 v2rayN.exe。"
      },
      {
        h2: "二、添加订阅与选择「绕过大陆」路由",
        p: "点击顶部「订阅分组 → 订阅分组设置 → 添加」，粘贴订阅 URL 后执行「更新全部订阅（不通过代理）」。在底栏将路由模式选为「绕过大陆（Bypass Mainland）」，系统代理设为「自动配置系统代理」。"
      },
      {
        h2: "三、多节点测速与快捷键切换",
        p: "按 Ctrl+A 全选节点后按 Ctrl+R 批量测试真连接延迟（Real Delay），避免只看虚假的 TCP Ping；确认返回绿色毫秒数后回车设为活动服务器即可生效。"
      }
    ],
    relatedGlossary: [
      { label: "DNS 泄露与分流规则配置基础", file: "glossary/dns-leak-and-routing/index.html" },
      { label: "BGP 中转与直连线路解析", file: "glossary/bgp-transit-vs-direct/index.html" }
    ]
  },
  {
    slug: "windows-tun-driver-fix",
    category: "Windows 教程",
    title: "Windows TUN 虚拟网卡开启失败与权限排查指南 | jichangt.blog",
    h1: "Windows TUN 虚拟网卡无法开启的排查方法",
    desc: "解决 Clash Verge Rev / v2rayN 在 Windows 10/11 开启 TUN 模式报错、服务安装失败或开启后断网的常见问题。",
    kw: "Windows TUN模式失败,Clash服务模式安装失败,虚拟网卡断网",
    summary: "TUN 模式依赖 Wintun 驱动和后台系统服务接管全机流量，常见报错多源自权限不足、杀毒软件拦截虚拟网卡创建或旧版残余网卡冲突。",
    sections: [
      {
        h2: "一、优先安装并启用 Service Mode（服务模式）",
        p: "在 Clash Verge Rev 的「设置 → 系统设置」中点击「服务模式」旁边的安装图标，必须用本地管理员账户批准 UAC 弹窗；服务状态显示为 Active 后，再打开 TUN 模式开关。"
      },
      {
        h2: "二、排查安全软件与旧网卡冲突",
        list: [
          "部分安全管家或企业终端安全软件会拦截 wintun.dll 加载，需将客户端目录加入白名单。",
          "打开 Windows「控制面板 → 网络连接」，若残留多张未使用的 TAP/WireGuard/Mihomo 虚拟网卡，先禁用多余网卡再重启客户端。"
        ]
      },
      {
        h2: "三、开启 TUN 后全部网页无法打开的处理",
        p: "通常是因为 TUN 接管了 DNS 但本地 DNS 配置环回冲突。确保 Clash 配置文件启用了 `dns.enable: true` 与 `enhanced-mode: fake-ip`，或临时切换回系统代理确认节点本身是否可用。"
      }
    ],
    relatedGlossary: [
      { label: "TUN 模式与系统代理有什么区别？", file: "glossary/tun-vs-system-proxy/index.html" },
      { label: "DNS 泄露原理与分流规则基础", file: "glossary/dns-leak-and-routing/index.html" }
    ]
  },
  {
    slug: "windows-uwp-loopback",
    category: "Windows 教程",
    title: "Windows UWP 应用与微软商店走代理设置教程 | jichangt.blog",
    h1: "Windows UWP 应用与微软商店网络回环解除教程",
    desc: "解决开启系统代理后 Microsoft Store、OneNote、Xbox 等 Windows UWP 应用仍无法联网的问题（Loopback 解除与 TUN 方案）。",
    kw: "Windows UWP代理,微软商店无法联网,EnableLoopback教程",
    summary: "出于安全沙箱隔离机制，Windows UWP 应用默认禁止访问本地回环地址（127.0.0.1），导致常规系统代理对其无效。",
    sections: [
      {
        h2: "一、方法 A：直接使用客户端内置 UWP 解除工具",
        p: "在 Clash Verge Rev 或 v2rayN 设置中点击「UWP 应用代理限制解除（Loopback）」，在列表勾选需要联网的 Microsoft Store 或特定 UWP 应用并保存设置即可。"
      },
      {
        h2: "二、方法 B：开启 TUN 虚拟网卡模式",
        p: "如果不想逐个勾选 UWP 应用，直接开启客户端的 TUN 模式是从网络层统一路由的最简方法，无需单独修改回环豁免列表。"
      }
    ],
    relatedGlossary: [
      { label: "TUN 虚拟网卡模式与系统代理对比", file: "glossary/tun-vs-system-proxy/index.html" },
      { label: "Windows 端配置与分流使用教程", file: "guides/windows/index.html" }
    ]
  },
  {
    slug: "windows-git-npm-proxy",
    category: "Windows 教程",
    title: "Windows 终端 Git、npm、pip 与 PowerShell 代理配置 | jichangt.blog",
    h1: "Windows 命令行 Git / npm / pip 代理设置教程",
    desc: "不开启全局 TUN 时，在 Windows CMD、PowerShell、Git 和 Node npm 中快速配置与取消本地 HTTP/SOCKS5 代理端口。",
    kw: "Windows Git代理,PowerShell代理,npm代理设置",
    summary: "开发过程中拉取 GitHub 仓库或安装 Python/Node 依赖时，命令行工具默认不会读取 Windows 系统代理，需要显式配置局部或环境变量。",
    sections: [
      {
        h2: "一、PowerShell 临时设置代理变量",
        p: "假设本地客户端监听端口为 7890（请核对客户端实际混合端口），可在当前 PowerShell 窗口执行：",
        code: "$env:HTTP_PROXY=\"http://127.0.0.1:7890\"\n$env:HTTPS_PROXY=\"http://127.0.0.1:7890\""
      },
      {
        h2: "二、Git 仅针对 GitHub 启用代理（推荐）",
        p: "若公司内网仓库不希望走代理，强烈建议只对 github.com 配置局部代理规则，避免内网代码拉取报错：",
        code: "git config --global http.https://github.com.proxy http://127.0.0.1:7890\n# 如需取消：\ngit config --global --unset http.https://github.com.proxy"
      }
    ],
    relatedGlossary: [
      { label: "TUN 模式与系统代理对比", file: "glossary/tun-vs-system-proxy/index.html" },
      { label: "macOS 客户端与终端代理教程", file: "guides/macos/index.html" }
    ]
  },

  // === Group 2: macOS (6) ===
  {
    slug: "macos",
    category: "macOS 教程",
    title: "macOS VPN 与桌面代理设置教程：TUN 模式与终端变量 | jichangt.blog",
    h1: "macOS 端客户端配置与终端代理教程",
    desc: "MacBook（Apple Silicon 与 Intel）配置代理客户端、增强模式以及 Terminal/zsh 命令行代理环境变量的完整步骤。",
    kw: "macOS梯子教程,Mac代理设置,终端代理配置",
    summary: "macOS 是开发与设计群体常用系统。除浏览器外，Homebrew、Git、Python pip 与 Node.js 经常需要配合 TUN 增强模式或 zsh 环境变量才能顺畅拉取海外包。",
    sections: [
      {
        h2: "一、选择 Apple Silicon 原生版本",
        p: "M1/M2/M3/M4 系列芯片 Mac 建议下载 arm64（Apple Silicon）原生构建版（如 Clash Verge Rev、Mihomo Party 或 sing-box），避免 Rosetta 转译带来的额外内存与电量消耗。"
      },
      {
        h2: "二、授权辅助工具并开启 TUN 增强模式",
        p: "首次启用 TUN 模式时，macOS 会弹出系统密码框请求安装网络扩展或 helper 权限，授权后命令行与桌面软件即可自动按规则分流。"
      },
      {
        h2: "三、zsh 终端快捷环境变量示例",
        code: "export https_proxy=http://127.0.0.1:7890\nexport http_proxy=http://127.0.0.1:7890\nexport all_proxy=socks5://127.0.0.1:7890"
      }
    ],
    relatedGlossary: [
      { label: "TUN 模式与系统代理有什么区别？", file: "glossary/tun-vs-system-proxy/index.html" },
      { label: "BGP 中转与直连线路解析", file: "glossary/bgp-transit-vs-direct/index.html" }
    ]
  },
  {
    slug: "clash-verge-macos-arm",
    category: "macOS 教程",
    title: "Apple Silicon Mac 安装 Clash Verge Rev 与权限修复 | jichangt.blog",
    h1: "Apple Silicon Mac 安装 Clash Verge Rev 指南",
    desc: "解决 MacBook（M1/M2/M3/M4）下载 dmg 提示“已损坏无法打开”的安全放行方法，以及状态栏图标与开机自启配置。",
    kw: "Mac Clash Verge已损坏,Apple Silicon代理软件,macOS代理教程",
    summary: "由于开源工具常未购买苹果年度公证签名，macOS Gatekeeper 可能拦截首次运行。按正规终端放行步骤即可安全启动并完成订阅配置。",
    sections: [
      {
        h2: "一、处理「应用已损坏，无法打开」提示",
        p: "确认安装包来自官方 GitHub Releases 且校验无误并拖入「应用程序」目录后，若提示已损坏，可在终端执行移除隔离属性命令：",
        code: "sudo xattr -rd com.apple.quarantine \"/Applications/Clash Verge.app\""
      },
      {
        h2: "二、配置状态栏延迟显示与出站规则",
        p: "导入机场订阅后，进入设置开启「开机自启」与「静默启动」，在「代理」面板将出站模式锁定为 Rule，定期执行测速并淘汰不可用节点。"
      }
    ],
    relatedGlossary: [
      { label: "macOS 客户端与终端代理设置", file: "guides/macos/index.html" },
      { label: "DNS 泄露与分流规则基础", file: "glossary/dns-leak-and-routing/index.html" }
    ]
  },
  {
    slug: "macos-homebrew-curl-proxy",
    category: "macOS 教程",
    title: "macOS 下 Homebrew、curl 与 Docker 拉取镜像代理设置 | jichangt.blog",
    h1: "macOS Homebrew、curl 与 Docker 代理配置教程",
    desc: "讲解在 macOS Terminal 中为 brew install、curl 请求及 Docker Desktop 配置 HTTP/SOCKS5 代理端口的具体方式。",
    kw: "Mac brew代理,Docker Desktop代理,macOS curl代理",
    summary: "如果不想全局启用 TUN 网卡，仅在 ~/.zshrc 中配置可开关的代理别名函数（proxy / unproxy），就能精准控制 Homebrew 与终端拉取行为。",
    sections: [
      {
        h2: "一、在 ~/.zshrc 添加一键开关函数",
        code: "proxy() {\n  export http_proxy=http://127.0.0.1:7890\n  export https_proxy=http://127.0.0.1:7890\n  export all_proxy=socks5://127.0.0.1:7890\n}\nunproxy() {\n  unset http_proxy https_proxy all_proxy\n}"
      },
      {
        h2: "二、Docker Desktop 图形界面代理配置",
        p: "Docker 容器拉取镜像由后台虚拟机执行，不读取终端环境变量。需打开 Docker Desktop → Settings → Resources → Proxies，在 Manual proxy configuration 中填入宿主机代理地址 `http://host.docker.internal:7890`（或开启宿主机 TUN 模式）。"
      }
    ],
    relatedGlossary: [
      { label: "TUN 模式与系统代理对比", file: "glossary/tun-vs-system-proxy/index.html" },
      { label: "Windows Git/npm/PowerShell 代理", file: "guides/windows-git-npm-proxy/index.html" }
    ]
  },
  {
    slug: "macos-enhanced-mode-dns",
    category: "macOS 教程",
    title: "macOS 增强模式 DNS 接管与局域网共享设置 | jichangt.blog",
    h1: "macOS 增强模式 DNS 接管与局域网共享教程",
    desc: "如何用一台 Mac 电脑开启 Allow LAN 局域网共享，让同 Wi-Fi 下的测试机、Apple TV 或游戏主机共享稳定代理。",
    kw: "Mac局域网共享代理,Allow LAN设置,macOS增强模式",
    summary: "通过开启客户端的 Allow LAN（允许局域网连接），可以在不安装路由器插件的情况下，将 Mac 临时变成局域网代理网关供周边设备使用。",
    sections: [
      {
        h2: "一、开启「允许局域网连接」与确认内网 IP",
        p: "在客户端设置中启用「允许局域网（Allow LAN）」，记下当前 Mac 在路由器分配的局域网 IP（例如 192.168.1.50）与代理端口（7890）。"
      },
      {
        h2: "二、在目标设备上填写手动 HTTP 代理",
        p: "在同 Wi-Fi 下的手机、平板或电视网络设置中，将 HTTP 代理切换为「手动」，服务器填 `192.168.1.50`，端口填 `7890` 即可共用分流通道（注意 Mac 休眠后会中断共享）。"
      }
    ],
    relatedGlossary: [
      { label: "iPadOS 与 Apple TV 局域网代理", file: "guides/ipados-apple-tv-lan-proxy/index.html" },
      { label: "DNS 泄露与分流规则基础", file: "glossary/dns-leak-and-routing/index.html" }
    ]
  },
  {
    slug: "macos-safari-system-proxy",
    category: "macOS 教程",
    title: "macOS 退出客户端后 Safari/Chrome 无法上网恢复方法 | jichangt.blog",
    h1: "macOS 异常退出代理后浏览器断网修复指南",
    desc: "解决在 macOS 未正常关闭代理软件就强制退出或重启电脑，导致系统代理残留、所有网页打不开的修复步骤。",
    kw: "Mac关闭代理断网,macOS系统代理残留,Safari无法上网",
    summary: "强制杀掉桌面代理进程时，macOS 系统网络偏好设置中的 HTTP/HTTPS 代理开关可能未自动恢复，导致浏览器继续把流量发往已关闭的本地端口。",
    sections: [
      {
        h2: "一、图形界面手动关闭系统代理",
        p: "打开「系统设置 → 网络 → 当前连接的 Wi-Fi → 详细信息 → 代理」，将里面的「网页代理（HTTP）」「安全网页代理（HTTPS）」「SOCKS 代理」开关全部关闭并点击好。"
      },
      {
        h2: "二、一条命令快速清理 Wi-Fi 代理状态",
        code: "networksetup -setwebproxystate Wi-Fi off\nnetworksetup -setsecurewebproxystate Wi-Fi off\nnetworksetup -setsocksfirewallproxystate Wi-Fi off"
      }
    ],
    relatedGlossary: [
      { label: "TUN 虚拟网卡与系统代理区别", file: "glossary/tun-vs-system-proxy/index.html" },
      { label: "macOS 客户端配置教程", file: "guides/macos/index.html" }
    ]
  },
  {
    slug: "macos-ssh-over-proxy",
    category: "macOS 教程",
    title: "macOS 终端通过本地代理端口建立 SSH 远程连接教程 | jichangt.blog",
    h1: "macOS 终端 SSH 走本地 SOCKS5/HTTP 代理教程",
    desc: "通过 ~/.ssh/config 的 ProxyCommand（nc 命令）让指定海外服务器的 SSH 连接走本地代理端口，改善直连卡顿与断连。",
    kw: "Mac SSH代理,ProxyCommand SOCKS5,SSH卡顿优化",
    summary: "在跨国连接海外 VPS 或代码仓库 SSH 端口（如 github.com 443/22）经常丢包卡顿时，可以通过 ~/.ssh/config 让特定域名或 IP 走本地代理通道。",
    sections: [
      {
        h2: "一、在 ~/.ssh/config 配置 ProxyCommand",
        p: "使用 macOS 自带 `nc` 工具配合本地 SOCKS5 端口（常见为 7890 或 10808）：",
        code: "Host github.com\n  Hostname ssh.github.com\n  Port 443\n  ProxyCommand nc -X 5 -x 127.0.0.1:7890 %h %p"
      },
      {
        h2: "二、排查连接超时注意事项",
        p: "确认所选机场节点本身允许目标端口（部分机场为防滥用会封禁 22 端口，此时建议将 GitHub SSH 改为上述 443 端口方案，或改走 HTTPS + Git 代理）。"
      }
    ],
    relatedGlossary: [
      { label: "BGP 中转与直连线路解析", file: "glossary/bgp-transit-vs-direct/index.html" },
      { label: "macOS Homebrew 与 curl 代理", file: "guides/macos-homebrew-curl-proxy/index.html" }
    ]
  },

  // === Group 3: iOS / iPadOS (6) ===
  {
    slug: "ios",
    category: "iOS 教程",
    title: "iOS / iPhone VPN 与客户端下载教程：外区 Apple ID 与配置 | jichangt.blog",
    h1: "iOS 端获取应用与配置指南",
    desc: "iPhone 与 iPad 使用 Shadowrocket/Stash/Quantumult X 的安全指引：外区 Apple ID 登录位置红线、订阅导入与分流模式。",
    kw: "iOS梯子教程,iPhone VPN教程,外区Apple ID注意事项",
    summary: "iOS 使用机场节点的核心难点不在技术配置，而在「外区 Apple ID 账号安全」。牢记只在 App Store 内登录外区账号，绝对不要在手机设置顶部 iCloud 登录他人共享号。",
    sections: [
      {
        h2: "一、外区 Apple ID 安全红线",
        p: "若借用或购买第三方外区账号，必须先打开「App Store → 右上角头像 → 滑到最底部退出登录」，再输入外区账号下载软件；下载完毕立即切回自己的国区账号。切勿在系统「设置」顶部的 Apple ID（iCloud）登录他人账号，以免被远程锁机。"
      },
      {
        h2: "二、常用 iOS 规则客户端与基础设置",
        p: "最常见的通用规则客户端为 Shadowrocket（小火箭）、Stash 与 Quantumult X（均为外区付费买断应用）。下载后回机场官网点击「一键导入 Shadowrocket」，保持「全局路由 = 配置（Config）」即可实现国内外分流。"
      }
    ],
    relatedGlossary: [
      { label: "TUN 虚拟网卡与系统代理对比", file: "glossary/tun-vs-system-proxy/index.html" },
      { label: "DNS 泄露原理与分流规则基础", file: "glossary/dns-leak-and-routing/index.html" }
    ]
  },
  {
    slug: "shadowrocket-ios-setup",
    category: "iOS 教程",
    title: "Shadowrocket（小火箭）订阅导入、测速与节点切换教程 | jichangt.blog",
    h1: "Shadowrocket（小火箭）新手配置与测速教程",
    desc: "图文思路详解 iPhone 端 Shadowrocket 如何导入机场订阅、开启连通性测试、切换「配置」分流及设置自动更新订阅。",
    kw: "Shadowrocket教程,小火箭怎么用,iPhone导入订阅",
    summary: "Shadowrocket 是 iOS 上兼容 Shadowsocks、Trojan、VLESS 与 Hysteria2 最广泛的轻量工具，掌握正确导入与连通性测速能省去 80% 的连接故障。",
    sections: [
      {
        h2: "一、通过 URL 订阅导入节点",
        p: "打开 Shadowrocket 首页右上角「+」，类型选择「Subscribe（订阅）」，将机场控制台复制的通用订阅地址粘贴到 URL 栏，备注品牌名称后点击「完成」，节点列表会自动拉取。"
      },
      {
        h2: "二、开启订阅自动更新与连通性测试",
        list: [
          "进入底部「设置 → 订阅」，打开「打开时更新」与「后台自动更新」，及时同步最新节点地址。",
          "在首页点击「连通性测试」，挑选香港、日本或新加坡绿字低延迟节点（注意：超时节点可能已被当地运营商阻断或正在维护）。"
        ]
      },
      {
        h2: "三、全局路由务必选「配置（Config）」",
        p: "在首页「全局路由」选项中选择「配置」，不要长期选「代理」，确保微信、支付宝、高德地图等国内流量直连不走节点。"
      }
    ],
    relatedGlossary: [
      { label: "节点倍率与实际流量消耗计算", file: "glossary/node-multiplier/index.html" },
      { label: "Shadowrocket 规则分流去重设置", file: "guides/shadowrocket-rule-routing/index.html" }
    ]
  },
  {
    slug: "shadowrocket-rule-routing",
    category: "iOS 教程",
    title: "Shadowrocket 规则分流（Rule/Proxy/Direct）与去重配置 | jichangt.blog",
    h1: "Shadowrocket 规则分流与默认配置优化教程",
    desc: "解析 Shadowrocket「配置」与「代理」路由模式区别，讲解如何为特定 AI 域名或流媒体域名单独指定节点策略。",
    kw: "Shadowrocket分流规则,小火箭规则配置,iOS分流",
    summary: "默认配置已经能区分国内外常见域名，但如果你需要让 OpenAI/Claude 固定走美国或日本节点、同时香港节点看日常网页，理解规则优先级非常关键。",
    sections: [
      {
        h2: "一、理解四种全局路由模式",
        list: [
          "配置（Config）：按本地规则表分流——国内直连、境外常用域名走代理（日常必选）。",
          "代理（Proxy）：所有流量强制走节点（仅临时排查规则故障时使用）。",
          "直连（Direct）：全部走本地网络，相当于暂停代理。",
          "场景（Scene）：按不同 Wi-Fi 或蜂窝网络自动切换规则集。"
        ]
      },
      {
        h2: "二、为 AI 或流媒体绑定固定地区",
        p: "若机场订阅本身支持多策略组，建议在顶部选择分流配置后，将 AI 分组固定指向美国/日本节点，避免因「自动测速跳线」导致 AI 账号频繁触发验证。"
      }
    ],
    relatedGlossary: [
      { label: "DNS 泄露与分流规则基础", file: "glossary/dns-leak-and-routing/index.html" },
      { label: "iOS 按需连接设置教程", file: "guides/ios-connect-on-demand/index.html" }
    ]
  },
  {
    slug: "ios-apple-id-safety",
    category: "iOS 教程",
    title: "外区 Apple ID 注册、双重认证与防锁机安全红线教程 | jichangt.blog",
    h1: "外区 Apple ID 注册与防锁机安全指南",
    desc: "详细说明自建美区/日区 Apple ID 的可行流程，以及使用第三方账号时防范“丢失模式勒索锁机”的核心安全边界。",
    kw: "外区Apple ID安全,美区Apple ID教程,iPhone防锁机",
    summary: "相比每年都有大量受害者因为把共享外区账号登进系统 iCloud 而被远程锁定设备，自己注册个人独立外区 Apple ID 并绑定自有手机号双重认证是最稳妥的长久方案。",
    sections: [
      {
        h2: "一、自建个人美区 Apple ID 关键要点",
        p: "准备一个从未注册过 Apple ID 的干净邮箱（如 Gmail 或 Outlook）与当前可用的中国大陆手机号（可正常接收双重认证短信），在苹果官网选择地区为「美国」，付款方式在 App Store 首次下载免费应用时可选择「无（None）」。"
      },
      {
        h2: "二、需要购买 Shadowrocket 怎么办？",
        p: "切勿将国内银行卡绑定到不匹配地区的账户。正规渠道可通过官方线上礼品卡（Apple Gift Card，美元面值）充值到自己的美区 Apple ID 余额内再行购买应用。"
      }
    ],
    relatedGlossary: [
      { label: "iOS 端获取应用与配置指南", file: "guides/ios/index.html" },
      { label: "Shadowrocket 新手配置教程", file: "guides/shadowrocket-ios-setup/index.html" }
    ]
  },
  {
    slug: "ios-connect-on-demand",
    category: "iOS 教程",
    title: "iOS 按需连接（Connect On Demand）与切换网络自动重连 | jichangt.blog",
    h1: "iOS 按需连接与 Wi-Fi/5G 无缝重连设置",
    desc: "开启 iOS 客户端按需连接规则，解决锁屏休眠断开、出门从 Wi-Fi 切换 5G 蜂窝网络后需手动重连的痛点。",
    kw: "iOS按需连接,小火箭自动重连,Connect On Demand",
    summary: "iOS 系统为省电会在锁屏后暂停部分后台进程，合理启用 VPN 按需连接（On Demand）与切换忽略设置能大幅改善移动体验。",
    sections: [
      {
        h2: "一、启用「按需连接（On Demand）」",
        p: "在 Shadowrocket 的「设置 → 按需连接」中打开总开关，系统级 NEVPNManager 会在有网络请求触发或 Wi-Fi/蜂窝状态变化时由系统自动拉起通道，无需频繁解锁手动点开关。"
      },
      {
        h2: "二、配合「Wi-Fi 切换不断开」减少卡死",
        p: "在部分老旧手机或弱网电梯场景切换网络后如果连接假死，可快捷开启再关闭 2 秒飞行模式刷新系统网络接口。"
      }
    ],
    relatedGlossary: [
      { label: "Android 后台保活与防断连教程", file: "guides/android-battery-keepalive/index.html" },
      { label: "Shadowrocket 分流规则教程", file: "guides/shadowrocket-rule-routing/index.html" }
    ]
  },
  {
    slug: "ipados-apple-tv-lan-proxy",
    category: "iOS 教程",
    title: "iPadOS 与 Apple TV 通过局域网共享代理配置思路 | jichangt.blog",
    h1: "iPadOS 与 Apple TV 局域网代理配置方案",
    desc: "对比 Apple TV（tvOS 17+ 原生客户端 vs 局域网网关代理）和 iPadOS 两种连接方式的优缺点与操作要点。",
    kw: "Apple TV代理设置,tvOS小火箭,iPad代理教程",
    summary: "升级至 tvOS 17 后的 Apple TV 已原生支持 VPNKit 框架，既可直接安装客户端，也可通过电脑或软路由局域网共享实现大屏 4K 观影。",
    sections: [
      {
        h2: "一、方式 1：tvOS 原生客户端直连（最省心）",
        p: "如果手头有对应外区已购工具（如 Shadowrocket/Stash 的 tvOS 适配版或 Surge Apple TV 版），可直接使用 iPhone 局域网扫码同步订阅节点，不依赖电脑开机。"
      },
      {
        h2: "二、方式 2：电脑局域网网关（零额外软件成本）",
        p: "将 Apple TV 的「网关（Router）」与「DNS」手动指向局域网内已开启 TUN/旁路由的 Mac 或 OpenWrt 软路由 IP，同时注意大屏 4K 视频每小时约消耗 7–10GB 流量，建议搭配 300GB–500GB 高配套餐（如飞猫云畅享月付或微风进阶版）。"
      }
    ],
    relatedGlossary: [
      { label: "macOS 局域网共享代理教程", file: "guides/macos-enhanced-mode-dns/index.html" },
      { label: "OpenWrt 软路由分流基础", file: "guides/openwrt-passwall-basics/index.html" }
    ]
  },

  // === Group 4: Android (6) ===
  {
    slug: "android",
    category: "Android 教程",
    title: "Android VPN 与手机客户端配置教程：后台保活与规则分流 | jichangt.blog",
    h1: "Android 端安装配置与保活教程",
    desc: "安卓手机安装与配置代理客户端指南：官方 APK 安全校验、电池优化白名单、分应用代理（Per-App VPN）与常见问题排查。",
    kw: "Android梯子教程,安卓代理软件,安卓分应用代理",
    summary: "Android 系统通过 VpnService 接口实现安全隧道，最大优势是原生支持「分应用代理」与免费开源生态，但需要手动处理国产定制系统的后台杀进程机制。",
    sections: [
      {
        h2: "一、客户端选型：Clash Meta / v2rayNG / sing-box",
        p: "建议从 GitHub Releases 官方仓库下载 Clash Meta for Android（CMFA）或 v2rayNG。切勿通过来路不明的搜索引擎广告页或第三方破解论坛下载 APK。"
      },
      {
        h2: "二、必做两步：分应用代理与后台锁定",
        list: [
          "开启分应用代理（绕过国内银行、支付宝、微信、高德地图），既节省流量又防止国内 App 弹窗风控。",
          "在手机电池管理中将客户端设为「无限制/允许后台高耗电」，并在多任务界面下拉锁定该应用卡片。"
        ]
      }
    ],
    relatedGlossary: [
      { label: "节点倍率与实际流量消耗计算", file: "glossary/node-multiplier/index.html" },
      { label: "安卓 APK 签名校验方法", file: "guides/android-apk-sha256-verify/index.html" }
    ]
  },
  {
    slug: "clash-meta-android-guide",
    category: "Android 教程",
    title: "Clash Meta for Android 订阅配置与延迟测速教程 | jichangt.blog",
    h1: "Clash Meta for Android（CMFA）完整配置教程",
    desc: "安卓端安装 Clash Meta for Android，导入 VLESS/Trojan/Hysteria2 机场订阅、设置自动更新与手动测速选节点流程。",
    kw: "Clash Meta Android教程,CMFA怎么用,安卓Clash配置",
    summary: "随着 Clash for Android 原项目归档，兼容 Mihomo 内核的 Clash Meta for Android 成为安卓端全面支持 VLESS Reality 与 Hysteria2 节点的主力开源客户端。",
    sections: [
      {
        h2: "一、导入订阅配置文件",
        p: "打开 CMFA 点击「配置 → 右上角 + → 从 URL 导入」，输入机场提供的 Clash 订阅地址并设定「自动更新间隔（如 720 分钟）」，点击右上角保存后勾选激活该配置。"
      },
      {
        h2: "二、启动代理并完成延迟测速",
        p: "返回首页点击顶部「已停止 → 点此启动」，首次启动需允许系统创建 VPN 连接提示。进入「代理」页面保持「规则模式」，点击右下角闪电图标测速并选择最优节点。"
      }
    ],
    relatedGlossary: [
      { label: "安卓分应用代理白名单设置", file: "guides/android-per-app-proxy/index.html" },
      { label: "安卓后台保活与防断连教程", file: "guides/android-battery-keepalive/index.html" }
    ]
  },
  {
    slug: "v2rayng-android-setup",
    category: "Android 教程",
    title: "v2rayNG 安卓端安装、分应用代理与自定义路由教程 | jichangt.blog",
    h1: "v2rayNG 安卓客户端安装与分流设置教程",
    desc: "轻量级安卓代理工具 v2rayNG 的架构包选择（arm64-v8a）、订阅更新、绕过局域网与大陆地址路由配置步骤。",
    kw: "v2rayNG教程,v2rayNG安卓配置,v2rayNG分流",
    summary: "v2rayNG 界面简洁、内存占用极低，适合老旧安卓机型或仅需快速导入 V2Ray/VLESS/Trojan/SS 订阅的轻度用户。",
    sections: [
      {
        h2: "一、选对安装包架构",
        p: "现代安卓手机几乎全部为 arm64-v8a 架构，下载 `v2rayNG_*_arm64-v8a.apk` 体积比 universal 通用包更小；不确定机型也可选择 universal 版本。"
      },
      {
        h2: "二、配置「绕过局域网及中国大陆地址」",
        p: "进入左上角菜单「设置 → 预定义规则」，务必选择「绕过局域网及中国大陆地址」；随后在「订阅分组设置」添加 URL 并点击右上角「更新订阅」，批量「真连接测试」后选中绿色低延迟节点并点击右下角 V 图标启动。"
      }
    ],
    relatedGlossary: [
      { label: "安卓端安装配置与保活教程", file: "guides/android/index.html" },
      { label: "DNS 泄露与分流规则基础", file: "glossary/dns-leak-and-routing/index.html" }
    ]
  },
  {
    slug: "android-per-app-proxy",
    category: "Android 教程",
    title: "安卓分应用代理（Per-App VPN）白名单与绕过设置 | jichangt.blog",
    h1: "Android 分应用代理（Per-App VPN）设置指南",
    desc: "讲解 Clash Meta 与 v2rayNG 的分应用代理黑白名单模式，避免国内银行、外卖、打车软件走境外节点引发风控。",
    kw: "安卓分应用代理,Per-App VPN,绕过国内应用",
    summary: "即使配置了域名分流规则，部分国内 App 的原生推送或 IP 直连检测仍可能被代理影响。使用安卓独有的分应用代理，能从系统应用层彻底隔离国内外流量。",
    sections: [
      {
        h2: "一、白名单模式（仅代理指定应用）vs 黑名单模式（绕过指定应用）",
        p: "如果你日常只有 Chrome、YouTube、ChatGPT、Telegram、X 等十几个固定海外 App 需要走节点，**强烈建议使用「白名单模式（仅允许已选应用走代理）」**——未勾选的几百个国产应用全部直连，最省电且零干扰。"
      },
      {
        h2: "二、在 CMFA 与 v2rayNG 中的开启入口",
        p: "Clash Meta for Android 在「设置 → 网络 → 访问控制模式」选择「仅允许已选择的应用」；v2rayNG 在「设置 → 分应用代理」打开开关并勾选「绕过模式」或目标海外应用即可（修改后需重连一次开关生效）。"
      }
    ],
    relatedGlossary: [
      { label: "安卓后台保活与防断连教程", file: "guides/android-battery-keepalive/index.html" },
      { label: "node-multiplier 节点倍率规则", file: "glossary/node-multiplier/index.html" }
    ]
  },
  {
    slug: "android-battery-keepalive",
    category: "Android 教程",
    title: "华为/小米/OPPO/vivo 安卓后台保活与防断连教程 | jichangt.blog",
    h1: "国产安卓 ROM（小米/华为/OPPO/vivo）后台保活指南",
    desc: "解决安卓手机锁屏几分钟后代理客户端被系统杀进程、通知栏钥匙图标消失导致断网的系统级电源设置方法。",
    kw: "安卓代理后台断连,小米华为VPN保活,电池优化白名单",
    summary: "国内定制系统为了延长续航，会激进冻结后台驻留服务。把代理客户端加入三个核心系统白名单即可大幅降低断连率。",
    sections: [
      {
        h2: "一、完成三项基础保活设置",
        list: [
          "关闭电池优化：系统设置 → 应用管理 → 找到客户端 → 省电策略设为「无限制」或关闭「自动管理/智能省电」。",
          "允许后台自启动：在安全中心或应用权限中开启「允许自启动」与「允许关联启动」。",
          "多任务界面加锁：从屏幕底部上滑呼出最近任务卡片，长按或下拉客户端卡片出现小锁图标。"
        ]
      },
      {
        h2: "二、关闭系统「休眠时断开网络」",
        p: "若在部分机型设置中存在「锁屏后清理内存」或「休眠断开 WLAN」选项，建议设为从不清理或始终保持 WLAN 连接。"
      }
    ],
    relatedGlossary: [
      { label: "iOS 按需连接与自动重连教程", file: "guides/ios-connect-on-demand/index.html" },
      { label: "Android 端安装配置总览", file: "guides/android/index.html" }
    ]
  },
  {
    slug: "android-apk-sha256-verify",
    category: "Android 教程",
    title: "安卓客户端 APK 下载安全与 GitHub Releases 校验方法 | jichangt.blog",
    h1: "安卓代理客户端 APK 下载安全与 SHA-256 校验教程",
    desc: "如何辨别假冒 Clash/v2rayNG 钓鱼下载站，并通过校验 GitHub 官方发布的 SHA-256 哈希值确认安装包未被篡改。",
    kw: "APK安全校验,假Clash钓鱼网站,SHA256校验",
    summary: "搜索引擎排名前列的所谓“官网中文下载站”中混杂着大量植入木马的二次打包客户端。学会从 GitHub Releases 获取并核对哈希值是保护数字资产的基本功。",
    sections: [
      {
        h2: "一、只信任开源项目的 GitHub Releases",
        p: "不要随便点击后缀为 `-cn.com`、`.vip` 或百度广告推流里的“客户端官方下载”。先核实开源项目的原始 GitHub 仓库地址，进入 `Releases` 栏目下载最新正式版资产。"
      },
      {
        h2: "二、核对 SHA-256 校验值",
        p: "很多仓库会在 Release 说明附上 `sha256` 校验码；在电脑或手机终端计算下载文件的哈希值（如 Windows `certutil -hashfile app.apk SHA256`、macOS `shasum -a 256 app.apk`），确认一字不差后再安装。"
      }
    ],
    relatedGlossary: [
      { label: "识别高风险机场的 8 个检查点", file: "blog/how-to-avoid-runaway-airports/index.html" },
      { label: "Android 端安装配置教程", file: "guides/android/index.html" }
    ]
  },

  // === Group 5: Routers, Protocols & Advanced Troubleshooting (6) ===
  {
    slug: "openwrt-passwall-basics",
    category: "进阶与排错",
    title: "OpenWrt 软路由加载订阅与局域网分流基础思路 | jichangt.blog",
    h1: "OpenWrt 软路由代理订阅与设备并发注意事项",
    desc: "讲解家用 OpenWrt 软路由配置旁路由分流的基本原则、CPU 加密性能选型（SS vs VLESS）以及对机场设备限制的影响。",
    kw: "OpenWrt代理教程,软路由机场,旁路由分流",
    summary: "在软路由上统一配置代理可以让客厅电视、游戏机与多台手机免装客户端直接分流，但对路由器 CPU 算力、内存与机场设备并发计数规则有特定要求。",
    sections: [
      {
        h2: "一、旁路由模式比直接替换主路由更稳妥",
        p: "建议新手把 OpenWrt 作为「旁路由」接入现有光猫/主路由局域网（关闭旁路由 DHCP，仅把需要分流的电视或电脑网关手动指向旁路由），这样即使折腾出错也不会导致全家断网。"
      },
      {
        h2: "二、协议性能与设备并发注意",
        p: "低功耗入门路由芯片在开启高强度 TLS 协议时跑满百兆已有压力，而采用 Shadowsocks AEAD（如跨界、无忧）通常更省 CPU。此外购买前需确认机场服务商对路由器出口 IP 的并发判定规则。"
      }
    ],
    relatedGlossary: [
      { label: "跨界 Shadowsocks 全专线分析", file: "review/kuajiecloud/index.html" },
      { label: "iPadOS 与 Apple TV 局域网代理", file: "guides/ipados-apple-tv-lan-proxy/index.html" }
    ]
  },
  {
    slug: "sing-box-client-overview",
    category: "进阶与排错",
    title: "sing-box 通用内核优势与多平台配置导入说明 | jichangt.blog",
    h1: "sing-box 通用代理平台特点与入门配置思路",
    desc: "了解新一代全能开源网络内核 sing-box 为何逐渐成为多协议标配，以及 iOS/Android/macOS 官方客户端导入要点。",
    kw: "sing-box教程,sing-box客户端,通用代理内核",
    summary: "sing-box 原生支持 VLESS、Trojan、Shadowsocks、Hysteria2 与 WireGuard 等主流协议，并提供官方跨平台 App（SFI / SFA / SFM），非常适合在全设备统一一套现代内核。",
    sections: [
      {
        h2: "一、为什么越来越多机场提供 sing-box 订阅？",
        p: "sing-box 具备轻量内存占用与灵活的 JSON 规则集（SRS 二进制规则），能更快加载庞大的国内外域名库，在移动端续航与多协议混合环境表现出色。"
      },
      {
        h2: "二、官方客户端获取与导入",
        p: "苹果端（iOS/macOS）可在外区 App Store 免费下载官方 `sing-box` 应用，安卓端可在 GitHub Releases 下载 SFA，直接导入机场后台提供的「sing-box 专属订阅链接」即可启用。"
      }
    ],
    relatedGlossary: [
      { label: "SS/Trojan/VLESS/WireGuard 全解析", file: "blog/airport-node-protocols-compared/index.html" },
      { label: "DNS 泄露与分流规则基础", file: "glossary/dns-leak-and-routing/index.html" }
    ]
  },
  {
    slug: "subconverter-subscription-guide",
    category: "进阶与排错",
    title: "机场订阅链接转换（V2Ray/SS 转 Clash）安全使用指南 | jichangt.blog",
    h1: "机场订阅转换与隐私安全注意事项",
    desc: "当机场未直接提供目标客户端格式时，如何理解订阅转换原理，以及为什么不建议把私人订阅随意粘贴到不明公共转换网站。",
    kw: "机场订阅转换,subconverter安全,V2Ray转Clash",
    summary: "部分老牌服务只输出 Base64 通用链接而用户希望导入 Clash 规则分组时，往往会用到订阅转换；但将带有账号 Token 的完整订阅交给陌生第三方公共后端存在订阅泄露风险。",
    sections: [
      {
        h2: "一、优先使用机场官网自带的「一键适配订阅」",
        p: "当前多数品牌（包括微风网络、飞猫云、隐形人、全球云等）控制台均直接提供 Clash、Shadowrocket 与通用多种格式链接，无需经第三方转换。"
      },
      {
        h2: "二、确需转换时的安全原则",
        p: "绝对不要在百度搜出的陌生在线转换网页粘贴你的主力付费订阅链接——对方服务器日志会直接记录你的订阅 URL 从而盗刷流量。正确做法是使用客户端内置本地解析（如 Clash Verge Rev / Shadowrocket 原生兼容多格式）或在本地自建开源 `subconverter` 容器。"
      }
    ],
    relatedGlossary: [
      { label: "识别高风险机场的 8 个检查点", file: "blog/how-to-avoid-runaway-airports/index.html" },
      { label: "Clash Verge Rev 安装与订阅导入", file: "guides/clash-verge-rev-windows/index.html" }
    ]
  },
  {
    slug: "rule-group-auto-select",
    category: "进阶与排错",
    title: "Clash 策略组（url-test / fallback / select）合理搭配教程 | jichangt.blog",
    h1: "Clash 策略组：自动测速、故障转移与手动选择对比",
    desc: "看懂 Clash 面板里的 url-test（自动测速）、fallback（故障转移）与 select（手动切换）策略组区别，避免 AI 账号跳区风控。",
    kw: "Clash策略组,url-test和fallback区别,自动选节点",
    summary: "很多人开启「自动选择（url-test）」后发现每隔 5 分钟 IP 就从香港跳到新加坡再跳到日本，导致正在登录的 ChatGPT 或电商后台频繁验证，合理搭配策略组就能解决。",
    sections: [
      {
        h2: "一、三大基础策略组适用场景",
        list: [
          "select（手动选择）：日常主力首选！自己测速选定某个低延迟稳定节点后锁定不动，最适合登录重要账号与 AI 服务。",
          "url-test（自动测速）：每间隔固定时间自动选延迟最低节点，适合只看网页/视频且不在意出口 IP 变动的人。",
          "fallback（故障转移）：按顺序优先用第 1 个节点，只有它彻底不可达时才切到第 2 个，兼顾 IP 稳定与防断线容灾。"
        ]
      }
    ],
    relatedGlossary: [
      { label: "AI 工具对 IP 纯净度与一致性要求", file: "recommend/ai/index.html" },
      { label: "DNS 泄露与分流规则基础", file: "glossary/dns-leak-and-routing/index.html" }
    ]
  },
  {
    slug: "fix-clock-skew-tls-error",
    category: "进阶与排错",
    title: "TLS/Trojan/VLESS 因设备系统时间偏差导致无法联网的修复法 | jichangt.blog",
    h1: "系统时间误差导致 VLESS / Trojan 无法连接的修复教程",
    desc: "为什么双系统电脑（Windows+Linux）或久未联网设备时间慢了几分钟后所有节点全部超时？三步校准 UTC 时钟。",
    kw: "系统时间不同步无法翻墙,VLESS时间误差,Trojan连不上",
    summary: "现代加密协议（VLESS、Trojan、VMess）在握手认证阶段高度依赖客户端与服务器之间的标准时间戳一致性，偏差超过 60–90 秒即会直接握手失败。",
    sections: [
      {
        h2: "一、快速排查症状",
        p: "如果你在客户端测速发现几乎全部节点同时显示 `Timeout` 或 `EOF`，且确定账号未过期、同学在同一 Wi-Fi 下却能正常连接，第一时间检查电脑右下角或手机状态栏的系统时钟与日期。"
      },
      {
        h2: "二、Windows / macOS 一键校准",
        p: "Windows 打开「设置 → 时间和语言 → 日期和时间 → 立即同步」；macOS 打开「系统设置 → 通用 → 日期与时间 → 自动设置日期与时间」。双系统（Windows + Ubuntu）用户建议在 Windows 注册表开启 `RealTimeIsUniversal` 避免每次切换系统差 8 小时。"
      }
    ],
    relatedGlossary: [
      { label: "Windows 端配置与排错教程", file: "guides/windows/index.html" },
      { label: "SS/Trojan/VLESS 协议解析", file: "blog/airport-node-protocols-compared/index.html" }
    ]
  },
  {
    slug: "dns-leak-self-check",
    category: "进阶与排错",
    title: "如何自查是否存在 DNS 泄露与 WebRTC 真实 IP 暴露 | jichangt.blog",
    h1: "DNS 泄露与 WebRTC 真实 IP 自查修复教程",
    desc: "手把手教你排查“已经连上代理但目标网站仍提示地区不符或暴露本地运营商 DNS”的检查步骤与浏览器修复设置。",
    kw: "DNS泄露检测,WebRTC关闭,真实IP暴露排查",
    summary: "连接代理节点后，若浏览器绕过隧道直接发起 UDP 53 端口查询或启用了默认 WebRTC P2P 探测，仍可能暴露真实位置与运营商信息。",
    sections: [
      {
        h2: "一、自查重点三项",
        list: [
          "核对客户端 DNS 模式：确保 Clash/Sing-box 配置中启用了 Fake-IP 或针对境外域名强制走远程 DoH（如 1.1.1.1 / 8.8.8.8）经过代理隧道解析。",
          "检查浏览器内置「安全 DNS（DoH）」：如果 Chrome/Edge 自带的安全 DNS 指向国内运营商 DNS，且未走代理，可能引发分流混乱。",
          "关闭或限制浏览器 WebRTC 暴露：可在隐私向浏览器（如 Firefox `media.peerconnection.enabled`）或合规扩展中禁用非代理 UDP 候选。"
        ]
      }
    ],
    relatedGlossary: [
      { label: "DNS 泄露原理与分流规则基础", file: "glossary/dns-leak-and-routing/index.html" },
      { label: "流媒体平台对 IP 归属识别逻辑", file: "recommend/streaming/index.html" }
    ]
  }
];
