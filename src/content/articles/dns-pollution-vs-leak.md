---
title: "DNS 是什么？DNS 污染与 DNS 泄漏的区别、IPv4/IPv6 影响及排查方法"
description: "清晰区分 DNS 解析原理、DNS 污染、DNS 泄漏以及 IPv4/IPv6 双栈分流冲突，给出 Mihomo / Clash Verge Rev 的标准修复思路。"
directAnswer: "DNS 是把域名翻译为 IP 地址的互联网电话簿。DNS 污染指明文 UDP 53 查询被篡改返回错误 IP，导致网站打不开或证书错误；DNS 泄漏指已开启代理但域名解析请求仍偷偷发往本地运营商 DNS，导致分流失效或暴露访问意图。配合 Mihomo 加密 DNS（DoH/DoT）与正确的 Fake-IP 配置可同时规避两类问题。"
category: "ai-network"
categoryLabel: "网络技术百科"
keywords: ["DNS污染与DNS泄漏区别", "DNS异常", "IPv4与IPv6", "Fake-IP"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
readingMinutes: 8
featured: false
relatedArticles: ["mihomo-rule-global-tun-guide", "clash-verge-rev-tutorial", "airport-node-timeout-troubleshooting"]
relatedTools: ["chatgpt", "claude", "gemini", "claude-code"]
references:
  - label: "RFC 8484 - DNS Queries over HTTPS (DoH)"
    url: "https://datatracker.ietf.org/doc/html/rfc8484"
  - label: "Mihomo DNS Configuration Docs"
    url: "https://wiki.metacubex.one/config/dns/"
faq:
  - q: "为什么开了代理，访问国内网站反而变慢或解析到海外 CDN？"
    a: "这是因为海外 DNS 解析了国内域名（例如把国内站点解析到了海外边缘节点）。在 Mihomo 中启用 nameserver-policy，让国内域名走国内 DoH/运营商 DNS，海外域名走加密海外 DNS 即可解决。"
  - q: "IPv6 开关会影响 AI 工具和机场代理连接吗？"
    a: "会。部分本地宽带支持 IPv6 但代理节点或规则仅完善覆盖了 IPv4，导致浏览器优先走直连 IPv6 触发超时或地区拦截。排查 AI 异常时可在客户端中测试关闭 IPv6 或确保规则双栈覆盖。"
---

## 一、DNS 污染 vs. DNS 泄漏核心区别

| 对比维度 | DNS 污染（DNS Poisoning） | DNS 泄漏（DNS Leak） |
| --- | --- | --- |
| 发生原因 | 明文 UDP 53 查询返回了伪造/不可达 IP | 代理已开启，但系统仍把 DNS 请求直连发给本地运营商 |
| 典型表现 | 目标站点无法连接、TLS 证书不匹配、解析出无关 IP | 国内/海外分流异常、部分 AI 平台判定地区不符 |
| 解决核心 | 使用加密 DNS（DoH / DoT）或由远程代理节点解析 | 启用 TUN 模式接管 DNS，关闭浏览器冲突 DoH |

## 二、Fake-IP 与 Redir-Host 的实用理解

在 [Clash Verge Rev](/clients/clash-verge-rev/)（Mihomo 内核）中，开启 TUN 模式后默认使用 **Fake-IP**（返回一个 `198.18.0.0/16` 虚拟保留地址给本地应用，等真正建立连接时再由内核按原始域名匹配规则转发）。

- **优点**：几乎零本地 DNS 延迟，彻底防止本地 DNS 泄漏；
- **常见坑点**：部分国内局域网设备、企业内网域名或游戏客户端不认 Fake-IP，此时只需把对应域名加入 `fake-ip-filter` 白名单即可。

## 三、四步快速排查 DNS 异常

1. 刷新系统 DNS 缓存（Windows：`ipconfig /flushdns`；macOS：`sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`）；
2. 检查浏览器设置中的“安全 DNS（DoH）”是否与本地客户端 TUN 模式冲突，排查期可先关闭浏览器独立 DoH 交由 Mihomo 统一管理；
3. 检查本地宽带 IPv6 是否导致请求绕过 IPv4 代理规则；
4. 若终端 `nslookup` 返回异常地址，重启客户端 Service Mode 与 TUN 开关后复测。
