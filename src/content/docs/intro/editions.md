---
title: '版本与发行形态'
description: 'Grafana OSS、Grafana Cloud 与企业版怎么选？本文对比三种发行形态的能力边界、成本模型与适用团队，并说明本文档的覆盖范围。'
order: 2
---

## 三种形态，一个内核

无论哪种形态，仪表盘、面板、数据源、探索与告警的核心体验是同一套。差别在于「谁来运维」与「附加能力多少」。

| 维度 | Grafana OSS | Grafana Cloud | Grafana Enterprise |
| --- | --- | --- | --- |
| 交付方式 | 自托管，自行运维 | 官方托管 SaaS | 自托管 + 企业支持 |
| 许可证 | AGPL-3.0-only | 商业服务 | 商业许可 |
| 数据源/告警/探索 | ✅ 完整 | ✅ 完整 | ✅ 完整 |
| 可观测性后端 | 需自备 | 内置 Prometheus/Loki/Tempo 等托管实例 | 自备或对接 |
| Git Sync、动态仪表盘、Notebooks（公共预览） | ✅ | ✅ | ✅ |
| 企业特性（SSO 高级项、企业插件、Saved queries、支持协议） | ❌ | 部分 | ✅ |
| Grafana Assistant | 连接 Cloud 后可用（功能精简） | ✅ 原生集成 | 连接 Cloud 后可用 |
| 成本模型 | 服务器与人力 | 按用量订阅 | 订阅 + 合同支持 |

## Grafana OSS：默认起点

开源版本就是 Grafana 本体，`grafana/grafana-oss` 镜像、`.deb`/`.rpm` 包均出自它。它已经包含本文档讲解的核心能力：可视化、动态仪表盘、Git Sync、探索、统一告警、RBAC 基础角色、Notebooks（需开启 `dashboard.notebooks` 功能开关）与 60+ 官方数据源连接。个人项目与小团队几乎不需要更多。

> **提示：** OSS 与商业版共用同一代码仓库主线，界面与 API 行为一致，升级路径也一致。

## Grafana Cloud：不想自己养监控

Cloud 是「Grafana + 托管后端」的打包服务：免费层可长期使用，付费按指标量、日志量、traces 量计费。适合不想容量规划、希望 5 分钟有大盘的团队。附带 Grafana Alloy 托管接入、Incident 响应，以及原生集成的 Grafana Assistant、Saved queries 等能力。

## Grafana Enterprise：合规与支持的场景

需要企业级 SSO 集成细节、企业插件市场、Saved queries、合同化支持与审计能力的大型组织会选择企业版；它同样自托管，数据完全留在自己机房。

Grafana Advisor 以插件形式向 OSS、Enterprise 与 Cloud 提供实例健康、安全与配置检查；Grafana Assistant 在自托管实例上需先连接一个 Grafana Cloud 栈，功能会比 Cloud 原生集成精简，并遵守实例现有的 RBAC 与审计日志。

## 本文档覆盖什么

本文档以 **Grafana OSS 13.4** 为基准编写，界面路径、配置文件与 API 在 OSS／Cloud／Enterprise 中大多通用；涉及商业版或预览功能时会明确标注。版本差异细节以官方[发布说明](https://grafana.com/docs/grafana/latest/whatsnew/)为准。

## 下一步

- 决定自托管？从[Docker 与 Docker Compose](/docs/install/docker/)或[安装方式总览](/docs/install/overview/)开始。
- 想先看看效果，读[五分钟快速上手](/docs/intro/quickstart/)。
