---
title: '标注（Annotation）'
description: '在图上叠一条事件线，解释尖峰背后发生了什么。内置标注、数据源标注、行与标签页标注及 JSON 手写标注的做法，并覆盖 13.x 的标注聚合与新版入口。'
order: 6
---

## 标注是什么

Annotation 是叠加在时间轴图表上的垂直线或图标，代表「某个时刻发生过什么」：部署、配置变更、告警触发。指标异动配上事件线，是复盘与值班交接时最有用的上下文。

## 三种来源

1. **内置标注**：Grafana 自己记录的事件，如仪表盘变更、告警状态变化，开箱即用。
2. **数据源标注**：从 Prometheus、Loki、PostgreSQL 等数据源里查出来的事件。
3. **行／标签页标注**：13.4 起可在行或标签页内单独配置标注查询，只投影到该分组的面板。
4. **JSON 手写标注**：直接写进仪表盘模型的静态事件列表。

## 内置标注

面板进入编辑模式后，图表上方有 **Add annotation**（或标注图标）入口，选择内置的 Grafana annotation 即可显示告警状态变化等事件；也可以在 **Dashboard options → Dashboard controls** 侧边栏统一管理全部标注源。告警类标注最实用：firing 与 resolved 的时刻直接钉在曲线上。

## 数据源标注

若事件已经以指标形式进了 Prometheus（例如告警组 `ALERTS`），可以建一条查询标注：

```promql
ALERTS{alertname="HighErrorRate", alertstate="firing"}
```

添加步骤：

1. 面板编辑模式点图表上方 **Add annotation**，选 **Annotations query**；或在 **Dashboard options → Dashboard controls** 里添加标注查询。
2. 选择数据源与查询语句，按需配置 Tags 字段（Loki 则用标签）；若从行或标签页侧边栏添加，则只作用于当前分组。
3. 保存后事件以竖线出现，悬停可看详情。

各数据源对字段有约定：SQL 类一般映射 `time`、`title`、`text`、`tags` 列；Loki 需要日志行携带 `title`、`text`、`labels` 字段。

> **提示：** 标注查询同样支持变量，`{service="$service"}` 让标注跟随下拉框联动。

## 标注聚合（Annotation clustering）

事件密集时，几十条竖线会把图表切成条形码。Grafana 13.1 起支持标注聚合：相邻或重叠的标注会合并成一个标记，悬停后展开列表逐条查看，并可配置聚合数量阈值。它让发布窗口或告警风暴时段的图表仍然可读，也保留了逐条下钻的能力；行与标签页级标注的聚合范围则限制在所属分组内。

## JSON 手写标注

适合固定事件（大促、割接窗口），写进仪表盘 JSON 模型的 `annotations` 键：

```json
{
  "annotations": {
    "list": [
      {
        "name": "Grafana 内置",
        "builtIn": 1,
        "enable": true,
        "hide": false
      },
      {
        "name": "手动事件",
        "datasource": { "type": "grafana", "uid": "-- Grafana --" },
        "enable": true,
        "iconColor": "blue",
        "type": "event"
      }
    ]
  }
}
```

> **注意：** `builtIn: 1` 那一项是内置标注开关，删掉后「Alerts」等内置事件线会一并消失。

## 在图上显示与隐藏

- 图表上方的标注图标列出当前所有标注源，逐条 **Enable / Hide** 控制显隐。
- 全局管理入口在 **Dashboard options → Dashboard controls** 的 **Annotations** 区域，可统一启停、排序与编辑每个标注源。
- 嵌入与 kiosk 模式下显隐状态跟随仪表盘保存的配置，想要稳定行为就把它写进 JSON。

## 常见坑

- **标注不出现**：检查事件时间是否落在当前时间窗口内，以及标注源是否被 Hide。
- **竖线密集遮挡**：数据源标注查询过宽会把图变成斑马线，收紧标签或加阈值条件；也可以开启标注聚合。
- **导出 JSON 后标注丢数据源**：标注也带 `datasource.uid`，跨实例导入时要重新绑定。

## 下一步

- 产生标注事件的规则本身，见[告警规则](/docs/alerting/rules/)。
- 用日志复盘事件前后，见[探索日志](/docs/explore/explore-logs/)。
- 标注查询用到的标签过滤，见[模板变量](/docs/dashboards/variables/)。
