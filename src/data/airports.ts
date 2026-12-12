import { FULL_BRAND_ORDER, FEATURED_ORDER, type AirportSlug } from '@/config/rankings';

export type AiCompatStatus =
  | '已观察可用'
  | '部分可用'
  | '已观察不可用'
  | '尚未测试'
  | '品牌资料说明';

export interface AirportPlanItem {
  name: string;
  traffic: string;
  price: string;
  priceNum: number | null;
  cycle: '月付' | '季付' | '半年付' | '年付' | '一次性';
  note?: string;
}

export interface AirportAiCompatRow {
  product: 'ChatGPT' | 'Claude' | 'Gemini' | 'DeepSeek' | 'Codex' | 'Claude Code' | 'Cursor' | 'Windsurf';
  slug: string;
  status: AiCompatStatus;
  region: string;
  client: string;
  testedAt: string;
  condition: string;
  result: string;
  limitation: string;
}

export interface AirportEntity {
  id: string;
  rank: number;
  slug: AirportSlug;
  name: string;
  englishName: string;
  logo: string;
  accentColor: string;
  intro: string;
  brandPosition: string;
  recommendationLevel: '旗舰主推' | '收录品牌';
  lineType: string;
  protocols: string[];
  nodeCount: string;
  regions: string[];
  trafficMultiplier: string;
  startingMonthly: string;
  startingAnnual: string;
  startingOneTime: string | null;
  monthlyPlans: AirportPlanItem[];
  quarterlyPlans: AirportPlanItem[];
  halfYearPlans: AirportPlanItem[];
  annualPlans: AirportPlanItem[];
  oneTimePlans: AirportPlanItem[];
  deviceSupport: string;
  platforms: string[];
  recommendedClients: string[];
  aiCompatibility: AirportAiCompatRow[];
  aiScenarioSummary: string;
  streamingCompatibility: string;
  coupon: {
    code: string;
    note: string;
  } | null;
  registrationUrl: string;
  urlCheckNote: string;
  features: string[];
  limitations: string[];
  conflicts: string[];
  faq: Array<{ q: string; a: string }>;
  sourceNotes: string[];
  verifiedAt: string;
  status: 'active';
}

function buildAiCompat(brandName: string, claimedProducts: string[]): AirportAiCompatRow[] {
  const targets: Array<{ product: AirportAiCompatRow['product']; slug: string; defaultNote: string }> = [
    { product: 'ChatGPT', slug: 'chatgpt', defaultNote: '需区分网页访问、登录鉴权、文件上传与流式输出，节点地区需位于支持范围。' },
    { product: 'Claude', slug: 'claude', defaultNote: 'Anthropic 账号风控与出口地区策略独立于线路，建议固定单一地区节点。' },
    { product: 'Gemini', slug: 'gemini', defaultNote: '同时受出口 IP 地区与 Google 账号归属地政策影响，需分节点核验。' },
    { product: 'DeepSeek', slug: 'deepseek', defaultNote: '中国大陆直连通常可用，代理客户端建议配置国内直连分流避免绕路。' },
    { product: 'Codex', slug: 'openai-codex', defaultNote: '终端 CLI 场景需开启 TUN 模式或配置 HTTPS_PROXY，尚未完成独立长连接实测。' },
    { product: 'Claude Code', slug: 'claude-code', defaultNote: '长时间代码重构会话对晚高峰丢包与 SSE 保持敏感，尚未完成独立采样。' },
    { product: 'Cursor', slug: 'cursor', defaultNote: 'IDE 补全与 Agent 依赖 HTTP/2 或 HTTP/1.1 稳定长连接，尚未完成独立测试。' },
    { product: 'Windsurf', slug: 'windsurf', defaultNote: 'Cascade 代理工作流依赖低抖动长连接，尚未完成独立测试。' },
  ];

  return targets.map((t) => {
    const isClaimed = claimedProducts.includes(t.product);
    return {
      product: t.product,
      slug: t.slug,
      status: isClaimed ? '品牌资料说明' : '尚未测试',
      region: isClaimed ? '待分地区实测（资料提及支持常见海外地区）' : '待分地区实测',
      client: 'Clash Verge Rev / Mihomo / Shadowrocket（待实测记录）',
      testedAt: isClaimed ? '2026-12-09（资料整理）' : '待执行',
      condition: isClaimed ? '参考品牌公开资料，未执行本站独立采样' : '尚未建立同口径实测样本',
      result: isClaimed ? `${brandName} 参考资料提及适用场景，未独立验证全功能` : '尚未测试',
      limitation: t.defaultNote,
    };
  });
}

