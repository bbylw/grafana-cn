---
title: '查询构建器与保存的查询'
description: 'Explore 的查询历史、星标与 Saved queries 怎么用：查询历史保存在服务端，星标永久保留；Saved queries 的入口、权限、变量替换与 Terraform 管理，以及开源版的团队共享办法。'
order: 5
---

## 查询历史

Explore 的 **Query history** 抽屉记录你执行过的查询，点击即可复用、复制、加评论或删除：

- **存储与保留**：查询历史保存在 Grafana 数据库里，仅本人可见，默认保留两周；打上星标的查询不受两周限制，会一直留在 **Starred** 标签页。
- **面板结构**：抽屉分为 **Query history**、**Starred** 与 **Settings** 三个标签，可按数据源筛选、按关键词搜索、切换最新或最旧优先排序。
- **常用动作**：重新运行、复制查询文本、复制带查询的短链接、编辑注释；在 Enterprise／Cloud 里还可以直接把历史查询加入 Saved queries。
- **历史不是团队资产**：它默认不与其他用户共享，换账号后看不到；需要沉淀成团队共享查询时使用下一节的 Saved queries 或查询库仪表盘。

## Saved queries：团队查询资产库

**Saved queries** 在 13.2 正式可用，仅 **Grafana Enterprise 与 Grafana Cloud** 提供。它把常用查询按标题保存到服务端，供团队成员在 Explore 或面板里复用：

1. 打开 Explore 或面板查询编辑器，点侧边栏查询卡片旁的蓝色加号，选 **Add saved query**。
2. 从列表里选择查询即新增一条查询；若点 **Replace** 则替换当前查询。可以复制或删除已保存查询；对 Loki、Mimir、Tempo、Pyroscope 数据源还提供 **Drilldown** 按钮。
3. 用快捷键 `Ctrl + K`／`Cmd + K` 打开命令面板，搜索「Saved queries」也能直接进入管理界面。

> **提示：** Saved queries 支持角色访问控制，默认提供 **Writer**（创建、修改、删除）与 **Reader**（复用）两类角色。查询里包含变量时，复用时会按当前上下文替换变量，原查询保持不变。

Saved queries 可以用 Terraform 纳入配置即代码，方便跨实例版本化；在查询历史里点星标则可按数据源筛选并重新运行，两者一个负责个人复用，一个负责团队资产。

## 开源版的共享办法：查询库仪表盘

如果实例没有 Saved queries，可以建一个只读仪表盘 **Query Library**，每条沉淀的查询放一个面板，说明写进面板 **Description**。队友打开后 **Inspect → Query** 复制查询，即可带进自己的 Explore 或面板；配合文件夹查看权限即可防止误改。

## 构建器与面板查询互通

Explore 与面板使用同一套查询编辑器（Builder 与 Code 两种形态，13.x 使用侧边栏卡片、堆叠视图与多选批处理），同一条查询两边通用：

- **Explore → 面板**：查询结果区的 **Add to dashboard**，选目标仪表盘或新建。
- **面板 → Explore**：复制面板查询 JSON，在 Explore 的 Code 模式粘贴；或在查询操作菜单里直接跳到 Explore。

```promql
topk(5, sum by (service) (rate(http_requests_total{status=~"5.."}[5m])))
```

## 查询的终极形态是规则

让「保存的查询」自动跑起来：在 Explore 当前查询上选择新建告警规则（入口名称随版本略有差异），查询就变成持续评估的告警条件，通知链路见[通知策略与路由树](/docs/alerting/notification-policies/)。

## 常见坑

- **找不到历史**：确认登录的是原账号；查询历史不跨用户共享，且未星标的记录两周后会自动清理。
- **UID 不匹配**：复制出的查询带着 `datasource.uid`，粘到新环境先重新选数据源。
- **Builder 丢细节**：手工写的复杂表达式切到 Builder 可能被简化，改模式前留备份。
- **开源版硬找 Saved queries**：该功能只在 Enterprise／Cloud 提供，直接使用查询库仪表盘方案。

## 下一步

- 指标查询本身，见[探索指标](/docs/explore/explore-metrics/)。
- 查询进面板后的整形，见[查询与数据变换](/docs/dashboards/queries-transforms/)。
- 查询变规则，见[告警规则](/docs/alerting/rules/)。
