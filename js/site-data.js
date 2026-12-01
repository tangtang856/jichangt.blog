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
      "title": "新手使用教程中心：30 篇全平台客户端配置与排错指南",
      "keywords": "梯子教程,VPN使用教程,Clash配置教程,Shadowrocket教程,客户端配置",
      "category": "使用教程",
      "summary": "收录 30 篇全平台代理与 VPN 使用教程：覆盖 Windows、macOS、iOS、Android、软路由配置、安全校验及常见断网排错。"
    },
    {
      "path": "guides/windows/index.html",
      "title": "Windows VPN 与代理客户端使用教程：安装、分流与排错",
      "keywords": "Windows梯子教程,Windows代理设置,Clash Verge教程",
      "category": "使用教程",
      "summary": "Windows 10/11 使用通用代理客户端的完整指南：Clash Verge Rev 与 v2rayN 安装、系统代理与 TUN 模式切换及排错。"
    },
    {
      "path": "guides/clash-verge-rev-windows/index.html",
      "title": "Clash Verge Rev Windows 安装与订阅导入详解",
      "keywords": "Clash Verge Rev教程,Windows导入订阅,Clash配置",
      "category": "使用教程",
      "summary": "手把手讲解 Windows 10/11 下载安装 Clash Verge Rev、导入机场订阅链接、切换 Rule 分流与测速选节点流程。"
    },
    {
      "path": "guides/v2rayn-windows-guide/index.html",
      "title": "v2rayN Windows 客户端配置、内核切换与路由规则教程",
      "keywords": "v2rayN教程,Windows v2rayN设置,Xray sing-box内核",
      "category": "使用教程",
      "summary": "详解 Windows 轻量老牌工具 v2rayN 的下载版本区分（含内核 vs 不含内核）、订阅分组更新与绕过大陆路由配置。"
    },
    {
      "path": "guides/windows-tun-driver-fix/index.html",
      "title": "Windows TUN 虚拟网卡开启失败与权限排查指南",
      "keywords": "Windows TUN模式失败,Clash服务模式安装失败,虚拟网卡断网",
      "category": "使用教程",
      "summary": "解决 Clash Verge Rev / v2rayN 在 Windows 10/11 开启 TUN 模式报错、服务安装失败或开启后断网的常见问题。"
    },
    {
      "path": "guides/windows-uwp-loopback/index.html",
      "title": "Windows UWP 应用与微软商店走代理设置教程",
      "keywords": "Windows UWP代理,微软商店无法联网,EnableLoopback教程",
      "category": "使用教程",
      "summary": "解决开启系统代理后 Microsoft Store、OneNote、Xbox 等 Windows UWP 应用仍无法联网的问题（Loopback 解除与 TUN 方案）。"
    },
    {
      "path": "guides/windows-git-npm-proxy/index.html",
      "title": "Windows 终端 Git、npm、pip 与 PowerShell 代理配置",
      "keywords": "Windows Git代理,PowerShell代理,npm代理设置",
      "category": "使用教程",
      "summary": "不开启全局 TUN 时，在 Windows CMD、PowerShell、Git 和 Node npm 中快速配置与取消本地 HTTP/SOCKS5 代理端口。"
    },
    {
      "path": "guides/macos/index.html",
      "title": "macOS VPN 与桌面代理设置教程：TUN 模式与终端变量",
      "keywords": "macOS梯子教程,Mac代理设置,终端代理配置",
      "category": "使用教程",
      "summary": "MacBook（Apple Silicon 与 Intel）配置代理客户端、增强模式以及 Terminal/zsh 命令行代理环境变量的完整步骤。"
    },
    {
      "path": "guides/clash-verge-macos-arm/index.html",
      "title": "Apple Silicon Mac 安装 Clash Verge Rev 与权限修复",
      "keywords": "Mac Clash Verge已损坏,Apple Silicon代理软件,macOS代理教程",
      "category": "使用教程",
      "summary": "解决 MacBook（M1/M2/M3/M4）下载 dmg 提示“已损坏无法打开”的安全放行方法，以及状态栏图标与开机自启配置。"
    },
    {
      "path": "guides/macos-homebrew-curl-proxy/index.html",
      "title": "macOS 下 Homebrew、curl 与 Docker 拉取镜像代理设置",
      "keywords": "Mac brew代理,Docker Desktop代理,macOS curl代理",
      "category": "使用教程",
      "summary": "讲解在 macOS Terminal 中为 brew install、curl 请求及 Docker Desktop 配置 HTTP/SOCKS5 代理端口的具体方式。"
    },
    {
      "path": "guides/macos-enhanced-mode-dns/index.html",
      "title": "macOS 增强模式 DNS 接管与局域网共享设置",
      "keywords": "Mac局域网共享代理,Allow LAN设置,macOS增强模式",
      "category": "使用教程",
      "summary": "如何用一台 Mac 电脑开启 Allow LAN 局域网共享，让同 Wi-Fi 下的测试机、Apple TV 或游戏主机共享稳定代理。"
    },
    {
      "path": "guides/macos-safari-system-proxy/index.html",
      "title": "macOS 退出客户端后 Safari/Chrome 无法上网恢复方法",
      "keywords": "Mac关闭代理断网,macOS系统代理残留,Safari无法上网",
      "category": "使用教程",
      "summary": "解决在 macOS 未正常关闭代理软件就强制退出或重启电脑，导致系统代理残留、所有网页打不开的修复步骤。"
    },
    {
      "path": "guides/macos-ssh-over-proxy/index.html",
      "title": "macOS 终端通过本地代理端口建立 SSH 远程连接教程",
      "keywords": "Mac SSH代理,ProxyCommand SOCKS5,SSH卡顿优化",
      "category": "使用教程",
      "summary": "通过 ~/.ssh/config 的 ProxyCommand（nc 命令）让指定海外服务器的 SSH 连接走本地代理端口，改善直连卡顿与断连。"
    },
    {
      "path": "guides/ios/index.html",
      "title": "iOS / iPhone VPN 与客户端下载教程：外区 Apple ID 与配置",
      "keywords": "iOS梯子教程,iPhone VPN教程,外区Apple ID注意事项",
      "category": "使用教程",
      "summary": "iPhone 与 iPad 使用 Shadowrocket/Stash/Quantumult X 的安全指引：外区 Apple ID 登录位置红线、订阅导入与分流模式。"
    },
    {
      "path": "guides/shadowrocket-ios-setup/index.html",
      "title": "Shadowrocket（小火箭）订阅导入、测速与节点切换教程",
      "keywords": "Shadowrocket教程,小火箭怎么用,iPhone导入订阅",
      "category": "使用教程",
      "summary": "图文思路详解 iPhone 端 Shadowrocket 如何导入机场订阅、开启连通性测试、切换「配置」分流及设置自动更新订阅。"
    },
    {
      "path": "guides/shadowrocket-rule-routing/index.html",
      "title": "Shadowrocket 规则分流（Rule/Proxy/Direct）与去重配置",
      "keywords": "Shadowrocket分流规则,小火箭规则配置,iOS分流",
      "category": "使用教程",
      "summary": "解析 Shadowrocket「配置」与「代理」路由模式区别，讲解如何为特定 AI 域名或流媒体域名单独指定节点策略。"
    },
    {
      "path": "guides/ios-apple-id-safety/index.html",
      "title": "外区 Apple ID 注册、双重认证与防锁机安全红线教程",
      "keywords": "外区Apple ID安全,美区Apple ID教程,iPhone防锁机",
      "category": "使用教程",
      "summary": "详细说明自建美区/日区 Apple ID 的可行流程，以及使用第三方账号时防范“丢失模式勒索锁机”的核心安全边界。"
    },
    {
      "path": "guides/ios-connect-on-demand/index.html",
      "title": "iOS 按需连接（Connect On Demand）与切换网络自动重连",
      "keywords": "iOS按需连接,小火箭自动重连,Connect On Demand",
      "category": "使用教程",
      "summary": "开启 iOS 客户端按需连接规则，解决锁屏休眠断开、出门从 Wi-Fi 切换 5G 蜂窝网络后需手动重连的痛点。"
    },
    {
      "path": "guides/ipados-apple-tv-lan-proxy/index.html",
      "title": "iPadOS 与 Apple TV 通过局域网共享代理配置思路",
      "keywords": "Apple TV代理设置,tvOS小火箭,iPad代理教程",
      "category": "使用教程",
      "summary": "对比 Apple TV（tvOS 17+ 原生客户端 vs 局域网网关代理）和 iPadOS 两种连接方式的优缺点与操作要点。"
    },
    {
      "path": "guides/android/index.html",
      "title": "Android VPN 与手机客户端配置教程：后台保活与规则分流",
      "keywords": "Android梯子教程,安卓代理软件,安卓分应用代理",
      "category": "使用教程",
      "summary": "安卓手机安装与配置代理客户端指南：官方 APK 安全校验、电池优化白名单、分应用代理（Per-App VPN）与常见问题排查。"
    },
    {
      "path": "guides/clash-meta-android-guide/index.html",
      "title": "Clash Meta for Android 订阅配置与延迟测速教程",
      "keywords": "Clash Meta Android教程,CMFA怎么用,安卓Clash配置",
      "category": "使用教程",
      "summary": "安卓端安装 Clash Meta for Android，导入 VLESS/Trojan/Hysteria2 机场订阅、设置自动更新与手动测速选节点流程。"
    },
    {
      "path": "guides/v2rayng-android-setup/index.html",
      "title": "v2rayNG 安卓端安装、分应用代理与自定义路由教程",
      "keywords": "v2rayNG教程,v2rayNG安卓配置,v2rayNG分流",
      "category": "使用教程",
      "summary": "轻量级安卓代理工具 v2rayNG 的架构包选择（arm64-v8a）、订阅更新、绕过局域网与大陆地址路由配置步骤。"
    },
    {
      "path": "guides/android-per-app-proxy/index.html",
      "title": "安卓分应用代理（Per-App VPN）白名单与绕过设置",
      "keywords": "安卓分应用代理,Per-App VPN,绕过国内应用",
      "category": "使用教程",
      "summary": "讲解 Clash Meta 与 v2rayNG 的分应用代理黑白名单模式，避免国内银行、外卖、打车软件走境外节点引发风控。"
    },
    {
      "path": "guides/android-battery-keepalive/index.html",
      "title": "华为/小米/OPPO/vivo 安卓后台保活与防断连教程",
      "keywords": "安卓代理后台断连,小米华为VPN保活,电池优化白名单",
      "category": "使用教程",
      "summary": "解决安卓手机锁屏几分钟后代理客户端被系统杀进程、通知栏钥匙图标消失导致断网的系统级电源设置方法。"
    },
    {
      "path": "guides/android-apk-sha256-verify/index.html",
      "title": "安卓客户端 APK 下载安全与 GitHub Releases 校验方法",
      "keywords": "APK安全校验,假Clash钓鱼网站,SHA256校验",
      "category": "使用教程",
      "summary": "如何辨别假冒 Clash/v2rayNG 钓鱼下载站，并通过校验 GitHub 官方发布的 SHA-256 哈希值确认安装包未被篡改。"
    },
    {
      "path": "guides/openwrt-passwall-basics/index.html",
      "title": "OpenWrt 软路由加载订阅与局域网分流基础思路",
      "keywords": "OpenWrt代理教程,软路由机场,旁路由分流",
      "category": "使用教程",
      "summary": "讲解家用 OpenWrt 软路由配置旁路由分流的基本原则、CPU 加密性能选型（SS vs VLESS）以及对机场设备限制的影响。"
    },
    {
      "path": "guides/sing-box-client-overview/index.html",
      "title": "sing-box 通用内核优势与多平台配置导入说明",
      "keywords": "sing-box教程,sing-box客户端,通用代理内核",
      "category": "使用教程",
      "summary": "了解新一代全能开源网络内核 sing-box 为何逐渐成为多协议标配，以及 iOS/Android/macOS 官方客户端导入要点。"
    },
    {
      "path": "guides/subconverter-subscription-guide/index.html",
      "title": "机场订阅链接转换（V2Ray/SS 转 Clash）安全使用指南",
      "keywords": "机场订阅转换,subconverter安全,V2Ray转Clash",
      "category": "使用教程",
      "summary": "当机场未直接提供目标客户端格式时，如何理解订阅转换原理，以及为什么不建议把私人订阅随意粘贴到不明公共转换网站。"
    },
    {
      "path": "guides/rule-group-auto-select/index.html",
      "title": "Clash 策略组（url-test / fallback / select）合理搭配教程",
      "keywords": "Clash策略组,url-test和fallback区别,自动选节点",
      "category": "使用教程",
      "summary": "看懂 Clash 面板里的 url-test（自动测速）、fallback（故障转移）与 select（手动切换）策略组区别，避免 AI 账号跳区风控。"
    },
    {
      "path": "guides/fix-clock-skew-tls-error/index.html",
      "title": "TLS/Trojan/VLESS 因设备系统时间偏差导致无法联网的修复法",
      "keywords": "系统时间不同步无法翻墙,VLESS时间误差,Trojan连不上",
      "category": "使用教程",
      "summary": "为什么双系统电脑（Windows+Linux）或久未联网设备时间慢了几分钟后所有节点全部超时？三步校准 UTC 时钟。"
    },
    {
      "path": "guides/dns-leak-self-check/index.html",
      "title": "如何自查是否存在 DNS 泄露与 WebRTC 真实 IP 暴露",
      "keywords": "DNS泄露检测,WebRTC关闭,真实IP暴露排查",
      "category": "使用教程",
      "summary": "手把手教你排查“已经连上代理但目标网站仍提示地区不符或暴露本地运营商 DNS”的检查步骤与浏览器修复设置。"
    },
    {
      "path": "blog/index.html",
      "title": "深度选型文章与机场知识专栏（共 100 篇）",
      "keywords": "机场文章,VPN指南,选型攻略,机场对比,节点科普",
      "category": "博客文章",
      "summary": "阅读 jichangt.blog 100 篇原创机场与 VPN 深度文章：选型避坑、品牌横向对比、VLESS/Trojan 协议科普、AI 访问与流媒体流量实战。"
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
      "path": "blog/monthly-vs-annual-airport-plan/index.html",
      "title": "机场买月付还是年付好？从现金流与风险收益比算清账",
      "keywords": "机场月付还是年付,机场年付风险,梯子怎么买划算",
      "category": "博客文章",
      "summary": "客观对比机场月付与年付的真实风险收益比：为什么首次选购绝不建议年付，以及什么时候才值得考虑长周期折扣。"
    },
    {
      "path": "blog/airport-device-limit-explained/index.html",
      "title": "机场“限制几台设备”是怎么算的？同时在线 IP 与并发机制解析",
      "keywords": "机场设备限制,同时在线设备数,机场IP限制",
      "category": "博客文章",
      "summary": "买前必看：搞懂机场标称的 3 台、4 台、5 台或 8 台设备限制是如何统计的，防止多人合租或软路由引发账号封禁。"
    },
    {
      "path": "blog/student-low-budget-vpn-strategy/index.html",
      "title": "学生党低预算机场怎么选？控制月支出在 10 元以内的实操思路",
      "keywords": "学生党便宜机场,10元以内机场,低预算VPN",
      "category": "博客文章",
      "summary": "针对在校大学生查阅论文、GitHub、AI 对话需求，对比 ¥4.9–¥8 月付入门档与分流省流量技巧。"
    },
    {
      "path": "blog/remote-work-stable-airport-guide/index.html",
      "title": "远程办公与外贸团队机场选型要点：为什么“备用主线”必不可少",
      "keywords": "外贸办公机场,跨境电商VPN,稳定办公梯子",
      "category": "博客文章",
      "summary": "面向涉外会议、Shopify/Amazon 后台与企业邮箱用户，分析为什么办公场景必须坚持“1 条主力专线 + 1 条备用不限时节点”。"
    },
    {
      "path": "blog/unlimited-time-airport-package-guide/index.html",
      "title": "不限时流量包机场划算吗？永久不清零背后的适用边界",
      "keywords": "不限时机场,流量不清零机场,备用机场推荐",
      "category": "博客文章",
      "summary": "客观分析机场“不限时流量包”的计费逻辑、隐性账号回收条款与真实使用成本，帮你判断它是否比包月套餐划算。"
    },
    {
      "path": "blog/how-to-read-airport-speed-charts/index.html",
      "title": "怎么看懂机场测速图？单线程、多线程与晚高峰采样骗局",
      "keywords": "机场测速图怎么看,多线程和单线程测速,机场跑分",
      "category": "博客文章",
      "summary": "揭秘常见机场测速图的测试条件差异：凌晨跑分 vs 晚高峰、多线程 vs 单线程、测速专网 vs 真实用户宽带。"
    },
    {
      "path": "blog/closed-source-vs-open-source-vpn-clients/index.html",
      "title": "自研机场客户端 vs 开源通用客户端（Clash/sing-box）安全性对比",
      "keywords": "自研机场客户端安全吗,开源代理客户端,Clash Verge",
      "category": "博客文章",
      "summary": "对比一键登录式闭源客户端与开源客户端（Clash Verge Rev/v2rayN/sing-box）在上手门槛、权限透明度与安全性上的权衡。"
    },
    {
      "path": "blog/airport-coupon-and-renewal-rules/index.html",
      "title": "机场优惠码使用必看：一次性首购折扣 vs 循环续费折扣",
      "keywords": "机场优惠码,折扣码规则,机场续费",
      "category": "博客文章",
      "summary": "汇总微风网络、飞猫云、无忧、闪跃、萤火虫、隐形人、全球云等优惠码使用注意事项，区分首单立减与循环折扣。"
    },
    {
      "path": "blog/standby-airport-selection-guide/index.html",
      "title": "为什么老玩家都会买一个“备用机场”？双通道防失联配置指南",
      "keywords": "备用机场推荐,防失联梯子,双机场配置",
      "category": "博客文章",
      "summary": "解析单一机场突发维护、域名被墙或特殊时期波动时，如何利用第二条低成本备用通道保证工作不断线。"
    },
    {
      "path": "blog/airport-traffic-reset-date-tips/index.html",
      "title": "机场流量每月几号重置？按购买日滚动 vs 自然月 1 号清零",
      "keywords": "机场流量重置,按月重置规则,流量清零时间",
      "category": "博客文章",
      "summary": "购买机场后发现月底流量不够用或刚买几天就重置了？了解面板常见的两种流量刷新计算规则。"
    },
    {
      "path": "blog/airport-bandwidth-port-speed-truth/index.html",
      "title": "套餐里的 300Mbps / 500Mbps / 1000Mbps 带宽限制是什么意思？",
      "keywords": "机场带宽限制,500Mbps机场,1000Mbps端口",
      "category": "博客文章",
      "summary": "科学解释机场套餐表格中“端口带宽上限”的真实含义：它是峰值限速上限，而非最低带宽保障。"
    },
    {
      "path": "blog/how-to-test-new-airport-in-first-week/index.html",
      "title": "新买机场前 7 天怎么测最准？晚高峰与常用应用实测清单",
      "keywords": "怎么测试机场好不好,机场晚高峰测试,新机场验收",
      "category": "博客文章",
      "summary": "买回月付机场后别只看一键测速绿字毫秒数，用这 5 项实战动作在第一周测出它适不适合长期留用。"
    },
    {
      "path": "blog/airport-subscription-link-safety/index.html",
      "title": "为什么说“机场订阅链接”等同于你的账号密码？防泄露指南",
      "keywords": "机场订阅链接泄露,订阅Token安全,重置订阅方法",
      "category": "博客文章",
      "summary": "科普订阅 URL 内含的身份 Token 风险：为什么不要把订阅发给他人、截图发群或粘贴到陌生在线转换网站。"
    },
    {
      "path": "blog/why-avoid-lifetime-free-airports/index.html",
      "title": "“永久免费机场”和“一元机场”能长期当主力吗？成本账与隐私分析",
      "keywords": "免费机场安全吗,一元机场能用吗,永久免费梯子风险",
      "category": "博客文章",
      "summary": "客观剖析完全免费或远低于服务器/带宽市场成本的超低价节点服务存在的拥堵、审计日志与安全隐患。"
    },
    {
      "path": "blog/airport-multi-user-sharing-risks/index.html",
      "title": "几个人合租一个机场账号好吗？账号风控与连坐隐患分析",
      "keywords": "机场合租可以吗,机场账号共享风险,多人共用机场",
      "category": "博客文章",
      "summary": "针对宿舍同学或朋友合租机场账号常见疑问，分析 IP 超限封号、AI 风控冲突以及隐私隔离问题。"
    },
    {
      "path": "blog/airport-panel-v2board-vs-sspanel/index.html",
      "title": "机场后台面板科普：V2Board / Xboard / SSPanel 有什么不同？",
      "keywords": "机场面板,V2Board,Xboard,SSPanel",
      "category": "博客文章",
      "summary": "帮新手看懂常见机场官网界面的差异，了解不同面板在订阅下发、节点状态查看与流量统计上的特点。"
    },
    {
      "path": "blog/airport-ticket-support-etiquette/index.html",
      "title": "机场节点连不上时怎么高效提工单？必附的 4 项排查信息",
      "keywords": "机场工单怎么写,机场连不上客服排查,订阅失败",
      "category": "博客文章",
      "summary": "遇到节点大面积超时或订阅更新失败时，学会附带客户端名称、系统平台、运营商与错误日志，大幅加快工单处理。"
    },
    {
      "path": "blog/how-to-switch-airports-smoothly/index.html",
      "title": "更换新机场时如何无缝迁移客户端配置？保留分流规则技巧",
      "keywords": "更换机场教程,Clash换订阅,小火箭换机场",
      "category": "博客文章",
      "summary": "无需重装 Clash 或 Shadowrocket，只需删除过期订阅、导入新订阅链接并核对策略组即可 1 分钟完成迁移。"
    },
    {
      "path": "blog/china-telecom-unicom-mobile-routing/index.html",
      "title": "电信、联通、移动三大运营商选机场节点的差异化规律",
      "keywords": "移动用什么机场,电信联通节点区别,三网优化机场",
      "category": "博客文章",
      "summary": "解释为什么同一款机场在朋友家电信飞快、在你家移动却卡顿：三大运营商国际出口特性与多线中转的价值。"
    },
    {
      "path": "blog/ipv6-on-airport-nodes-guide/index.html",
      "title": "校园网/家庭宽带开启 IPv6 后影响代理分流吗？开关取舍建议",
      "keywords": "IPv6影响代理吗,Clash关闭IPv6,校园网IPv6梯子",
      "category": "博客文章",
      "summary": "讲解国内环境开启 IPv6 后访问海外网站时常见的连接慢、分流规则失效与部分节点不支持 IPv6 的排查方法。"
    },
    {
      "path": "blog/breezenet-vs-feimaoyun-comparison/index.html",
      "title": "微风网络 vs 飞猫云怎么选？¥8/200GB 与 ¥16/350GB 纯月付对比",
      "keywords": "微风网络vs飞猫云,平价机场对比,性价比机场推荐",
      "category": "博客文章",
      "summary": "对比微风网络（¥8/月 200GB）与飞猫云（年付折算 ¥7/月 · 纯月付 ¥16/350GB）在纯月付门槛、协议与设备上的真实差异。"
    },
    {
      "path": "blog/breezenet-vs-feiv-entry-tier/index.html",
      "title": "微风网络 vs 飞V 对比：¥8 入门与 ¥4.9 超低门槛选谁？",
      "keywords": "微风网络和飞V对比,便宜月付机场,飞V机场怎么样",
      "category": "博客文章",
      "summary": "详细对比 ¥4.9/月起的飞V 与 ¥8/月起的微风网络 Breezenet 在流量、端口带宽、线路定位与不限时备用包上的区别。"
    },
    {
      "path": "blog/feimaoyun-annual-vs-monthly/index.html",
      "title": "飞猫云买 ¥7 年付折算还是 ¥16 纯月付？详细算账对比",
      "keywords": "飞猫云套餐怎么选,飞猫云年付划算吗,飞猫云评测",
      "category": "博客文章",
      "summary": "剖析飞猫云两大主力档位的流量、设备限制（4台 vs 6台）、端口带宽（400M vs 800M）与资金安全边界。"
    },
    {
      "path": "blog/firefly-monthly-vs-annual-math/index.html",
      "title": "萤火虫 Firefly 套餐反常识对比：为什么月付 ¥16 比年付 ¥8 更划算？",
      "keywords": "萤火虫机场套餐,Firefly机场怎么样,萤火虫优惠码",
      "category": "博客文章",
      "summary": "通过数学核算揭示萤火虫 Firefly 套餐秘密：标准月付版 ¥16/160GB 每 GB 成本仅 ¥0.100，比年付折算档 ¥0.133/GB 更低。"
    },
    {
      "path": "blog/yinxingren-vs-flashleap-vs-lingmao/index.html",
      "title": "隐形人 vs 闪跃 FlashLeap vs 灵猫：¥24-¥25 纯专线三强怎么选？",
      "keywords": "隐形人vs闪跃,灵猫机场对比,25元专线机场",
      "category": "博客文章",
      "summary": "横向比对三大中端专线定位品牌（隐形人 ¥24/144GB、闪跃 ¥24/150GB、灵猫 ¥25/150GB）的设备并发、优惠码与高配方案。"
    },
    {
      "path": "blog/twenty-yuan-tier-four-brands-compare/index.html",
      "title": "¥20 月付经典档四强对比：暮光、跨界、灵动云、全球云怎么选？",
      "keywords": "20元机场推荐,暮光网络对比全球云,跨界灵动云",
      "category": "博客文章",
      "summary": "对比同为 ¥20/月起步的四家品牌在月流量（100GB vs 120GB）、传输协议（VLESS / Trojan / SS）与优惠码上的差异。"
    },
    {
      "path": "blog/wavenet-vs-laddercloud-high-tier/index.html",
      "title": "浪网 WaveNet vs 梯子云 LadderCloud：¥25-¥30 高阶档位对比",
      "keywords": "浪网WaveNet对比梯子云,高价机场区别,LadderCloud评测",
      "category": "博客文章",
      "summary": "对比起步 ¥30/150GB 的浪网 WaveNet 与起步 ¥25/125GB（最高 500GB）的梯子云 LadderCloud 各自适用场景。"
    },
    {
      "path": "blog/wuyou-vs-quanqiuyun-budget-line/index.html",
      "title": "无忧 ¥19 vs 全球云 ¥20 对比：IPLC 传统协议 vs 中转双协议",
      "keywords": "无忧机场vs全球云,19元IPLC机场,优惠码对比",
      "category": "博客文章",
      "summary": "深入比较无忧（¥19/100GB · SS/V2Ray · 优惠码 wuyou666）与全球云（¥20/120GB · VLESS/Trojan · 优惠码 tt88）。"
    },
    {
      "path": "blog/multi-device-5-to-8-airports/index.html",
      "title": "同时在线 5 台以上设备选哪家？支持 5–8 台并发的机场盘点",
      "keywords": "多设备机场,支持8台设备机场,5设备以上梯子",
      "category": "博客文章",
      "summary": "盘点 14 家机场中允许 5 台、6 台及 8 台同时在线的套餐档位（隐形人、浪网、萤火虫月付、微风/飞猫云进阶等）。"
    },
    {
      "path": "blog/under-10-yuan-monthly-airports/index.html",
      "title": "每月 10 元以内有哪些机场可选？纯月付 vs 年付折算实话实说",
      "keywords": "10元以下机场,8元机场推荐,5元梯子",
      "category": "博客文章",
      "summary": "梳理标价在 ¥4.9–¥8/月的四款产品（飞V、微风网络、飞猫云年付、萤火虫年付），提醒预算敏感用户的真实支出差异。"
    },
    {
      "path": "blog/twenty-yuan-monthly-airports-guide/index.html",
      "title": "20 元左右主流月付机场选型汇总：100GB-500GB 跨度巨大",
      "keywords": "20元左右机场,16元机场推荐,性价比月付梯子",
      "category": "博客文章",
      "summary": "在 ¥16–¥20 区间汇集了微风进阶、飞猫云月付、萤火虫月付、无忧、暮光、跨界、灵动云与全球云，教你一眼挑对。"
    },
    {
      "path": "blog/iepl-iplc-dedicated-line-brands-summary/index.html",
      "title": "14 家中哪些标明了 IEPL / IPLC 专线？入门门槛从 ¥8 到 ¥25",
      "keywords": "IEPL专线机场,IPLC机场有哪些,专线梯子区别",
      "category": "博客文章",
      "summary": "整理微风网络、飞猫云、无忧、灵猫、闪跃、跨界、隐形人与暮光网络的专线定位差异，提醒甄别“混合专线”与“纯专线”。"
    },
    {
      "path": "blog/vless-protocol-airports-roundup/index.html",
      "title": "支持 VLESS 现代协议的机场汇总：微风、暮光、萤火虫、浪网、全球云",
      "keywords": "VLESS协议机场,支持VLESS梯子,全球云微风网络",
      "category": "博客文章",
      "summary": "聚焦微风网络、暮光网络、萤火虫、浪网 WaveNet 与全球云的 VLESS 协议生态，对比价格门槛与双协议冗余。"
    },
    {
      "path": "blog/trojan-protocol-airports-analysis/index.html",
      "title": "采用 Trojan 协议的机场怎么选？灵动云 vs 全球云深度对比",
      "keywords": "Trojan机场推荐,灵动云和全球云对比,Trojan协议",
      "category": "博客文章",
      "summary": "对比两家明确支持 Trojan TLS 伪装协议的 ¥20 档机场（灵动云 ¥20/100GB vs 全球云 ¥20/120GB）并给出选用建议。"
    },
    {
      "path": "blog/shadowsocks-protocol-airports-analysis/index.html",
      "title": "支持 Shadowsocks 协议的机场还有哪些？无忧与跨界对比分析",
      "keywords": "Shadowsocks机场,SS协议机场推荐,软路由机场",
      "category": "博客文章",
      "summary": "对比依然提供 Shadowsocks 协议支持的无忧（¥19/100GB）与跨界（¥20/120GB）在软路由与低功耗设备上的表现定位。"
    },
    {
      "path": "blog/300gb-plus-heavy-traffic-airports/index.html",
      "title": "每月需要 300GB 以上大流量选哪几家最省钱？前 6 强单价排座次",
      "keywords": "大流量机场推荐,500GB机场,300GB梯子月付",
      "category": "博客文章",
      "summary": "专为 4K 影音、大文件同步与重度开发用户整理：对比微风进阶 ¥18/500GB、飞猫云 ¥16/350GB 等高流量档位真实成本。"
    },
    {
      "path": "blog/all-coupons-summary-and-check/index.html",
      "title": "7 个可用机场优惠码整理：微风/飞猫云/无忧/闪跃/萤火虫/隐形人/全球云",
      "keywords": "机场优惠码汇总,微风网络优惠码,隐形人优惠码",
      "category": "博客文章",
      "summary": "一站汇总 weifeng90、flycat888、wuyou666、shanyue、firefly、yxr888、tt88 七个参考优惠码及对应品牌。"
    },
    {
      "path": "blog/yinxingren-vs-wavenet-8-devices/index.html",
      "title": "8 台设备上限对决：隐形人主力版 ¥48 vs 浪网 WaveNet 旗舰 ¥58",
      "keywords": "隐形人vs浪网,8台设备机场,多设备VPN推荐",
      "category": "博客文章",
      "summary": "对比两款均提供高达 8 台设备同时在线的旗舰月付档位在价格、流量（350GB vs 360GB）与客户端自由度上的区别。"
    },
    {
      "path": "blog/breezenet-review-summary-guide/index.html",
      "title": "微风网络为什么排在推荐首位？客观解读它的优势与局限性",
      "keywords": "微风网络怎么样,微风网络机场评测,Breezenet好不好",
      "category": "博客文章",
      "summary": "不吹不黑分析微风网络 Breezenet 的真实定位：为何 ¥8/200GB 受到新手欢迎，以及需要注意的 3 个局限性。"
    },
    {
      "path": "blog/muguang-vs-flashleap-comparison/index.html",
      "title": "暮光网络 ¥20 vs 闪跃 FlashLeap ¥24 对比：120GB 与 150GB 专线怎么挑？",
      "keywords": "暮光网络vs闪跃,FlashLeap对比,专线机场推荐",
      "category": "博客文章",
      "summary": "对比两家月付只差 4 元的专线定位机场：每 GB 单价（¥0.167 vs ¥0.160）、协议差异及高配版对比。"
    },
    {
      "path": "blog/how-to-use-compare-tool-effectively/index.html",
      "title": "如何用好 jichangt.blog 横向比较工具：4 步锁定最适合自己的机场",
      "keywords": "机场对比工具,VPN比较方法,如何选机场",
      "category": "博客文章",
      "summary": "介绍使用 jichangt.blog/compare/ 同屏比对价格、流量、每 GB 单价、协议与设备限制的筛选策略。"
    },
    {
      "path": "blog/airport-for-minimalist-light-users/index.html",
      "title": "每月流量不到 50GB 的轻度用户买哪款机场最省钱？",
      "keywords": "轻度用户机场,50GB机场推荐,查资料梯子",
      "category": "博客文章",
      "summary": "面向仅用于查 Google 学术、收发 Gmail、偶尔查资料的低流量用户，核算月付微风/飞V 与不限时流量包的 1 年总成本。"
    },
    {
      "path": "blog/upgrade-from-entry-to-pro-plan/index.html",
      "title": "什么时候该从入门套餐升级到进阶/旗舰版？4 个判断信号",
      "keywords": "机场套餐升级,入门版够用吗,机场进阶版",
      "category": "博客文章",
      "summary": "分析从 100GB/4 设备升级到 300GB+/6 设备套餐的合理时机，避免盲目为用不完的流量和端口买单。"
    },
    {
      "path": "blog/airport-for-family-shared-devices/index.html",
      "title": "一家多设备（手机+电脑+iPad+电视）用机场怎么控制设备并发？",
      "keywords": "家庭多设备机场,电视手机共用梯子,并发限制",
      "category": "博客文章",
      "summary": "当家里有 6–8 台电子设备需要访问海外资源时，如何选择高设备上限套餐或通过旁路由合并出口计数。"
    },
    {
      "path": "blog/evaluating-new-airport-brand-checklist/index.html",
      "title": "面对没听过的新机场品牌，编辑部是如何做基础参数核验的？",
      "keywords": "机场评估标准,新机场可靠吗,编辑核验方法",
      "category": "博客文章",
      "summary": "公开 jichangt.blog 对收录品牌进行资料审核的思路：为什么我们坚持不编造跑分、要求清晰区分纯月付与折算价。"
    },
    {
      "path": "blog/vless-vs-trojan-protocol-detail/index.html",
      "title": "VLESS 与 Trojan 协议深度对比：握手开销、伪装机制与客户端支持",
      "keywords": "VLESS和Trojan区别,Trojan协议原理,VLESS优势",
      "category": "博客文章",
      "summary": "从加密冗余、TLS 依赖与客户端兼容度对比 VLESS 和 Trojan 协议，帮你理解全球云等双协议机场的技术意义。"
    },
    {
      "path": "blog/vless-reality-technology-explained/index.html",
      "title": "VLESS + Reality 是什么技术？为什么不用自己申请域名证书？",
      "keywords": "VLESS Reality原理,XTLS Reality,抗探测协议",
      "category": "博客文章",
      "summary": "用通俗语言解释 Reality 如何在不暴露自有域名 TLS 证书指纹的前提下，伪装成正常大厂 HTTPS 站点握手。"
    },
    {
      "path": "blog/hysteria2-quic-protocol-explained/index.html",
      "title": "Hysteria2 协议有什么优缺点？适合高丢包弱网吗？",
      "keywords": "Hysteria2协议,QUIC代理,UDP限速",
      "category": "博客文章",
      "summary": "分析基于 UDP/QUIC 的 Hysteria2 协议拥塞控制原理，解释其在跨国直连丢包环境提速显著却怕运营商 UDP QoS 的原因。"
    },
    {
      "path": "blog/shadowsocks-aead-vs-legacy/index.html",
      "title": "Shadowsocks 在 2026 年过时了吗？AEAD 与专线结合的定位",
      "keywords": "Shadowsocks还能用吗,SS AEAD加密,软路由协议",
      "category": "博客文章",
      "summary": "客观评价 Shadowsocks 协议在当前网络环境下的适用边界：为何公网直连不推荐，而全专线架构与软路由依然使用它。"
    },
    {
      "path": "blog/wireguard-strengths-and-limits/index.html",
      "title": "WireGuard 协议为什么速度快但直连受限？架构与适用场景解析",
      "keywords": "WireGuard协议,WireGuard能翻墙吗,VPN协议区别",
      "category": "博客文章",
      "summary": "解析 WireGuard 代码精简、移动切换快的设计亮点，以及在严格深度包检测环境中需要外层混淆封装的原因。"
    },
    {
      "path": "blog/hongkong-mega-i-datacenter-guide/index.html",
      "title": "机场常见“香港 Mega-i”机房是什么来头？为什么延迟能低至十几毫秒？",
      "keywords": "香港Mega-i机房,香港机场节点延迟,亚太BGP枢纽",
      "category": "博客文章",
      "summary": "介绍机场节点列表中高频出现的香港 Mega-i 数据中心：地理位置优势、BGP 网络互联密度与常见使用场景。"
    },
    {
      "path": "blog/japan-tokyo-equinix-ty8-guide/index.html",
      "title": "日本东京节点（Equinix TY8）适合什么用途？AI、日服与流媒体解析",
      "keywords": "日本机场节点,Equinix TY8,ChatGPT日本节点",
      "category": "博客文章",
      "summary": "分析东京机房节点为什么是 ChatGPT/Claude、动画疯、日服游戏与华北/华东用户的高频主力选择。"
    },
    {
      "path": "blog/singapore-global-switch-node-guide/index.html",
      "title": "新加坡节点（Global Switch）特点：东南亚电商与 AI 备选枢纽",
      "keywords": "新加坡机场节点,Global Switch节点,东南亚节点",
      "category": "博客文章",
      "summary": "解析新加坡机房节点在东南亚 TikTok 运营、AI 访问以及华南用户备用低丢包路由中的核心作用。"
    },
    {
      "path": "blog/taiwan-chief-telecom-node-guide/index.html",
      "title": "台湾台北节点（是方电讯 Chief Telecom）适合看什么？繁体内容与港澳台番剧",
      "keywords": "台湾机场节点,是方电讯,港澳台限定节点",
      "category": "博客文章",
      "summary": "说明台湾节点在 Bilibili 港澳台限定、巴哈姆特动画疯、繁中资讯及近距离低延迟浏览中的独特价值。"
    },
    {
      "path": "blog/us-los-angeles-one-wilshire-guide/index.html",
      "title": "美国洛杉矶节点（One Wilshire）延迟 120ms+ 为什么依然必不可少？",
      "keywords": "美国机场节点,One Wilshire,美区AI节点",
      "category": "博客文章",
      "summary": "解释为什么美国西海岸节点延迟在 115–150ms 左右，却依然是美区 Apple ID、PayPal、OpenAI 与学术科研不可或缺的节点。"
    },
    {
      "path": "blog/europe-frankfurt-london-node-guide/index.html",
      "title": "欧洲节点（德国法兰克福 / 英国伦敦）适合哪些特定场景？",
      "keywords": "欧洲机场节点,德国英国节点,Telehouse机房",
      "category": "博客文章",
      "summary": "分析欧洲节点（参考延迟 129–171ms）在外贸独立站欧洲客户视角预览、欧盟合规服务与学术期刊检索中的实用价值。"
    },
    {
      "path": "blog/iepl-vs-iplc-cost-difference/index.html",
      "title": "为什么真正的 IEPL / IPLC 专线机场很难做到 5 元无限流量？",
      "keywords": "IEPL专线成本,IPLC为什么贵,专线机场定价",
      "category": "博客文章",
      "summary": "从企业级跨境专线月租成本科普为什么“超低价无限流量真专线”违背商业常识，教你识别合理的专线定价区间。"
    },
    {
      "path": "blog/ping-jitter-loss-metrics-explained/index.html",
      "title": "机场测速表里的延迟 Ping、抖动 Jitter 与丢包率 Loss 哪个更关键？",
      "keywords": "网络抖动Jitter,丢包率Loss,延迟Ping怎么看",
      "category": "博客文章",
      "summary": "为什么有时 50ms 低延迟节点反而卡顿，而 120ms 节点视频丝滑？一文讲透延迟、抖动与丢包率对体验的真实权重。"
    },
    {
      "path": "blog/tcp-vs-udp-cross-border-behavior/index.html",
      "title": "跨境网络下 TCP 与 UDP 传输的区别：为什么游戏加速器与机场不同？",
      "keywords": "机场打游戏可以吗,TCP和UDP代理,UDP转发",
      "category": "博客文章",
      "summary": "讲解网页/视频默认依赖 TCP/QUIC 与外服联机游戏依赖 UDP 转发的区别，说明普通机场能否替代专业游戏加速器。"
    },
    {
      "path": "blog/cn2-gia-vs-bgp-transit-explained/index.html",
      "title": "CN2 GIA、9929、CMIN2 与普通 BGP 中转线路有什么区别？",
      "keywords": "CN2 GIA是什么,联通9929,BGP中转线路",
      "category": "博客文章",
      "summary": "梳理自建 VPS 与商业机场常提及的三大运营商高端精品网名称，以及它们与国内机房转发（中转）的架构差异。"
    },
    {
      "path": "blog/single-thread-vs-multi-thread-speed/index.html",
      "title": "测速跑分几百兆，为什么下载单个文件只有几 MB/s？单线程瓶颈解析",
      "keywords": "单线程速度慢,机场多线程测速,TCP BBR优化",
      "category": "博客文章",
      "summary": "解释 Speedtest 多线程并发拉满与 YouTube/GitHub 单线程传输之间的带宽调度差异，以及 BBR 拥塞控制的作用。"
    },
    {
      "path": "blog/tls-sni-and-ech-privacy-basics/index.html",
      "title": "什么是 SNI 域名嗅探与 TLS 1.3？现代加密代理如何隐蔽访问域名？",
      "keywords": "SNI嗅探,TLS1.3原理,HTTPS代理隐私",
      "category": "博客文章",
      "summary": "科普为什么普通 HTTPS 依然会在握手阶段明文暴露你访问的域名（SNI），以及通过代理隧道封装如何解决该问题。"
    },
    {
      "path": "blog/ws-vs-grpc-transport-layer/index.html",
      "title": "订阅节点里的 WS（WebSocket）和 gRPC 传输层是什么意思？",
      "keywords": "WebSocket代理,gRPC传输,节点传输层",
      "category": "博客文章",
      "summary": "解释节点名称中偶尔出现的 WS、gRPC 标识的含义：它们决定流量如何穿过 CDN 或反向代理层到达落地机。"
    },
    {
      "path": "blog/mux-multiplexing-pros-and-cons/index.html",
      "title": "客户端里的 MUX（多路复用）开关要不要开？优缺点与副作用解析",
      "keywords": "Clash MUX开启吗,v2rayN Mux设置,多路复用缺点",
      "category": "博客文章",
      "summary": "解释 MUX 将多个小请求合并入一条 TCP 隧道的原理，以及为什么对高吞吐 4K 视频或弱网环境下不建议强开 MUX。"
    },
    {
      "path": "blog/native-ip-vs-datacenter-ip/index.html",
      "title": "什么是“原生 IP / 双 ISP 住宅 IP”与普通“机房 IP（IDC）”？",
      "keywords": "原生IP是什么意思,双ISP IP,机房IP区别",
      "category": "博客文章",
      "summary": "剖析机场宣传中高频出现的“原生住宅落地”、“双 ISP”概念，说明它们在流媒体/AI 风控中的作用以及虚标辨别。"
    },
    {
      "path": "blog/evening-peak-congestion-why-it-happens/index.html",
      "title": "为什么机场总在晚上 8 点到 11 点变慢？晚高峰国际出口拥塞原理",
      "keywords": "机场晚高峰卡顿,晚上8点梯子慢,国际出口拥塞",
      "category": "博客文章",
      "summary": "从物理国际海缆容量与机场共享带宽池两方面，科学解释每晚黄金时段代理速度下降、延迟飙升的原因。"
    },
    {
      "path": "blog/airport-relay-vs-direct-vps-selfhost/index.html",
      "title": "自己租 VPS 买服务器搭节点，还是直接买现成机场划算？全账对比",
      "keywords": "自建VPS和买机场哪个好,自建梯子成本,VPS搭节点",
      "category": "博客文章",
      "summary": "对比个人租用海外 VPS（如 $5/月）自建节点与购买 ¥8–¥25/月机场在带宽质量、换 IP 成本与运维精力上的巨大差距。"
    },
    {
      "path": "blog/anycast-and-cdn-in-proxy-networks/index.html",
      "title": "部分机场说的“Anycast 任播入口”和 CDN 优选 IP 是什么意思？",
      "keywords": "Anycast节点,CDN优选IP,机场应急节点",
      "category": "博客文章",
      "summary": "解释为什么有的节点接入点能自动就近连入最近边缘机房，以及 CDN 中转作为“应急保底节点”的速度局限。"
    },
    {
      "path": "blog/dns-fake-ip-vs-redir-host/index.html",
      "title": "Clash 配置中的 Fake-IP 与 Redir-Host 模式有什么区别？",
      "keywords": "Clash Fake-IP和Redir-Host区别,Fake-IP缺点,DNS分流模式",
      "category": "博客文章",
      "summary": "对比两种 DNS 拦截处理机制在首包响应速度、局部内网域名冲突与系统代理兼容性上的差异。"
    },
    {
      "path": "blog/how-to-check-node-multiplier-in-client/index.html",
      "title": "怎么看节点名称后面的 0.5x、1x、2x、5x？流量扣费实战案例",
      "keywords": "机场节点倍率怎么算,0.5x节点,2x倍率扣除",
      "category": "博客文章",
      "summary": "结合日常 4K 视频与下载场景，演示 0.5x 下载节点、1x 常规节点与 2x 高级专线节点的流量扣减实算。"
    },
    {
      "path": "blog/chatgpt-cloudflare-captcha-reasons/index.html",
      "title": "使用 ChatGPT 总是弹出人机验证或提示拒绝服务？4 个核心原因解析",
      "keywords": "ChatGPT节点推荐,ChatGPT人机验证,OpenAI IP封控",
      "category": "博客文章",
      "summary": "分析触发 ChatGPT / OpenAI 风控报错的四大常见原因：共享 IP 并发过高、地区不匹配、节点频繁跳变与浏览器指纹缓存。"
    },
    {
      "path": "blog/claude-ip-purity-requirements/index.html",
      "title": "Claude 账号为什么对节点 IP 纯净度更敏感？注册与日常防封建议",
      "keywords": "Claude节点要求,Claude封号原因,AI专用机场",
      "category": "博客文章",
      "summary": "梳理 Claude 对出口 IP 风险评分、多地区跳变与账号注册验证的特殊敏感性，帮助开发者减少误封风险。"
    },
    {
      "path": "blog/ai-api-terminal-proxy-setup/index.html",
      "title": "本地命令行调用 OpenAI / Claude / Gemini API 总是超时怎么办？",
      "keywords": "Python OpenAI API代理,终端调用Claude超时,TUN模式API",
      "category": "博客文章",
      "summary": "解决网页能打开 ChatGPT 但本地跑 Python `openai` SDK 或 `curl` 却报连接超时（Timeout）的 TUN 与环境变量设置。"
    },
    {
      "path": "blog/github-clone-and-releases-speedup/index.html",
      "title": "GitHub 克隆缓慢、Release 下载断流？开发者的代理分流最佳实践",
      "keywords": "GitHub加速代理,Git克隆慢解决,HuggingFace代理",
      "category": "博客文章",
      "summary": "介绍如何通过局部 Git 代理配置与智能分流规则，让 GitHub 大仓库克隆、Docker 镜像与 HuggingFace 模型下载既快又不浪费国内速度。"
    },
    {
      "path": "blog/remote-ssh-and-cloud-console-stability/index.html",
      "title": "管理海外云服务器（AWS/GCP/Cloudflare）用什么节点最稳定？",
      "keywords": "海外服务器SSH卡顿,Cloudflare控制台慢,开发梯子推荐",
      "category": "博客文章",
      "summary": "针对登录 AWS、Google Cloud、Cloudflare 与 SSH 维护海外服务器时怕掉线卡死的痛点，给出选型与 SSH ProxyCommand 建议。"
    },
    {
      "path": "blog/cross-border-ecommerce-account-isolation/index.html",
      "title": "跨境电商（Amazon/Shopify/TikTok）能直接用共享机场登店铺主账号吗？",
      "keywords": "跨境电商能用机场吗,Amazon防关联IP,TikTok电商节点",
      "category": "博客文章",
      "summary": "明确区分选品调研、竞品浏览（可用机场）与核心店铺后台登录（需独立固定 IP 环境），避免因共用出口引发店铺风控。"
    },
    {
      "path": "blog/youtube-4k-hourly-traffic-consumption/index.html",
      "title": "看 YouTube 1080P 和 4K 视频每小时到底消耗多少 GB 流量？实算参考",
      "keywords": "4K视频每小时多少流量,100GB够看多久YouTube,流媒体流量计算",
      "category": "博客文章",
      "summary": "按不同视频清晰度（720P / 1080P / 4K 60fps）的真实码率估算每小时耗流量，帮你精准对应到 14 家机场的套餐容量。"
    },
    {
      "path": "blog/netflix-regional-library-and-ip-check/index.html",
      "title": "为什么连了节点看 Netflix 却只显示自制剧？版权片库识别原理解析",
      "keywords": "Netflix只能看自制剧,流媒体解锁原理,Netflix片库",
      "category": "博客文章",
      "summary": "科普流媒体如何区分仅放行自制剧的机房 IP 与完整解锁当地版权片库的原生节点，以及如何排查 DNS 缓存干扰。"
    },
    {
      "path": "blog/bilibili-hk-tw-macau-nodes-guide/index.html",
      "title": "看 Bilibili 港澳台限定番剧应该选香港还是台湾节点？分流设置建议",
      "keywords": "Bilibili港澳台节点,台湾香港节点看番,B站分流",
      "category": "博客文章",
      "summary": "讲解国内主流规则库如何默认直连 B 站、以及如何将港澳台限定接口分流至香港或台湾节点的配置思路。"
    },
    {
      "path": "blog/why-streaming-region-did-not-change/index.html",
      "title": "明明在客户端切换了国家节点，为什么网站显示的还是国内或上一个地区？",
      "keywords": "切换节点IP没变,代理不生效原因,Chrome QUIC问题",
      "category": "博客文章",
      "summary": "排查切换日本/美国节点后目标平台依然提示原地区的原因：未开系统代理、浏览器 QUIC 缓存、全局路由误选 Direct 与多插件冲突。"
    },
    {
      "path": "blog/how-to-save-airport-traffic-daily/index.html",
      "title": "流量总是不够用？这 6 个设置能帮你把每月机场消耗压低一半",
      "keywords": "机场流量消耗太快,怎么省机场流量,防止流量偷跑",
      "category": "博客文章",
      "summary": "针对系统自动更新、网盘同步、4K 自动最高画质与误开全局模式四大“流量黑洞”，提供可落地的客户端防偷跑设置。"
    },
    {
      "path": "blog/apple-music-spotify-and-disney-nodes/index.html",
      "title": "听海外流媒体音乐（Spotify/Apple Music）很费机场流量吗？",
      "keywords": "Spotify耗流量吗,Apple Music代理流量,听歌梯子",
      "category": "博客文章",
      "summary": "对比音乐流媒体与视频流媒体的流量量级差异，告诉你在 100GB 月付下如何轻松支撑全天海外音乐播放。"
    },
    {
      "path": "blog/avoid-p2p-torrent-on-airport-nodes/index.html",
      "title": "为什么绝大多数机场禁止在节点上跑 BT/PT 种子下载（P2P）？",
      "keywords": "机场可以下BT吗,DMCA版权投诉,节点禁止P2P",
      "category": "博客文章",
      "summary": "说明海外机房对版权投诉（DMCA）零容忍的原因，以及 BT 客户端走全局代理导致账号被封和流量瞬间耗尽的风险。"
    },
    {
      "path": "blog/tiktok-node-selection-basics/index.html",
      "title": "TikTok 刷视频与常规访问对节点地区、手机 SIM 卡与系统语言的要求",
      "keywords": "TikTok机场节点,TikTok黑屏原因,东南亚节点",
      "category": "博客文章",
      "summary": "简要说明常规浏览海外短视频平台时涉及的地区一致性原则，区分娱乐观看与商业店铺号的不同网络要求。"
    },
    {
      "path": "blog/how-to-check-remaining-traffic-and-logs/index.html",
      "title": "怎么实时查看今天用了多少机场流量？Clash 连接日志与面板对比",
      "keywords": "查看机场流量统计,Clash连接日志,找出偷跑流量软件",
      "category": "博客文章",
      "summary": "教你利用 Clash Verge Rev「连接（Connections）」页面查看实时吞吐大户进程与域名，快速揪出偷跑流量的软件。"
    },
    {
      "path": "blog/separate-email-for-airport-registration/index.html",
      "title": "为什么注册机场账号强烈建议使用独立备用邮箱？隐私隔离 3 原则",
      "keywords": "注册机场用什么邮箱,邮箱隐私隔离,密码撞库防范",
      "category": "博客文章",
      "summary": "讲解在注册各类网络服务时做好邮箱隔离与密码独立的重要性，防范第三方数据库泄露引发的撞库风险。"
    },
    {
      "path": "blog/public-wifi-and-proxy-encryption/index.html",
      "title": "在咖啡店、机场或酒店公共 Wi-Fi 上网，开代理能防数据窃听吗？",
      "keywords": "公共Wi-Fi安全,开梯子防窃听,机场加密安全",
      "category": "博客文章",
      "summary": "解析在开放热点环境下使用加密代理或商业 VPN 隧道如何防止同一局域网下的流量嗅探与中间人监听。"
    },
    {
      "path": "blog/domestic-apps-slow-when-proxy-on/index.html",
      "title": "开启代理后打开淘宝、微信、抖音变慢或打不开怎么办？",
      "keywords": "开VPN后国内网站变慢,开代理微信卡顿,Clash国内直连",
      "category": "博客文章",
      "summary": "解决开启代理软件后国内微信图片加载慢、淘宝网页转圈的问题：修正 Global 模式误触、DNS 污染与安卓分应用绕过。"
    },
    {
      "path": "blog/computer-sleep-wake-no-internet-fix/index.html",
      "title": "电脑休眠唤醒后有 Wi-Fi 却上不了网？TUN 网卡假死恢复技巧",
      "keywords": "电脑休眠后VPN断网,Mac合盖唤醒连不上,TUN网卡假死",
      "category": "博客文章",
      "summary": "解释笔记本合盖休眠导致虚拟网卡句柄失效或本地端口挂起的原因，以及无需重启电脑的 10 秒恢复法。"
    },
    {
      "path": "blog/how-to-tell-local-isp-vs-node-down/index.html",
      "title": "全部节点突然超时：如何快速区分是自己本地网络问题还是机场宕机？",
      "keywords": "机场节点全红超时,订阅更新失败,节点全部挂了排查",
      "category": "博客文章",
      "summary": "提供一套简单高效的交叉测试流程（切换手机热点、检查系统时间、更新订阅、查官网公告），不盲目干等。"
    },
    {
      "path": "blog/browser-doh-conflict-with-proxy/index.html",
      "title": "Chrome / Edge 自带的“使用安全 DNS”要不要关？与代理客户端冲突解析",
      "keywords": "Chrome安全DNS冲突,浏览器DoH关闭,Clash域名分流失效",
      "category": "博客文章",
      "summary": "解释浏览器开启内置 DoH 后绕过系统代理直接向阿里/腾讯 DoH 查询域名，导致 Clash 无法拿到真实域名进行分流的隐蔽坑点。"
    },
    {
      "path": "blog/airport-domain-blocked-how-to-update/index.html",
      "title": "机场旧官网打不开了，客户端里的订阅也更新失败怎么办？",
      "keywords": "机场官网打不开,订阅更新失败怎么办,机场防失联页",
      "category": "博客文章",
      "summary": "教你区分本地未开代理更新订阅导致失败 vs 官网域名变更，以及平时如何提前保存机场防失联发布页。"
    },
    {
      "path": "blog/multiple-proxy-extensions-conflict/index.html",
      "title": "浏览器装了 SwitchyOmega 又开了 Clash 系统代理，为什么反而打不开网页？",
      "keywords": "ERR_PROXY_CONNECTION_FAILED,SwitchyOmega冲突,代理插件报错",
      "category": "博客文章",
      "summary": "解决浏览器代理扩展指向错误端口或残存旧规则，导致桌面客户端已连接却依然报 `ERR_PROXY_CONNECTION_FAILED` 的故障。"
    },
    {
      "path": "blog/inactive-account-reclaim-policy-notice/index.html",
      "title": "买完不限时套餐或长期不用机场，需要注意哪些“休眠账户回收”条款？",
      "keywords": "不限时机场回收,机场休眠账号清理,备用机场维护",
      "category": "博客文章",
      "summary": "提醒购买不限时流量包或长期备用机场的用户注意服务商的“长期无消费/无登录清理机制”，保护已购资产。"
    },
    {
      "path": "blog/lawful-and-compliant-use-of-network-tools/index.html",
      "title": "合理合规使用网络工具与隐私保护：jichangt.blog 倡议与安全底线",
      "keywords": "合规使用VPN,网络安全工具边界,隐私加密工具",
      "category": "博客文章",
      "summary": "重申网络安全工具的正面应用价值（学术科研、跨境商务、隐私通信、开发协作），提醒用户严格遵守所在地法律法规。"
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
