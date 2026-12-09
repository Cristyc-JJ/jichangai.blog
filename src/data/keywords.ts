/**
 * SEO / GEO / AEO Keyword & Query Ledger (80+ candidate queries)
 *
 * Rules:
 * - Strictly separate `verified_query` vs `candidate_unverified`.
 * - Never fabricate search volume, ranking position, or keyword difficulty.
 * - One primary intent -> one canonical target URL.
 */

export interface KeywordLedgerEntry {
  keyword: string;
  intent: '导航/推荐' | '排行/对比' | 'AI网络场景' | '工具实体' | '客户端教程' | '技术百科' | '故障排查';
  primaryPage: string;
  targetUrl: string;
  relatedEntity: string;
  articleType: '首页/枢纽' | '专题页' | '支柱文章' | '产品档案' | '教程/排障';
  internalEntry: string;
  contentStatus: '已上线(Phase 04)' | '规划中(Phase 05-10)' | '草稿/待扩写';
  researchStatus: 'verified_seed' | 'candidate_pending_serp';
  verifiedAt: string;
}

export const KEYWORD_LEDGER: KeywordLedgerEntry[] = [
  // Core 17 primary keywords from Master Prompt §02 & §08
  { keyword: 'AI机场推荐', intent: '导航/推荐', primaryPage: '首页 / 推荐中心', targetUrl: '/recommendations/', relatedEntity: '爱(AI)机场', articleType: '专题页', internalEntry: '主导航', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: 'AI机场', intent: '导航/推荐', primaryPage: '首页', targetUrl: '/', relatedEntity: '爱(AI)机场', articleType: '首页/枢纽', internalEntry: '首页 Hero', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: 'AI稳定机场', intent: 'AI网络场景', primaryPage: 'AI稳定机场推荐', targetUrl: '/articles/ai-stable-airport-analysis/', relatedEntity: '长连接稳定性', articleType: '支柱文章', internalEntry: '首页专题区', contentStatus: '规划中(Phase 05-10)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: 'AI机场排行榜', intent: '排行/对比', primaryPage: '机场排行榜', targetUrl: '/rankings/', relatedEntity: '29家品牌档案', articleType: '专题页', internalEntry: '主导航', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: '机场推荐', intent: '导航/推荐', primaryPage: '机场推荐中心', targetUrl: '/recommendations/', relatedEntity: '机场推荐', articleType: '专题页', internalEntry: '主导航', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: '机场排行榜', intent: '排行/对比', primaryPage: '机场排行榜', targetUrl: '/rankings/', relatedEntity: '品牌排行', articleType: '专题页', internalEntry: '首页榜单区', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: '梯子推荐', intent: '导航/推荐', primaryPage: '机场推荐中心', targetUrl: '/recommendations/', relatedEntity: '梯子推荐', articleType: '专题页', internalEntry: '首页首屏', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: '梯子排行榜', intent: '排行/对比', primaryPage: '机场排行榜', targetUrl: '/rankings/', relatedEntity: '梯子排行', articleType: '专题页', internalEntry: '首页榜单区', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: 'AI编程机场', intent: 'AI网络场景', primaryPage: 'AI编程与开发工具库', targetUrl: '/ai/coding/', relatedEntity: 'AI编程工具', articleType: '专题页', internalEntry: 'AI专区导航', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: 'Claude机场', intent: 'AI网络场景', primaryPage: 'Claude网络与机场指南', targetUrl: '/ai/tools/claude/', relatedEntity: 'Claude', articleType: '产品档案', internalEntry: 'AI工具矩阵', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: 'ChatGPT机场', intent: 'AI网络场景', primaryPage: 'ChatGPT网络与排障', targetUrl: '/ai/tools/chatgpt/', relatedEntity: 'ChatGPT', articleType: '产品档案', internalEntry: 'AI工具矩阵', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: 'Gemini机场', intent: 'AI网络场景', primaryPage: 'Gemini网络与使用指南', targetUrl: '/ai/tools/gemini/', relatedEntity: 'Gemini', articleType: '产品档案', internalEntry: 'AI工具矩阵', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: 'Codex机场', intent: 'AI网络场景', primaryPage: 'OpenAI Codex 网络指南', targetUrl: '/ai/tools/openai-codex/', relatedEntity: 'OpenAI Codex', articleType: '产品档案', internalEntry: 'AI编程专区', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: 'Claude Code机场', intent: 'AI网络场景', primaryPage: 'Claude Code 网络环境指南', targetUrl: '/ai/tools/claude-code/', relatedEntity: 'Claude Code', articleType: '产品档案', internalEntry: 'AI编程专区', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: 'AI网络指南', intent: '技术百科', primaryPage: 'AI网络指南', targetUrl: '/ai/network/', relatedEntity: 'AI网络协议', articleType: '专题页', internalEntry: '主导航', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: '机场评测', intent: '排行/对比', primaryPage: '品牌深度评测实验室', targetUrl: '/reviews/', relatedEntity: '评测方法', articleType: '专题页', internalEntry: '页脚核心导航', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
  { keyword: '机场套餐对比', intent: '排行/对比', primaryPage: '机场套餐静态价格中心', targetUrl: '/plans/', relatedEntity: '静态套餐表', articleType: '专题页', internalEntry: '主导航', contentStatus: '已上线(Phase 04)', researchStatus: 'verified_seed', verifiedAt: '2026-12-09' },
];

/**
 * Additional 68 candidate long-tail search queries (total 85 queries in ledger)
 * Marked strictly as `candidate_pending_serp` — no fabricated volume or difficulty.
 */
export const CANDIDATE_QUERIES: Array<{ query: string; cluster: string; targetUrl: string }> = [
  { query: '2026 AI机场推荐怎么选', cluster: 'AI机场核心', targetUrl: '/articles/2026-ai-airport-guide/' },
  { query: 'Claude Code 终端代理怎么配置', cluster: 'AI编程网络', targetUrl: '/articles/claude-code-network-guide/' },
  { query: 'Claude Code 长时间任务断连怎么办', cluster: 'AI编程网络', targetUrl: '/articles/ai-long-session-stability/' },
  { query: 'OpenAI Codex CLI 网络超时怎么解决', cluster: 'AI编程网络', targetUrl: '/articles/codex-network-guide/' },
  { query: 'ChatGPT 无法登录风控怎么排查', cluster: 'AI排障', targetUrl: '/articles/chatgpt-troubleshooting/' },
  { query: 'ChatGPT 流式响应中断原因', cluster: 'AI网络技术', targetUrl: '/articles/ai-sse-streaming-interruption/' },
  { query: 'Gemini 提示所在地区不可用怎么办', cluster: 'AI网络场景', targetUrl: '/articles/gemini-network-guide/' },
  { query: 'Gemini CLI 代理配置教程', cluster: 'AI编程网络', targetUrl: '/ai/tools/gemini-cli/' },
  { query: 'Cursor 网络连接超时 HTTP2 怎么设置', cluster: 'AI编程网络', targetUrl: '/articles/cursor-network-config/' },
  { query: 'Windsurf Cascade 连接不上怎么排查', cluster: 'AI编程网络', targetUrl: '/articles/windsurf-ai-coding-network/' },
  { query: 'GitHub Copilot 补全延迟高怎么办', cluster: 'AI编程网络', targetUrl: '/ai/tools/github-copilot/' },
  { query: 'DeepSeek 开代理变慢怎么分流', cluster: 'AI工具使用', targetUrl: '/articles/deepseek-and-ai-tools-guide/' },
  { query: 'AI API 请求超时常见原因有哪些', cluster: 'AI网络技术', targetUrl: '/articles/ai-api-timeout-causes/' },
  { query: 'SSE 与 WebSocket 在 AI 工具中的区别', cluster: 'AI网络技术', targetUrl: '/ai/network/' },
  { query: 'AI 工具账号权限与地区限制区别', cluster: 'AI网络技术', targetUrl: '/articles/ai-region-account-network/' },
  { query: 'Claude ChatGPT Gemini 网络要求对比', cluster: 'AI对比', targetUrl: '/articles/claude-chatgpt-gemini-comparison/' },
  { query: 'AI 编程工具网络要求横向比较', cluster: 'AI对比', targetUrl: '/articles/ai-coding-network-comparison/' },
  { query: '机场月付和年付哪个更划算', cluster: '套餐成本', targetUrl: '/articles/airport-plan-cycles-comparison/' },
  { query: '不限时流量包机场适合什么人', cluster: '套餐成本', targetUrl: '/plans/' },
  { query: 'IPLC IEPL BGP 线路有什么区别', cluster: '线路百科', targetUrl: '/articles/iplc-iepl-bgp-explained/' },
  { query: 'IEPL 专线机场一定不丢包吗', cluster: '线路百科', targetUrl: '/articles/iplc-iepl-bgp-explained/' },
  { query: '机场推荐排行榜怎么评估才客观', cluster: '评测方法', targetUrl: '/articles/airport-ranking-methodology/' },
  { query: 'Clash Verge Rev 怎么导入订阅链接', cluster: '客户端教程', targetUrl: '/clients/clash-verge-rev/' },
  { query: 'Clash Verge Rev TUN 模式怎么开启', cluster: '客户端教程', targetUrl: '/clients/clash-verge-rev/' },
  { query: 'Mihomo 内核规则模式与全局模式区别', cluster: '客户端教程', targetUrl: '/clients/mihomo/' },
  { query: 'Shadowrocket 小火箭怎么给 AI 分流', cluster: '客户端教程', targetUrl: '/clients/shadowrocket/' },
  { query: 'sing-box 客户端配置入门', cluster: '客户端教程', targetUrl: '/clients/sing-box/' },
  { query: 'v2rayN 怎么切换内核与系统代理', cluster: '客户端教程', targetUrl: '/clients/v2rayn/' },
  { query: '机场节点全部超时怎么排查', cluster: '故障排查', targetUrl: '/articles/node-timeout-troubleshooting/' },
  { query: '晚高峰 20 点到 23 点机场变慢怎么诊断', cluster: '故障排查', targetUrl: '/articles/evening-peak-slow-diagnosis/' },
  { query: 'DNS 污染或 Fake-IP 异常导致 AI 打不开', cluster: '故障排查', targetUrl: '/articles/dns-issues-ai-apps/' },
  { query: '终端 curl 能通但浏览器打不开 AI 原因', cluster: '故障排查', targetUrl: '/ai/network/' },
  { query: '浏览器能打开 ChatGPT 但 CLI 连不上原因', cluster: 'AI编程网络', targetUrl: '/ai/network/' },
  { query: '机场兼容 ChatGPT 为什么还报 403', cluster: 'AI排障', targetUrl: '/ai/compatibility/' },
  { query: 'Claude 频繁要求验证或封号和节点有关系吗', cluster: 'AI排障', targetUrl: '/ai/network/' },
  { query: 'Midjourney 出图加载慢和带宽关系', cluster: 'AI图像视频', targetUrl: '/ai/tools/midjourney/' },
  { query: 'Sora 视频生成地区限制说明', cluster: 'AI图像视频', targetUrl: '/ai/tools/sora/' },
  { query: 'Runway 与 Kling 网络访问差异', cluster: 'AI图像视频', targetUrl: '/ai/image-video/' },
  { query: 'Suno 音乐生成打不开怎么排查', cluster: 'AI音频效率', targetUrl: '/ai/tools/suno/' },
  { query: 'ElevenLabs 实时语音对延迟要求', cluster: 'AI音频效率', targetUrl: '/ai/tools/elevenlabs/' },
  { query: 'Notion AI 同步慢节点选择建议', cluster: 'AI音频效率', targetUrl: '/ai/tools/notion-ai/' },
  { query: 'Perplexity 频繁出现 Cloudflare 验证怎么办', cluster: 'AI对话工具', targetUrl: '/ai/tools/perplexity/' },
  { query: 'Poe 消息卡住 WebSocket 断连排查', cluster: 'AI对话工具', targetUrl: '/ai/tools/poe/' },
  { query: 'Manus 长时间任务断连如何处理', cluster: 'AI对话工具', targetUrl: '/ai/tools/manus/' },
  { query: 'Genspark 生成中断网络检查', cluster: 'AI对话工具', targetUrl: '/ai/tools/genspark/' },
  { query: 'Cline 接 Anthropic API 超时怎么调', cluster: 'AI编程网络', targetUrl: '/ai/tools/cline/' },
  { query: 'Roo Code 自定义模型接口代理设置', cluster: 'AI编程网络', targetUrl: '/ai/tools/roo-code/' },
  { query: 'OpenCode CLI 环境变量代理设置', cluster: 'AI编程网络', targetUrl: '/ai/tools/opencode/' },
  { query: 'Aider Python httpx SOCKS5 报错解决', cluster: 'AI编程网络', targetUrl: '/ai/tools/aider/' },
  { query: 'Antigravity 代理开发环境网络要求', cluster: 'AI编程网络', targetUrl: '/ai/tools/antigravity/' },
  { query: '暮光加速套餐价格与线路资料分析', cluster: '品牌档案', targetUrl: '/brands/muguang/' },
  { query: '飞猫云学生年付与常规套餐对比', cluster: '品牌档案', targetUrl: '/brands/feimao/' },
  { query: '微风网络 IEPL 专线套餐解析', cluster: '品牌档案', targetUrl: '/brands/weifeng/' },
  { query: '大佬云套餐价格与资料记录', cluster: '品牌档案', targetUrl: '/brands/dalao/' },
  { query: 'Firefly 机场套餐与节点资料', cluster: '品牌档案', targetUrl: '/brands/firefly/' },
  { query: '无忧链接年付套餐与流量规则', cluster: '品牌档案', targetUrl: '/brands/wuyou/' },
  { query: '唯兔云 V2Yun 套餐价格表', cluster: '品牌档案', targetUrl: '/brands/v2yun/' },
  { query: '隐形人机场 AI 资料与套餐分析', cluster: '品牌档案', targetUrl: '/brands/yinxingren/' },
  { query: '极连云与光年梯低价月付对比', cluster: '品牌档案', targetUrl: '/plans/' },
  { query: '边缘节点 EdgeNova 15元月付套餐解析', cluster: '品牌档案', targetUrl: '/brands/edgenova/' },
  { query: '机场订阅链接泄露怎么处理', cluster: '风险与安全', targetUrl: '/faq/' },
  { query: '年付机场购买前需要核对哪些风险', cluster: '风险与安全', targetUrl: '/faq/' },
  { query: '机场官网打不开是不是跑路了', cluster: '风险与安全', targetUrl: '/faq/' },
  { query: '怎么备份 Clash 订阅和规则配置', cluster: '客户端教程', targetUrl: '/clients/' },
  { query: '机场每 GB 流量成本怎么计算', cluster: '套餐成本', targetUrl: '/plans/' },
  { query: 'Mbps 和 MB/s 测速单位怎么换算', cluster: '评测方法', targetUrl: '/reviews/' },
  { query: '为什么网页能打开不等于 AI 完整可用', cluster: 'AI兼容性', targetUrl: '/ai/compatibility/' },
  { query: 'AI 机场和民航机场有什么区别', cluster: '品牌澄清', targetUrl: '/about/' },
];
