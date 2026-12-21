---
title: '升级与回滚'
description: 'Grafana 升级的正确姿势：升级前备份什么、apt 与 dnf、Docker、Helm 各路径的升级命令、数据库迁移的注意事项，以及万一出问题怎么回滚。'
order: 7
---

## 升级三原则

1. **先看发布说明**：每个版本的 Release Notes 与「breaking changes」列表决定了这次升级要不要额外动作，大版本跳跃前尤其要读。
2. **先在预发验证**：用同一份生产数据备份，在测试环境跑一遍目标版本。
3. **永远先备份**：备份成本是分钟级，没备份的回滚成本是数据级。

## Grafana 13.x 升级要点

从 12.x 升到 13.4 前，先逐项核对这些会直接影响生产的变化：

- **旧命令已移除**：`grafana-cli` 与 `grafana-server` 二进制命令在 13.0 移除，脚本改用 `grafana cli` 与 `grafana server`；systemd 服务名仍是 `grafana-server`。
- **统一存储自动迁移**：首次启动会把文件夹与仪表盘迁入统一存储，旧表仅作回退保护；迁移不可逆，务必先停服备份数据库，多实例不要在新旧大版本间混跑。
- **图像渲染插件下线**：13.0 起不能再以插件方式加载 image renderer，需独立部署渲染服务，并在 Grafana 的 `[rendering]` 段与渲染器两侧配置同一个非默认 `renderer_token`。
- **旧 API 与数据源 ID**：传统 `/api` 端点被标记为废弃，新的自动化优先使用 Kubernetes 风格的 `/apis` 接口；数据源 API 按数字 `id` 定位的能力默认关闭，脚本改用 `uid`。
- **告警与 RBAC**：部分旧 Alertmanager 端点与请求方式已调整，查询通知系统状态需要 `alert.notifications.system-status:read` 权限；含废弃权限的自定义角色可能无法保存，全局角色也不再接受限定到具体数据源 UID 的权限，详情见[角色与权限](/docs/org/rbac/)。
- **标注表迁移耗时**：13.4 会为标注表新增 `alert_uid` 列与索引，大数据库升级时启动可能明显变慢；选维护窗口执行，PostgreSQL 大表可按官方指南先做索引准备。

> **提示：** 若此前用过 12.x 的 Git Sync 预览版，建议先在预发环境验证仓库同步状态；13.4 已包含后续修复，但双向同步迁移仍应以备份与演练为前提。

## 动手前：备份

包安装形态下，备份配置目录与数据目录即可：

```bash
sudo systemctl stop grafana-server
sudo tar czf grafana-backup-$(date +%F).tgz \
  /etc/grafana /var/lib/grafana
sudo systemctl start grafana-server   # 备份完先恢复服务,再升级
```

使用外部 MySQL / PostgreSQL 时，数据在数据库里，务必同时做 `mysqldump` 或 `pg_dump`。Docker 卷的备份命令见[Docker 与 Docker Compose](/docs/install/docker/)。更系统的备份与迁移方案，读[迁移与备份](/docs/advanced/migrate-backup/)。

## 各安装路径的升级命令

### Debian / Ubuntu（apt）

```bash
sudo apt update
sudo apt install grafana      # 升级当前安装
sudo systemctl daemon-reload
sudo systemctl restart grafana-server
```

### RHEL 系（dnf）

```bash
sudo dnf update grafana
sudo systemctl restart grafana-server
```

### Docker

```bash
docker compose pull && docker compose up -d
```

### Helm

```bash
helm repo update
helm upgrade grafana grafana/grafana \
  -n monitoring -f values.yaml
```

## 升级过程中发生了什么

- 服务启动时**自动执行数据库迁移**，过程可能持续几十秒到几分钟，不要中途 kill 进程。
- 多实例部署时：先升一个实例验证，再滚动其余实例；升级窗口内避免新旧大版本混跑。
- 插件需要跟进：`grafana cli plugins update-all`；旧版命令名与部分旧插件形态已在 13.0 移除。
- 升级完用 `curl http://localhost:3000/api/health` 确认 `database` 正常，详见[日志、诊断与服务器管理](/docs/setup/logs-diagnostics/)。

> **注意：** 迁移是单向的。数据库 schema 被新版本改写过之后，老版本二进制未必还能读这份数据。因此「可靠的回滚」等于「还原备份」，而不是「装回旧版本」。

## 回滚策略

1. **Helm 一键**：`helm rollback grafana <REVISION> -n monitoring`，只回 Chart 与镜像，数据仍可能是新版本迁移过的——所以备份不可省。
2. **apt 回装旧版**：`apt policy grafana` 找到旧版本号，`sudo apt install grafana=<旧版本>`。
3. **dnf 降级**：`sudo dnf downgrade grafana`。
4. **Docker**：把 compose 里的 tag 改回旧版本再 `up -d`。
5. **兜底**：停服务，清空数据目录，解回升级前的备份压缩包，再启动。

跨大版本（例如 12.x 到 13.x）的回滚，强烈建议走第 5 条：恢复备份 + 旧版本，干净彻底。

## 常见坑

- **升完没重启**：systemd 单元文件也可能随包更新，记得 `daemon-reload`。
- **插件与新版本不兼容**：界面报插件错误时，先升级或暂时禁用对应插件。
- **外部数据库账号权限不足**：迁移需要 DDL 权限，只给 SELECT 的账号会在启动时刷错误日志。
- **一步跨多个大版本**：老版本直升最新版风险高，必要时逐级升级。

## 下一步

- 各形态的安装细节：[Docker 与 Docker Compose](/docs/install/docker/)、[Kubernetes 与 Helm 部署](/docs/install/kubernetes/)。
- 升级后配置项行为变了？查[配置文件 grafana.ini](/docs/setup/grafana-ini/)。
- 例行备份机制，见[迁移与备份](/docs/advanced/migrate-backup/)。
