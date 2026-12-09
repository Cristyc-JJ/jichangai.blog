export interface ClientEntity {
  id: string;
  slug: string;
  name: string;
  kernel: string;
  platforms: string[];
  licenseType: string;
  aiSuitability: string;
  summary: string;
  officialChannel: string;
  protocols: string[];
  guideHref: string;
  verifiedAt: string;
}

export const CLIENTS: ClientEntity[] = [
  {
    id: 'client-clash-verge-rev',
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    kernel: 'Mihomo (Clash.Meta)',
    platforms: ['Windows', 'macOS', 'Linux'],
    licenseType: '开源免费 (GPL-3.0)',
    aiSuitability: '桌面端 AI 工具与 CLI 编程（支持 TUN 模式接管终端流量）',
    summary: '当前桌面端主流的开源代理客户端，基于 Tauri 与 Mihomo 内核，支持系统代理、TUN 虚拟网卡与精细化分流规则，非常适合 Claude Code、Codex 与 Cursor 开发者。',
    officialChannel: 'https://github.com/clash-verge-rev/clash-verge-rev',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    guideHref: '/clients/clash-verge-rev/',
    verifiedAt: '2026-12-09',
  },
  {
    id: 'client-mihomo',
    slug: 'mihomo',
    name: 'Mihomo 内核 (Clash.Meta)',
    kernel: 'Mihomo Core',
    platforms: ['Windows', 'macOS', 'Linux', 'OpenWrt'],
    licenseType: '开源免费 (GPL-3.0)',
    aiSuitability: '规则分流、Fake-IP DNS、Sniffer 域名嗅探与软路由部署',
    summary: '新一代高性能开源代理内核，提供现代协议支持、GeoSite/Rule-Provider 分流规则与增强型 DNS 解析，是 Clash Verge Rev、FlClash 等客户端的底层核心。',
    officialChannel: 'https://github.com/MetaCubeX/mihomo',
    protocols: ['SS', 'VMess', 'VLESS Reality', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    guideHref: '/clients/mihomo/',
    verifiedAt: '2026-12-09',
  },
  {
    id: 'client-shadowrocket',
    slug: 'shadowrocket',
    name: 'Shadowrocket (小火箭)',
    kernel: 'Shadowrocket 自研内核',
    platforms: ['iOS', 'iPadOS', 'macOS (Apple Silicon)'],
    licenseType: 'App Store 付费买断（非国区账号）',
    aiSuitability: 'iOS 端 ChatGPT / Claude / Gemini App 分流与节点切换',
    summary: 'iOS 生态普及率最高的轻量级网络代理工具，支持订阅一键导入、按域名规则分流与多协议兼容，适合移动端使用主流 AI 客户端。',
    officialChannel: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    guideHref: '/clients/shadowrocket/',
    verifiedAt: '2026-12-09',
  },
  {
    id: 'client-sing-box',
    slug: 'sing-box',
    name: 'sing-box',
    kernel: 'sing-box Universal Core',
    platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'],
    licenseType: '开源免费 (GPL-3.0)',
    aiSuitability: '跨平台统一配置、低内存占用与现代加密协议支持',
    summary: '通用代理平台与内核，配置结构严谨、协议覆盖全面，广泛用于进阶开发者、移动端官方客户端与路由器环境。',
    officialChannel: 'https://sing-box.sagernet.org/',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'SSH'],
    guideHref: '/clients/sing-box/',
    verifiedAt: '2026-12-09',
  },
  {
    id: 'client-v2rayn',
    slug: 'v2rayn',
    name: 'v2rayN',
    kernel: 'Xray-core / sing-box / Mihomo',
    platforms: ['Windows', 'Linux', 'macOS'],
    licenseType: '开源免费 (GPL-3.0)',
    aiSuitability: 'Windows 开发者多内核切换与本地端口代理调试',
    summary: 'Windows 端经典的开源多内核客户端，支持在 Xray 与 sing-box 等核心间灵活切换，适合需要自定义路由与多端口代理的桌面用户。',
    officialChannel: 'https://github.com/2dust/v2rayN',
    protocols: ['VMess', 'VLESS', 'Trojan', 'Shadowsocks', 'Hysteria2'],
    guideHref: '/clients/v2rayn/',
    verifiedAt: '2026-12-09',
  },
];
