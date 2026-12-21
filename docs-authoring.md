# Grafana 中文文档 · 写作规范

本仓库是「Grafana 中文文档」静态站(Astro + Markdown + Tailwind)。所有文章是**基于 Grafana 官方文档(grafana.com/docs)的中文改写与整理**,不是逐句翻译:以准确、通顺、对中文读者友好为准,允许重组结构与补充解释性文字。

## 文件与路由

- 文章位于 `src/content/docs/<栏目slug>/<文件名slug>.md`,URL 为 `/docs/<栏目>/<文件名>/`。
- 栏目 slug 固定为:`intro`、`install`、`setup`、`org`、`datasources`、`dashboards`、`explore`、`alerting`、`advanced`。
- 文件名 slug 用全小写连字符英文,必须与下方清单完全一致(站内互链依赖它)。

## Frontmatter(必须)

```yaml
---
title: '文章标题(中文)'
description: '一句话导语,60~120 字,会显示在文章标题下方与栏目目录页。'
order: 数字(栏目内排序,从 1 开始,按下方清单顺序编号)
---
```

## 文风

- **标点必须全角**：正文用 `，、：；（）「」——……` 等中文标点；半角 `,` `:` `()` 只允许出现在代码块、行内代码、URL、数字（如 `3000:3000`、`5m`）与英文短语内部。
- 中文技术刊物腔:克制、清晰、有观点;面向有一定基础的工程师。
- 术语首次出现给「中文(English)」,此后用中文;界面元素名保留英文并加粗,如 **Save & test**。
- 标题层级只用 `##` 与 `###`(右侧目录只收 h2/h3);h2 是章节主分隔。
- 每篇 50~110 行;结构建议:定位/概念 → 步骤或要点 → 表格速查 → 常见坑 → 下一步。
- 步骤用有序列表;并列要点用无序列表;对比信息优先用表格。
- 提示块:`> **提示:** …`(火羽黄色左边框);警示块:`> **注意:** …`(脚本自动识别并切换为讯橙警示配色)。每篇至多 3 个。
- 代码块必须带语言标注(`bash`、`yaml`、`ini`、`promql`、`sql`、`json` 等)。命令示例以 Grafana 13.4 / 官方当前实践为准,不要编造不存在的界面路径。
- 结尾放「## 下一步」,内链 2~4 篇相关文章。

## 内链规则

- 站内链接一律写作 `/docs/<栏目>/<slug>/`,且**只能链接下方清单中存在的页面**(全站并行写作,链接当时对方文件可能还没生成,构建阶段统一校验)。
- 外部链接用真实官方地址(grafana.com、prometheus.io、github.com/grafana/* 等)。
- 不要写图片链接(本项目无截图素材)。

## 全站文章清单(文件名 slug | 标题 | order)

### install(02 安装部署)
1. overview | 安装方式总览 | 1
2. docker | Docker 与 Docker Compose | 2
3. debian | Debian / Ubuntu 安装 | 3
4. rpm | RHEL / CentOS / Fedora 安装 | 4
5. desktop | macOS 与 Windows 桌面安装 | 5
6. kubernetes | Kubernetes 与 Helm 部署 | 6
7. upgrade | 升级与回滚 | 7

### setup(03 配置与安全)
1. grafana-ini | 配置文件 grafana.ini | 1
2. env-vars | 环境变量覆盖配置 | 2
3. provisioning | Provisioning:配置即代码 | 3
4. security | 生产环境安全加固 | 4
5. logs-diagnostics | 日志、诊断与服务器管理 | 5

### org(04 组织与权限)
1. organizations | 组织(Organization) | 1
2. users | 用户管理 | 2
3. teams | 团队(Team) | 3
4. rbac | 角色与权限(RBAC) | 4
5. auth | 认证与登录集成 | 5

### datasources(05 数据源)
1. overview | 数据源概念与管理 | 1
2. prometheus | 连接 Prometheus(已有,勿重写)
3. loki | Loki 日志数据源 | 3
4. sql | SQL 数据源:MySQL 与 PostgreSQL | 4
5. influxdb | InfluxDB 时序数据源 | 5
6. elasticsearch | Elasticsearch 数据源 | 6
7. cloud | 云厂商监控数据源 | 7

### dashboards(06 仪表盘与可视化)
1. create-dashboard | 创建与管理仪表盘 | 1
2. panels | 面板与可视化类型 | 2
3. field-config | 字段配置与覆盖项 | 3
4. queries-transforms | 查询与数据变换 | 4
5. variables | 模板变量 | 5
6. annotations | 标注(Annotation) | 6
7. links | 仪表盘与面板链接 | 7
8. sharing | 分享、导出与公开访问 | 8

### explore(07 数据探索)
1. explore-metrics | 探索指标 | 1
2. explore-logs | 探索日志 | 2
3. explore-traces | 探索链路 | 3
4. compare | 分屏对比与时间范围 | 4
5. saved-queries | 查询构建器与保存的查询 | 5

### alerting(08 告警与通知)
1. overview | Grafana 告警体系总览 | 1
2. rules | 告警规则 | 2
3. contact-points | 联系点(Contact point) | 3
4. notification-policies | 通知策略与路由树 | 4
5. silences-templates | 静默与通知模板 | 5
6. in-practice | 指标与日志告警实战 | 6

### advanced(09 进阶与生态)
1. plugins | 插件机制:安装与管理 | 1
2. http-api | HTTP API 与自动化 | 2
3. migrate-backup | 迁移与备份 | 3
4. troubleshooting | 故障排查手册 | 4
5. glossary | 术语表 | 5

(intro 栏目由主理人负责,勿动。)

## 已完成范例(先读再写)

- `src/content/docs/intro/what-is-grafana.md`(概念型范例)
- `src/content/docs/intro/concepts.md`(概念+表格范例)
- `src/content/docs/datasources/prometheus.md`(操作型范例)
