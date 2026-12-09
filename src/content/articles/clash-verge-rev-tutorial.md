---
title: "Clash Verge Rev 完整使用教程：订阅导入、Service Mode、TUN 模式与 AI 分流配置"
description: "手把手教你从官方 GitHub 下载 Clash Verge Rev，完成机场订阅导入、安装服务模式、开启 TUN 虚拟网卡以及为 ChatGPT/Claude/Claude Code 配置稳定分流。"
directAnswer: "Clash Verge Rev 是目前 Windows、macOS 与 Linux 桌面端最主流的开源代理客户端（底层采用 Mihomo 内核）。正确使用流程为：官方渠道下载安装 → 导入机场订阅链接 → 切换至规则模式（Rule）→ 安装 Service Mode 并开启 TUN 模式 → 为 AI 工具固定支持地区节点。"
category: "client-troubleshooting"
categoryLabel: "客户端教程"
keywords: ["Clash Verge Rev教程", "Clash订阅导入", "TUN模式开启", "Mihomo客户端"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
readingMinutes: 8
featured: true
relatedArticles: ["mihomo-rule-global-tun-guide", "claude-code-network-guide", "multi-device-client-setup", "airport-node-timeout-troubleshooting"]
relatedTools: ["chatgpt", "claude", "claude-code", "openai-codex", "cursor"]
references:
  - label: "Clash Verge Rev Official GitHub"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
faq:
  - q: "开启 System Proxy（系统代理）和开启 TUN 模式有什么区别？"
    a: "System Proxy 只接管遵循系统代理设置的浏览器与部分桌面软件；TUN 模式在操作系统网络层创建虚拟网卡，能够接管终端命令行（Claude Code / Codex / Git / curl）、WSL 与 IDE 后台进程，AI 开发者强烈建议开启 TUN 模式。"
  - q: "安装 Service Mode 失败或 TUN 开关灰掉点不动怎么办？"
    a: "Windows 端请右键以“管理员身份运行”Clash Verge Rev 后点击安装 Service Mode；macOS 端请在弹出密码框时输入系统管理员密码授权。完成后重启客户端即可开启 TUN。"
---

## 一、下载与安装前安全核对

请务必仅从 **Clash Verge Rev 官方 GitHub Releases** 下载对应系统安装包（Windows `.exe` / macOS Apple Silicon `aarch64.dmg` 或 Intel `x64.dmg` / Linux `.AppImage` 或 `.deb`），切勿下载第三方不明站点二次打包版本。

## 二、五步完成订阅导入与基础连通

1. **获取订阅链接**：登录你的机场用户面板（例如 [边缘节点 EdgeNova](/brands/edgenova/) 等 12 家收录品牌），复制 Clash / Mihomo 格式订阅地址；
2. **导入订阅**：打开 Clash Verge Rev → 左侧栏点击「订阅（Profiles）」→ 顶部粘贴订阅 URL → 点击「导入」；
3. **激活配置**：点击刚导入的订阅卡片，使其左侧出现高亮竖条表示已启用；
4. **选择规则模式**：进入「代理（Proxies）」页面，顶部模式确认选择 **规则（Rule）**，不要误选直连（Direct）或长期全局（Global）；
5. **开启代理**：进入「设置（Settings）」，先开启 **系统代理（System Proxy）**，用浏览器测试海外页面连通性。

## 三、AI 开发者必做：开启 TUN 模式接管终端与 IDE

如果你使用 **Claude Code、OpenAI Codex、Gemini CLI、Cursor、Windsurf 或 Aider**：

1. 在「设置」中找到 **服务模式（Service Mode）**，点击右侧盾牌图标完成安装并确认状态为运行中；
2. 打开 **虚拟网卡模式（TUN Mode）**；
3. 回到「代理（Proxies）」页面，为 AI 节点组手动挑选一个支持地区（美/日/新/台等）且晚高峰低丢包的固定节点。

## 四、常见误区提醒

- **切勿公开订阅链接**：订阅链接等同于你的账号凭证，截图求助时务必打码；
- **关闭冲突代理**：使用 Clash Verge Rev 时请彻底退出其他代理软件与浏览器代理扩展（如旧版 SwitchyOmega 冲突配置），防止端口互相抢占。
