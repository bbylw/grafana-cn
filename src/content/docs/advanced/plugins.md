---
title: '插件机制：安装与管理'
description: 'Grafana 的数据源、面板与应用都由插件体系承载。本文讲三类插件的分工、UI 与离线两种安装方式、签名校验与安全策略配置，并给出一份值得常备的插件清单。'
order: 1
---

## 插件的三类角色

| 类型 | 干什么 | 例子 |
| --- | --- | --- |
| 数据源（Data source） | 接入一种外部数据库或 API | Prometheus、Infinity、ClickHouse |
| 面板（Panel） | 新增一种可视化形式 | Pie Chart、Clock、Status |
| 应用（App） | 打包数据源 + 面板 + 页面的整套场景 | k6、Pyroscope 等官方应用 |

核心功能（折线/柱状/表格/Stat/Gauge/Graphviz 面板，Prometheus/Loki/InfluxDB/MySQL/PostgreSQL 数据源）都随发行版内置；插件的意义在于**扩展边界**，而不是补齐基本盘。Grafana 13.0 起图像渲染器不再以插件形态提供，改为独立服务部署，见[日志、诊断与服务器管理](/docs/setup/logs-diagnostics/)。

## UI 安装

1. 主菜单进入 **Administration → Plugins**（部分小版本入口在 **Connections** 下，以实际界面为准）。
2. 切到 **Catalog**，搜索或按分类浏览插件。
3. 进入插件详情页点 **Install**，装完即用；列表里可随时 **Disable** 或 **Uninstall**。
4. 有更新时页面会出现 **Update** 按钮，建议在生产变更前先读插件的版本说明。

## 离线与 CLI 安装

内网或气隙环境无法访问 grafana.com 时，走离线路线：从 [grafana.com 插件页](https://grafana.com/grafana/plugins/)下载 zip，解压到插件目录并保证目录名与插件 ID 一致，然后在 grafana.ini 指明路径并重启：

```ini
[paths]
plugins = /var/lib/grafana/plugins
```

有网络但想脚本化时，用自带的 CLI：

```bash
# 安装指定插件（以 Pie Chart 为例）
grafana cli plugins install grafana-piechart-panel
# 查看已安装与远端可用列表
grafana cli plugins ls
grafana cli plugins list-remote
# 升级全部已安装插件
grafana cli plugins update-all
```

> **注意：** 安装与卸载插件需要重启 Grafana 才能完全生效；插件目录要与数据目录一起纳入备份（见[迁移与备份](/docs/advanced/migrate-backup/)）。

## 签名与安全策略

每个官方发布插件带数字签名，加载时分级：`internal`（随发行版）、`external`（grafana.com 审核上架）、`unsigned`（自行编译）。Grafana 默认拒绝加载未签名与签名失败的插件，防止来路不明代码执行。确有自研插件需求时显式放行：

```ini
[plugins]
allow_loading_unsigned_plugins = mycompany-datasource,mycompany-panel
```

把白名单写死到具体插件 ID，永远不要图省事加载全部未签名插件。

## 推荐插件巡礼

- **Grafana Advisor**：官方实例健康与安全检查插件，扫描仪表盘、数据源、插件与配置，生成可分享的报告并支持扩展自定义检查项；自托管实例升级到 13.x 后值得先跑一次。
- **Grafana Assistant**：官方 AI 助手应用，自托管实例安装后连接 Grafana Cloud 栈即可使用精简能力，排查问题、生成查询与操作仪表盘，并遵循实例现有的 RBAC 与审计日志。
- **Infinity**：把任意 JSON/CSV/XML API 变成数据源，接小众系统首选。
- **Pie Chart**：内置饼图长期缺失时的补充，支持嵌套与交互。
- **Clock**：倒计时与大屏挂钟，值班室电视墙常见。
- **ClickHouse / OpenSearch 等厂商数据源**：官方市场按你的技术栈搜索即可。

## 下一步

- 批量与声明式管理，读[Provisioning：配置即代码](/docs/setup/provisioning/)。
- 用接口自动化装插件，看[HTTP API 与自动化](/docs/advanced/http-api/)。
- 插件加载失败排查，看[故障排查手册](/docs/advanced/troubleshooting/)。
