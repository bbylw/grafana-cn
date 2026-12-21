---
title: 'HTTP API 与自动化'
description: '界面能做的事几乎都有对应的 API：服务账号认证、创建用户、列仪表盘、改数据源的 curl 示例，以及 Grafana 13 的 /apis 新接口、旧端点废弃与速率分页细节。'
order: 2
---

## 能力边界与文档入口

Grafana 内置一套 REST API，仪表盘、数据源、用户、组织、告警等资源均可读写；完整的端点参考在实例的 `/api-docs` 页面与[官方 HTTP API 文档](https://grafana.com/docs/grafana/latest/developer-resources/api-reference/http-api/)。批量迁移、CI 里校验仪表盘 JSON、对接工单系统，基本都从这里入手。

## 认证：优先服务账号

| 方式 | 现状 | 适用 |
| --- | --- | --- |
| 服务账号 + Token（Service account） | 推荐 | 自动化与集成，可按账号授予 Viewer/Editor/Admin 角色 |
| 旧版 API Key | 已弃用 | 存量脚本尽快迁移，新代码不要再用 |
| Basic（用户名密码） | 可用 | 仅限本机临时调试 |

Bearer Token 的用法统一是 `Authorization: Bearer <token>`。先创建一个服务账号并发 Token：

```bash
# 建服务账号，拿到数据库里的 id
curl -X POST "$GRAFANA/api/serviceaccounts" \
  -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
  -d '{"name":"ci-bot","role":"admin","kind":"admin"}'

# 用返回的 id 换 Token（只显示一次，妥善保存）
curl -X POST "$GRAFANA/api/serviceaccounts/5/tokens" \
  -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
  -d '{"name":"ci-token","role":"admin"}'
```

## 三个常用示例

```bash
# 1. 创建用户并设密码
curl -X POST "$GRAFANA/api/admin/users" \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"name":"zhang-san","login":"zhangsan","password":"...","email":"zs@example.com"}'

# 2. 列出全部仪表盘（搜索端点，starred/_tag 等参数可过滤）
curl -H "Authorization: Bearer $TOKEN" "$GRAFANA/api/search?type=dash-db&limit=1000"

# 3. 修改数据源：先 GET 拿到完整对象，改后整体 PUT 回去
curl -H "Authorization: Bearer $TOKEN" "$GRAFANA/api/datasources/uid/P297C7ABF4658D8C7" -o ds.json
# ...编辑 ds.json 的 url 字段...
curl -X PUT "$GRAFANA/api/datasources/uid/P297C7ABF4658D8C7" \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d @ds.json
```

## 常用端点速查

| 端点 | 方法 | 用途 |
| --- | --- | --- |
| `/api/health` | GET | 存活检查，无需认证 |
| `/api/search` | GET | 搜索仪表盘/文件夹/数据源 |
| `/api/dashboards/uid/<uid>` | GET / DELETE | 取/删仪表盘（含 JSON） |
| `/api/dashboards/db` | POST | 创建或更新仪表盘 |
| `/api/datasources` | GET / POST | 数据源列表与新建 |
| `/api/org/users` | GET / POST | 组织成员管理 |

## Grafana 13 的 API 变化

- **`/apis` 新接口**：13.x 引入 Kubernetes 风格的资源 API（统一位于 `/apis/<group>/<version>/...`），新自动化优先选新接口；传统 `/api` 端点已标记废弃，虽仍可用但不应作为新项目基础。
- **数据源按 UID 定位**：数据源 API 以数字 `id` 操作的入口默认关闭，更新与删除统一使用 `/api/datasources/uid/<uid>`。
- **告警与 RBAC**：旧 Alertmanager 端点、部分权限与状态查询方式在 13.x 有调整；查询通知系统状态需要 `alert.notifications.system-status:read`，依赖静默或通知接口的脚本升级前务必在预发环境回归。
- **鉴权与权限**：服务账号仍推荐方案；用自定义角色分配 API 权限时，留意 13.x 对废弃权限与数据源 UID 作用域的收紧，见[角色与权限](/docs/org/rbac/)。

## 速率、分页与幂等

- **速率限制**：新版实例可在配置中启用 API 限流，脚本批量调用前先确认策略（见[配置文件 grafana.ini](/docs/setup/grafana-ini/)），收到 429 时退避重试而不是死循环。
- **分页**：列表类端点风格不一。`/api/search` 用 `limit`，用户/团队类用 `page` + `per_page`，拿到结果先数一数是不是恰好一页，再判断要不要翻页。
- **幂等**：`POST /api/dashboards/db` 同 `uid` 重复提交即更新，放心用于 CI；带 `overwrite: true` 可跳过版本冲突。

> **注意：** 用 API 写仪表盘时 JSON 里的 `version` 字段管理并发，脚本请先 GET 再改再 POST，避免用缓存的旧 JSON 覆盖别人的修改。

## 下一步

- 配置层的自动化走[Provisioning：配置即代码](/docs/setup/provisioning/)。
- 批量导出仪表盘做迁移，读[迁移与备份](/docs/advanced/migrate-backup/)。
- 用户与权限模型，看[用户管理](/docs/org/users/)与[角色与权限](/docs/org/rbac/)。