export const AIRPORTS: AirportEntity[] = [
  // 01｜边缘节点 EdgeNova（第一主推）
  {
    id: 'JC-01',
    rank: 1,
    slug: 'edgenova',
    name: '边缘节点',
    englishName: 'EdgeNova',
    logo: '/images/brands/edgenova.webp',
    accentColor: '#8275FF',
    intro:
      '边缘节点（EdgeNova）定位为全线 IPLC 专线旗舰品牌，提供月度流量套餐、限时年付方案与 200GB 不限时一次性流量包，全线参考 1x 流量倍率，节点覆盖 200+，面向重视线路架构、多设备协同与 AI 工具稳定连接的用户。',
    brandPosition: '全线 IPLC 专线 · 旗舰主推品牌',
    recommendationLevel: '旗舰主推',
    lineType: '全线 IPLC 专线',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    nodeCount: '200+ 节点（参考资料）',
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '韩国', '欧洲等主流地区（以面板实有为准）'],
    trafficMultiplier: '1x（参考资料）',
    startingMonthly: '¥22/月（120GB）',
    startingAnnual: '¥89/年（限时年付参考；另存 ¥98 记录）',
    startingOneTime: '¥168 / 200GB（不限时）',
    monthlyPlans: [
      { name: '极界·标准套餐', traffic: '120GB/月', price: '¥22', priceNum: 22, cycle: '月付', note: '月付核心入门档，1x 倍率参考' },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [
      { name: '限时年付套餐', traffic: '以当前面板为准', price: '¥89', priceNum: 89, cycle: '年付', note: '参考记录存在 ¥89 与 ¥98 两个版本，以结算页为准' },
    ],
    oneTimePlans: [
      { name: '不限时流量包', traffic: '200GB 一次性', price: '¥168', priceNum: 168, cycle: '一次性', note: '不按月清零；具体有效期规则以当前套餐页为准' },
    ],
    deviceSupport: '多设备支持（具体同时在线数以当前套餐页面为准）',
    platforms: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
    recommendedClients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    aiCompatibility: buildAiCompat('边缘节点 EdgeNova', ['ChatGPT', 'Claude', 'Gemini']),
    aiScenarioSummary:
      '适合作为 ChatGPT、Claude、Gemini 日常对话及 Claude Code、Codex、Cursor 编程环境的首选考察线路；120GB 月付档与 200GB 不限时包兼顾主力与备用场景。',
    streamingCompatibility: '参考资料提及常见海外流媒体访问场景，具体地区与清晰度以实际节点实测为准。',
    coupon: { code: 'xk808', note: '参考优惠码，具体折扣力度与有效期以当前注册结算页面为准' },
    registrationUrl: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
    urlCheckNote: 'HTTP 200 正常响应（edgenova 线路检测），保留原始邀请码 WWiIvxL9。',
    features: [
      '全线 IPLC 专线架构定位，关注跨境段延迟与晚高峰稳定性',
      '同时覆盖月付、限时年付、一次性不限时流量包三种消费形态',
      '参考流量倍率 1x，200+ 节点规模，适配 V2Ray / Trojan / Shadowsocks',
      '兼容 Clash Verge Rev、Mihomo、FlClash、Shadowrocket 与 v2rayN 等主流客户端',
    ],
    limitations: [
      '限时年付存在 ¥89 与 ¥98 两个不同参考记录，下单前需在注册面板确认实时价格',
      'AI 编程长连接（Claude Code / Codex）尚未执行本站独立晚高峰实测',
      '同时在线设备上限、不限时流量有效期与退款条款需以当前面板说明为准',
    ],
    conflicts: [
      '年付价格冲突：历史/参考资料同时存在 ¥89/年 与 ¥98/年 记录，已完整保留并在页面注明以当前结算页为准。',
      '优惠码 xk808 的当前有效性及适用套餐范围待下单前实时核验。',
    ],
    faq: [
      {
        q: '边缘节点 EdgeNova 的限时年付到底是 ¥89 还是 ¥98？',
        a: '参考资料中存在 ¥89/年 与 ¥98/年 两个不同时期的记录。本站不擅自删除冲突记录，也不自动挑选低价作为承诺，请通过注册入口进入当前套餐页面以实时标价为准。',
      },
      {
        q: '200GB 不限时流量包适合用来跑 Claude Code 或作为备用线路吗？',
        a: '不限时流量包适合月用量波动大或已有主力线路、希望保留一条备用通道的用户。购买前建议确认是否存在最长有效期或节点倍率限制。',
      },
      {
        q: '边缘节点支持哪些主流桌面与移动端客户端？',
        a: '支持 Clash Verge Rev（Mihomo 内核）、FlClash、Shadowrocket（iOS）与 v2rayN（Windows/Linux）等主流客户端，支持 V2Ray、Trojan、Shadowsocks 协议。',
      },
    ],
    sourceNotes: ['用户提供正式注册入口及配置（JC-01）', 'fanqiangjichang.cc 与 jichangssr.vip 品牌公开资料参考'],
    verifiedAt: '2026-12-09',
    status: 'active',
  },

  // 02｜极连云 JiLianYun（第二推荐）
  {
    id: 'JC-02',
    rank: 2,
    slug: 'jilianyun',
    name: '极连云',
    englishName: 'JiLianYun',
    logo: '/images/brands/jilianyun.webp',
    accentColor: '#35C9C1',
    intro:
      '极连云（JiLianYun）定位为全 IPLC 专线 + 多站 BGP 中转架构，提供从 100GB/月（¥18）到 1TB/月（¥122）的四档清晰月付梯度，并配套 60GB/月体验年付（¥96/年）与 600GB 不限时大流量包（¥399）。',
    brandPosition: '全 IPLC 专线 + 多站 BGP 中转 · 完整流量梯度',
    recommendationLevel: '收录品牌',
    lineType: '全 IPLC 专线 + 多站 BGP 中转',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    nodeCount: '150+ 节点（参考资料）',
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '韩国等常用节点地区（以面板为准）'],
    trafficMultiplier: '1x（参考资料）',
    startingMonthly: '¥18/月（100GB）',
    startingAnnual: '¥96/年（60GB/月体验年付）',
    startingOneTime: '¥399 / 600GB（不限时）',
    monthlyPlans: [
      { name: '基础版', traffic: '100GB/月', price: '¥18', priceNum: 18, cycle: '月付' },
      { name: '进阶版', traffic: '200GB/月', price: '¥32', priceNum: 32, cycle: '月付' },
      { name: '旗舰版', traffic: '500GB/月', price: '¥61', priceNum: 61, cycle: '月付' },
      { name: '尊享版', traffic: '1TB/月', price: '¥122', priceNum: 122, cycle: '月付' },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [
      { name: '体验年付', traffic: '60GB/月', price: '¥96', priceNum: 96, cycle: '年付', note: '折合 ¥8.00/月；是否每 30 天重置以面板为准' },
    ],
    oneTimePlans: [
      { name: '不限时大流量包', traffic: '600GB 一次性', price: '¥399', priceNum: 399, cycle: '一次性', note: '适合高用量长期备用或弹性消耗场景' },
    ],
    deviceSupport: '多设备同时使用（具体并发数以套餐面板说明为准）',
    platforms: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
    recommendedClients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    aiCompatibility: buildAiCompat('极连云 JiLianYun', ['ChatGPT', 'Claude']),
    aiScenarioSummary:
      '梯度非常清晰：100GB/¥18 适合轻度 AI 对话试水，200GB–500GB 档位适合日常 AI 编程 + 多模态图像素材下载，1TB 档覆盖重度工作流。',
    streamingCompatibility: '参考资料提及主流海外视频与日常流媒体访问场景，实际节点解锁情况待分地区实测。',
    coupon: { code: 'JLY888', note: '参考优惠码，具体折扣与有效期以当前结算页面为准' },
    registrationUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    urlCheckNote: 'HTTP 200 正常响应（线路检测），保留原始邀请码 Uc4Y2yl5。',
    features: [
      '全 IPLC 专线叠加多站 BGP 中转，兼顾电信/联通/移动三网接入入口',
      '月付从 100GB（¥18）到 1TB（¥122）四档完整梯度，升级路径直观',
      '提供 ¥96/年 体验年付（60GB/月）与 600GB/¥399 一次性不限时大包',
      '参考 1x 倍率与 150+ 节点，支持 V2Ray / Trojan / Shadowsocks',
    ],
    limitations: [
      '体验年付流量重置周期（每 30 天或按自然月）需在当前套餐页核实',
      'AI 编程工具与各地区节点的独立晚高峰测试尚未完成',
      '优惠码 JLY888 的适用周期及折扣比例需下单前核对',
    ],
    conflicts: [
      '优惠码 JLY888 当前有效期与折扣规则以结算页实时核验为准。',
      '各档位套餐设备并发数与退款细则待官方条款核实。',
    ],
    faq: [
      {
        q: '极连云的四档月付套餐应该怎么选？',
        a: '仅使用 ChatGPT/Claude 文字对话与日常网页，100GB 基础版（¥18）通常足够起步；若叠加 Midjourney/Runway 素材传输或高频编程依赖拉取，建议考察 200GB 进阶版（¥32）或 500GB 旗舰版（¥61）。',
      },
      {
        q: '体验年付 ¥96（60GB/月）和月付基础版有什么区别？',
        a: '体验年付月均折算 ¥8/月，但一次性锁定 12 个月周期且月流量为 60GB；首次使用仍建议先用 ¥18 月付验证自身宽带晚高峰表现后再考虑年付。',
      },
    ],
    sourceNotes: ['用户提供正式注册入口及配置（JC-02）', 'fanqiangjichang.cc 与 jichangssr.vip 品牌公开资料参考'],
    verifiedAt: '2026-12-09',
    status: 'active',
  },

  // 03｜光年梯 Lightyear（第三推荐）
  {
    id: 'JC-03',
    rank: 3,
    slug: 'lightyear',
    name: '光年梯',
    englishName: 'Lightyear',
    logo: '/images/brands/lightyear.webp',
    accentColor: '#4F6EF7',
    intro:
      '光年梯（Lightyear）定位为全程 IPLC 物理专线 + 可选独享私人专线，支持 VLESS、Trojan、Hysteria 2 等现代代理协议，月付从 110GB（¥18）至 900GB（¥130），另设 ¥89/年 限时年付与参考 ¥680/月 独享专线方案。',
    brandPosition: '全程 IPLC 物理专线 + 现代协议 + 可选独享专线',
    recommendationLevel: '收录品牌',
    lineType: '全程 IPLC 物理专线 + 可选独享专线',
    protocols: ['VLESS', 'Trojan', 'Hysteria 2'],
    nodeCount: '120+ 节点（参考资料）',
    regions: ['香港', '台湾', '日本', '新加坡', '美国等主流海外节点（以面板为准）'],
    trafficMultiplier: '1x（参考资料）',
    startingMonthly: '¥18/月（110GB）',
    startingAnnual: '¥89/年（50GB/月限时年付）',
    startingOneTime: null,
    monthlyPlans: [
      { name: '入门版', traffic: '110GB/月', price: '¥18', priceNum: 18, cycle: '月付' },
      { name: '晋级版', traffic: '220GB/月', price: '¥34', priceNum: 34, cycle: '月付' },
      { name: '专业版', traffic: '450GB/月', price: '¥68', priceNum: 68, cycle: '月付' },
      { name: '至尊版', traffic: '900GB/月', price: '¥130', priceNum: 130, cycle: '月付' },
      { name: '独享私人专线', traffic: '以定制说明为准', price: '¥680', priceNum: 680, cycle: '月付', note: '参考价，面向高确定性独享线路需求' },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [
      { name: '限时年付', traffic: '50GB/月', price: '¥89', priceNum: 89, cycle: '年付', note: '折合 ¥7.42/月，是否每 30 天重置以面板为准' },
    ],
    oneTimePlans: [],
    deviceSupport: '多平台兼容（同时在线设备数以当前套餐页为准）',
    platforms: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
    recommendedClients: ['Clash Verge Rev', 'Mihomo', 'sing-box', 'Shadowrocket', 'v2rayN'],
    aiCompatibility: buildAiCompat('光年梯 Lightyear', ['ChatGPT', 'Claude', 'Gemini']),
    aiScenarioSummary:
      '原生支持 VLESS、Trojan 与 Hysteria 2 协议，特别适合已升级 Mihomo 内核或 sing-box 的技术用户；对高稳定性团队/重度开发者提供独享私人专线参考选项。',
    streamingCompatibility: '参考资料涵盖主流海外媒体与日常访问场景，具体节点支持以实测为准。',
    coupon: { code: 'GNT80', note: '参考优惠码，具体适用档位与有效期以当前结算页为准' },
    registrationUrl: 'https://gnt001.gntvipaff.cc/#/?code==5bgItxnH',
    urlCheckNote: '已按最新要求更新为 https://gnt001.gntvipaff.cc/#/?code==5bgItxnH（保留邀请码 5bgItxnH）。',
    features: [
      '支持 VLESS、Trojan 与 Hysteria 2 等新一代代理协议',
      '全程 IPLC 物理专线定位，参考 1x 流量倍率与 120+ 节点',
      '月付 110GB–900GB 四档覆盖个人到重度用户，另提供独享私人专线参考方案',
      '限时年付 ¥89/年（50GB/月）适合轻量长周期预算参考',
    ],
    limitations: [
      '部分老旧客户端（如停更的旧版 Clash）不支持 VLESS / Hysteria 2，需使用 Clash Verge Rev（Mihomo）或 sing-box',
      '独享私人专线交付周期、IP 归属与具体带宽配额需以官方确认条款为准',
      'AI 平台专项长连接测试尚未完成',
    ],
    conflicts: [
      '优惠码 GNT80 适用范围（是否含限时年付与独享专线）待实时核验。',
      '部分历史记录中节点与价格可能随活动调整，以当前套餐面板为准。',
    ],
    faq: [
      {
        q: '使用光年梯的 VLESS 和 Hysteria 2 协议需要什么客户端？',
        a: '桌面端推荐使用基于 Mihomo 内核的 Clash Verge Rev 或 sing-box / v2rayN，iOS 端可使用最新版 Shadowrocket，避免使用已停止维护的旧版客户端内核。',
      },
      {
        q: '参考 ¥680/月 的独享私人专线和常规套餐有什么区别？',
        a: '常规套餐为共享节点池；独享方案面向对固定出口或独立带宽有明确要求的进阶用户，下单前需在面板核对具体带宽、地区与交付条款。',
      },
    ],
    sourceNotes: ['用户提供正式注册入口及配置（JC-03）', 'fanqiangjichang.cc 与 jichangssr.vip 品牌公开资料参考'],
    verifiedAt: '2026-12-09',
    status: 'active',
  },

  // 04｜速界 SpeedWorld
  {
    id: 'JC-04',
    rank: 4,
    slug: 'speedworld',
    name: '速界',
    englishName: 'SpeedWorld',
    logo: '/images/brands/speedworld.webp',
    accentColor: '#0EA5E9',
    intro:
      '速界（SpeedWorld）定位为 IEPL 企业级专线服务，月付设有极速版（150GB/¥25）、超速版（300GB/¥50）、光速版（600GB/¥100）与跃迁版（1200GB/¥200）四档，并保留季付、半年付、年付等多周期结构。',
    brandPosition: 'IEPL 企业级专线 · 多周期大流量梯度',
    recommendationLevel: '收录品牌',
    lineType: 'IEPL 企业级专线',
    protocols: ['V2Ray', 'Trojan'],
    nodeCount: '160+ 节点（参考资料）',
    regions: ['香港', '台湾', '日本', '新加坡', '美国等主流海外地区（以面板为准）'],
    trafficMultiplier: '以当前套餐页面为准',
    startingMonthly: '¥25/月（150GB）',
    startingAnnual: '以当前套餐页面为准（支持季/半年/年付）',
    startingOneTime: null,
    monthlyPlans: [
      { name: '极速版', traffic: '150GB/月', price: '¥25', priceNum: 25, cycle: '月付' },
      { name: '超速版', traffic: '300GB/月', price: '¥50', priceNum: 50, cycle: '月付' },
      { name: '光速版', traffic: '600GB/月', price: '¥100', priceNum: 100, cycle: '月付' },
      { name: '跃迁版', traffic: '1200GB/月', price: '¥200', priceNum: 200, cycle: '月付' },
    ],
    quarterlyPlans: [
      { name: '季付周期方案', traffic: '对应月付各档流量', price: '以当前套餐页为准', priceNum: null, cycle: '季付', note: '保留季付周期入口' },
    ],
    halfYearPlans: [
      { name: '半年付周期方案', traffic: '对应月付各档流量', price: '以当前套餐页为准', priceNum: null, cycle: '半年付', note: '保留半年付周期入口' },
    ],
    annualPlans: [
      { name: '年付周期方案', traffic: '对应月付各档流量', price: '以当前套餐页为准', priceNum: null, cycle: '年付', note: '保留年付周期入口' },
    ],
    oneTimePlans: [],
    deviceSupport: '支持 Windows、macOS、移动设备及其他兼容客户端（并发限制以面板为准）',
    platforms: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
    recommendedClients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    aiCompatibility: buildAiCompat('速界 SpeedWorld', ['ChatGPT', 'Claude', 'Gemini']),
    aiScenarioSummary: '150GB 至 1200GB 线性单价结构清晰，适合有明确中高流量需求的 AI 图像/视频生成与团队多端用户。',
    streamingCompatibility: '参考资料提及海外流媒体兼容场景，具体以实际节点核验为准。',
    coupon: { code: 'sujie888', note: '参考优惠码，有效性以结算页面为准' },
    registrationUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    urlCheckNote: 'HTTP 200 正常响应（速界 线路检测），保留原始邀请码 HOJbbjuY。',
    features: [
      'IEPL 企业级专线定位，参考 160+ 节点规模',
      '四档月付（150GB/300GB/600GB/1200GB）单价线性透明',
      '完整保留季付、半年付、年付多周期选择',
      '兼容 V2Ray 与 Trojan 主流桌面及移动客户端',
    ],
    limitations: [
      '季付/半年付/年付具体折后实时价格需在注册后套餐页面确认',
      '流量倍率及同时在线设备限制待进一步核实',
    ],
    conflicts: ['参考价格表与历史快照中的季/半年/年付折扣存在版本差异，统一以当前套餐页面为准。'],
    faq: [
      {
        q: '速界四个档位的单位流量成本有差异吗？',
        a: '按月付标价核算，极速版（¥25/150GB）至跃迁版（¥200/1200GB）均为约 ¥0.167/GB，适合按实际月度消耗精准选档而不必被迫买高档。',
      },
    ],
    sourceNotes: ['用户提供正式注册入口及配置（JC-04）', 'fanqiangjichang.cc 与 jichangssr.vip 品牌公开资料参考'],
    verifiedAt: '2026-12-09',
    status: 'active',
  },

  // 05｜快狸 KuaiLi
  {
    id: 'JC-05',
    rank: 5,
    slug: 'kuaili',
    name: '快狸',
    englishName: 'KuaiLi',
    logo: '/images/brands/kuaili.webp',
    accentColor: '#F59E0B',
    intro:
      '快狸（KuaiLi）定位为 BGP 三网优化中转 + 专线备份架构，提供 ¥15/月（50GB 月猩小包）至 ¥95/月（500GB 夜狸强化版）四档月付方案，参考节点 140+，覆盖小流量入门与中高流量日常场景。',
    brandPosition: 'BGP 三网优化中转 + 专线备份 · 低门槛入门',
    recommendationLevel: '收录品牌',
    lineType: 'BGP 三网优化中转 + 专线备份',
    protocols: ['V2Ray', 'Shadowsocks'],
    nodeCount: '140+ 节点（参考资料）',
    regions: ['香港', '台湾', '日本', '新加坡', '美国等常用海外地区（以面板为准）'],
    trafficMultiplier: '以当前套餐页面为准',
    startingMonthly: '¥15/月（50GB）',
    startingAnnual: '以当前套餐页面为准',
    startingOneTime: null,
    monthlyPlans: [
      { name: '月猩小包', traffic: '50GB/月', price: '¥15', priceNum: 15, cycle: '月付' },
      { name: '小狸基础版', traffic: '100GB/月', price: '¥22', priceNum: 22, cycle: '月付' },
      { name: '灵狸标准版', traffic: '250GB/月', price: '¥35', priceNum: 35, cycle: '月付' },
      { name: '夜狸强化版', traffic: '500GB/月', price: '¥95', priceNum: 95, cycle: '月付' },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [],
    oneTimePlans: [],
    deviceSupport: '支持主流桌面与移动系统（同时在线数以面板为准）',
    platforms: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
    recommendedClients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    aiCompatibility: buildAiCompat('快狸 KuaiLi', ['ChatGPT']),
    aiScenarioSummary: '¥15/50GB 门槛低，适合轻度 AI 对话用户先以低成本测试本地运营商中转延迟；250GB 灵狸标准版（¥35）性价比较突出。',
    streamingCompatibility: '以当前节点实测为准。',
    coupon: { code: 'kl888', note: '参考优惠码，有效性以结算页面为准' },
    registrationUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    urlCheckNote: 'HTTP 200 正常响应（快狸 线路检测），保留原始邀请码 531W9eSU。',
    features: [
      'BGP 三网优化中转叠加专线备份架构定位',
      '¥15/月 50GB 小流量入门档门槛友好，灵狸标准版 250GB/¥35 梯度均衡',
      '参考 140+ 节点，支持 V2Ray 与 Shadowsocks 协议',
    ],
    limitations: [
      '中转与专线备份的具体节点分配与倍率规则需在面板内逐节点确认',
      'AI 编程长连接（Claude Code / Codex）尚未执行独立晚高峰测试',
    ],
    conflicts: ['不同周期套餐与优惠码 kl888 的实时折扣需以注册面板为准。'],
    faq: [
      {
        q: '快狸的四档月付中哪一档单位流量更划算？',
        a: '按公开月付参考价计算，灵狸标准版 250GB/¥35（约 ¥0.14/GB）低于小狸基础版 100GB/¥22（¥0.22/GB）与夜狸强化版 500GB/¥95（¥0.19/GB），建议按实际流量消耗核对各档节点权限差异。',
      },
    ],
    sourceNotes: ['用户提供正式注册入口及配置（JC-05）', 'fanqiangjichang.cc 与 jichangssr.vip 品牌公开资料参考'],
    verifiedAt: '2026-12-09',
    status: 'active',
  },

  // 06｜可信云 Kosing Cloud
  {
    id: 'JC-06',
    rank: 6,
    slug: 'kosing',
    name: '可信云',
    englishName: 'Kosing Cloud',
    logo: '/images/brands/kosing.webp',
    accentColor: '#10B981',
    intro:
      '可信云（Kosing Cloud）定位为 IEPL 专线与现代代理协议（VLESS / Trojan）品牌，月付从 60GB 小流量包（¥15）覆盖至 600GB 专业版（¥100），并有 ¥96 参考年付方案。',
    brandPosition: 'IEPL 专线 · VLESS / Trojan 现代协议',
    recommendationLevel: '收录品牌',
    lineType: 'IEPL 专线',
    protocols: ['VLESS', 'Trojan'],
    nodeCount: '110+ 节点（参考资料）',
    regions: ['香港', '台湾', '日本', '新加坡', '美国等主流海外地区（以面板为准）'],
    trafficMultiplier: '以当前套餐页面为准',
    startingMonthly: '¥15/月（60GB）',
    startingAnnual: '¥96/年（参考年付）',
    startingOneTime: null,
    monthlyPlans: [
      { name: '月付小流量包', traffic: '60GB/月', price: '¥15', priceNum: 15, cycle: '月付' },
      { name: '基础版', traffic: '150GB/月', price: '¥25', priceNum: 25, cycle: '月付' },
      { name: '标准版', traffic: '300GB/月', price: '¥50', priceNum: 50, cycle: '月付' },
      { name: '专业版', traffic: '600GB/月', price: '¥100', priceNum: 100, cycle: '月付' },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [
      { name: '参考年付套餐', traffic: '以当前套餐页为准', price: '¥96', priceNum: 96, cycle: '年付', note: '具体月度流量额度与重置方式以面板为准' },
    ],
    oneTimePlans: [],
    deviceSupport: '支持主流多端客户端（并发限制以套餐页为准）',
    platforms: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
    recommendedClients: ['Clash Verge Rev', 'Mihomo', 'sing-box', 'Shadowrocket', 'v2rayN'],
    aiCompatibility: buildAiCompat('可信云 Kosing Cloud', ['ChatGPT']),
    aiScenarioSummary: '原生采用 VLESS / Trojan 现代协议配合 IEPL 专线定位，60GB/¥15 适合轻度 AI 用户低成本验证。',
    streamingCompatibility: '以实际节点测试为准。',
    coupon: { code: 'kxy80', note: '参考优惠码，有效性以结算页面为准' },
    registrationUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    urlCheckNote: 'HTTP 200 正常响应（可信云 线路检测），保留原始邀请码 R2ekQaIx。',
    features: [
      'IEPL 专线定位，采用 VLESS 与 Trojan 现代加密协议',
      '¥15/月（60GB）至 ¥100/月（600GB）四档月付 + ¥96 参考年付',
      '参考 110+ 节点，兼容 Mihomo / sing-box / Shadowrocket',
    ],
    limitations: [
      '涉及无日志、匿名支付等隐私相关宣传内容须以服务商正式条款核对为准，本站不将宣传文字写成已经验证的事实',
      'AI 全功能兼容性尚未执行本站独立实测',
    ],
    conflicts: ['年付 ¥96 具体流量额度与优惠码 kxy80 当前折扣待结算页核实。'],
    faq: [
      {
        q: '可信云的隐私或无日志声明是否已经过第三方审计？',
        a: '本站坚持事实核验原则：关于无日志或支付隐私类说明，请以服务商最新官方条款为准，本站不将宣传文案作为已独立审计事实。',
      },
    ],
    sourceNotes: ['用户提供正式注册入口及配置（JC-06）', 'fanqiangjichang.cc 与 jichangssr.vip 品牌公开资料参考'],
    verifiedAt: '2026-12-09',
    status: 'active',
  },

  // 07｜云界线 YunJieXian
  {
    id: 'JC-07',
    rank: 7,
    slug: 'yunjiexian',
    name: '云界线',
    englishName: 'YunJieXian',
    logo: '/images/brands/yunjiexian.webp',
    accentColor: '#6366F1',
    intro:
      '云界线（YunJieXian）定位为 IEPL 基础专线品牌，月付参考原价 ¥22/月（配合参考优惠码 yjx888 折后 ¥15.40/月起），参考节点 120+，支持 Shadowsocks 与 Trojan 协议。',
    brandPosition: 'IEPL 基础专线 · 轻快入门月付',
    recommendationLevel: '收录品牌',
    lineType: 'IEPL 基础专线',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeCount: '120+ 节点（参考资料）',
    regions: ['香港', '台湾', '日本', '新加坡', '美国等主流海外地区（以面板为准）'],
    trafficMultiplier: '以当前套餐页面为准',
    startingMonthly: '¥22/月（参考折后 ¥15.40 起）',
    startingAnnual: '以当前套餐页面为准',
    startingOneTime: null,
    monthlyPlans: [
      { name: '基础月付套餐', traffic: '以当前套餐页为准', price: '¥22', priceNum: 22, cycle: '月付', note: '参考优惠码 yjx888 折后 ¥15.40/月起' },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [],
    oneTimePlans: [],
    deviceSupport: '支持主流多端客户端（具体设备数以面板为准）',
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    recommendedClients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    aiCompatibility: buildAiCompat('云界线 YunJieXian', []),
    aiScenarioSummary: '适合预算敏感型用户先以低门槛月付检验基础 IEPL 专线在本地网络下的 ChatGPT/Claude 访问表现。',
    streamingCompatibility: '以当前节点实测为准。',
    coupon: { code: 'yjx888', note: '参考优惠码（参考折后 ¥15.40/月起），实际折扣以结算页为准' },
    registrationUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    urlCheckNote: '已修正原始 URL 斜杠格式并实测 HTTP 200 正常响应（线路检测），保留原始邀请码 XSJTV7XT。',
    features: [
      'IEPL 基础专线定位，参考 120+ 节点规模',
      '支持 Shadowsocks 与 Trojan，客户端兼容门槛低',
      '原价 ¥22/月，参考优惠码 yjx888 折后 ¥15.40/月起',
    ],
    limitations: [
      '各档位具体流量额度与其他计费周期需登录当前注册面板核对',
      'AI 工具兼容性目前均为尚未测试状态',
    ],
    conflicts: ['实际流量档位、其他周期与优惠码 yjx888 有效期以当前套餐页面为准。'],
    faq: [
      {
        q: '云界线的注册入口是否可以正常打开？',
        a: '本站已对修正后的标准 HTTPS 链接（https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT）完成可达性检查，返回 HTTP 200 且保留原始邀请码。',
      },
    ],
    sourceNotes: ['用户提供正式注册入口及配置（JC-07）', 'fanqiangjichang.cc 与 jichangssr.vip 品牌公开资料参考'],
    verifiedAt: '2026-12-09',
    status: 'active',
  },

  // 08｜大佬云 DaLaoYun
  {
    id: 'JC-08',
    rank: 8,
    slug: 'dalaoyun',
    name: '大佬云',
    englishName: 'DaLaoYun',
    logo: '/images/brands/dalaoyun.webp',
    accentColor: '#7C3AED',
    intro:
      '大佬云（DaLaoYun）定位为多线 IEPL + 多地 BGP 架构，参考节点规模达 180+，月付参考原价 ¥23/月（参考优惠码 dly88 折后 ¥16.10/月起），支持 Shadowsocks 与 Trojan 协议。',
    brandPosition: '多线 IEPL + 多地 BGP · 180+ 大节点池',
    recommendationLevel: '收录品牌',
    lineType: '多线 IEPL + 多地 BGP',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeCount: '180+ 节点（参考资料）',
    regions: ['香港', '台湾', '日本', '新加坡', '美国等主流海外地区（以面板为准）'],
    trafficMultiplier: '以当前套餐页面为准',
    startingMonthly: '¥23/月（参考折后 ¥16.10 起）',
    startingAnnual: '以当前套餐页面为准',
    startingOneTime: null,
    monthlyPlans: [
      { name: '月付起步套餐', traffic: '以当前套餐页为准', price: '¥23', priceNum: 23, cycle: '月付', note: '参考优惠码 dly88 折后 ¥16.10/月起' },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [],
    oneTimePlans: [],
    deviceSupport: '多终端使用资料待进一步核对（以当前套餐页面为准）',
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    recommendedClients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    aiCompatibility: buildAiCompat('大佬云 DaLaoYun', ['ChatGPT', 'Claude']),
    aiScenarioSummary: '180+ 节点池叠加多地 BGP 入口，适合希望在不同地区节点间灵活切换排查 AI 地区策略的用户。',
    streamingCompatibility: '以当前节点实测为准。',
    coupon: { code: 'dly88', note: '参考优惠码（参考折后 ¥16.10/月起），实际折扣以结算页为准' },
    registrationUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    urlCheckNote: 'HTTP 200 正常响应（大佬云线路检测），保留原始邀请码 LqIwc3Nf。',
    features: [
      '多线 IEPL 结合多地 BGP 接入，参考节点数 180+ 处于收录品牌前列',
      '支持 Shadowsocks 与 Trojan，适配全平台主流客户端',
      '月付原价 ¥23/月，参考优惠码 dly88 折后 ¥16.10/月起',
    ],
    limitations: [
      '多终端并发设备数量、各档位流量与年付细则需在当前套餐面板进一步核对',
      'AI 全功能独立测试尚未完成',
    ],
    conflicts: ['历史资料中曾出现 ¥19.99 与参考页 ¥23 原价差异，以当前结算页面标价为准。'],
    faq: [
      {
        q: '大佬云适合同时在电脑和手机上使用吗？',
        a: '协议层面兼容 Windows、macOS、iOS 与 Android 主流客户端，但具体同时在线设备上限需在购买前核对对应套餐说明。',
      },
    ],
    sourceNotes: ['用户提供正式注册入口及配置（JC-08）', 'fanqiangjichang.cc 与 jichangssr.vip 品牌公开资料参考'],
    verifiedAt: '2026-12-09',
    status: 'active',
  },

  // 09｜环球梯 HuanQiuTi
  {
    id: 'JC-09',
    rank: 9,
    slug: 'huanqiuti',
    name: '环球梯',
    englishName: 'HuanQiuTi',
    logo: '/images/brands/huanqiuti.webp',
    accentColor: '#2563EB',
    intro:
      '环球梯（HuanQiuTi）采用 BGP 中转 + IEPL 专线组合架构，参考节点 100+，月付原价 ¥22/月（参考优惠码 HQ66 折后 ¥15.40/月起），支持 Shadowsocks 与 Trojan 协议。',
    brandPosition: 'BGP 中转 + IEPL 专线组合 · 主流地区覆盖',
    recommendationLevel: '收录品牌',
    lineType: 'BGP 中转 + IEPL 专线',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeCount: '100+ 节点（参考资料）',
    regions: ['香港', '台湾', '日本', '新加坡', '美国等主流海外地区（以面板为准）'],
    trafficMultiplier: '以当前套餐页面为准',
    startingMonthly: '¥22/月（参考折后 ¥15.40 起）',
    startingAnnual: '以当前套餐页面为准',
    startingOneTime: null,
    monthlyPlans: [
      { name: '入门月付套餐', traffic: '以当前套餐页为准', price: '¥22', priceNum: 22, cycle: '月付', note: '参考优惠码 HQ66 折后 ¥15.40/月起' },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [],
    oneTimePlans: [],
    deviceSupport: '支持主流多端客户端（并发限制以面板为准）',
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    recommendedClients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    aiCompatibility: buildAiCompat('环球梯 HuanQiuTi', []),
    aiScenarioSummary: '适合需要主流海外节点地区、通过 Clash Verge Rev 或 Shadowrocket 日常访问海外 AI 资料站点的入门用户。',
    streamingCompatibility: '以当前节点实测为准。',
    coupon: { code: 'HQ66', note: '参考优惠码（参考折后 ¥15.40/月起），实际折扣以结算页为准' },
    registrationUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    urlCheckNote: 'HTTP 200 正常响应（环球梯线路检测），保留原始邀请码 1T3PsUTF。',
    features: [
      'BGP 中转与 IEPL 专线组合架构，参考 100+ 节点',
      '入门月付原价 ¥22/月，参考优惠码 HQ66 折后 ¥15.40/月起',
      '支持 Shadowsocks 与 Trojan 通用协议',
    ],
    limitations: [
      '具体月度流量档位、其他计费周期与流量倍率以当前套餐页面为准',
      'AI 工具兼容性目前均为尚未测试状态',
    ],
    conflicts: ['优惠码 HQ66 当前是否有效及适用周期以结算页实时显示为准。'],
    faq: [
      {
        q: '环球梯支持哪些客户端快速导入？',
        a: '协议层面支持 Shadowsocks 与 Trojan，可配合 Clash Verge Rev、Mihomo、Shadowrocket 与 v2rayN 使用，具体订阅格式以注册后用户面板为准。',
      },
    ],
    sourceNotes: ['用户提供正式注册入口及配置（JC-09）', 'fanqiangjichang.cc 与 jichangssr.vip 品牌公开资料参考'],
    verifiedAt: '2026-12-09',
    status: 'active',
  },

  // 10｜闪电鼠 ShanDianShu
  {
    id: 'JC-10',
    rank: 10,
    slug: 'shandianshu',
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    logo: '/images/brands/shandianshu.webp',
    accentColor: '#EA580C',
    intro:
      '闪电鼠（ShanDianShu）主打 IEPL 双入口专线架构，参考节点 110+，月付原价 ¥22/月（参考优惠码 sd88 折后 ¥15.40/月起），支持 Shadowsocks 与 Trojan 协议。',
    brandPosition: 'IEPL 双入口专线 · 双通道冗余定位',
    recommendationLevel: '收录品牌',
    lineType: 'IEPL 双入口专线',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeCount: '110+ 节点（参考资料）',
    regions: ['香港', '台湾', '日本', '新加坡', '美国等主流海外地区（以面板为准）'],
    trafficMultiplier: '以当前套餐页面为准',
    startingMonthly: '¥22/月（参考折后 ¥15.40 起）',
    startingAnnual: '以当前套餐页面为准',
    startingOneTime: null,
    monthlyPlans: [
      { name: '基础月付套餐', traffic: '以当前套餐页为准', price: '¥22', priceNum: 22, cycle: '月付', note: '参考优惠码 sd88 折后 ¥15.40/月起' },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [],
    oneTimePlans: [],
    deviceSupport: '支持主流桌面与移动端客户端（并发数以面板为准）',
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    recommendedClients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    aiCompatibility: buildAiCompat('闪电鼠 ShanDianShu', []),
    aiScenarioSummary: '双入口架构定位有助于单入口波动时切换备用入口，适合重视日常连通连续性的轻中度 AI 用户。',
    streamingCompatibility: '以当前节点实测为准。',
    coupon: { code: 'sd88', note: '参考优惠码（参考折后 ¥15.40/月起），实际折扣以结算页为准' },
    registrationUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    urlCheckNote: 'HTTP 200 正常响应（闪电鼠线路检测），保留原始邀请码 EfJpujr9。',
    features: [
      'IEPL 双入口专线定位，参考 110+ 节点',
      '原价 ¥22/月，参考优惠码 sd88 折后 ¥15.40/月起',
      '支持 Shadowsocks 与 Trojan 通用协议',
    ],
    limitations: [
      '双入口的具体落地运营商与晚高峰冗余表现需实际测试验证',
      '完整流量档位与其他周期价格以当前面板为准',
    ],
    conflicts: ['优惠码 sd88 有效期及对应套餐档位需在注册面板实时核验。'],
    faq: [
      {
        q: '“双入口专线”在日常使用中意味着什么？',
        a: '原理上指提供两组不同接入入口以降低单一入口维护或拥堵时的全局中断风险，但实际效果仍取决于各入口带宽冗余与运维质量。',
      },
    ],
    sourceNotes: ['用户提供正式注册入口及配置（JC-10）', 'fanqiangjichang.cc 与 jichangssr.vip 品牌公开资料参考'],
    verifiedAt: '2026-12-09',
    status: 'active',
  },

  // 11｜榴莲云 LiuLianYun
  {
    id: 'JC-11',
    rank: 11,
    slug: 'liulianyun',
    name: '榴莲云',
    englishName: 'LiuLianYun',
    logo: '/images/brands/liulianyun.webp',
    accentColor: '#CA8A04',
    intro:
      '榴莲云（LiuLianYun）定位为 IPLC / IEPL 组合专线，参考节点 120+，月付原价 ¥24/月（参考优惠码 ll88 折后 ¥16.80/月起），支持 Shadowsocks 与 Trojan，覆盖日常网络与流媒体参考场景。',
    brandPosition: 'IPLC / IEPL 组合专线 · 兼顾日常与流媒体',
    recommendationLevel: '收录品牌',
    lineType: 'IPLC / IEPL 组合专线',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeCount: '120+ 节点（参考资料）',
    regions: ['香港', '台湾', '日本', '新加坡', '美国等常用海外地区（以面板为准）'],
    trafficMultiplier: '以当前套餐页面为准',
    startingMonthly: '¥24/月（参考折后 ¥16.80 起）',
    startingAnnual: '以当前套餐页面为准',
    startingOneTime: null,
    monthlyPlans: [
      { name: '基础月付套餐', traffic: '以当前套餐页为准', price: '¥24', priceNum: 24, cycle: '月付', note: '参考优惠码 ll88 折后 ¥16.80/月起' },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [],
    oneTimePlans: [],
    deviceSupport: '支持主流多端客户端（并发限制以面板为准）',
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    recommendedClients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    aiCompatibility: buildAiCompat('榴莲云 LiuLianYun', []),
    aiScenarioSummary: '组合专线定位兼顾日常海外资料访问与视频流媒体需求，AI 专项能力待分节点核验。',
    streamingCompatibility: '参考资料提及海外流媒体场景，具体平台解锁情况以实测为准。',
    coupon: { code: 'll88', note: '参考优惠码（参考折后 ¥16.80/月起），实际折扣以结算页为准' },
    registrationUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    urlCheckNote: '实测原 HTTP 入口自动跳转 HTTPS，直连 HTTPS 返回 HTTP 200（榴莲云线路检测）且保留原始邀请码 cFwn3C3v，已升级采用 HTTPS。',
    features: [
      'IPLC 与 IEPL 组合专线定位，参考 120+ 节点',
      '月付原价 ¥24/月，参考优惠码 ll88 折后 ¥16.80/月起',
      '支持 Shadowsocks 与 Trojan，已验证 HTTPS 注册入口可用',
    ],
    limitations: [
      '组合专线中各节点具体归属线路与倍率需在面板内查看',
      'AI 工具兼容性目前均为尚未测试状态',
    ],
    conflicts: ['原提供入口为 HTTP，经本站实测该域名支持 HTTPS 且自动跳转保留邀请码，已采用 HTTPS 并在验收报告说明。'],
    faq: [
      {
        q: '榴莲云的注册链接是否支持 HTTPS 加密访问？',
        a: '经本站实测，访问原始 HTTP 地址会自动跳转至 https://853vip01.liulianyunaff.com/ 且直连 HTTPS 返回 HTTP 200，邀请码参数 cFwn3C3v 保持完整。',
      },
    ],
    sourceNotes: ['用户提供正式注册入口及配置（JC-11，已实测 HTTPS 支持）', 'fanqiangjichang.cc 与 jichangssr.vip 品牌公开资料参考'],
    verifiedAt: '2026-12-09',
    status: 'active',
  },

  // 12｜神行加速 ShenXing
  {
    id: 'JC-12',
    rank: 12,
    slug: 'shenxing',
    name: '神行加速',
    englishName: 'ShenXing',
    logo: '/images/brands/shenxing.webp',
    accentColor: '#0891B2',
    intro:
      '神行加速（ShenXing）定位为 IEPL 智能选路专线，参考资料强调移动网络使用场景（如 Wi-Fi 与蜂窝网络切换体验），参考节点 100+，月付原价 ¥23/月（参考优惠码 sx0077 折后 ¥16.10/月起）。',
    brandPosition: 'IEPL 智能选路专线 · 移动网络场景侧重',
    recommendationLevel: '收录品牌',
    lineType: 'IEPL 智能选路专线',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeCount: '100+ 节点（参考资料）',
    regions: ['香港', '台湾', '日本', '新加坡', '美国等主流海外地区（以面板为准）'],
    trafficMultiplier: '以当前套餐页面为准',
    startingMonthly: '¥23/月（参考折后 ¥16.10 起）',
    startingAnnual: '以当前套餐页面为准',
    startingOneTime: null,
    monthlyPlans: [
      { name: '基础月付套餐', traffic: '以当前套餐页为准', price: '¥23', priceNum: 23, cycle: '月付', note: '参考优惠码 sx0077 折后 ¥16.10/月起' },
    ],
    quarterlyPlans: [],
    halfYearPlans: [],
    annualPlans: [],
    oneTimePlans: [],
    deviceSupport: '支持移动端与桌面端主流客户端（具体客户端与服务端支持以面板为准）',
    platforms: ['iOS', 'Android', 'Windows', 'macOS'],
    recommendedClients: ['Shadowrocket', 'Clash Verge Rev', 'Mihomo', 'v2rayN'],
    aiCompatibility: buildAiCompat('神行加速 ShenXing', []),
    aiScenarioSummary: '适合在手机端频繁切换 5G/Wi-Fi 使用 ChatGPT、Claude、Gemini App 的移动办公人群考察。',
    streamingCompatibility: '以当前节点实测为准。',
    coupon: { code: 'sx0077', note: '参考优惠码（参考折后 ¥16.10/月起），实际折扣以结算页为准' },
    registrationUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    urlCheckNote: 'HTTP 200 正常响应（线路检测），保留原始邀请码 5L345JjO。',
    features: [
      'IEPL 智能选路专线定位，参考资料突出移动网络与 Wi-Fi/蜂窝切换场景',
      '参考 100+ 节点，支持 Shadowsocks 与 Trojan',
      '月付原价 ¥23/月，参考优惠码 sx0077 折后 ¥16.10/月起',
    ],
    limitations: [
      'Wi-Fi 与蜂窝切换的实际断连恢复表现同时依赖手机客户端机制（如 Shadowrocket 按需连接），需实机核验',
      '完整流量档位与多周期价格以当前注册面板为准',
    ],
    conflicts: ['移动网络切换体验与服务端选路机制为品牌参考资料定位，尚未完成独立实机测试。'],
    faq: [
      {
        q: '在手机上切换 Wi-Fi 和 5G 时如何减少 AI App 断连？',
        a: '除线路本身选路能力外，iOS 端建议在 Shadowrocket 中合理配置分流与节点选择，避免使用高频自动测速切换跨国节点。',
      },
    ],
    sourceNotes: ['用户提供正式注册入口及配置（JC-12）', 'fanqiangjichang.cc 与 jichangssr.vip 品牌公开资料参考'],
    verifiedAt: '2026-12-09',
    status: 'active',
  },
];

export function getAllAirports(): AirportEntity[] {
  const orderMap = new Map(FULL_BRAND_ORDER.map((s, i) => [s, i]));
  return [...AIRPORTS].sort((a, b) => (orderMap.get(a.slug) ?? 99) - (orderMap.get(b.slug) ?? 99));
}

export function getFeaturedAirports(): AirportEntity[] {
  return FEATURED_ORDER.map((slug) => AIRPORTS.find((a) => a.slug === slug)!).filter(Boolean);
}

export function getOtherAirports(): AirportEntity[] {
  const featuredSet = new Set<string>(FEATURED_ORDER);
  return getAllAirports().filter((a) => !featuredSet.has(a.slug));
}

export function getAirportBySlug(slug: string): AirportEntity | undefined {
  return AIRPORTS.find((a) => a.slug === slug);
}

export function getAllPlansFlat(): Array<AirportPlanItem & { brandSlug: AirportSlug; brandName: string; brandRank: number; multiplier: string; couponCode: string | null; registrationUrl: string }> {
  const rows: Array<AirportPlanItem & { brandSlug: AirportSlug; brandName: string; brandRank: number; multiplier: string; couponCode: string | null; registrationUrl: string }> = [];
  for (const a of getAllAirports()) {
    const ordered = [
      ...a.monthlyPlans,
      ...a.quarterlyPlans,
      ...a.halfYearPlans,
      ...a.annualPlans,
      ...a.oneTimePlans,
    ];
    for (const p of ordered) {
      rows.push({
        ...p,
        brandSlug: a.slug,
        brandName: `${a.name} ${a.englishName}`,
        brandRank: a.rank,
        multiplier: a.trafficMultiplier,
        couponCode: a.coupon?.code ?? null,
        registrationUrl: a.registrationUrl,
      });
    }
  }
  return rows;
}
