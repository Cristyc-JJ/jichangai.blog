---
title: "主流代理协议全面解析：Shadowsocks、V2Ray、VMess、VLESS、Trojan、Hysteria 2 与 Reality"
description: "通俗准确地讲清 Shadowsocks、V2Ray、VMess、VLESS、Trojan、Hysteria 2 与 Reality 的原理差异、传输层特征、优缺点及客户端兼容要求。"
directAnswer: "代理协议决定了数据在本地客户端与节点服务器之间的封装、加密与伪装方式。Shadowsocks 与 Trojan 兼容性最广；VLESS + Reality 兼顾现代无冗余加密与高伪装度；Hysteria 2 基于 QUIC/UDP，在弱网高丢包环境下吞吐优势明显但受运营商 UDP QoS 影响较大。选协议时必须同时核对本地客户端内核版本。"
category: "ai-network"
categoryLabel: "网络技术百科"
keywords: ["Shadowsocks", "V2Ray", "VMess", "VLESS", "Trojan", "Hysteria 2", "Reality"]
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
readingMinutes: 10
featured: true
relatedArticles: ["iplc-iepl-bgp-explained", "mihomo-rule-global-tun-guide", "latency-jitter-packet-loss-peak"]
relatedTools: ["chatgpt", "claude", "claude-code", "cursor"]
references:
  - label: "Mihomo (Clash.Meta) Official Docs"
    url: "https://wiki.metacubex.one/"
  - label: "sing-box Official Documentation"
    url: "https://sing-box.sagernet.org/"
faq:
  - q: "V2Ray、VMess 和 VLESS 三者是什么关系？"
    a: "V2Ray 是项目与平台名称（后续演进出 Xray-core），而 VMess 与 VLESS 是运行在其上的具体传输协议。VLESS 是 VMess 的轻量化演进版本，去掉了协议层冗余加密，完全交由底层 TLS 或 Reality 负责安全加密。"
  - q: "Hysteria 2 一定比 Trojan 或 VLESS 更适合用来跑 AI 编程吗？"
    a: "不一定。Hysteria 2 基于 UDP/QUIC，在部分弱网丢包环境下速度很快，但部分国内宽带运营商会对大流量 UDP 限速（QoS）。用于 Claude Code 或 Cursor 长连接时，建议在晚高峰对比 TCP 系的 VLESS/Trojan 与 UDP 系的 Hysteria 2 实际断连率。"
  - q: "为什么订阅里包含 VLESS 或 Hysteria 2 节点，导入旧版客户端后却一片空白？"
    a: "因为已停止维护的旧版 Clash 内核不支持 VLESS、Reality 与 Hysteria 2。请升级至基于 Mihomo 内核的 Clash Verge Rev、sing-box 或新版 Shadowrocket。"
---

## 一、七大主流代理协议核心参数横向对照

| 协议 / 技术 | 传输层基础 | 核心特点 | 常见优势 | 主要局限与注意事项 |
| --- | --- | --- | --- | --- |
| Shadowsocks (SS) | TCP / UDP | 轻量级加密代理协议（AEAD / 2022） | 资源占用极低、全平台兼容最广、配合专线效率高 | 公网直连易受特征识别，多配合 IPLC/IEPL 专线使用 |
| VMess | TCP / WS / gRPC | V2Ray 早期核心加密协议 | 生态成熟、支持多种传输层封装 | 强依赖系统时间准确（误差需 < 90 秒）、存在双重加密开销 |
| VLESS | TCP / gRPC / Vision | VMess 的无状态轻量演进协议 | 无冗余加密、CPU 开销低、与 XTLS/Reality 完美配合 | 必须配合 TLS 或 Reality 使用，旧版客户端不支持 |
| Trojan | TCP + 标准 TLS | 将代理流量伪装成标准 HTTPS 流量 | 特征接近正常 HTTPS、稳定可靠、客户端支持极广 | 依赖有效 TLS 证书与服务端配置 |
| Hysteria 2 | UDP (QUIC) | 专为高丢包弱网优化的暴力加速协议 | 抗丢包能力强、高延迟链路下吞吐表现突出 | 易受部分运营商 UDP QoS 限速或阻断 |
| Reality | TLS 1.3 增强 | 无需自购域名证书即可消除服务端 TLS 指纹 | 抗主动探测能力强、配置精简 | 需现代内核（Mihomo / Xray / sing-box）支持 |

## 二、如何结合机场线路来看待协议选择？

很多新手误以为“协议越新，网速就一定越快”。在真实网络工程中，**线路质量决定上限，协议决定效率与兼容性**：

1. **专线环境（IPLC / IEPL）**：由于跨境段走点对点专线，Shadowsocks、Trojan 与 VLESS 均可发挥极高的传输效率与极低延迟（例如 [12 家品牌档案](/brands/) 中绝大多数专线品牌采用 Shadowsocks / Trojan / V2Ray，而 [光年梯](/brands/lightyear/) 与 [可信云](/brands/kosing/) 进一步提供了 VLESS / Hysteria 2 等现代协议）。
2. **公网中转与复杂网络环境**：Trojan、VLESS + Reality 与 Hysteria 2 在协议健壮性与抗干扰方面具备明显优势。

## 三、客户端内核兼容性核对

无论你选择哪一家机场，桌面端强烈建议统一使用 **Mihomo 内核**（如 [Clash Verge Rev](/clients/clash-verge-rev/)）或 **sing-box**，移动端 iOS 使用新版 [Shadowrocket](/clients/shadowrocket/)。这样即可一次性兼容 SS、VMess、VLESS、Trojan、Hysteria 2 与 Reality 全家桶协议，彻底告别“节点导入后不显示”的尴尬。
