export const SITE_CONFIG = {
  domain: 'https://jichangai.blog',
  hostname: 'jichangai.blog',
  brandCn: '爱(AI)机场',
  brandEn: 'AI JICHANG',
  tagline: '爱上 AI，连接更自由。',
  positioning: 'AI机场推荐、梯子推荐排行、AI工具导航与AI网络连接知识平台',
  description:
    '爱(AI)机场（jichangai.blog）专注 AI 工具网络使用需求与机场服务选择，收录边缘节点 EdgeNova 等 12 家核心品牌档案、静态套餐价格、36 款 AI 工具官方图鉴、网络技术百科与客户端排障指南。',
  language: 'zh-CN',
  locale: 'zh_CN',

  // Local preview safety gates (MUST stay false until explicit user authorization)
  permissions: {
    indexable: false,
    deploy: false,
    gitPush: false,
    searchSubmission: false,
  },

  features: {
    visitorAgent: false,
    aiChat: false,
    smartSelection: false,
    personalizedPricing: false,
    dynamicCommercialRanking: false,
    staticPricing: true,
    staticSearch: true,
  },

  contact: {
    email: null as string | null,
    telegram: null as string | null,
    feedbackPage: '/corrections/',
  },

  dataSnapshot: {
    brandArchiveDate: '2026-12-09',
    siteUpdatedAt: '2026-12-09',
  },

  // Unified primary navigation (clean 9-item editorial nav per Phase 04 §10)
  nav: [
    { label: '首页', href: '/' },
    { label: '机场推荐', href: '/recommendations/' },
    { label: '排行榜', href: '/rankings/' },
    { label: '品牌档案', href: '/brands/' },
    { label: '套餐对比', href: '/plans/' },
    { label: 'AI工具', href: '/ai/' },
    { label: 'AI网络百科', href: '/ai/network/' },
    { label: '客户端教程', href: '/clients/' },
    { label: '故障排查', href: '/troubleshooting/' },
  ],

  // Complete 3-column Footer per Phase 04 §11
  footer: {
    col2Title: '核心栏目',
    col2Links: [
      { label: '机场推荐', href: '/recommendations/' },
      { label: '机场排行榜', href: '/rankings/' },
      { label: '机场品牌档案', href: '/brands/' },
      { label: '套餐对比', href: '/plans/' },
      { label: 'AI 工具图鉴', href: '/ai/tools/' },
      { label: 'AI 网络百科', href: '/ai/network/' },
      { label: '客户端教程', href: '/clients/' },
      { label: '故障排查', href: '/troubleshooting/' },
    ],
    col3Title: '知识与服务',
    col3Links: [
      { label: '机场选择指南', href: '/articles/ai-airport-selection-criteria/' },
      { label: 'AI 工具使用指南', href: '/articles/chatgpt-airport-network-guide/' },
      { label: '网络技术知识库', href: '/articles/' },
      { label: '常见问题', href: '/faq/' },
      { label: '联系我们', href: '/contact/' },
      { label: '隐私政策', href: '/privacy/' },
      { label: '使用条款', href: '/terms/' },
      { label: '网站地图', href: '/sitemap/' },
    ],
    policyLinks: [
      { label: '关于我们', href: '/about/' },
      { label: '隐私政策', href: '/privacy/' },
      { label: '服务条款', href: '/terms/' },
      { label: '免责声明', href: '/disclaimer/' },
      { label: '内容纠错', href: '/corrections/' },
      { label: '更新记录', href: '/changelog/' },
      { label: 'Sitemap', href: '/sitemap/' },
    ],
  },
} as const;
