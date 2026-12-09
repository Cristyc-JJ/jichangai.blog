---
title: "Mihomo 内核配置教程：TUN 模式、System Proxy、Rule 与 Global 模式深度区别"
description: "系统讲解 Mihomo（Clash.Meta）内核的四大核心工作模式差异，帮助你避免流量偷跑、国内服务绕路与 AI 工具终端无法代理等经典问题。"
directAnswer: "Mihomo 内核控制流量的两个核心维度是「接管方式（System Proxy vs. TUN）」与「路由模式（Rule vs. Global vs. Direct）」。日常与 AI 开发的黄金组合是「TUN 模式 + Rule 规则模式」：既能接管终端 CLI 与 IDE 流量，又能保证国内网站与国内 AI 直连不浪费套餐流量。"
category: "client-troubleshooting"
categoryLabel: "客户端教程"
keywords: ["Mihomo教程", "TUN模式介绍", "System Proxy介绍", "Rule与Global模式区别"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
readingMinutes: 7
featured: false
relatedArticles: ["clash-verge-rev-tutorial", "dns-pollution-vs-leak", "proxy-protocols-explained"]
relatedTools: ["claude-code", "openai-codex", "deepseek", "cursor"]
references:
  - label: "Mihomo (Clash.Meta) Official Wiki"
    url: "https://wiki.metacubex.one/"
faq:
  - q: "为什么用 Global（全局模式）打开微信、淘宝或 DeepSeek 会变得很慢？"
    a: "全局模式强制把所有互联网请求都先发往海外代理节点再绕回国内服务器，不仅显著增加延迟，还会白白消耗机场流量。除临时排查规则遗漏外，日常请始终使用 Rule（规则模式）。"
  - q: "System Proxy 和 TUN 模式可以同时打开吗？"
    a: "可以，但通常开启 TUN 后系统绝大部分流量已被虚拟网卡接管；仅在极少数不走 TUN 路由的特殊桌面软件中需要同时保留 System Proxy。"
---

## 一、接管方式对比：System Proxy vs. TUN 模式

| 维度 | System Proxy（系统代理） | TUN 模式（虚拟网卡） |
| --- | --- | --- |
| 工作层级 | 应用层（HTTP / SOCKS5 端口代理） | 操作系统网络层（L3 虚拟网卡） |
| 权限要求 | 无需管理员权限 | 需安装 Service Mode（管理员/Root 权限） |
| 覆盖范围 | 浏览器与主动读取系统代理的桌面 App | 浏览器、终端 CLI、IDE、WSL、Git、桌面 App 全覆盖 |
| AI 编程适用度 | 需手动为终端写 `HTTPS_PROXY`，易遗漏 | 开箱接管 Claude Code / Codex / Cursor，推荐 |

## 二、路由模式对比：Rule vs. Global vs. Direct

- **Rule（规则模式 · 日常推荐）**：按内置域名/IP 规则自动分流——国内网站、银行、云服务与境内 AI（DeepSeek、Kimi、Qwen）直连；海外网站与海外 AI（ChatGPT、Claude、Gemini）走指定代理节点；
- **Global（全局模式 · 仅排障临时使用）**：全部流量统一走 GLOBAL 节点。仅用于快速验证“是不是分流规则漏写了某个新 AI 域名”；
- **Direct（直连模式）**：全部流量直连，不经过任何代理节点。

## 三、Sniffer（域名嗅探）对 AI 分流的意义

在 Mihomo 中启用 `sniffer`（TLS / HTTP 流量嗅探）后，即便某些应用跳过域名直接通过 IP 连接，内核也能从 TLS SNI 中识别真实目标域名并重新匹配分流规则，大幅减少 AI 客户端“偶尔走错直连”的概率。
