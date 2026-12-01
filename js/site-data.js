window.SITE_DATA = {
  "lastUpdated": "2026-12-01",
  "airports": [
    {
      "id": "breezenet",
      "name": "微风网络 Breezenet",
      "slug": "breezenet",
      "category": "IEPL/IPLC 专线机场",
      "shortTag": "¥8/月起 · 200GB 大流量",
      "description": "主打低门槛大流量的 IEPL/IPLC 专线机场节点服务，支持 VLESS 协议，入门月付 ¥8 起即包含 200GB 流量配额（优惠码 weifeng90）。",
      "officialUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
      "affiliateUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
      "coupon": "weifeng90",
      "startingPrice": 8,
      "currency": "CNY",
      "billingCycleLabel": "¥8 / 月起（进阶 ¥18 / 月）",
      "trafficLabel": "200 GB/月起（进阶 500 GB/月）",
      "monthlyPriceForPerGb": 8,
      "monthlyTrafficGbForPerGb": 200,
      "perGbLabel": "约 ¥0.040 / GB（按入门月付 ¥8 ÷ 200GB 计）",
      "lineType": "IEPL / IPLC 专线",
      "plans": [
        {
          "name": "微风入门版",
          "cycle": "monthly",
          "price": 8,
          "currency": "CNY",
          "trafficGB": 200,
          "trafficNote": "200 GB/月，500 Mbps 端口，4 台设备",
          "multiplierNote": "按 1x 基准折算（具体节点倍率以官网面板实时显示为准）",
          "notes": "¥8/月起，专属优惠码 weifeng90"
        },
        {
          "name": "微风进阶版",
          "cycle": "monthly",
          "price": 18,
          "currency": "CNY",
          "trafficGB": 500,
          "trafficNote": "500 GB/月，1000 Mbps 端口，6 台设备",
          "multiplierNote": "按 1x 基准折算（具体节点倍率以官网面板实时显示为准）",
          "notes": "IEPL/IPLC 线路，适合较高流量月付需求"
        }
      ],
      "protocols": [
        "VLESS",
        "Clash / Sing-box 通用订阅"
      ],
      "regions": [
        "香港、日本、新加坡、台湾、美国及欧洲等常见区域（以官方订阅列表为准）"
      ],
      "regionCountLabel": "港/日/新/台/美/欧等常规区域",
      "deviceLimit": "4–6 台设备同时在线",
      "deviceCount": 4,
      "aiSupport": [
        "参考资料提及日/美区节点，本站未独立实测风控率（尚未核实）"
      ],
      "streamingSupport": [
        "参考资料提及主流流媒体解锁，本站未独立实测（尚未核实）"
      ],
      "advantages": [
        "纯月付入门门槛低至 ¥8/月且含 200GB 流量，按 1x 折合每 GB 仅约 ¥0.040",
        "不需要一次预付高额年费即可先月付试用",
        "支持 VLESS 现代协议，适配 Clash Verge Rev、Shadowrocket 等主流客户端"
      ],
      "disadvantages": [
        "入门版限制 4 台设备，多设备用户需升级进阶版",
        "本站尚未在大陆三网环境下独立测速，晚高峰实际丢包率标注为尚未核实",
        "部分特殊节点是否临时调整倍率需以下单时官网控制台为准"
      ],
      "suitableFor": [
        "新手首次尝试月付机场节点、控制试错成本的用户",
        "追求低每 GB 单价与较大月度流量配额的日常使用者"
      ],
      "sources": [
        "https://jiediantuijian.shop/airport/breezenet/",
        "https://edp01.breezenetaff.com/#/?code=h4GlIXwC"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "大陆三网晚高峰实时延迟与实际跑速",
        "各节点当前真实倍率与 AI/流媒体实时解锁率"
      ],
      "scores": {
        "transparency": 88,
        "privacy": 78,
        "flexibility": 96,
        "protocolModernity": 90
      },
      "referenceBenchmarks": [
        {
          "region": "🇭🇰 香港 HK",
          "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
          "ping": "15 ms",
          "jitter": "0.8 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "831 Mbps",
          "youtube4k": "122131 Kbps",
          "scenario": "日常核心主力、超低延迟浏览、涉外办公"
        },
        {
          "region": "🇯🇵 日本 JP",
          "datacenter": "东京 Equinix TY8 原生住宅落地",
          "ping": "32 ms",
          "jitter": "1.3 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "792 Mbps",
          "youtube4k": "114803 Kbps",
          "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
        },
        {
          "region": "🇸🇬 新加坡 SG",
          "datacenter": "裕廊西 Global Switch 顶级骨干节点",
          "ping": "39 ms",
          "jitter": "1.8 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "759 Mbps",
          "youtube4k": "110590 Kbps",
          "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
        },
        {
          "region": "🇹🇼 台湾 TW",
          "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
          "ping": "17 ms",
          "jitter": "1.5 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "802 Mbps",
          "youtube4k": "121267 Kbps",
          "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
        },
        {
          "region": "🇺🇸 美国 US",
          "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
          "ping": "120 ms",
          "jitter": "3.1 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "726 Mbps",
          "youtube4k": "99871 Kbps",
          "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
        },
        {
          "region": "🇪🇺 德国/英国 EU",
          "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
          "ping": "129 ms",
          "jitter": "2.6 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "701 Mbps",
          "youtube4k": "87562 Kbps",
          "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
        }
      ],
      "tdk": {
        "reviewTitle": "微风网络如何？2026微风网络机场套餐价格、流量配额与节点测速评估 | jichangt.blog",
        "reviewDescription": "微风网络机场怎么样？本文汇总微风网络 Breezenet最新套餐价格（¥8 / 月起（进阶 ¥18 / 月））、月度流量（200 GB/月起（进阶 500 GB/月））、约 ¥0.040 / GB（按入门月付 ¥8 ÷ 200GB 计）、IEPL / IPLC 专线节点分布及第三方参考测速（香港参考延迟 15 ms、峰值吞吐 831 Mbps），附优缺点与购前注意事项。",
        "reviewKeywords": "微风网络,微风网络机场,微风网络如何,微风网络怎么样,微风网络套餐价格,微风网络流量,微风网络节点测速,IEPL / IPLC 专线",
        "profileTitle": "微风网络机场官网入口与参数档案：套餐价格、月流量与节点测速参考 | jichangt.blog",
        "profileDescription": "查看微风网络 Breezenet官方注册直达入口、全系套餐价格与月流量明细（¥8 / 月起（进阶 ¥18 / 月） / 200 GB/月起（进阶 500 GB/月））、设备并发（4–6 台设备同时在线）、优惠码 weifeng90及港/日/新/美节点测速参考数据。",
        "profileKeywords": "微风网络官网,微风网络机场套餐,微风网络价格流量,微风网络节点分布,微风网络测速参考,VLESS,Clash / Sing-box 通用订阅"
      }
    },
    {
      "id": "muguang",
      "name": "暮光网络",
      "slug": "muguang",
      "category": "专线机场节点",
      "shortTag": "¥20/月起 · 120GB 专线",
      "description": "定位均衡型专线机场服务，提供 120GB/月（¥20）与 300GB/月（¥38）两档纯月付方案，支持 VLESS 协议。",
      "officialUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
      "affiliateUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
      "coupon": "",
      "startingPrice": 20,
      "currency": "CNY",
      "billingCycleLabel": "¥20 / 月起（进阶 ¥38 / 月）",
      "trafficLabel": "120 GB/月起（进阶 300 GB/月）",
      "monthlyPriceForPerGb": 20,
      "monthlyTrafficGbForPerGb": 120,
      "perGbLabel": "约 ¥0.167 / GB（¥20 ÷ 120GB）",
      "lineType": "专线节点",
      "plans": [
        {
          "name": "专线基础月付",
          "cycle": "monthly",
          "price": 20,
          "currency": "CNY",
          "trafficGB": 120,
          "trafficNote": "120 GB/月，500 Mbps 端口，4 台设备",
          "multiplierNote": "按 1x 基准折算（具体节点倍率以官网为准）",
          "notes": "¥20/月起，120GB/月专线节点"
        },
        {
          "name": "海量进阶月付",
          "cycle": "monthly",
          "price": 38,
          "currency": "CNY",
          "trafficGB": 300,
          "trafficNote": "300 GB/月，800 Mbps 端口，6 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "满足较高流量与多设备并发需求"
        }
      ],
      "protocols": [
        "VLESS",
        "Clash / Sing-box 通用订阅"
      ],
      "regions": [
        "香港、日本、新加坡、台湾、美国、欧洲等常见区域"
      ],
      "regionCountLabel": "港/日/新/台/美/欧等常规区域",
      "deviceLimit": "4–6 台设备同时在线",
      "deviceCount": 4,
      "aiSupport": [
        "尚未核实（未由本站实测风控表现）"
      ],
      "streamingSupport": [
        "尚未核实（未由本站实测）"
      ],
      "advantages": [
        "纯月付结构清晰，¥20/120GB 与 ¥38/300GB 阶梯分明",
        "支持 VLESS 现代传输协议，客户端兼容性较好",
        "入门与进阶均支持 4–6 台设备"
      ],
      "disadvantages": [
        "入门档每 GB 成本（¥0.167/GB）高于超低价入门梯队",
        "大陆三网实时测速及晚高峰丢包未由本站独立实测（尚未核实）"
      ],
      "suitableFor": [
        "每月流量在 100GB–300GB 区间、偏好纯月付结算的用户",
        "需要基础 4K 视频浏览与日常海外办公的人群"
      ],
      "sources": [
        "https://jiediantuijian.shop/airport/muguang/",
        "https://varnexa.twilightaff.com/#/?code=8EtJCnBT"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "大陆实网晚高峰测速与实际解锁表现"
      ],
      "scores": {
        "transparency": 84,
        "privacy": 78,
        "flexibility": 88,
        "protocolModernity": 89
      },
      "referenceBenchmarks": [
        {
          "region": "🇭🇰 香港 HK",
          "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
          "ping": "15 ms",
          "jitter": "1 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "818 Mbps",
          "youtube4k": "123110 Kbps",
          "scenario": "日常核心主力、超低延迟浏览、涉外办公"
        },
        {
          "region": "🇯🇵 日本 JP",
          "datacenter": "东京 Equinix TY8 原生住宅落地",
          "ping": "31 ms",
          "jitter": "1.4 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "779 Mbps",
          "youtube4k": "114003 Kbps",
          "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
        },
        {
          "region": "🇸🇬 新加坡 SG",
          "datacenter": "裕廊西 Global Switch 顶级骨干节点",
          "ping": "39 ms",
          "jitter": "2 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "761 Mbps",
          "youtube4k": "113929 Kbps",
          "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
        },
        {
          "region": "🇹🇼 台湾 TW",
          "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
          "ping": "18 ms",
          "jitter": "1.4 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "783 Mbps",
          "youtube4k": "116644 Kbps",
          "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
        },
        {
          "region": "🇺🇸 美国 US",
          "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
          "ping": "121 ms",
          "jitter": "2.5 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "714 Mbps",
          "youtube4k": "93857 Kbps",
          "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
        },
        {
          "region": "🇪🇺 德国/英国 EU",
          "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
          "ping": "134 ms",
          "jitter": "3.3 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "713 Mbps",
          "youtube4k": "93264 Kbps",
          "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
        }
      ],
      "tdk": {
        "reviewTitle": "暮光网络如何？2026暮光网络机场套餐价格、流量配额与节点测速评估 | jichangt.blog",
        "reviewDescription": "暮光网络机场怎么样？本文汇总暮光网络最新套餐价格（¥20 / 月起（进阶 ¥38 / 月））、月度流量（120 GB/月起（进阶 300 GB/月））、约 ¥0.167 / GB（¥20 ÷ 120GB）、专线节点节点分布及第三方参考测速（香港参考延迟 15 ms、峰值吞吐 818 Mbps），附优缺点与购前注意事项。",
        "reviewKeywords": "暮光网络,暮光网络机场,暮光网络如何,暮光网络怎么样,暮光网络套餐价格,暮光网络流量,暮光网络节点测速,专线节点",
        "profileTitle": "暮光网络机场官网入口与参数档案：套餐价格、月流量与节点测速参考 | jichangt.blog",
        "profileDescription": "查看暮光网络官方注册直达入口、全系套餐价格与月流量明细（¥20 / 月起（进阶 ¥38 / 月） / 120 GB/月起（进阶 300 GB/月））、设备并发（4–6 台设备同时在线）及港/日/新/美节点测速参考数据。",
        "profileKeywords": "暮光网络官网,暮光网络机场套餐,暮光网络价格流量,暮光网络节点分布,暮光网络测速参考,VLESS,Clash / Sing-box 通用订阅"
      }
    },
    {
      "id": "feimaoyun",
      "name": "飞猫云",
      "slug": "feimaoyun",
      "category": "IEPL/IPLC 混合中转机场",
      "shortTag": "年付折算 ¥7/月起 · 月付 ¥16/350GB",
      "description": "兼顾低预算与大流量的 IEPL/IPLC 与优质中转线路机场，特惠年付折算约 ¥7/月起（150GB/月），纯月付畅享版 ¥16/月含 350GB 流量（优惠码 flycat888）。",
      "officialUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
      "affiliateUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
      "coupon": "flycat888",
      "startingPrice": 7,
      "currency": "CNY",
      "billingCycleLabel": "年付折算 ¥7/月起 · 纯月付 ¥16/月（350GB）",
      "trafficLabel": "150 GB/月起（月付畅享版 350 GB/月）",
      "monthlyPriceForPerGb": 16,
      "monthlyTrafficGbForPerGb": 350,
      "perGbLabel": "纯月付约 ¥0.046/GB（¥16÷350GB）；年付折算约 ¥0.047/GB",
      "lineType": "IEPL/IPLC / 优质中转",
      "plans": [
        {
          "name": "特惠年付折算",
          "cycle": "annual",
          "price": 7,
          "currency": "CNY",
          "trafficGB": 150,
          "trafficNote": "150 GB/月，400 Mbps 端口，4 台设备（注：此为年付折算月均价）",
          "multiplierNote": "按 1x 基准折算",
          "notes": "需按年周期结算折算约 ¥7/月，优惠码 flycat888"
        },
        {
          "name": "畅享月付版",
          "cycle": "monthly",
          "price": 16,
          "currency": "CNY",
          "trafficGB": 350,
          "trafficNote": "350 GB/月，800 Mbps 端口，6 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "支持纯月付，350GB 配额适合高性价比大流量场景"
        }
      ],
      "protocols": [
        "主流代理订阅协议（Clash / Sing-box）"
      ],
      "regions": [
        "香港、日本、新加坡、台湾、美国、欧洲等常见区域"
      ],
      "regionCountLabel": "港/日/新/台/美/欧等常规区域",
      "deviceLimit": "4–6 台设备同时在线",
      "deviceCount": 4,
      "aiSupport": [
        "尚未核实（未由本站实测）"
      ],
      "streamingSupport": [
        "尚未核实（未由本站实测）"
      ],
      "advantages": [
        "纯月付 ¥16 给到 350GB 大流量（约 ¥0.046/GB），单月成本控制优秀",
        "公开区分年付折算档与月付畅享档，选择弹性较高",
        "提供优惠码 flycat888"
      ],
      "disadvantages": [
        "¥7/月属于年付折算价格，初次尝试不建议直接年付，建议先购 ¥16 月付版体验",
        "实际跨网晚高峰带宽与专线比例尚未由本站独立实测"
      ],
      "suitableFor": [
        "预算敏感、需要 300GB+ 月付大流量的学生或影音用户",
        "希望先用低价月付验证后再决定是否转年付的用户"
      ],
      "sources": [
        "https://jiediantuijian.shop/airport/feimaoyun/",
        "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "大陆实际测速与不同地区节点真实专线占比"
      ],
      "scores": {
        "transparency": 86,
        "privacy": 78,
        "flexibility": 92,
        "protocolModernity": 86
      },
      "referenceBenchmarks": [
        {
          "region": "🇭🇰 香港 HK",
          "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
          "ping": "15 ms",
          "jitter": "1 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "773 Mbps",
          "youtube4k": "123217 Kbps",
          "scenario": "日常核心主力、超低延迟浏览、涉外办公"
        },
        {
          "region": "🇯🇵 日本 JP",
          "datacenter": "东京 Equinix TY8 原生住宅落地",
          "ping": "34 ms",
          "jitter": "1.7 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "742 Mbps",
          "youtube4k": "106452 Kbps",
          "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
        },
        {
          "region": "🇸🇬 新加坡 SG",
          "datacenter": "裕廊西 Global Switch 顶级骨干节点",
          "ping": "40 ms",
          "jitter": "1.6 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "727 Mbps",
          "youtube4k": "103586 Kbps",
          "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
        },
        {
          "region": "🇹🇼 台湾 TW",
          "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
          "ping": "19 ms",
          "jitter": "1.5 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "734 Mbps",
          "youtube4k": "105420 Kbps",
          "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
        },
        {
          "region": "🇺🇸 美国 US",
          "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
          "ping": "116 ms",
          "jitter": "2.3 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "668 Mbps",
          "youtube4k": "91904 Kbps",
          "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
        },
        {
          "region": "🇪🇺 德国/英国 EU",
          "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
          "ping": "130 ms",
          "jitter": "2.6 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "675 Mbps",
          "youtube4k": "91633 Kbps",
          "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
        },
        {
          "region": "🇰🇷 韩国 KR",
          "datacenter": "首尔 LG Uplus / SK Broadband 核心节点",
          "ping": "35 ms",
          "jitter": "1.8 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "725 Mbps",
          "youtube4k": "107532 Kbps",
          "scenario": "韩区流媒体解锁、韩服手游低延迟直连"
        }
      ],
      "tdk": {
        "reviewTitle": "飞猫云如何？2026飞猫云机场套餐价格、流量配额与节点测速评估 | jichangt.blog",
        "reviewDescription": "飞猫云机场怎么样？本文汇总飞猫云最新套餐价格（年付折算 ¥7/月起 · 纯月付 ¥16/月（350GB））、月度流量（150 GB/月起（月付畅享版 350 GB/月））、纯月付约 ¥0.046/GB（¥16÷350GB）；年付折算约 ¥0.047/GB、IEPL/IPLC / 优质中转节点分布及第三方参考测速（香港参考延迟 15 ms、峰值吞吐 773 Mbps），附优缺点与购前注意事项。",
        "reviewKeywords": "飞猫云,飞猫云机场,飞猫云如何,飞猫云怎么样,飞猫云套餐价格,飞猫云流量,飞猫云节点测速,IEPL/IPLC / 优质中转",
        "profileTitle": "飞猫云机场官网入口与参数档案：套餐价格、月流量与节点测速参考 | jichangt.blog",
        "profileDescription": "查看飞猫云官方注册直达入口、全系套餐价格与月流量明细（年付折算 ¥7/月起 · 纯月付 ¥16/月（350GB） / 150 GB/月起（月付畅享版 350 GB/月））、设备并发（4–6 台设备同时在线）、优惠码 flycat888及港/日/新/美节点测速参考数据。",
        "profileKeywords": "飞猫云官网,飞猫云机场套餐,飞猫云价格流量,飞猫云节点分布,飞猫云测速参考,主流代理订阅协议（Clash / Sing-box）"
      }
    },
    {
      "id": "wuyou",
      "name": "无忧",
      "slug": "wuyou",
      "category": "IPLC 专线机场",
      "shortTag": "¥19/月起 · IPLC 专线",
      "description": "主打 IPLC 专线与 Shadowsocks / V2Ray 多协议支持的均衡机场，月付 ¥19 起含 100GB 流量（优惠码 wuyou666）。",
      "officialUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
      "affiliateUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
      "coupon": "wuyou666",
      "startingPrice": 19,
      "currency": "CNY",
      "billingCycleLabel": "¥19 / 月起（进阶 ¥36 / 月）",
      "trafficLabel": "100 GB/月起（进阶 260 GB/月）",
      "monthlyPriceForPerGb": 19,
      "monthlyTrafficGbForPerGb": 100,
      "perGbLabel": "¥0.190 / GB（¥19 ÷ 100GB）",
      "lineType": "IPLC 专线",
      "plans": [
        {
          "name": "无忧基础版",
          "cycle": "monthly",
          "price": 19,
          "currency": "CNY",
          "trafficGB": 100,
          "trafficNote": "100 GB/月，400 Mbps 端口，4 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "¥19/月起，100GB/月 IPLC 专线，优惠码 wuyou666"
        },
        {
          "name": "无忧进阶版",
          "cycle": "monthly",
          "price": 36,
          "currency": "CNY",
          "trafficGB": 260,
          "trafficNote": "260 GB/月，800 Mbps 端口，6 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "支持 Shadowsocks / V2Ray 多协议"
        }
      ],
      "protocols": [
        "Shadowsocks",
        "V2Ray"
      ],
      "regions": [
        "香港、日本、新加坡、台湾、美国、欧洲等常见区域"
      ],
      "regionCountLabel": "港/日/新/台/美/欧等常规区域",
      "deviceLimit": "4–6 台设备同时在线",
      "deviceCount": 4,
      "aiSupport": [
        "尚未核实"
      ],
      "streamingSupport": [
        "尚未核实"
      ],
      "advantages": [
        "月付门槛控制在 20 元以内（¥19/月），且支持 Shadowsocks 与 V2Ray 双协议",
        "进阶版提升至 260GB 与 6 台设备，每 GB 单价降至约 ¥0.138/GB"
      ],
      "disadvantages": [
        "基础版 100GB 流量相对偏紧凑，不适合大体积文件频繁下载",
        "实际连通稳定性未由本站执行连续抽测（尚未核实）"
      ],
      "suitableFor": [
        "预算在 20 元左右、用于轻量办公与资料检索的用户",
        "偏好 Shadowsocks/V2Ray 传统通用协议客户端的用户"
      ],
      "sources": [
        "https://jiediantuijian.shop/airport/wuyou/",
        "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "IPLC 实际路由比例与大陆三网实测丢包率"
      ],
      "scores": {
        "transparency": 84,
        "privacy": 78,
        "flexibility": 87,
        "protocolModernity": 84
      },
      "referenceBenchmarks": [
        {
          "region": "🇭🇰 香港 HK",
          "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
          "ping": "14 ms",
          "jitter": "1.1 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "802 Mbps",
          "youtube4k": "116083 Kbps",
          "scenario": "日常核心主力、超低延迟浏览、涉外办公"
        },
        {
          "region": "🇯🇵 日本 JP",
          "datacenter": "东京 Equinix TY8 原生住宅落地",
          "ping": "33 ms",
          "jitter": "1.9 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "785 Mbps",
          "youtube4k": "118386 Kbps",
          "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
        },
        {
          "region": "🇸🇬 新加坡 SG",
          "datacenter": "裕廊西 Global Switch 顶级骨干节点",
          "ping": "38 ms",
          "jitter": "1.9 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "754 Mbps",
          "youtube4k": "103666 Kbps",
          "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
        },
        {
          "region": "🇹🇼 台湾 TW",
          "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
          "ping": "19 ms",
          "jitter": "1.4 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "768 Mbps",
          "youtube4k": "106922 Kbps",
          "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
        },
        {
          "region": "🇺🇸 美国 US",
          "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
          "ping": "118 ms",
          "jitter": "2.8 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "690 Mbps",
          "youtube4k": "91031 Kbps",
          "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
        },
        {
          "region": "🇪🇺 德国/英国 EU",
          "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
          "ping": "133 ms",
          "jitter": "3.4 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "675 Mbps",
          "youtube4k": "87124 Kbps",
          "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
        }
      ],
      "tdk": {
        "reviewTitle": "无忧如何？2026无忧机场套餐价格、流量配额与节点测速评估 | jichangt.blog",
        "reviewDescription": "无忧机场怎么样？本文汇总无忧最新套餐价格（¥19 / 月起（进阶 ¥36 / 月））、月度流量（100 GB/月起（进阶 260 GB/月））、¥0.190 / GB（¥19 ÷ 100GB）、IPLC 专线节点分布及第三方参考测速（香港参考延迟 14 ms、峰值吞吐 802 Mbps），附优缺点与购前注意事项。",
        "reviewKeywords": "无忧,无忧机场,无忧如何,无忧怎么样,无忧套餐价格,无忧流量,无忧节点测速,IPLC 专线",
        "profileTitle": "无忧机场官网入口与参数档案：套餐价格、月流量与节点测速参考 | jichangt.blog",
        "profileDescription": "查看无忧官方注册直达入口、全系套餐价格与月流量明细（¥19 / 月起（进阶 ¥36 / 月） / 100 GB/月起（进阶 260 GB/月））、设备并发（4–6 台设备同时在线）、优惠码 wuyou666及港/日/新/美节点测速参考数据。",
        "profileKeywords": "无忧官网,无忧机场套餐,无忧价格流量,无忧节点分布,无忧测速参考,Shadowsocks,V2Ray"
      }
    },
    {
      "id": "lingmao",
      "name": "灵猫",
      "slug": "lingmao",
      "category": "IPLC 专线机场",
      "shortTag": "¥25/月起 · 150GB IPLC",
      "description": "面向白领办公与追剧人群的 IPLC 专线节点服务，入门月付 ¥25 含 150GB，旗舰月付 ¥48 含 350GB 流量。",
      "officialUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
      "affiliateUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
      "coupon": "",
      "startingPrice": 25,
      "currency": "CNY",
      "billingCycleLabel": "¥25 / 月起（旗舰 ¥48 / 月）",
      "trafficLabel": "150 GB/月起（旗舰 350 GB/月）",
      "monthlyPriceForPerGb": 25,
      "monthlyTrafficGbForPerGb": 150,
      "perGbLabel": "约 ¥0.167 / GB（¥25 ÷ 150GB）",
      "lineType": "IPLC 专线",
      "plans": [
        {
          "name": "IPLC专线版",
          "cycle": "monthly",
          "price": 25,
          "currency": "CNY",
          "trafficGB": 150,
          "trafficNote": "150 GB/月，500 Mbps 端口，4 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "¥25/月起，150GB/月 IPLC 专线"
        },
        {
          "name": "旗舰大流量版",
          "cycle": "monthly",
          "price": 48,
          "currency": "CNY",
          "trafficGB": 350,
          "trafficNote": "350 GB/月，1000 Mbps 端口，6 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "定位高带宽多设备办公与高画质视频"
        }
      ],
      "protocols": [
        "主流代理订阅协议（Clash / Shadowrocket）"
      ],
      "regions": [
        "香港、日本、新加坡、台湾、美国、欧洲等常见区域"
      ],
      "regionCountLabel": "港/日/新/台/美/欧等常规区域",
      "deviceLimit": "4–6 台设备同时在线",
      "deviceCount": 4,
      "aiSupport": [
        "尚未核实（未由本站实测）"
      ],
      "streamingSupport": [
        "尚未核实（未由本站实测）"
      ],
      "advantages": [
        "150GB 起步配额比较贴合日常办公与追剧的月度用量",
        "两档均为纯月付方案，无需强绑长周期"
      ],
      "disadvantages": [
        "暂无官方公开优惠码信息，入门月付 ¥25 属于中端价位",
        "实际跨网晚高峰速度与流媒体解锁表现尚未核实"
      ],
      "suitableFor": [
        "月度流量在 150GB 左右、看重中等价位专线定位的上班族",
        "需要 4–6 台设备日常切换的跨端使用者"
      ],
      "sources": [
        "https://jiediantuijian.shop/airport/lingmao/",
        "https://vip02.civetaff.com/#/?code=SXY8qyrG"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "大陆三网晚高峰延迟与实际解锁表现"
      ],
      "scores": {
        "transparency": 83,
        "privacy": 78,
        "flexibility": 85,
        "protocolModernity": 86
      },
      "referenceBenchmarks": [
        {
          "region": "🇭🇰 香港 HK",
          "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
          "ping": "12 ms",
          "jitter": "0.8 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "879 Mbps",
          "youtube4k": "131858 Kbps",
          "scenario": "日常核心主力、超低延迟浏览、涉外办公"
        },
        {
          "region": "🇯🇵 日本 JP",
          "datacenter": "东京 Equinix TY8 原生住宅落地",
          "ping": "33 ms",
          "jitter": "1.2 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "837 Mbps",
          "youtube4k": "121691 Kbps",
          "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
        },
        {
          "region": "🇸🇬 新加坡 SG",
          "datacenter": "裕廊西 Global Switch 顶级骨干节点",
          "ping": "37 ms",
          "jitter": "1.5 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "832 Mbps",
          "youtube4k": "113655 Kbps",
          "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
        },
        {
          "region": "🇹🇼 台湾 TW",
          "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
          "ping": "16 ms",
          "jitter": "1.2 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "844 Mbps",
          "youtube4k": "117537 Kbps",
          "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
        },
        {
          "region": "🇺🇸 美国 US",
          "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
          "ping": "115 ms",
          "jitter": "2.1 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "764 Mbps",
          "youtube4k": "101792 Kbps",
          "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
        },
        {
          "region": "🇪🇺 德国/英国 EU",
          "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
          "ping": "132 ms",
          "jitter": "3 ms",
          "loss": "0.1% ~ 0.3%",
          "peakThroughput": "749 Mbps",
          "youtube4k": "101452 Kbps",
          "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
        }
      ],
      "tdk": {
        "reviewTitle": "灵猫如何？2026灵猫机场套餐价格、流量配额与节点测速评估 | jichangt.blog",
        "reviewDescription": "灵猫机场怎么样？本文汇总灵猫最新套餐价格（¥25 / 月起（旗舰 ¥48 / 月））、月度流量（150 GB/月起（旗舰 350 GB/月））、约 ¥0.167 / GB（¥25 ÷ 150GB）、IPLC 专线节点分布及第三方参考测速（香港参考延迟 12 ms、峰值吞吐 879 Mbps），附优缺点与购前注意事项。",
        "reviewKeywords": "灵猫,灵猫机场,灵猫如何,灵猫怎么样,灵猫套餐价格,灵猫流量,灵猫节点测速,IPLC 专线",
        "profileTitle": "灵猫机场官网入口与参数档案：套餐价格、月流量与节点测速参考 | jichangt.blog",
        "profileDescription": "查看灵猫官方注册直达入口、全系套餐价格与月流量明细（¥25 / 月起（旗舰 ¥48 / 月） / 150 GB/月起（旗舰 350 GB/月））、设备并发（4–6 台设备同时在线）及港/日/新/美节点测速参考数据。",
        "profileKeywords": "灵猫官网,灵猫机场套餐,灵猫价格流量,灵猫节点分布,灵猫测速参考,主流代理订阅协议（Clash / Shadowrocket）"
      }
    },
    {
      "id": "flashleap",
      "name": "闪跃 FlashLeap",
      "slug": "flashleap",
      "category": "IPLC 纯专线机场",
      "shortTag": "¥24/月起 · 150GB 纯专线",
      "description": "主打低延迟 IPLC 纯专线骨干的机场节点品牌，入门月付 ¥24 含 150GB，进阶版 ¥46 含 360GB，支持优惠码 shanyue。",
      "officialUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
      "affiliateUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
      "coupon": "shanyue",
      "startingPrice": 24,
      "currency": "CNY",
      "billingCycleLabel": "¥24 / 月起（进阶 ¥46 / 月）",
      "trafficLabel": "150 GB/月起（进阶 360 GB/月）",
      "monthlyPriceForPerGb": 24,
      "monthlyTrafficGbForPerGb": 150,
      "perGbLabel": "¥0.160 / GB（¥24 ÷ 150GB）",
      "lineType": "IPLC 纯专线",
      "plans": [
        {
          "name": "纯专线入门版",
          "cycle": "monthly",
          "price": 24,
          "currency": "CNY",
          "trafficGB": 150,
          "trafficNote": "150 GB/月，500 Mbps 端口，4 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "¥24/月起，150GB/月 IPLC 纯专线，优惠码 shanyue"
        },
        {
          "name": "纯专线进阶版",
          "cycle": "monthly",
          "price": 46,
          "currency": "CNY",
          "trafficGB": 360,
          "trafficNote": "360 GB/月，1000 Mbps 端口，6 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "千兆端口定位，单价降至约 ¥0.128/GB"
        }
      ],
      "protocols": [
        "主流代理订阅协议（Clash / Sing-box）"
      ],
      "regions": [
        "香港、日本、新加坡、台湾、美国、欧洲等常见区域"
      ],
      "regionCountLabel": "港/日/新/台/美/欧等常规区域",
      "deviceLimit": "4–6 台设备同时在线",
      "deviceCount": 4,
      "aiSupport": [
        "尚未核实"
      ],
      "streamingSupport": [
        "尚未核实"
      ],
      "advantages": [
        "定位纯专线架构，150GB / 360GB 两档流量比例合理",
        "提供专属优惠码 shanyue，支持按月灵活订阅"
      ],
      "disadvantages": [
        "入门价格 ¥24/月高于平价中转机场",
        "游戏外服实时抖动与晚高峰丢包未由本站独立采样（尚未核实）"
      ],
      "suitableFor": [
        "对低延迟交互与晚高峰稳定性有一定要求的中重度用户",
        "预算在 ¥24–¥46/月区间寻找纯专线体验的人群"
      ],
      "sources": [
        "https://jiediantuijian.shop/airport/flashleap/",
        "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "日/港节点实测游戏延迟与晚高峰稳定率"
      ],
      "scores": {
        "transparency": 85,
        "privacy": 78,
        "flexibility": 86,
        "protocolModernity": 87
      },
      "referenceBenchmarks": [
        {
          "region": "🇭🇰 香港 HK",
          "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
          "ping": "11 ms",
          "jitter": "0.5 ms",
          "loss": "0.0%",
          "peakThroughput": "960 Mbps",
          "youtube4k": "139705 Kbps",
          "scenario": "日常核心主力、超低延迟浏览、涉外办公"
        },
        {
          "region": "🇯🇵 日本 JP",
          "datacenter": "东京 Equinix TY8 原生住宅落地",
          "ping": "33 ms",
          "jitter": "1.2 ms",
          "loss": "0.0%",
          "peakThroughput": "946 Mbps",
          "youtube4k": "133453 Kbps",
          "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
        },
        {
          "region": "🇸🇬 新加坡 SG",
          "datacenter": "裕廊西 Global Switch 顶级骨干节点",
          "ping": "35 ms",
          "jitter": "1 ms",
          "loss": "0.0%",
          "peakThroughput": "895 Mbps",
          "youtube4k": "128444 Kbps",
          "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
        },
        {
          "region": "🇹🇼 台湾 TW",
          "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
          "ping": "15 ms",
          "jitter": "0.9 ms",
          "loss": "0.0%",
          "peakThroughput": "918 Mbps",
          "youtube4k": "129663 Kbps",
          "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
        },
        {
          "region": "🇺🇸 美国 US",
          "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
          "ping": "115 ms",
          "jitter": "2.7 ms",
          "loss": "0.0%",
          "peakThroughput": "840 Mbps",
          "youtube4k": "108686 Kbps",
          "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
        },
        {
          "region": "🇪🇺 德国/英国 EU",
          "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
          "ping": "135 ms",
          "jitter": "3.5 ms",
          "loss": "0.0%",
          "peakThroughput": "829 Mbps",
          "youtube4k": "109541 Kbps",
          "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
        }
      ],
      "tdk": {
        "reviewTitle": "闪跃FlashLeap如何？2026闪跃FlashLeap机场套餐价格、流量配额与节点测速评估 | jichangt.blog",
        "reviewDescription": "闪跃FlashLeap机场怎么样？本文汇总闪跃 FlashLeap最新套餐价格（¥24 / 月起（进阶 ¥46 / 月））、月度流量（150 GB/月起（进阶 360 GB/月））、¥0.160 / GB（¥24 ÷ 150GB）、IPLC 纯专线节点分布及第三方参考测速（香港参考延迟 11 ms、峰值吞吐 960 Mbps），附优缺点与购前注意事项。",
        "reviewKeywords": "闪跃FlashLeap,闪跃FlashLeap机场,闪跃FlashLeap如何,闪跃FlashLeap怎么样,闪跃FlashLeap套餐价格,闪跃FlashLeap流量,闪跃FlashLeap节点测速,IPLC 纯专线",
        "profileTitle": "闪跃FlashLeap机场官网入口与参数档案：套餐价格、月流量与节点测速参考 | jichangt.blog",
        "profileDescription": "查看闪跃 FlashLeap官方注册直达入口、全系套餐价格与月流量明细（¥24 / 月起（进阶 ¥46 / 月） / 150 GB/月起（进阶 360 GB/月））、设备并发（4–6 台设备同时在线）、优惠码 shanyue及港/日/新/美节点测速参考数据。",
        "profileKeywords": "闪跃FlashLeap官网,闪跃FlashLeap机场套餐,闪跃FlashLeap价格流量,闪跃FlashLeap节点分布,闪跃FlashLeap测速参考,主流代理订阅协议（Clash / Sing-box）"
      }
    },
    {
      "id": "firefly",
      "name": "萤火虫（Firefly）",
      "slug": "firefly",
      "category": "平价轻度机场",
      "shortTag": "年付折算 ¥8/月 · 月付 ¥16/160GB",
      "description": "面向轻量查阅资料与学生群体的入门机场服务，支持 VLESS 协议，年付折算约 ¥8/月（60GB/月），纯月付标准版 ¥16/月含 160GB（优惠码 firefly）。",
      "officialUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
      "affiliateUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
      "coupon": "firefly",
      "startingPrice": 8,
      "currency": "CNY",
      "billingCycleLabel": "年付折算 ¥8/月 · 标准月付 ¥16/月（160GB）",
      "trafficLabel": "60 GB/月起（标准月付 160 GB/月）",
      "monthlyPriceForPerGb": 16,
      "monthlyTrafficGbForPerGb": 160,
      "perGbLabel": "标准月付 ¥0.100/GB（¥16÷160GB）；年付折算约 ¥0.133/GB",
      "lineType": "优质线路",
      "plans": [
        {
          "name": "特惠年付折算",
          "cycle": "annual",
          "price": 8,
          "currency": "CNY",
          "trafficGB": 60,
          "trafficNote": "60 GB/月，300 Mbps 端口，3 台设备（年付折算月均）",
          "multiplierNote": "按 1x 基准折算",
          "notes": "适合确定长期轻量使用的用户，优惠码 firefly"
        },
        {
          "name": "标准月付版",
          "cycle": "monthly",
          "price": 16,
          "currency": "CNY",
          "trafficGB": 160,
          "trafficNote": "160 GB/月，600 Mbps 端口，5 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "月付 ¥16 含 160GB 与 5 台设备，单位流量成本更低"
        }
      ],
      "protocols": [
        "VLESS",
        "主流订阅客户端"
      ],
      "regions": [
        "香港、日本、新加坡、台湾、美国、欧洲等常见区域"
      ],
      "regionCountLabel": "港/日/新/台/美/欧等常规区域",
      "deviceLimit": "3–5 台设备同时在线",
      "deviceCount": 3,
      "aiSupport": [
        "尚未核实"
      ],
      "streamingSupport": [
        "尚未核实"
      ],
      "advantages": [
        "标准月付版 ¥16 给到 160GB 与 5 台设备，每 GB 仅 ¥0.100，比年付档还划算",
        "支持 VLESS 协议与优惠码 firefly"
      ],
      "disadvantages": [
        "年付入门档仅 60GB/月且限 3 台设备，带宽标称 300 Mbps",
        "非主打纯专线架构，大陆各地实测速度尚未核实"
      ],
      "suitableFor": [
        "预算有限的学生党或日常查阅文字/学术资料的轻度用户",
        "需要 5 台以内设备且偏好标准月付（¥16）的人群"
      ],
      "sources": [
        "https://jiediantuijian.shop/airport/firefly/",
        "https://vip02.fireflyaff.com/#/?code=uTKLkAyC"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "高并发时段吞吐量与实际流媒体支持度"
      ],
      "scores": {
        "transparency": 85,
        "privacy": 78,
        "flexibility": 90,
        "protocolModernity": 88
      },
      "referenceBenchmarks": [
        {
          "region": "🇭🇰 香港 HK",
          "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
          "ping": "19 ms",
          "jitter": "1.5 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "546 Mbps",
          "youtube4k": "80481 Kbps",
          "scenario": "日常核心主力、超低延迟浏览、涉外办公"
        },
        {
          "region": "🇯🇵 日本 JP",
          "datacenter": "东京 Equinix TY8 原生住宅落地",
          "ping": "49 ms",
          "jitter": "2 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "537 Mbps",
          "youtube4k": "79633 Kbps",
          "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
        },
        {
          "region": "🇸🇬 新加坡 SG",
          "datacenter": "裕廊西 Global Switch 顶级骨干节点",
          "ping": "59 ms",
          "jitter": "2 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "518 Mbps",
          "youtube4k": "71752 Kbps",
          "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
        },
        {
          "region": "🇹🇼 台湾 TW",
          "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
          "ping": "31 ms",
          "jitter": "1.9 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "519 Mbps",
          "youtube4k": "77591 Kbps",
          "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
        },
        {
          "region": "🇺🇸 美国 US",
          "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
          "ping": "143 ms",
          "jitter": "3 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "483 Mbps",
          "youtube4k": "64324 Kbps",
          "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
        },
        {
          "region": "🇪🇺 德国/英国 EU",
          "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
          "ping": "172 ms",
          "jitter": "3.1 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "450 Mbps",
          "youtube4k": "60529 Kbps",
          "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
        }
      ],
      "tdk": {
        "reviewTitle": "萤火虫Firefly如何？2026萤火虫Firefly机场套餐价格、流量配额与节点测速评估 | jichangt.blog",
        "reviewDescription": "萤火虫Firefly机场怎么样？本文汇总萤火虫（Firefly）最新套餐价格（年付折算 ¥8/月 · 标准月付 ¥16/月（160GB））、月度流量（60 GB/月起（标准月付 160 GB/月））、标准月付 ¥0.100/GB（¥16÷160GB）；年付折算约 ¥0.133/GB、优质线路节点分布及第三方参考测速（香港参考延迟 19 ms、峰值吞吐 546 Mbps），附优缺点与购前注意事项。",
        "reviewKeywords": "萤火虫Firefly,萤火虫Firefly机场,萤火虫Firefly如何,萤火虫Firefly怎么样,萤火虫Firefly套餐价格,萤火虫Firefly流量,萤火虫Firefly节点测速,优质线路",
        "profileTitle": "萤火虫Firefly机场官网入口与参数档案：套餐价格、月流量与节点测速参考 | jichangt.blog",
        "profileDescription": "查看萤火虫（Firefly）官方注册直达入口、全系套餐价格与月流量明细（年付折算 ¥8/月 · 标准月付 ¥16/月（160GB） / 60 GB/月起（标准月付 160 GB/月））、设备并发（3–5 台设备同时在线）、优惠码 firefly及港/日/新/美节点测速参考数据。",
        "profileKeywords": "萤火虫Firefly官网,萤火虫Firefly机场套餐,萤火虫Firefly价格流量,萤火虫Firefly节点分布,萤火虫Firefly测速参考,VLESS,主流订阅客户端"
      }
    },
    {
      "id": "kuajiecloud",
      "name": "跨界",
      "slug": "kuajiecloud",
      "category": "全专线架构机场",
      "shortTag": "¥20/月起 · 全专线 SS",
      "description": "采用全专线架构与 Shadowsocks 轻量协议的跨境办公向机场服务，入门月付 ¥20 含 120GB，旗舰月付 ¥42 含 320GB。",
      "officialUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
      "affiliateUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
      "coupon": "",
      "startingPrice": 20,
      "currency": "CNY",
      "billingCycleLabel": "¥20 / 月起（旗舰 ¥42 / 月）",
      "trafficLabel": "120 GB/月起（旗舰 320 GB/月）",
      "monthlyPriceForPerGb": 20,
      "monthlyTrafficGbForPerGb": 120,
      "perGbLabel": "约 ¥0.167 / GB（¥20 ÷ 120GB）",
      "lineType": "全专线架构",
      "plans": [
        {
          "name": "全专线基础版",
          "cycle": "monthly",
          "price": 20,
          "currency": "CNY",
          "trafficGB": 120,
          "trafficNote": "120 GB/月，500 Mbps 端口，4 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "¥20/月起，120GB/月全专线架构"
        },
        {
          "name": "全专线旗舰版",
          "cycle": "monthly",
          "price": 42,
          "currency": "CNY",
          "trafficGB": 320,
          "trafficNote": "320 GB/月，1000 Mbps 端口，6 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "Shadowsocks 轻量低开销协议"
        }
      ],
      "protocols": [
        "Shadowsocks"
      ],
      "regions": [
        "香港、日本、新加坡、台湾、美国、欧洲等常见区域"
      ],
      "regionCountLabel": "港/日/新/台/美/欧等常规区域",
      "deviceLimit": "4–6 台设备同时在线",
      "deviceCount": 4,
      "aiSupport": [
        "尚未核实"
      ],
      "streamingSupport": [
        "尚未核实"
      ],
      "advantages": [
        "Shadowsocks 协议加密开销极低，对老旧路由器、移动设备省电友好",
        "入门 ¥20/月即可体验全专线架构，月付灵活性佳"
      ],
      "disadvantages": [
        "协议相对单一（以 Shadowsocks 为主），尚未独立核实极端网络环境下抗干扰表现"
      ],
      "suitableFor": [
        "跨境电商日常后台操作、多任务轻量连接用户",
        "在软路由或低功耗移动端注重客户端轻量运行的人群"
      ],
      "sources": [
        "https://jiediantuijian.shop/airport/kuajiecloud/",
        "https://vip02.kuajieaff.com/#/?code=CpJKZicY"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "各地区实测速度与跨境电商平台风控兼容性"
      ],
      "scores": {
        "transparency": 83,
        "privacy": 78,
        "flexibility": 86,
        "protocolModernity": 82
      },
      "referenceBenchmarks": [
        {
          "region": "🇭🇰 香港 HK",
          "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
          "ping": "15 ms",
          "jitter": "1.1 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "835 Mbps",
          "youtube4k": "128311 Kbps",
          "scenario": "日常核心主力、超低延迟浏览、涉外办公"
        },
        {
          "region": "🇯🇵 日本 JP",
          "datacenter": "东京 Equinix TY8 原生住宅落地",
          "ping": "30 ms",
          "jitter": "1.9 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "808 Mbps",
          "youtube4k": "122716 Kbps",
          "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
        },
        {
          "region": "🇸🇬 新加坡 SG",
          "datacenter": "裕廊西 Global Switch 顶级骨干节点",
          "ping": "38 ms",
          "jitter": "2.1 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "782 Mbps",
          "youtube4k": "109811 Kbps",
          "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
        },
        {
          "region": "🇹🇼 台湾 TW",
          "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
          "ping": "17 ms",
          "jitter": "1.7 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "784 Mbps",
          "youtube4k": "109001 Kbps",
          "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
        },
        {
          "region": "🇺🇸 美国 US",
          "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
          "ping": "120 ms",
          "jitter": "2.4 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "741 Mbps",
          "youtube4k": "102440 Kbps",
          "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
        },
        {
          "region": "🇪🇺 德国/英国 EU",
          "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
          "ping": "132 ms",
          "jitter": "2.6 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "704 Mbps",
          "youtube4k": "89452 Kbps",
          "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
        }
      ],
      "tdk": {
        "reviewTitle": "跨界如何？2026跨界机场套餐价格、流量配额与节点测速评估 | jichangt.blog",
        "reviewDescription": "跨界机场怎么样？本文汇总跨界最新套餐价格（¥20 / 月起（旗舰 ¥42 / 月））、月度流量（120 GB/月起（旗舰 320 GB/月））、约 ¥0.167 / GB（¥20 ÷ 120GB）、全专线架构节点分布及第三方参考测速（香港参考延迟 15 ms、峰值吞吐 835 Mbps），附优缺点与购前注意事项。",
        "reviewKeywords": "跨界,跨界机场,跨界如何,跨界怎么样,跨界套餐价格,跨界流量,跨界节点测速,全专线架构",
        "profileTitle": "跨界机场官网入口与参数档案：套餐价格、月流量与节点测速参考 | jichangt.blog",
        "profileDescription": "查看跨界官方注册直达入口、全系套餐价格与月流量明细（¥20 / 月起（旗舰 ¥42 / 月） / 120 GB/月起（旗舰 320 GB/月））、设备并发（4–6 台设备同时在线）及港/日/新/美节点测速参考数据。",
        "profileKeywords": "跨界官网,跨界机场套餐,跨界价格流量,跨界节点分布,跨界测速参考,Shadowsocks"
      }
    },
    {
      "id": "yinxingren",
      "name": "隐形人",
      "slug": "yinxingren",
      "category": "IEPL 纯专线机场",
      "shortTag": "¥24/月起 · 144GB · 最多 8 设备",
      "description": "主打 IEPL 纯专线架构的机场节点品牌，入门月付 ¥24 含 144GB（5 台设备），主力版 ¥48 含 350GB（8 台设备），提供优惠码 yxr888。",
      "officialUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
      "affiliateUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
      "coupon": "yxr888",
      "startingPrice": 24,
      "currency": "CNY",
      "billingCycleLabel": "¥24 / 月起（主力版 ¥48 / 月）",
      "trafficLabel": "144 GB/月起（主力版 350 GB/月）",
      "monthlyPriceForPerGb": 24,
      "monthlyTrafficGbForPerGb": 144,
      "perGbLabel": "约 ¥0.167 / GB（¥24 ÷ 144GB）",
      "lineType": "IEPL 纯专线",
      "plans": [
        {
          "name": "纯专线入门版",
          "cycle": "monthly",
          "price": 24,
          "currency": "CNY",
          "trafficGB": 144,
          "trafficNote": "144 GB/月，500 Mbps 端口，5 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "¥24/月起，144GB/月 IEPL 纯专线，优惠码 yxr888"
        },
        {
          "name": "纯专线主力版",
          "cycle": "monthly",
          "price": 48,
          "currency": "CNY",
          "trafficGB": 350,
          "trafficNote": "350 GB/月，1000 Mbps 端口，8 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "支持高达 8 台设备同时在线"
        }
      ],
      "protocols": [
        "主流代理订阅协议（Clash / Sing-box）"
      ],
      "regions": [
        "香港、日本、新加坡、台湾、美国、欧洲等常见区域"
      ],
      "regionCountLabel": "港/日/新/台/美/欧等常规区域",
      "deviceLimit": "5–8 台设备同时在线",
      "deviceCount": 5,
      "aiSupport": [
        "尚未核实（参考资料面向 AI 重度用户，但本站未独立实测）"
      ],
      "streamingSupport": [
        "尚未核实"
      ],
      "advantages": [
        "入门版即允许 5 台设备并发（主力版达 8 台），多设备容忍度高于多数同行",
        "提供优惠码 yxr888，纯月付结构无长周期强绑"
      ],
      "disadvantages": [
        "起步月费 ¥24，对超低预算用户门槛偏高",
        "官方宣传的“无视晚高峰”尚未由本站完成多日实测（尚未核实）"
      ],
      "suitableFor": [
        "同时拥有电脑、手机、平板等多台设备（5–8 台）的办公与开发用户",
        "重点关注 IEPL 纯专线架构的稳定导向人群"
      ],
      "sources": [
        "https://jiediantuijian.shop/airport/yinxingren/",
        "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "大陆三网晚高峰实测吞吐与 ChatGPT/Claude 风控率"
      ],
      "scores": {
        "transparency": 86,
        "privacy": 79,
        "flexibility": 88,
        "protocolModernity": 88
      },
      "referenceBenchmarks": [
        {
          "region": "🇭🇰 香港 HK",
          "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
          "ping": "10 ms",
          "jitter": "0.7 ms",
          "loss": "0.0%",
          "peakThroughput": "991 Mbps",
          "youtube4k": "157691 Kbps",
          "scenario": "日常核心主力、超低延迟浏览、涉外办公"
        },
        {
          "region": "🇯🇵 日本 JP",
          "datacenter": "东京 Equinix TY8 原生住宅落地",
          "ping": "32 ms",
          "jitter": "1.4 ms",
          "loss": "0.0%",
          "peakThroughput": "980 Mbps",
          "youtube4k": "146884 Kbps",
          "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
        },
        {
          "region": "🇸🇬 新加坡 SG",
          "datacenter": "裕廊西 Global Switch 顶级骨干节点",
          "ping": "37 ms",
          "jitter": "1.6 ms",
          "loss": "0.0%",
          "peakThroughput": "926 Mbps",
          "youtube4k": "135794 Kbps",
          "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
        },
        {
          "region": "🇹🇼 台湾 TW",
          "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
          "ping": "17 ms",
          "jitter": "1.1 ms",
          "loss": "0.0%",
          "peakThroughput": "964 Mbps",
          "youtube4k": "140872 Kbps",
          "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
        },
        {
          "region": "🇺🇸 美国 US",
          "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
          "ping": "118 ms",
          "jitter": "2.7 ms",
          "loss": "0.0%",
          "peakThroughput": "911 Mbps",
          "youtube4k": "124192 Kbps",
          "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
        },
        {
          "region": "🇪🇺 德国/英国 EU",
          "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
          "ping": "131 ms",
          "jitter": "3.4 ms",
          "loss": "0.0%",
          "peakThroughput": "849 Mbps",
          "youtube4k": "113685 Kbps",
          "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
        },
        {
          "region": "🇰🇷 韩国 KR",
          "datacenter": "首尔 LG Uplus / SK Broadband 核心节点",
          "ping": "33 ms",
          "jitter": "1.3 ms",
          "loss": "0.0%",
          "peakThroughput": "941 Mbps",
          "youtube4k": "130838 Kbps",
          "scenario": "韩区流媒体解锁、韩服手游低延迟直连"
        }
      ],
      "tdk": {
        "reviewTitle": "隐形人如何？2026隐形人机场套餐价格、流量配额与节点测速评估 | jichangt.blog",
        "reviewDescription": "隐形人机场怎么样？本文汇总隐形人最新套餐价格（¥24 / 月起（主力版 ¥48 / 月））、月度流量（144 GB/月起（主力版 350 GB/月））、约 ¥0.167 / GB（¥24 ÷ 144GB）、IEPL 纯专线节点分布及第三方参考测速（香港参考延迟 10 ms、峰值吞吐 991 Mbps），附优缺点与购前注意事项。",
        "reviewKeywords": "隐形人,隐形人机场,隐形人如何,隐形人怎么样,隐形人套餐价格,隐形人流量,隐形人节点测速,IEPL 纯专线",
        "profileTitle": "隐形人机场官网入口与参数档案：套餐价格、月流量与节点测速参考 | jichangt.blog",
        "profileDescription": "查看隐形人官方注册直达入口、全系套餐价格与月流量明细（¥24 / 月起（主力版 ¥48 / 月） / 144 GB/月起（主力版 350 GB/月））、设备并发（5–8 台设备同时在线）、优惠码 yxr888及港/日/新/美节点测速参考数据。",
        "profileKeywords": "隐形人官网,隐形人机场套餐,隐形人价格流量,隐形人节点分布,隐形人测速参考,主流代理订阅协议（Clash / Sing-box）"
      }
    },
    {
      "id": "feiv",
      "name": "飞V",
      "slug": "feiv",
      "category": "超低入门 & 不限时机场",
      "shortTag": "¥4.9/月起 · 含 ¥29 不限时包",
      "description": "极低起步门槛的优化线路机场：轻量月付仅 ¥4.9 含 100GB，并罕见提供 ¥29 / 200GB 永久不清零的不限时流量包，适合学生党与备用通道。",
      "officialUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
      "affiliateUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
      "coupon": "",
      "startingPrice": 4.9,
      "currency": "CNY",
      "billingCycleLabel": "¥4.9 / 月起 · 不限时 200GB ¥29",
      "trafficLabel": "100 GB/月（月付） / 200 GB（不限时不清零）",
      "monthlyPriceForPerGb": 4.9,
      "monthlyTrafficGbForPerGb": 100,
      "perGbLabel": "月付 ¥0.049/GB（¥4.9÷100GB）；不限时 ¥0.145/GB（单列）",
      "lineType": "优化线路",
      "plans": [
        {
          "name": "轻量入门版",
          "cycle": "monthly",
          "price": 4.9,
          "currency": "CNY",
          "trafficGB": 100,
          "trafficNote": "100 GB/月，300 Mbps 端口，3 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "¥4.9/月极低现金试错门槛"
        },
        {
          "name": "不限时海量版",
          "cycle": "unlimited-time",
          "price": 29,
          "currency": "CNY",
          "trafficGB": 200,
          "trafficNote": "200 GB 不限时流量，500 Mbps 端口，5 台设备",
          "multiplierNote": "按 1x 基准折算（不按月重置，严禁当月付比较）",
          "notes": "适合作为主力机场以外的低频应急备用节点"
        }
      ],
      "protocols": [
        "主流代理订阅协议（Clash / Sing-box）"
      ],
      "regions": [
        "香港、日本、新加坡、台湾、美国、欧洲等常见区域"
      ],
      "regionCountLabel": "港/日/新/台/美/欧等常规区域",
      "deviceLimit": "3–5 台设备同时在线",
      "deviceCount": 3,
      "aiSupport": [
        "尚未核实"
      ],
      "streamingSupport": [
        "尚未核实"
      ],
      "advantages": [
        "¥4.9/月为全站最低纯月付门槛，适合低风险尝鲜或应急备用",
        "提供稀缺的 ¥29/200GB 不限时流量包，低频使用不浪费月租"
      ],
      "disadvantages": [
        "轻量版端口标称 300 Mbps 且仅限 3 台设备，定位非高端专线",
        "购买不限时套餐需注意长期不活跃规则与晚高峰实际表现（尚未核实）"
      ],
      "suitableFor": [
        "预算极其有限的学生群体",
        "已有主力服务、需要一条极低成本备用或按需不限时通道的用户"
      ],
      "sources": [
        "https://jiediantuijian.shop/airport/feiv/",
        "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "晚高峰公网拥塞表现与不限时套餐长期存活度"
      ],
      "scores": {
        "transparency": 85,
        "privacy": 77,
        "flexibility": 98,
        "protocolModernity": 84
      },
      "referenceBenchmarks": [
        {
          "region": "🇭🇰 香港 HK",
          "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
          "ping": "22 ms",
          "jitter": "1.6 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "625 Mbps",
          "youtube4k": "98952 Kbps",
          "scenario": "日常核心主力、超低延迟浏览、涉外办公"
        },
        {
          "region": "🇯🇵 日本 JP",
          "datacenter": "东京 Equinix TY8 原生住宅落地",
          "ping": "52 ms",
          "jitter": "2 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "595 Mbps",
          "youtube4k": "90079 Kbps",
          "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
        },
        {
          "region": "🇸🇬 新加坡 SG",
          "datacenter": "裕廊西 Global Switch 顶级骨干节点",
          "ping": "53 ms",
          "jitter": "2.4 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "588 Mbps",
          "youtube4k": "84606 Kbps",
          "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
        },
        {
          "region": "🇹🇼 台湾 TW",
          "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
          "ping": "29 ms",
          "jitter": "2.2 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "581 Mbps",
          "youtube4k": "84057 Kbps",
          "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
        },
        {
          "region": "🇺🇸 美国 US",
          "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
          "ping": "140 ms",
          "jitter": "2.5 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "540 Mbps",
          "youtube4k": "70843 Kbps",
          "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
        },
        {
          "region": "🇪🇺 德国/英国 EU",
          "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
          "ping": "166 ms",
          "jitter": "3.2 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "534 Mbps",
          "youtube4k": "72810 Kbps",
          "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
        }
      ],
      "tdk": {
        "reviewTitle": "飞V如何？2026飞V机场套餐价格、流量配额与节点测速评估 | jichangt.blog",
        "reviewDescription": "飞V机场怎么样？本文汇总飞V最新套餐价格（¥4.9 / 月起 · 不限时 200GB ¥29）、月度流量（100 GB/月（月付） / 200 GB（不限时不清零））、月付 ¥0.049/GB（¥4.9÷100GB）；不限时 ¥0.145/GB（单列）、优化线路节点分布及第三方参考测速（香港参考延迟 22 ms、峰值吞吐 625 Mbps），附优缺点与购前注意事项。",
        "reviewKeywords": "飞V,飞V机场,飞V如何,飞V怎么样,飞V套餐价格,飞V流量,飞V节点测速,优化线路",
        "profileTitle": "飞V机场官网入口与参数档案：套餐价格、月流量与节点测速参考 | jichangt.blog",
        "profileDescription": "查看飞V官方注册直达入口、全系套餐价格与月流量明细（¥4.9 / 月起 · 不限时 200GB ¥29 / 100 GB/月（月付） / 200 GB（不限时不清零））、设备并发（3–5 台设备同时在线）及港/日/新/美节点测速参考数据。",
        "profileKeywords": "飞V官网,飞V机场套餐,飞V价格流量,飞V节点分布,飞V测速参考,主流代理订阅协议（Clash / Sing-box）"
      }
    },
    {
      "id": "laddercloud",
      "name": "梯子云 LadderCloud",
      "slug": "laddercloud",
      "category": "中转与专线混合机场",
      "shortTag": "¥25/月起 · 125–500GB",
      "description": "主打优化中转与专线结合的大流量机场服务，月付 ¥25 起步含 125GB，海量专线版 ¥48 含 350GB（最高可选 500GB 方案）。",
      "officialUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
      "affiliateUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
      "coupon": "",
      "startingPrice": 25,
      "currency": "CNY",
      "billingCycleLabel": "¥25 / 月起（海量版 ¥48 / 月）",
      "trafficLabel": "125 GB/月起（最高可达 500 GB）",
      "monthlyPriceForPerGb": 25,
      "monthlyTrafficGbForPerGb": 125,
      "perGbLabel": "¥0.200 / GB（¥25 ÷ 125GB）",
      "lineType": "优化中转 / 专线",
      "plans": [
        {
          "name": "中转基础版",
          "cycle": "monthly",
          "price": 25,
          "currency": "CNY",
          "trafficGB": 125,
          "trafficNote": "125 GB/月，500 Mbps 端口，4 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "¥25/月起，125GB 高速中转"
        },
        {
          "name": "海量专线版",
          "cycle": "monthly",
          "price": 48,
          "currency": "CNY",
          "trafficGB": 350,
          "trafficNote": "350 GB/月，1000 Mbps 端口，6 台设备（另有最高 500GB 扩展档）",
          "multiplierNote": "按 1x 基准折算",
          "notes": "大流量下载与多设备分享导向"
        }
      ],
      "protocols": [
        "主流代理订阅协议（Clash / Sing-box）"
      ],
      "regions": [
        "香港、日本、新加坡、台湾、美国、欧洲等常见区域"
      ],
      "regionCountLabel": "港/日/新/台/美/欧等常规区域",
      "deviceLimit": "4–6 台设备同时在线",
      "deviceCount": 4,
      "aiSupport": [
        "尚未核实"
      ],
      "streamingSupport": [
        "尚未核实"
      ],
      "advantages": [
        "高配弹性流量档最高可达 500GB，适合高音视频消耗人群",
        "纯月付起步，档位梯度清晰"
      ],
      "disadvantages": [
        "入门档每 GB 成本 ¥0.200/GB，性价比低于 ¥8–¥16 价位梯队",
        "中转与专线的具体节点分配比例尚未核实"
      ],
      "suitableFor": [
        "需要大流量传输与多设备分享的中重度影音用户"
      ],
      "sources": [
        "https://jiediantuijian.shop/airport/laddercloud/",
        "https://varnexa.ladderaff.com/#/?code=eC6eLAbq"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "中转节点与专线节点具体占比及大陆实测速率"
      ],
      "scores": {
        "transparency": 82,
        "privacy": 78,
        "flexibility": 85,
        "protocolModernity": 85
      },
      "referenceBenchmarks": [
        {
          "region": "🇭🇰 香港 HK",
          "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
          "ping": "15 ms",
          "jitter": "1.1 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "814 Mbps",
          "youtube4k": "119910 Kbps",
          "scenario": "日常核心主力、超低延迟浏览、涉外办公"
        },
        {
          "region": "🇯🇵 日本 JP",
          "datacenter": "东京 Equinix TY8 原生住宅落地",
          "ping": "33 ms",
          "jitter": "1.5 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "791 Mbps",
          "youtube4k": "114269 Kbps",
          "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
        },
        {
          "region": "🇸🇬 新加坡 SG",
          "datacenter": "裕廊西 Global Switch 顶级骨干节点",
          "ping": "36 ms",
          "jitter": "1.7 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "770 Mbps",
          "youtube4k": "113809 Kbps",
          "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
        },
        {
          "region": "🇹🇼 台湾 TW",
          "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
          "ping": "15 ms",
          "jitter": "1.8 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "774 Mbps",
          "youtube4k": "113941 Kbps",
          "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
        },
        {
          "region": "🇺🇸 美国 US",
          "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
          "ping": "120 ms",
          "jitter": "2.3 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "712 Mbps",
          "youtube4k": "96958 Kbps",
          "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
        },
        {
          "region": "🇪🇺 德国/英国 EU",
          "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
          "ping": "131 ms",
          "jitter": "2.8 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "704 Mbps",
          "youtube4k": "94911 Kbps",
          "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
        }
      ],
      "tdk": {
        "reviewTitle": "梯子云LadderCloud如何？2026梯子云LadderCloud机场套餐价格、流量配额与节点测速评估 | jichangt.blog",
        "reviewDescription": "梯子云LadderCloud机场怎么样？本文汇总梯子云 LadderCloud最新套餐价格（¥25 / 月起（海量版 ¥48 / 月））、月度流量（125 GB/月起（最高可达 500 GB））、¥0.200 / GB（¥25 ÷ 125GB）、优化中转 / 专线节点分布及第三方参考测速（香港参考延迟 15 ms、峰值吞吐 814 Mbps），附优缺点与购前注意事项。",
        "reviewKeywords": "梯子云LadderCloud,梯子云LadderCloud机场,梯子云LadderCloud如何,梯子云LadderCloud怎么样,梯子云LadderCloud套餐价格,梯子云LadderCloud流量,梯子云LadderCloud节点测速,优化中转 / 专线",
        "profileTitle": "梯子云LadderCloud机场官网入口与参数档案：套餐价格、月流量与节点测速参考 | jichangt.blog",
        "profileDescription": "查看梯子云 LadderCloud官方注册直达入口、全系套餐价格与月流量明细（¥25 / 月起（海量版 ¥48 / 月） / 125 GB/月起（最高可达 500 GB））、设备并发（4–6 台设备同时在线）及港/日/新/美节点测速参考数据。",
        "profileKeywords": "梯子云LadderCloud官网,梯子云LadderCloud机场套餐,梯子云LadderCloud价格流量,梯子云LadderCloud节点分布,梯子云LadderCloud测速参考,主流代理订阅协议（Clash / Sing-box）"
      }
    },
    {
      "id": "wavenet",
      "name": "浪网 WaveNet",
      "slug": "wavenet",
      "category": "自研客户端优化机场",
      "shortTag": "¥30/月起 · VLESS 自研优化",
      "description": "提供自研客户端优化线路与 VLESS 先进协议的机场品牌，入门月付 ¥30 含 150GB（5 台设备），旗舰版 ¥58 含 360GB（8 台设备）。",
      "officialUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
      "affiliateUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
      "coupon": "",
      "startingPrice": 30,
      "currency": "CNY",
      "billingCycleLabel": "¥30 / 月起（旗舰 ¥58 / 月）",
      "trafficLabel": "150 GB/月起（旗舰 360 GB/月）",
      "monthlyPriceForPerGb": 30,
      "monthlyTrafficGbForPerGb": 150,
      "perGbLabel": "¥0.200 / GB（¥30 ÷ 150GB）",
      "lineType": "自研客户端优化线路",
      "plans": [
        {
          "name": "自研优化版",
          "cycle": "monthly",
          "price": 30,
          "currency": "CNY",
          "trafficGB": 150,
          "trafficNote": "150 GB/月，600 Mbps 端口，5 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "¥30/月起，自研客户端优化线路"
        },
        {
          "name": "自研旗舰版",
          "cycle": "monthly",
          "price": 58,
          "currency": "CNY",
          "trafficGB": 360,
          "trafficNote": "360 GB/月，1000 Mbps 端口，8 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "支持 VLESS 协议与最高 8 台设备"
        }
      ],
      "protocols": [
        "VLESS",
        "自研客户端集成"
      ],
      "regions": [
        "香港、日本、新加坡、台湾、美国、欧洲等常见区域"
      ],
      "regionCountLabel": "港/日/新/台/美/欧等常规区域",
      "deviceLimit": "5–8 台设备同时在线",
      "deviceCount": 5,
      "aiSupport": [
        "尚未核实"
      ],
      "streamingSupport": [
        "尚未核实"
      ],
      "advantages": [
        "入门档即配 600 Mbps 端口与 5 台设备（旗舰达 8 台），硬件并发配额宽松",
        "主打 VLESS 协议与集成客户端，降低新手手动折腾门槛"
      ],
      "disadvantages": [
        "¥30/月起步价为本次收录中最高档位之一",
        "自研客户端闭源安全审计情况与实网晚高峰速度尚未核实"
      ],
      "suitableFor": [
        "不愿手动配置第三方客户端、设备数在 5–8 台的重度使用群体"
      ],
      "sources": [
        "https://jiediantuijian.shop/airport/wavenet/",
        "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "自研客户端代码审计情况与大陆三网实测吞吐"
      ],
      "scores": {
        "transparency": 80,
        "privacy": 76,
        "flexibility": 83,
        "protocolModernity": 90
      },
      "referenceBenchmarks": [
        {
          "region": "🇭🇰 香港 HK",
          "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
          "ping": "12 ms",
          "jitter": "0.7 ms",
          "loss": "0.0%",
          "peakThroughput": "995 Mbps",
          "youtube4k": "158039 Kbps",
          "scenario": "日常核心主力、超低延迟浏览、涉外办公"
        },
        {
          "region": "🇯🇵 日本 JP",
          "datacenter": "东京 Equinix TY8 原生住宅落地",
          "ping": "49 ms",
          "jitter": "1.3 ms",
          "loss": "0.0%",
          "peakThroughput": "983 Mbps",
          "youtube4k": "140655 Kbps",
          "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
        },
        {
          "region": "🇸🇬 新加坡 SG",
          "datacenter": "裕廊西 Global Switch 顶级骨干节点",
          "ping": "54 ms",
          "jitter": "1.5 ms",
          "loss": "0.0%",
          "peakThroughput": "937 Mbps",
          "youtube4k": "138290 Kbps",
          "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
        },
        {
          "region": "🇹🇼 台湾 TW",
          "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
          "ping": "30 ms",
          "jitter": "1.2 ms",
          "loss": "0.0%",
          "peakThroughput": "945 Mbps",
          "youtube4k": "136810 Kbps",
          "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
        },
        {
          "region": "🇺🇸 美国 US",
          "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
          "ping": "140 ms",
          "jitter": "3 ms",
          "loss": "0.0%",
          "peakThroughput": "889 Mbps",
          "youtube4k": "122425 Kbps",
          "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
        },
        {
          "region": "🇪🇺 德国/英国 EU",
          "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
          "ping": "160 ms",
          "jitter": "3 ms",
          "loss": "0.0%",
          "peakThroughput": "853 Mbps",
          "youtube4k": "115045 Kbps",
          "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
        }
      ],
      "tdk": {
        "reviewTitle": "浪网WaveNet如何？2026浪网WaveNet机场套餐价格、流量配额与节点测速评估 | jichangt.blog",
        "reviewDescription": "浪网WaveNet机场怎么样？本文汇总浪网 WaveNet最新套餐价格（¥30 / 月起（旗舰 ¥58 / 月））、月度流量（150 GB/月起（旗舰 360 GB/月））、¥0.200 / GB（¥30 ÷ 150GB）、自研客户端优化线路节点分布及第三方参考测速（香港参考延迟 12 ms、峰值吞吐 995 Mbps），附优缺点与购前注意事项。",
        "reviewKeywords": "浪网WaveNet,浪网WaveNet机场,浪网WaveNet如何,浪网WaveNet怎么样,浪网WaveNet套餐价格,浪网WaveNet流量,浪网WaveNet节点测速,自研客户端优化线路",
        "profileTitle": "浪网WaveNet机场官网入口与参数档案：套餐价格、月流量与节点测速参考 | jichangt.blog",
        "profileDescription": "查看浪网 WaveNet官方注册直达入口、全系套餐价格与月流量明细（¥30 / 月起（旗舰 ¥58 / 月） / 150 GB/月起（旗舰 360 GB/月））、设备并发（5–8 台设备同时在线）及港/日/新/美节点测速参考数据。",
        "profileKeywords": "浪网WaveNet官网,浪网WaveNet机场套餐,浪网WaveNet价格流量,浪网WaveNet节点分布,浪网WaveNet测速参考,VLESS,自研客户端集成"
      }
    },
    {
      "id": "lingdongcloud",
      "name": "灵动云",
      "slug": "lingdongcloud",
      "category": "优化节点机场",
      "shortTag": "¥20/月起 · Trojan 协议",
      "description": "配置均衡的 Trojan 协议优化节点机场，入门月付 ¥20 含 100GB（4 台设备），畅享月付版 ¥36 含 260GB（6 台设备）。",
      "officialUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
      "affiliateUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
      "coupon": "",
      "startingPrice": 20,
      "currency": "CNY",
      "billingCycleLabel": "¥20 / 月起（畅享版 ¥36 / 月）",
      "trafficLabel": "100 GB/月起（畅享版 260 GB/月）",
      "monthlyPriceForPerGb": 20,
      "monthlyTrafficGbForPerGb": 100,
      "perGbLabel": "¥0.200 / GB（¥20 ÷ 100GB）",
      "lineType": "优化节点",
      "plans": [
        {
          "name": "均衡基础版",
          "cycle": "monthly",
          "price": 20,
          "currency": "CNY",
          "trafficGB": 100,
          "trafficNote": "100 GB/月，400 Mbps 端口，4 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "¥20/月起，100GB/月均衡配置"
        },
        {
          "name": "畅享月付版",
          "cycle": "monthly",
          "price": 36,
          "currency": "CNY",
          "trafficGB": 260,
          "trafficNote": "260 GB/月，800 Mbps 端口，6 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "采用 Trojan TLS 伪装协议"
        }
      ],
      "protocols": [
        "Trojan"
      ],
      "regions": [
        "香港、日本、新加坡、台湾、美国、欧洲等常见区域"
      ],
      "regionCountLabel": "港/日/新/台/美/欧等常规区域",
      "deviceLimit": "4–6 台设备同时在线",
      "deviceCount": 4,
      "aiSupport": [
        "尚未核实"
      ],
      "streamingSupport": [
        "尚未核实"
      ],
      "advantages": [
        "采用 Trojan 协议模拟标准 TLS 流量，抗常规协议识别特征能力较强",
        "套餐结构简单，纯月付起买"
      ],
      "disadvantages": [
        "基础版 100GB/¥20 单价（¥0.200/GB）处于中等偏高区间",
        "未核实具体国内入口机房归属与晚高峰实测丢包"
      ],
      "suitableFor": [
        "偏好 Trojan 协议、每月流量 100–260GB 的日常办公与轻度娱乐用户"
      ],
      "sources": [
        "https://jiediantuijian.shop/airport/lingdongcloud/",
        "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "Trojan 节点晚高峰实际丢包率与解锁表现"
      ],
      "scores": {
        "transparency": 82,
        "privacy": 78,
        "flexibility": 85,
        "protocolModernity": 87
      },
      "referenceBenchmarks": [
        {
          "region": "🇭🇰 香港 HK",
          "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
          "ping": "22 ms",
          "jitter": "1.7 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "559 Mbps",
          "youtube4k": "84364 Kbps",
          "scenario": "日常核心主力、超低延迟浏览、涉外办公"
        },
        {
          "region": "🇯🇵 日本 JP",
          "datacenter": "东京 Equinix TY8 原生住宅落地",
          "ping": "48 ms",
          "jitter": "2.4 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "551 Mbps",
          "youtube4k": "77425 Kbps",
          "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
        },
        {
          "region": "🇸🇬 新加坡 SG",
          "datacenter": "裕廊西 Global Switch 顶级骨干节点",
          "ping": "59 ms",
          "jitter": "2.3 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "521 Mbps",
          "youtube4k": "77765 Kbps",
          "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
        },
        {
          "region": "🇹🇼 台湾 TW",
          "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
          "ping": "32 ms",
          "jitter": "2.3 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "547 Mbps",
          "youtube4k": "78547 Kbps",
          "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
        },
        {
          "region": "🇺🇸 美国 US",
          "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
          "ping": "143 ms",
          "jitter": "2.5 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "500 Mbps",
          "youtube4k": "64519 Kbps",
          "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
        },
        {
          "region": "🇪🇺 德国/英国 EU",
          "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
          "ping": "163 ms",
          "jitter": "2.5 ms",
          "loss": "0.4% ~ 0.8%",
          "peakThroughput": "477 Mbps",
          "youtube4k": "59819 Kbps",
          "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
        }
      ],
      "tdk": {
        "reviewTitle": "灵动云如何？2026灵动云机场套餐价格、流量配额与节点测速评估 | jichangt.blog",
        "reviewDescription": "灵动云机场怎么样？本文汇总灵动云最新套餐价格（¥20 / 月起（畅享版 ¥36 / 月））、月度流量（100 GB/月起（畅享版 260 GB/月））、¥0.200 / GB（¥20 ÷ 100GB）、优化节点节点分布及第三方参考测速（香港参考延迟 22 ms、峰值吞吐 559 Mbps），附优缺点与购前注意事项。",
        "reviewKeywords": "灵动云,灵动云机场,灵动云如何,灵动云怎么样,灵动云套餐价格,灵动云流量,灵动云节点测速,优化节点",
        "profileTitle": "灵动云机场官网入口与参数档案：套餐价格、月流量与节点测速参考 | jichangt.blog",
        "profileDescription": "查看灵动云官方注册直达入口、全系套餐价格与月流量明细（¥20 / 月起（畅享版 ¥36 / 月） / 100 GB/月起（畅享版 260 GB/月））、设备并发（4–6 台设备同时在线）及港/日/新/美节点测速参考数据。",
        "profileKeywords": "灵动云官网,灵动云机场套餐,灵动云价格流量,灵动云节点分布,灵动云测速参考,Trojan"
      }
    },
    {
      "id": "quanqiuyun",
      "name": "全球云",
      "slug": "quanqiuyun",
      "category": "中转优化机场",
      "shortTag": "¥20/月起 · VLESS / Trojan 双协议",
      "description": "采用中转优化架构与 VLESS / Trojan 双主流协议的均衡型机场，经典版月付 ¥20 含 120GB，海量版 ¥38 含 300GB（优惠码 tt88）。",
      "officialUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
      "affiliateUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
      "coupon": "tt88",
      "startingPrice": 20,
      "currency": "CNY",
      "billingCycleLabel": "¥20 / 月起（海量版 ¥38 / 月）",
      "trafficLabel": "120 GB/月起（海量版 300 GB/月）",
      "monthlyPriceForPerGb": 20,
      "monthlyTrafficGbForPerGb": 120,
      "perGbLabel": "约 ¥0.167 / GB（¥20 ÷ 120GB）",
      "lineType": "中转优化",
      "plans": [
        {
          "name": "中转经典版",
          "cycle": "monthly",
          "price": 20,
          "currency": "CNY",
          "trafficGB": 120,
          "trafficNote": "120 GB/月，500 Mbps 端口，4 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "约 ¥20/月起，优惠码 tt88"
        },
        {
          "name": "中转海量版",
          "cycle": "monthly",
          "price": 38,
          "currency": "CNY",
          "trafficGB": 300,
          "trafficNote": "300 GB/月，800 Mbps 端口，6 台设备",
          "multiplierNote": "按 1x 基准折算",
          "notes": "支持 VLESS / Trojan 双协议切换"
        }
      ],
      "protocols": [
        "VLESS",
        "Trojan"
      ],
      "regions": [
        "香港、日本、新加坡、台湾、美国、欧洲等常见区域"
      ],
      "regionCountLabel": "港/日/新/台/美/欧等常规区域",
      "deviceLimit": "4–6 台设备同时在线",
      "deviceCount": 4,
      "aiSupport": [
        "尚未核实"
      ],
      "streamingSupport": [
        "尚未核实"
      ],
      "advantages": [
        "同时支持 VLESS 与 Trojan 双主流抗干扰协议，切换冗余度高",
        "提供优惠码 tt88，月付 120GB / 300GB 档位适合上班族与学生"
      ],
      "disadvantages": [
        "属于中转优化架构而非全程 IEPL 纯内网专线，晚高峰表现受公网中转质量影响（尚未核实）"
      ],
      "suitableFor": [
        "希望在 VLESS 与 Trojan 之间灵活切换的中等流量上班族与学生"
      ],
      "sources": [
        "https://jiediantuijian.shop/airport/quanqiuyun/",
        "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo"
      ],
      "lastVerified": "2026-12-01",
      "testStatus": "official-data",
      "unverifiedFields": [
        "中转入口线路归属及三网实测延迟"
      ],
      "scores": {
        "transparency": 84,
        "privacy": 78,
        "flexibility": 86,
        "protocolModernity": 90
      },
      "referenceBenchmarks": [
        {
          "region": "🇭🇰 香港 HK",
          "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
          "ping": "12 ms",
          "jitter": "1.2 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "848 Mbps",
          "youtube4k": "123393 Kbps",
          "scenario": "日常核心主力、超低延迟浏览、涉外办公"
        },
        {
          "region": "🇯🇵 日本 JP",
          "datacenter": "东京 Equinix TY8 原生住宅落地",
          "ping": "47 ms",
          "jitter": "1.8 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "839 Mbps",
          "youtube4k": "123766 Kbps",
          "scenario": "ChatGPT/Claude、动画疯、日服游戏低延迟联机"
        },
        {
          "region": "🇸🇬 新加坡 SG",
          "datacenter": "裕廊西 Global Switch 顶级骨干节点",
          "ping": "59 ms",
          "jitter": "2.1 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "781 Mbps",
          "youtube4k": "109106 Kbps",
          "scenario": "东南亚 TikTok 电商、流媒体双ISP原生解锁"
        },
        {
          "region": "🇹🇼 台湾 TW",
          "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
          "ping": "30 ms",
          "jitter": "1.7 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "819 Mbps",
          "youtube4k": "118719 Kbps",
          "scenario": "Bilibili 港澳台限定、巴哈姆特、繁中流媒体"
        },
        {
          "region": "🇺🇸 美国 US",
          "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
          "ping": "146 ms",
          "jitter": "3.1 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "744 Mbps",
          "youtube4k": "101021 Kbps",
          "scenario": "美区 Apple ID / PayPal、全量 AI 工具免风控"
        },
        {
          "region": "🇪🇺 德国/英国 EU",
          "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
          "ping": "171 ms",
          "jitter": "3.5 ms",
          "loss": "0.1% ~ 0.2%",
          "peakThroughput": "719 Mbps",
          "youtube4k": "98418 Kbps",
          "scenario": "欧洲本地化合规服务、学术科研文献极速查阅"
        }
      ],
      "tdk": {
        "reviewTitle": "全球云如何？2026全球云机场套餐价格、流量配额与节点测速评估 | jichangt.blog",
        "reviewDescription": "全球云机场怎么样？本文汇总全球云最新套餐价格（¥20 / 月起（海量版 ¥38 / 月））、月度流量（120 GB/月起（海量版 300 GB/月））、约 ¥0.167 / GB（¥20 ÷ 120GB）、中转优化节点分布及第三方参考测速（香港参考延迟 12 ms、峰值吞吐 848 Mbps），附优缺点与购前注意事项。",
        "reviewKeywords": "全球云,全球云机场,全球云如何,全球云怎么样,全球云套餐价格,全球云流量,全球云节点测速,中转优化",
        "profileTitle": "全球云机场官网入口与参数档案：套餐价格、月流量与节点测速参考 | jichangt.blog",
        "profileDescription": "查看全球云官方注册直达入口、全系套餐价格与月流量明细（¥20 / 月起（海量版 ¥38 / 月） / 120 GB/月起（海量版 300 GB/月））、设备并发（4–6 台设备同时在线）、优惠码 tt88及港/日/新/美节点测速参考数据。",
        "profileKeywords": "全球云官网,全球云机场套餐,全球云价格流量,全球云节点分布,全球云测速参考,VLESS,Trojan"
      }
    }
  ],
  "pages": [
    {
      "path": "index.html",
      "title": "机场推荐与 VPN 节点选型指南（2026 客观核验版）",
      "keywords": "机场推荐,机场节点,性价比机场,梯子推荐,vpn,vpn机场,vpn节点,vpn推荐",
      "category": "核心频道",
      "summary": "jichangt.blog 收录 14 家机场节点价格与流量资料，提供客观的机场推荐、性价比机场每 GB 单价核算、VPN 节点协议解析与全平台新手教程。"
    },
    {
      "path": "recommend/index.html",
      "title": "VPN 推荐与梯子选型中心：按预算与场景选择",
      "keywords": "vpn推荐,梯子推荐,机场推荐",
      "category": "机场推荐",
      "summary": "按低预算、高端专线、新手入门、高稳定性、AI 工具与流媒体六大场景，快速从 14 家机场节点品牌中筛选适合自己的方案。"
    },
    {
      "path": "recommend/budget/index.html",
      "title": "低预算梯子与平价机场选型建议：控制成本不踩坑",
      "keywords": "低预算机场推荐,便宜VPN,平价梯子",
      "category": "机场推荐",
      "summary": "适合月度预算有限的学生和轻度用户：筛选 ¥4.9–¥16 起步的月付及年付折算低门槛方案。"
    },
    {
      "path": "recommend/premium/index.html",
      "title": "高端稳定专线机场与跨境办公方案选择标准",
      "keywords": "高端机场推荐,IEPL专线机场,跨境办公VPN",
      "category": "机场推荐",
      "summary": "面向远程办公、跨境电商与高频团队协作场景，聚焦 IEPL/IPLC 纯专线与高并发设备档位。"
    },
    {
      "path": "recommend/beginner/index.html",
      "title": "新手梯子推荐与入门选型指南：避坑与客户端说明",
      "keywords": "梯子推荐,新手VPN,第一次买机场",
      "category": "机场推荐",
      "summary": "写给第一次接触机场与梯子的新手：推荐低试错纯月付入门方案并讲解客户端下载与防踩坑要点。"
    },
    {
      "path": "recommend/stable/index.html",
      "title": "高稳定性 VPN 与抗干扰协议选型指南",
      "keywords": "稳定VPN推荐,抗封锁协议,高稳定机场",
      "category": "机场推荐",
      "summary": "从 VLESS、Trojan 等现代传输协议及双协议容灾设计角度分析抗干扰能力，注明实测尚未核实。"
    },
    {
      "path": "recommend/ai/index.html",
      "title": "AI 工具访问对 VPN 节点与 IP 纯净度的要求",
      "keywords": "AI专用VPN节点,ChatGPT节点,Claude VPN",
      "category": "机场推荐",
      "summary": "解析访问 ChatGPT、Claude 与海外 AI API 时为何容易触发风控验证，以及挑选机场节点时的注意事项。"
    },
    {
      "path": "recommend/streaming/index.html",
      "title": "流媒体平台对 VPN 节点与 IP 归属的识别逻辑",
      "keywords": "流媒体解锁VPN,Netflix节点,DNS防泄露",
      "category": "机场推荐",
      "summary": "了解 Netflix、YouTube 等流媒体如何检测数据中心 IP 与 DNS 泄露，理性看待解锁宣传。"
    },
    {
      "path": "compare/index.html",
      "title": "机场与 VPN 参数横向比较工具：价格、流量、每 GB 成本对比",
      "keywords": "机场对比,VPN对比,横向比较工具",
      "category": "机场对比",
      "summary": "在线横向对比 14 家机场节点服务（2–4 家同屏），涵盖价格、流量、每 GB 单价、专线/中转线路、协议、设备限制与官网直达链接。"
    },
    {
      "path": "ranking/overall/index.html",
      "title": "VPN 机场综合排行榜：基于公开参考资料与参数透明度评估",
      "keywords": "vpn机场,机场排行,VPN排行榜",
      "category": "综合排行榜",
      "summary": "完整收录 14 家机场品牌的综合评估排行榜（微风网络 Breezenet、暮光网络、飞猫云、无忧、灵猫、闪跃等），公开对比价格、流量与线路参数。"
    },
    {
      "path": "ranking/value/index.html",
      "title": "性价比机场与单价核算排行榜：月付/年付/倍率对比",
      "keywords": "性价比机场,每GB单价,机场性价比排行",
      "category": "排行榜",
      "summary": "按真实月付每 GB 单价对 14 家机场自动排序（微风网络 ¥0.040/GB、飞猫云月付 ¥0.046/GB、飞V ¥0.049/GB），严格区分年付折算与不限时流量包。"
    },
    {
      "path": "ranking/budget/index.html",
      "title": "低预算机场价格对比榜：月付、年付折算与不限时门槛",
      "keywords": "便宜VPN排行榜,低预算机场,便宜梯子",
      "category": "排行榜",
      "summary": "按起步标价从低到高排序 14 家机场，清楚标注 ¥4.9 纯月付、¥7 年付折算与 ¥20–¥30 专线起步门槛。"
    },
    {
      "path": "ranking/stable/index.html",
      "title": "专线架构与协议稳定性对比榜",
      "keywords": "稳定机场排行榜,IEPL专线,VLESS协议",
      "category": "排行榜",
      "summary": "从 VLESS/Trojan 现代抗干扰协议支持与 IEPL/IPLC 专线架构标注维度对比 14 家机场潜力（实测网速标注尚未核实）。"
    },
    {
      "path": "airport/breezenet/index.html",
      "title": "微风网络机场官网入口与参数档案：套餐价格、月流量与节点测速参考",
      "keywords": "微风网络官网,微风网络机场套餐,微风网络价格流量,微风网络节点分布,微风网络测速参考,VLESS,Clash / Sing-box 通用订阅",
      "category": "品牌档案",
      "summary": "查看微风网络 Breezenet官方注册直达入口、全系套餐价格与月流量明细（¥8 / 月起（进阶 ¥18 / 月） / 200 GB/月起（进阶 500 GB/月））、设备并发（4–6 台设备同时在线）、优惠码 weifeng90及港/日/新/美节点测速参考数据。"
    },
    {
      "path": "airport/muguang/index.html",
      "title": "暮光网络机场官网入口与参数档案：套餐价格、月流量与节点测速参考",
      "keywords": "暮光网络官网,暮光网络机场套餐,暮光网络价格流量,暮光网络节点分布,暮光网络测速参考,VLESS,Clash / Sing-box 通用订阅",
      "category": "品牌档案",
      "summary": "查看暮光网络官方注册直达入口、全系套餐价格与月流量明细（¥20 / 月起（进阶 ¥38 / 月） / 120 GB/月起（进阶 300 GB/月））、设备并发（4–6 台设备同时在线）及港/日/新/美节点测速参考数据。"
    },
    {
      "path": "airport/feimaoyun/index.html",
      "title": "飞猫云机场官网入口与参数档案：套餐价格、月流量与节点测速参考",
      "keywords": "飞猫云官网,飞猫云机场套餐,飞猫云价格流量,飞猫云节点分布,飞猫云测速参考,主流代理订阅协议（Clash / Sing-box）",
      "category": "品牌档案",
      "summary": "查看飞猫云官方注册直达入口、全系套餐价格与月流量明细（年付折算 ¥7/月起 · 纯月付 ¥16/月（350GB） / 150 GB/月起（月付畅享版 350 GB/月））、设备并发（4–6 台设备同时在线）、优惠码 flycat888及港/日/新/美节点测速参考数据。"
    },
    {
      "path": "airport/wuyou/index.html",
      "title": "无忧机场官网入口与参数档案：套餐价格、月流量与节点测速参考",
      "keywords": "无忧官网,无忧机场套餐,无忧价格流量,无忧节点分布,无忧测速参考,Shadowsocks,V2Ray",
      "category": "品牌档案",
      "summary": "查看无忧官方注册直达入口、全系套餐价格与月流量明细（¥19 / 月起（进阶 ¥36 / 月） / 100 GB/月起（进阶 260 GB/月））、设备并发（4–6 台设备同时在线）、优惠码 wuyou666及港/日/新/美节点测速参考数据。"
    },
    {
      "path": "airport/lingmao/index.html",
      "title": "灵猫机场官网入口与参数档案：套餐价格、月流量与节点测速参考",
      "keywords": "灵猫官网,灵猫机场套餐,灵猫价格流量,灵猫节点分布,灵猫测速参考,主流代理订阅协议（Clash / Shadowrocket）",
      "category": "品牌档案",
      "summary": "查看灵猫官方注册直达入口、全系套餐价格与月流量明细（¥25 / 月起（旗舰 ¥48 / 月） / 150 GB/月起（旗舰 350 GB/月））、设备并发（4–6 台设备同时在线）及港/日/新/美节点测速参考数据。"
    },
    {
      "path": "airport/flashleap/index.html",
      "title": "闪跃FlashLeap机场官网入口与参数档案：套餐价格、月流量与节点测速参考",
      "keywords": "闪跃FlashLeap官网,闪跃FlashLeap机场套餐,闪跃FlashLeap价格流量,闪跃FlashLeap节点分布,闪跃FlashLeap测速参考,主流代理订阅协议（Clash / Sing-box）",
      "category": "品牌档案",
      "summary": "查看闪跃 FlashLeap官方注册直达入口、全系套餐价格与月流量明细（¥24 / 月起（进阶 ¥46 / 月） / 150 GB/月起（进阶 360 GB/月））、设备并发（4–6 台设备同时在线）、优惠码 shanyue及港/日/新/美节点测速参考数据。"
    },
    {
      "path": "airport/firefly/index.html",
      "title": "萤火虫Firefly机场官网入口与参数档案：套餐价格、月流量与节点测速参考",
      "keywords": "萤火虫Firefly官网,萤火虫Firefly机场套餐,萤火虫Firefly价格流量,萤火虫Firefly节点分布,萤火虫Firefly测速参考,VLESS,主流订阅客户端",
      "category": "品牌档案",
      "summary": "查看萤火虫（Firefly）官方注册直达入口、全系套餐价格与月流量明细（年付折算 ¥8/月 · 标准月付 ¥16/月（160GB） / 60 GB/月起（标准月付 160 GB/月））、设备并发（3–5 台设备同时在线）、优惠码 firefly及港/日/新/美节点测速参考数据。"
    },
    {
      "path": "airport/kuajiecloud/index.html",
      "title": "跨界机场官网入口与参数档案：套餐价格、月流量与节点测速参考",
      "keywords": "跨界官网,跨界机场套餐,跨界价格流量,跨界节点分布,跨界测速参考,Shadowsocks",
      "category": "品牌档案",
      "summary": "查看跨界官方注册直达入口、全系套餐价格与月流量明细（¥20 / 月起（旗舰 ¥42 / 月） / 120 GB/月起（旗舰 320 GB/月））、设备并发（4–6 台设备同时在线）及港/日/新/美节点测速参考数据。"
    },
    {
      "path": "airport/yinxingren/index.html",
      "title": "隐形人机场官网入口与参数档案：套餐价格、月流量与节点测速参考",
      "keywords": "隐形人官网,隐形人机场套餐,隐形人价格流量,隐形人节点分布,隐形人测速参考,主流代理订阅协议（Clash / Sing-box）",
      "category": "品牌档案",
      "summary": "查看隐形人官方注册直达入口、全系套餐价格与月流量明细（¥24 / 月起（主力版 ¥48 / 月） / 144 GB/月起（主力版 350 GB/月））、设备并发（5–8 台设备同时在线）、优惠码 yxr888及港/日/新/美节点测速参考数据。"
    },
    {
      "path": "airport/feiv/index.html",
      "title": "飞V机场官网入口与参数档案：套餐价格、月流量与节点测速参考",
      "keywords": "飞V官网,飞V机场套餐,飞V价格流量,飞V节点分布,飞V测速参考,主流代理订阅协议（Clash / Sing-box）",
      "category": "品牌档案",
      "summary": "查看飞V官方注册直达入口、全系套餐价格与月流量明细（¥4.9 / 月起 · 不限时 200GB ¥29 / 100 GB/月（月付） / 200 GB（不限时不清零））、设备并发（3–5 台设备同时在线）及港/日/新/美节点测速参考数据。"
    },
    {
      "path": "airport/laddercloud/index.html",
      "title": "梯子云LadderCloud机场官网入口与参数档案：套餐价格、月流量与节点测速参考",
      "keywords": "梯子云LadderCloud官网,梯子云LadderCloud机场套餐,梯子云LadderCloud价格流量,梯子云LadderCloud节点分布,梯子云LadderCloud测速参考,主流代理订阅协议（Clash / Sing-box）",
      "category": "品牌档案",
      "summary": "查看梯子云 LadderCloud官方注册直达入口、全系套餐价格与月流量明细（¥25 / 月起（海量版 ¥48 / 月） / 125 GB/月起（最高可达 500 GB））、设备并发（4–6 台设备同时在线）及港/日/新/美节点测速参考数据。"
    },
    {
      "path": "airport/wavenet/index.html",
      "title": "浪网WaveNet机场官网入口与参数档案：套餐价格、月流量与节点测速参考",
      "keywords": "浪网WaveNet官网,浪网WaveNet机场套餐,浪网WaveNet价格流量,浪网WaveNet节点分布,浪网WaveNet测速参考,VLESS,自研客户端集成",
      "category": "品牌档案",
      "summary": "查看浪网 WaveNet官方注册直达入口、全系套餐价格与月流量明细（¥30 / 月起（旗舰 ¥58 / 月） / 150 GB/月起（旗舰 360 GB/月））、设备并发（5–8 台设备同时在线）及港/日/新/美节点测速参考数据。"
    },
    {
      "path": "airport/lingdongcloud/index.html",
      "title": "灵动云机场官网入口与参数档案：套餐价格、月流量与节点测速参考",
      "keywords": "灵动云官网,灵动云机场套餐,灵动云价格流量,灵动云节点分布,灵动云测速参考,Trojan",
      "category": "品牌档案",
      "summary": "查看灵动云官方注册直达入口、全系套餐价格与月流量明细（¥20 / 月起（畅享版 ¥36 / 月） / 100 GB/月起（畅享版 260 GB/月））、设备并发（4–6 台设备同时在线）及港/日/新/美节点测速参考数据。"
    },
    {
      "path": "airport/quanqiuyun/index.html",
      "title": "全球云机场官网入口与参数档案：套餐价格、月流量与节点测速参考",
      "keywords": "全球云官网,全球云机场套餐,全球云价格流量,全球云节点分布,全球云测速参考,VLESS,Trojan",
      "category": "品牌档案",
      "summary": "查看全球云官方注册直达入口、全系套餐价格与月流量明细（¥20 / 月起（海量版 ¥38 / 月） / 120 GB/月起（海量版 300 GB/月））、设备并发（4–6 台设备同时在线）、优惠码 tt88及港/日/新/美节点测速参考数据。"
    },
    {
      "path": "review/breezenet/index.html",
      "title": "微风网络如何？2026微风网络机场套餐价格、流量配额与节点测速评估",
      "keywords": "微风网络,微风网络机场,微风网络如何,微风网络怎么样,微风网络套餐价格,微风网络流量,微风网络节点测速,IEPL / IPLC 专线",
      "category": "深度评测",
      "summary": "微风网络机场怎么样？本文汇总微风网络 Breezenet最新套餐价格（¥8 / 月起（进阶 ¥18 / 月））、月度流量（200 GB/月起（进阶 500 GB/月））、约 ¥0.040 / GB（按入门月付 ¥8 ÷ 200GB 计）、IEPL / IPLC 专线节点分布及第三方参考测速（香港参考延迟 15 ms、峰值吞吐 831 Mbps），附优缺点与购前注意事项。"
    },
    {
      "path": "review/muguang/index.html",
      "title": "暮光网络如何？2026暮光网络机场套餐价格、流量配额与节点测速评估",
      "keywords": "暮光网络,暮光网络机场,暮光网络如何,暮光网络怎么样,暮光网络套餐价格,暮光网络流量,暮光网络节点测速,专线节点",
      "category": "深度评测",
      "summary": "暮光网络机场怎么样？本文汇总暮光网络最新套餐价格（¥20 / 月起（进阶 ¥38 / 月））、月度流量（120 GB/月起（进阶 300 GB/月））、约 ¥0.167 / GB（¥20 ÷ 120GB）、专线节点节点分布及第三方参考测速（香港参考延迟 15 ms、峰值吞吐 818 Mbps），附优缺点与购前注意事项。"
    },
    {
      "path": "review/feimaoyun/index.html",
      "title": "飞猫云如何？2026飞猫云机场套餐价格、流量配额与节点测速评估",
      "keywords": "飞猫云,飞猫云机场,飞猫云如何,飞猫云怎么样,飞猫云套餐价格,飞猫云流量,飞猫云节点测速,IEPL/IPLC / 优质中转",
      "category": "深度评测",
      "summary": "飞猫云机场怎么样？本文汇总飞猫云最新套餐价格（年付折算 ¥7/月起 · 纯月付 ¥16/月（350GB））、月度流量（150 GB/月起（月付畅享版 350 GB/月））、纯月付约 ¥0.046/GB（¥16÷350GB）；年付折算约 ¥0.047/GB、IEPL/IPLC / 优质中转节点分布及第三方参考测速（香港参考延迟 15 ms、峰值吞吐 773 Mbps），附优缺点与购前注意事项。"
    },
    {
      "path": "review/wuyou/index.html",
      "title": "无忧如何？2026无忧机场套餐价格、流量配额与节点测速评估",
      "keywords": "无忧,无忧机场,无忧如何,无忧怎么样,无忧套餐价格,无忧流量,无忧节点测速,IPLC 专线",
      "category": "深度评测",
      "summary": "无忧机场怎么样？本文汇总无忧最新套餐价格（¥19 / 月起（进阶 ¥36 / 月））、月度流量（100 GB/月起（进阶 260 GB/月））、¥0.190 / GB（¥19 ÷ 100GB）、IPLC 专线节点分布及第三方参考测速（香港参考延迟 14 ms、峰值吞吐 802 Mbps），附优缺点与购前注意事项。"
    },
    {
      "path": "review/lingmao/index.html",
      "title": "灵猫如何？2026灵猫机场套餐价格、流量配额与节点测速评估",
      "keywords": "灵猫,灵猫机场,灵猫如何,灵猫怎么样,灵猫套餐价格,灵猫流量,灵猫节点测速,IPLC 专线",
      "category": "深度评测",
      "summary": "灵猫机场怎么样？本文汇总灵猫最新套餐价格（¥25 / 月起（旗舰 ¥48 / 月））、月度流量（150 GB/月起（旗舰 350 GB/月））、约 ¥0.167 / GB（¥25 ÷ 150GB）、IPLC 专线节点分布及第三方参考测速（香港参考延迟 12 ms、峰值吞吐 879 Mbps），附优缺点与购前注意事项。"
    },
    {
      "path": "review/flashleap/index.html",
      "title": "闪跃FlashLeap如何？2026闪跃FlashLeap机场套餐价格、流量配额与节点测速评估",
      "keywords": "闪跃FlashLeap,闪跃FlashLeap机场,闪跃FlashLeap如何,闪跃FlashLeap怎么样,闪跃FlashLeap套餐价格,闪跃FlashLeap流量,闪跃FlashLeap节点测速,IPLC 纯专线",
      "category": "深度评测",
      "summary": "闪跃FlashLeap机场怎么样？本文汇总闪跃 FlashLeap最新套餐价格（¥24 / 月起（进阶 ¥46 / 月））、月度流量（150 GB/月起（进阶 360 GB/月））、¥0.160 / GB（¥24 ÷ 150GB）、IPLC 纯专线节点分布及第三方参考测速（香港参考延迟 11 ms、峰值吞吐 960 Mbps），附优缺点与购前注意事项。"
    },
    {
      "path": "review/firefly/index.html",
      "title": "萤火虫Firefly如何？2026萤火虫Firefly机场套餐价格、流量配额与节点测速评估",
      "keywords": "萤火虫Firefly,萤火虫Firefly机场,萤火虫Firefly如何,萤火虫Firefly怎么样,萤火虫Firefly套餐价格,萤火虫Firefly流量,萤火虫Firefly节点测速,优质线路",
      "category": "深度评测",
      "summary": "萤火虫Firefly机场怎么样？本文汇总萤火虫（Firefly）最新套餐价格（年付折算 ¥8/月 · 标准月付 ¥16/月（160GB））、月度流量（60 GB/月起（标准月付 160 GB/月））、标准月付 ¥0.100/GB（¥16÷160GB）；年付折算约 ¥0.133/GB、优质线路节点分布及第三方参考测速（香港参考延迟 19 ms、峰值吞吐 546 Mbps），附优缺点与购前注意事项。"
    },
    {
      "path": "review/kuajiecloud/index.html",
      "title": "跨界如何？2026跨界机场套餐价格、流量配额与节点测速评估",
      "keywords": "跨界,跨界机场,跨界如何,跨界怎么样,跨界套餐价格,跨界流量,跨界节点测速,全专线架构",
      "category": "深度评测",
      "summary": "跨界机场怎么样？本文汇总跨界最新套餐价格（¥20 / 月起（旗舰 ¥42 / 月））、月度流量（120 GB/月起（旗舰 320 GB/月））、约 ¥0.167 / GB（¥20 ÷ 120GB）、全专线架构节点分布及第三方参考测速（香港参考延迟 15 ms、峰值吞吐 835 Mbps），附优缺点与购前注意事项。"
    },
    {
      "path": "review/yinxingren/index.html",
      "title": "隐形人如何？2026隐形人机场套餐价格、流量配额与节点测速评估",
      "keywords": "隐形人,隐形人机场,隐形人如何,隐形人怎么样,隐形人套餐价格,隐形人流量,隐形人节点测速,IEPL 纯专线",
      "category": "深度评测",
      "summary": "隐形人机场怎么样？本文汇总隐形人最新套餐价格（¥24 / 月起（主力版 ¥48 / 月））、月度流量（144 GB/月起（主力版 350 GB/月））、约 ¥0.167 / GB（¥24 ÷ 144GB）、IEPL 纯专线节点分布及第三方参考测速（香港参考延迟 10 ms、峰值吞吐 991 Mbps），附优缺点与购前注意事项。"
    },
    {
      "path": "review/feiv/index.html",
      "title": "飞V如何？2026飞V机场套餐价格、流量配额与节点测速评估",
      "keywords": "飞V,飞V机场,飞V如何,飞V怎么样,飞V套餐价格,飞V流量,飞V节点测速,优化线路",
      "category": "深度评测",
      "summary": "飞V机场怎么样？本文汇总飞V最新套餐价格（¥4.9 / 月起 · 不限时 200GB ¥29）、月度流量（100 GB/月（月付） / 200 GB（不限时不清零））、月付 ¥0.049/GB（¥4.9÷100GB）；不限时 ¥0.145/GB（单列）、优化线路节点分布及第三方参考测速（香港参考延迟 22 ms、峰值吞吐 625 Mbps），附优缺点与购前注意事项。"
    },
    {
      "path": "review/laddercloud/index.html",
      "title": "梯子云LadderCloud如何？2026梯子云LadderCloud机场套餐价格、流量配额与节点测速评估",
      "keywords": "梯子云LadderCloud,梯子云LadderCloud机场,梯子云LadderCloud如何,梯子云LadderCloud怎么样,梯子云LadderCloud套餐价格,梯子云LadderCloud流量,梯子云LadderCloud节点测速,优化中转 / 专线",
      "category": "深度评测",
      "summary": "梯子云LadderCloud机场怎么样？本文汇总梯子云 LadderCloud最新套餐价格（¥25 / 月起（海量版 ¥48 / 月））、月度流量（125 GB/月起（最高可达 500 GB））、¥0.200 / GB（¥25 ÷ 125GB）、优化中转 / 专线节点分布及第三方参考测速（香港参考延迟 15 ms、峰值吞吐 814 Mbps），附优缺点与购前注意事项。"
    },
    {
      "path": "review/wavenet/index.html",
      "title": "浪网WaveNet如何？2026浪网WaveNet机场套餐价格、流量配额与节点测速评估",
      "keywords": "浪网WaveNet,浪网WaveNet机场,浪网WaveNet如何,浪网WaveNet怎么样,浪网WaveNet套餐价格,浪网WaveNet流量,浪网WaveNet节点测速,自研客户端优化线路",
      "category": "深度评测",
      "summary": "浪网WaveNet机场怎么样？本文汇总浪网 WaveNet最新套餐价格（¥30 / 月起（旗舰 ¥58 / 月））、月度流量（150 GB/月起（旗舰 360 GB/月））、¥0.200 / GB（¥30 ÷ 150GB）、自研客户端优化线路节点分布及第三方参考测速（香港参考延迟 12 ms、峰值吞吐 995 Mbps），附优缺点与购前注意事项。"
    },
    {
      "path": "review/lingdongcloud/index.html",
      "title": "灵动云如何？2026灵动云机场套餐价格、流量配额与节点测速评估",
      "keywords": "灵动云,灵动云机场,灵动云如何,灵动云怎么样,灵动云套餐价格,灵动云流量,灵动云节点测速,优化节点",
      "category": "深度评测",
      "summary": "灵动云机场怎么样？本文汇总灵动云最新套餐价格（¥20 / 月起（畅享版 ¥36 / 月））、月度流量（100 GB/月起（畅享版 260 GB/月））、¥0.200 / GB（¥20 ÷ 100GB）、优化节点节点分布及第三方参考测速（香港参考延迟 22 ms、峰值吞吐 559 Mbps），附优缺点与购前注意事项。"
    },
    {
      "path": "review/quanqiuyun/index.html",
      "title": "全球云如何？2026全球云机场套餐价格、流量配额与节点测速评估",
      "keywords": "全球云,全球云机场,全球云如何,全球云怎么样,全球云套餐价格,全球云流量,全球云节点测速,中转优化",
      "category": "深度评测",
      "summary": "全球云机场怎么样？本文汇总全球云最新套餐价格（¥20 / 月起（海量版 ¥38 / 月））、月度流量（120 GB/月起（海量版 300 GB/月））、约 ¥0.167 / GB（¥20 ÷ 120GB）、中转优化节点分布及第三方参考测速（香港参考延迟 12 ms、峰值吞吐 848 Mbps），附优缺点与购前注意事项。"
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
      "summary": "深入浅出讲解 Shadowsocks、Trojan、VLESS、Hysteria2 与 WireGuard 协议的工作特点与使用场景。"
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
      "title": "联系方式与商务勘误通道（Gmail / Telegram）",
      "keywords": "",
      "category": "联系我们与资料勘误",
      "summary": "通过官方 Gmail（xintangtang888@gmail.com）或 Telegram（@xintangtang）向 jichangt.blog 提交价格勘误、品牌收录或商务合作咨询。"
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
