import type { AirportSlug } from '@/config/rankings';

export interface AirportEditorialBlock {
  deepOverview: string[];
  lineAnalysis: string;
  planSelectionGuide: string[];
  aiDeepGuide: string;
  prePurchaseChecklist: string[];
  relatedSlugs: AirportSlug[];
}

export const AIRPORT_EDITORIAL: Record<AirportSlug, AirportEditorialBlock> = {
  edgenova: {
    deepOverview: [
      '边缘节点（EdgeNova，档案编号 JC-01）在爱(AI)机场 12 家收录品牌体系中位列第一主推旗舰位置。与单一低价月付或仅提供有限周期的品牌不同，边缘节点在产品形态上同时覆盖了「常规月付标准档」「限时年付轻量预算」以及「200GB 一次性不限时流量包」三条产品线，能够覆盖从首次试用到主力长期使用、再到多线路容灾备用的完整生命周期。',
      '从网络定位来看，边缘节点主打全线 IPLC 专线架构，参考节点规模在 200+ 级别，常规参考流量倍率为 1x。对于以 ChatGPT、Claude、Gemini、OpenAI Codex、Claude Code、Cursor 等 AI 工具为高频生产力的中文用户而言，全线 1x 倍率意味着核算实际可用流量时无需担心高频长会话叠加高倍率节点导致的额度快速消耗。',
      '在协议与客户端生态方面，边缘节点兼容 V2Ray、Trojan 与 Shadowsocks 三类广泛支持的主流协议，可直接配合 Clash Verge Rev（Mihomo 内核）、FlClash、Shadowrocket 与 v2rayN 完成桌面端与移动端部署，尤其适合需要开启 TUN 虚拟网卡接管终端 CLI 编程流量的开发者群体。',
    ],
    lineAnalysis:
      '全线 IPLC（国际私有租用线路）专线的核心工程意义在于：跨境段走独立点对点传输通道，原则上可减少公网国际出口在晚高峰 20:00–23:00 出现的路由绕行与拥塞概率。需要客观说明的是，线路名称本身并不自动等同于所有地区与全部时间段的零丢包承诺，实际晚高峰延迟、抖动与落地出口信誉仍建议通过月付标准档在自身宽带运营商（电信/联通/移动）环境下实地验证。',
    planSelectionGuide: [
      '首次体验与本地运营商验证：优先选择「极界·标准套餐（120GB/月，¥22/月）」，以单月低试错成本检验晚高峰 Claude Code / ChatGPT 长连接与常用地区节点延迟。',
      '轻量长期使用：可关注「限时年付套餐」（参考资料存在 ¥89/年 与 ¥98/年 两条不同记录，请以注册进入后的结算面板实时标价为准），并提前核对流量是否每 30 天重置。',
      '多线路备用与低频弹性消耗：若您已有主力机场，或每月流量波动极大，可考察「200GB 不限时流量包（¥168，一次性购买）」，下单前确认有效期条款与重置规则。',
    ],
    aiDeepGuide:
      '在 AI 使用场景中，边缘节点的 200+ 节点池便于为 ChatGPT、Claude、Gemini 分别固定单一支持地区的稳定节点组，避免因自动测速跨国跳变触发安全风控。对于终端编程代理（Claude Code / OpenAI Codex）与 AI IDE（Cursor / Windsurf），建议在 Clash Verge Rev 中开启 Service Mode 与 TUN 模式，并将 Anthropic / OpenAI 域名规则指向固定低延迟亚太或北美节点。',
    prePurchaseChecklist: [
      '核对限时年付当前实时价格（确认当前为 ¥89 或 ¥98 或其他活动价）及对应月度重置规则；',
      '在结算页测试参考优惠码 xk808 是否仍处于有效期内及适用哪些套餐；',
      '确认当前套餐的同时在线设备数量限制与 200GB 不限时流量包的有效期条款；',
      '查看面板内是否提供 Clash / Mihomo 订阅一键导入地址，妥善保管订阅链接切勿外泄。',
    ],
    relatedSlugs: ['jilianyun', 'lightyear', 'speedworld'],
  },

  jilianyun: {
    deepOverview: [
      '极连云（JiLianYun，档案编号 JC-02）在爱(AI)机场品牌体系中位列第二推荐。其最突出的产品特征是「极其清晰的阶梯式流量梯度」：月付从 100GB（¥18）起步，依次提供 200GB（¥32）、500GB（¥61）与 1TB（¥122）四档正阶梯，同时向下补充了 60GB/月体验年付（¥96/年），向上补充了 600GB 不限时大流量包（¥399）。',
      '在底层架构定位上，极连云采用「全 IPLC 专线 + 多站 BGP 中转」的混合接入思路。多站 BGP 入口在原理上有助于兼顾中国电信、中国联通与中国移动三网用户的本地接入延迟，再经由 IPLC 跨境段连接至 150+ 海外节点，全线参考流量倍率为 1x。',
    ],
    lineAnalysis:
      '全 IPLC + 多站 BGP 中转的组合，重点解决“本地宽带到跨境入口第一跳”的跨网延迟问题。不同省份与运营商访问同一单线入口时延迟差异往往很大，而多地 BGP 接入能够缩短入口路由跳数。实际稳定性仍需结合晚高峰并发负载与具体落地区域表现综合评估。',
    planSelectionGuide: [
      '轻度文字对话与资料检索：100GB/月基础版（¥18/月）起步门槛低，适合先用一个月验证。',
      '日常 AI 编程 + 图像生成：200GB 进阶版（¥32/月）与 500GB 旗舰版（¥61/月）单位流量成本逐级下降（500GB 档折合约 ¥0.122/GB），适合中重度生产力用户。',
      '大流量重度用户与视频创作：1TB 尊享版（¥122/月）覆盖 Sora / Runway / Midjourney 高频素材传输与多端办公。',
      '低频长周期与大容量备用：体验年付 ¥96/年（60GB/月，折合 ¥8/月）与 600GB 不限时包（¥399）分别满足低预算年付和大容量不限时备份需求。',
    ],
    aiDeepGuide:
      '极连云的多档流量设计使其非常适合随着 AI 工具使用深度逐步平滑升级：早期仅用 ChatGPT/Claude 对话时选 100GB 档，后期叠加 Claude Code、Cursor 与多模态视频工具时无需更换机场，直接升级至 200GB 或 500GB 档即可保持既有分流规则不变。',
    prePurchaseChecklist: [
      '核对参考优惠码 JLY888 在当前周期（月付/年付/不限时）的实际折扣力度；',
      '确认体验年付 60GB/月 的重置逻辑（按购买日每 30 天重置还是每月 1 日重置）；',
      '核对各档位是否拥有完全一致的节点列表及同时在线设备限制。',
    ],
    relatedSlugs: ['edgenova', 'lightyear', 'kuaili'],
  },

  lightyear: {
    deepOverview: [
      '光年梯（Lightyear，档案编号 JC-03）在爱(AI)机场体系中位列第三推荐，其最大差异化在于「现代协议栈 + 物理专线 + 可选独享专线」三位一体的技术路线。光年梯原生支持 VLESS、Trojan 与 Hysteria 2 协议，在 12 家品牌中对新一代代理内核（Mihomo / sing-box）的适配度尤为突出。',
      '套餐结构上，光年梯提供 110GB（¥18）、220GB（¥34）、450GB（¥68）与 900GB（¥130）四档常规月付，叠加 ¥89/年 限时年付（50GB/月）与参考 ¥680/月 独享私人专线，兼顾个人开发者与高确定性定制需求。',
    ],
    lineAnalysis:
      '全程 IPLC 物理专线配合 VLESS / Trojan / Hysteria 2 协议栈，在传输层提供了灵活的协议选择：常规稳定场景优先使用 TCP 系的 VLESS 或 Trojan，在部分弱网或高丢包无线环境下可按需评估 Hysteria 2（基于 QUIC/UDP）。需注意部分运营商存在 UDP 限速（QoS），使用 AI 编程长连接时建议对比 VLESS/Trojan 与 Hysteria 2 的晚高峰实际丢包率。',
    planSelectionGuide: [
      '入门试错：110GB/月入门版（¥18/月），与极连云起步价持平但多出 10GB 额度。',
      '主力开发与多模态：220GB 晋级版（¥34/月）与 450GB 专业版（¥68/月）覆盖绝大多数开发者全月流量。',
      '极限需求与团队独享：900GB 至尊版（¥130/月）适合高流量个人；若对固定出口与独立带宽有刚性需求，可进一步了解参考 ¥680/月 的独享私人专线条款。',
    ],
    aiDeepGuide:
      '由于光年梯主推 VLESS 与 Hysteria 2 等现代协议，建议搭配最新版 Clash Verge Rev（Mihomo 内核）、sing-box 或 iOS Shadowrocket 使用，切勿使用已停更的旧版 Clash 内核以免出现协议解析失败。',
    prePurchaseChecklist: [
      '确认本地客户端已升级至支持 VLESS 与 Hysteria 2 的最新内核版本；',
      '在结算页核验参考优惠码 GNT80 是否适用于限时年付与常规月付；',
      '如需了解独享私人专线，提前确认出口地区、带宽上限、交付时间与售后条款。',
    ],
    relatedSlugs: ['edgenova', 'jilianyun', 'kosing'],
  },

  speedworld: {
    deepOverview: [
      '速界（SpeedWorld，档案编号 JC-04）定位为 IEPL 企业级专线服务，参考节点规模 160+，协议覆盖 V2Ray 与 Trojan。其四档月付从极速版 150GB（¥25）起步，等比例扩展至超速版 300GB（¥50）、光速版 600GB（¥100）与跃迁版 1200GB（¥200），并完整保留季付、半年付、年付周期选择。',
    ],
    lineAnalysis:
      'IEPL（国际以太网专线）属于以太网封装的跨境专线传输形态，延迟抖动控制通常优于纯公网直连。速界 160+ 节点池可为多地区分流提供较充裕的候选节点，具体晚高峰表现以实际实测为准。',
    planSelectionGuide: [
      '四档月付单价高度线性（约 ¥0.167/GB），建议直接按实际月消耗选档，无需为凑单价买过多冗余流量；',
      '确认稳定后再在面板中核对季付、半年付与年付对应的实际周期折扣。',
    ],
    aiDeepGuide:
      '150GB 至 1200GB 的大流量梯度适合同时运行多个 AI IDE、频繁下载开源模型权重或使用 Midjourney / Runway 的用户群体。',
    prePurchaseChecklist: [
      '核对参考优惠码 sujie888 当前有效期与季/半年/年付叠加规则；',
      '确认面板内各节点是否存在非 1x 流量倍率及同时在线设备限制。',
    ],
    relatedSlugs: ['edgenova', 'jilianyun', 'dalaoyun'],
  },

  kuaili: {
    deepOverview: [
      '快狸（KuaiLi，档案编号 JC-05）定位为 BGP 三网优化中转 + 专线备份，参考节点 140+，支持 V2Ray 与 Shadowsocks。月付从 ¥15/月（50GB 月猩小包）起，向上提供 100GB（¥22）、250GB（¥35）与 500GB（¥95）三档，是 12 家品牌中月付起步门槛最低的梯队之一。',
    ],
    lineAnalysis:
      'BGP 三网优化中转叠加专线备份架构，在成本与连通性之间寻求平衡：常规节点以 BGP 中转控制价格，辅以专线备份通道应对高峰或路由波动。下单后建议在面板节点列表中区分中转节点与专线备份节点的倍率差异。',
    planSelectionGuide: [
      '预算有限或轻度查询：¥15/月 50GB 月猩小包试错成本极低；',
      '中度日常与 AI 办公：¥35/月 250GB 灵狸标准版在四档中单位流量性价比最高（约 ¥0.14/GB）。',
    ],
    aiDeepGuide:
      '适合轻中度 ChatGPT / Perplexity / Notion AI 用户低成本起步，若用于长时间 Claude Code 会话建议优先挑选专线备份节点测试丢包情况。',
    prePurchaseChecklist: [
      '核对参考优惠码 kl888 当前折扣及中转/专线节点的倍率差异；',
      '确认是否存在年付或其他周期以及同时在线设备数量说明。',
    ],
    relatedSlugs: ['jilianyun', 'kosing', 'yunjiexian'],
  },

  kosing: {
    deepOverview: [
      '可信云（Kosing Cloud，档案编号 JC-06）采用 IEPL 专线与 VLESS / Trojan 现代协议组合，参考节点 110+。套餐覆盖 ¥15/月 60GB 小流量包、¥25/月 150GB 基础版、¥50/月 300GB 标准版、¥100/月 600GB 专业版以及 ¥96 参考年付。',
    ],
    lineAnalysis:
      'IEPL 专线配合 VLESS / Trojan 协议在加密效率与现代客户端兼容性上表现干净利落，推荐配合 Mihomo 内核（Clash Verge Rev）或 sing-box 使用。对于任何涉及“无日志”“匿名支付”等隐私类宣传，本站坚持核验原则：须以服务商最新正式条款为准，不将宣传文字直接视为独立审计事实。',
    planSelectionGuide: [
      '轻度试错优先 ¥15/月（60GB）小流量包；常规主力可在 150GB（¥25）与 300GB（¥50）间按月耗选择；',
      '若考虑 ¥96 参考年付，下单前务必在面板核实对应月流量与重置周期。',
    ],
    aiDeepGuide:
      '现代协议栈适配新内核客户端，适合已部署 Clash Verge Rev TUN 模式的开发者考察测试。',
    prePurchaseChecklist: [
      '核对参考优惠码 kxy80 当前有效性；',
      '仔细阅读面板中的隐私条款、退款规则与设备并发限制。',
    ],
    relatedSlugs: ['lightyear', 'speedworld', 'kuaili'],
  },

  yunjiexian: {
    deepOverview: [
      '云界线（YunJieXian，档案编号 JC-07）主打 IEPL 基础专线，参考节点 120+，协议覆盖 Shadowsocks 与 Trojan。月付原价 ¥22/月，配合参考优惠码 yjx888 折后 ¥15.40/月起，适合预算敏感型用户作为 IEPL 专线入门考察对象。',
    ],
    lineAnalysis:
      'IEPL 基础专线配合通用 Shadowsocks / Trojan 协议，几乎所有主流桌面、移动端及软路由客户端均可零障碍导入。实际各档位流量配额、多周期定价与节点倍率以登录注册面板后的实时展示为准。',
    planSelectionGuide: [
      '建议通过修正并验证通过的 HTTPS 注册入口进入面板，先核对各档位实际流量后再决定月付或长周期方案。',
    ],
    aiDeepGuide:
      '适合轻度 AI 网页对话用户先以月付测试本地网络与出口地区匹配度；AI 编程长连接表现待独立采样验证。',
    prePurchaseChecklist: [
      '核对参考优惠码 yjx888 实时折扣及适用周期；',
      '核对各档位具体月流量额度、设备上限与退款政策。',
    ],
    relatedSlugs: ['edgenova', 'shandianshu', 'huanqiuti'],
  },

  dalaoyun: {
    deepOverview: [
      '大佬云（DaLaoYun，档案编号 JC-08）主打多线 IEPL + 多地 BGP 架构，参考节点池规模达 180+，在 12 家收录品牌中节点数量位居前列。月付原价参考 ¥23/月（参考优惠码 dly88 折后 ¥16.10/月起），协议支持 Shadowsocks 与 Trojan。',
    ],
    lineAnalysis:
      '多线 IEPL 叠加多地 BGP 接入，旨在提升不同省份与三大运营商的入口路由适配度，180+ 节点池也便于用户在单节点波动或目标 AI 平台触发地区风控时有更多备选出口。',
    planSelectionGuide: [
      '不同来源历史资料中曾出现起步价细微差异，建议直接以当前注册面板的实时套餐表与优惠码 dly88 结算结果为准。',
    ],
    aiDeepGuide:
      '较多节点数量有利于为 ChatGPT 与 Claude 分别配置独立固定地区策略组，减少混用节点导致的频繁风控校验。',
    prePurchaseChecklist: [
      '重点核对多终端同时在线设备限制（资料中标注需进一步核对）；',
      '确认优惠码 dly88 当前折扣及年付/季付细则。',
    ],
    relatedSlugs: ['edgenova', 'speedworld', 'huanqiuti'],
  },

  huanqiuti: {
    deepOverview: [
      '环球梯（HuanQiuTi，档案编号 JC-09）采用 BGP 中转 + IEPL 专线组合架构，参考节点 100+，协议覆盖 Shadowsocks 与 Trojan。月付原价 ¥22/月，配合参考优惠码 HQ66 折后 ¥15.40/月起，定位偏向主流地区日常连接与轻中度跨境访问。',
    ],
    lineAnalysis:
      'BGP 中转负责三网本地接入优化，IEPL 专线负责核心跨境传输段，属于较常见的均衡型组合架构。具体各节点倍率与线路归属需在用户面板内查看。',
    planSelectionGuide: [
      '优先以入门月付测试常用香港、日本、新加坡、美国节点的晚高峰响应，确认符合预期后再考虑更长周期。',
    ],
    aiDeepGuide:
      '适合日常使用网页版 AI 问答、海外技术文档检索与移动端 Shadowrocket 轻度分流。',
    prePurchaseChecklist: [
      '核对参考优惠码 HQ66 当前是否有效；',
      '核对当前套餐流量额度、重置周期与设备数限制。',
    ],
    relatedSlugs: ['yunjiexian', 'shandianshu', 'dalaoyun'],
  },

  shandianshu: {
    deepOverview: [
      '闪电鼠（ShanDianShu，档案编号 JC-10）定位为 IEPL 双入口专线，参考节点 110+，协议支持 Shadowsocks 与 Trojan。月付原价 ¥22/月，参考优惠码 sd88 折后 ¥15.40/月起。',
    ],
    lineAnalysis:
      '“双入口专线”的核心设计目标是降低单一国内接入机房维护或波动时的业务中断概率，通过两组接入入口提供冗余切换能力。实际冗余效果需结合不同运营商实测表现判断。',
    planSelectionGuide: [
      '建议先用基础月付检验两组入口在本地宽带上的延迟表现，并保留表现更稳的一组入口作为 AI 策略组主节点。',
    ],
    aiDeepGuide:
      '对于不希望因单入口维护导致工作流中断的用户，双入口设计具备一定参考价值，仍建议配合客户端固定节点规则使用。',
    prePurchaseChecklist: [
      '核对参考优惠码 sd88 有效期与实际折后价；',
      '核对面板内套餐流量、倍率及退款说明。',
    ],
    relatedSlugs: ['yunjiexian', 'huanqiuti', 'liulianyun'],
  },

  liulianyun: {
    deepOverview: [
      '榴莲云（LiuLianYun，档案编号 JC-11）采用 IPLC / IEPL 组合专线定位，参考节点 120+，支持 Shadowsocks 与 Trojan。月付原价 ¥24/月，配合参考优惠码 ll88 折后 ¥16.80/月起，兼顾日常跨境网络与海外流媒体参考场景。',
    ],
    lineAnalysis:
      'IPLC 与 IEPL 组合专线结合了两类跨境专线资源。关于注册入口协议安全：用户原始资料中提供的入口为 HTTP，经本站实测该域名支持 HTTPS 且自动跳转，直连 HTTPS 返回 HTTP 200 并完整保留邀请码参数 cFwn3C3v，因此本站已采用更安全的 HTTPS 注册入口。',
    planSelectionGuide: [
      '先通过 HTTPS 入口查看最新月付及长周期档位，按实际月度视频与 AI 流量消耗合理选择。',
    ],
    aiDeepGuide:
      '适合同时有海外流媒体观看与日常 AI 对话需求的用户，具体 AI 平台功能兼容性待分节点实测补充。',
    prePurchaseChecklist: [
      '核对参考优惠码 ll88 实时折扣；',
      '确认流媒体节点与常规节点的流量倍率是否存在差异。',
    ],
    relatedSlugs: ['shandianshu', 'shenxing', 'edgenova'],
  },

  shenxing: {
    deepOverview: [
      '神行加速（ShenXing，档案编号 JC-12）主打 IEPL 智能选路专线，参考节点 100+，协议支持 Shadowsocks 与 Trojan。月付原价 ¥23/月，参考优惠码 sx0077 折后 ¥16.10/月起。其参考资料特别强调移动网络场景，尤其是 Wi-Fi 与蜂窝（4G/5G）网络切换时的连接连续性。',
    ],
    lineAnalysis:
      'IEPL 智能选路专线配合移动端优化定位，面向通勤或经常在 Wi-Fi 与 5G 之间切换的手机用户。需客观说明：网络切换时的重连速度同时取决于手机系统（iOS/Android）与客户端内核（如 Shadowrocket 按需连接设置）的协作，建议实机验证。',
    planSelectionGuide: [
      '移动端为主的用户建议先选月付测试 5G 蜂窝与家庭 Wi-Fi 切换时的恢复速度，再决定是否长期使用。',
    ],
    aiDeepGuide:
      '适合在 iOS / Android 手机端高频使用 ChatGPT、Claude、Gemini、Perplexity App 的移动办公人群考察。',
    prePurchaseChecklist: [
      '核对参考优惠码 sx0077 当前有效性；',
      '核对实际客户端订阅格式支持情况及设备并发数说明。',
    ],
    relatedSlugs: ['liulianyun', 'edgenova', 'jilianyun'],
  },
};
