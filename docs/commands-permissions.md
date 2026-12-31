---
sidebar_position: 3
title: 命令、目录与权限
---

# 命令、目录与权限

## 命令

| 命令 | 说明 | 权限 |
| --- | --- | --- |
| `/fluxmenu open <菜单id> [玩家]` | 打开菜单；不带玩家打开给自己；控制台必须指定玩家 | 自己：按权限规则；代他人：`fluxmenu.admin` |
| `/fluxmenu close [玩家]` | 关闭菜单 | `fluxmenu.admin` |
| `/fluxmenu list` | 列出全部菜单 id | `fluxmenu.admin` |
| `/fluxmenu stats [玩家]` | 不带参数输出全局：打开的菜单数、文本展示实体数；带玩家输出该玩家当前可见的菜单数、可见文本展示实体数（仅 TextDisplay） | `fluxmenu.admin` |
| `/fluxmenu reload` | 重读 config、重扫目录、重建图片资源包；仅重新校验新增/修改的菜单/主题并列出错误 | `fluxmenu.admin` |

## 目录与 id

- 菜单 id = 相对 `menus/` 的路径去掉 `.yml`，例如 `menus/shop/main.yml` → `shop/main`。
- 主题 id 同理：`themes/dark/blue.yml` → `dark/blue`，菜单写 `theme: dark/blue`。
- 菜单 YAML 中如写了 `id:`，必须等于该相对 id；主题 YAML 的 `id:` 不参与校验。
- 每段目录名/文件名只允许 `[A-Za-z0-9_.-]+`；忽略 `.` 开头的隐藏项、符号链接、非 `.yml` 文件；超过 8 层目录被忽略。

## 权限

- `fluxmenu.admin`（默认 OP）：打开任意菜单、执行 `list/close/reload/stats` 等管理命令、代他人打开；控制台与 API 打开视为受信入口直接放行。
- `fluxmenu.menu.<id>`：id 中 `/` 换成 `.`，例如 `shop/main` → `fluxmenu.menu.shop.main`；只看该节点，不受 `common.can-open` 限制。通配符（`fluxmenu.menu.shop.*` 等）由权限插件（LuckPerms）解析。
- `fluxmenu.common`（**默认 true**，所有玩家默认拥有）+ `config.yml` 的 `common.can-open`：名单内的菜单可打开；支持精确 id 或末尾 `*` 通配（`shop/*`、`*`）。
- 只在打开时校验一次权限；打开后撤销权限不会关闭当前菜单。
- 命令与菜单 `open` 动作都会校验（动作被拒时提示玩家）；Tab 补全只列该玩家可打开的菜单。

### config.yml

```yaml
common:
  # 拥有 fluxmenu.common 的玩家可打开的菜单 id 列表；支持末尾 * 通配
  can-open: []
```

例：普通玩家开放 `visible` 与 `shop/` 目录下全部菜单：

```yaml
common:
  can-open:
    - visible
    - shop/*
```

LuckPerms 分组示例（把单菜单权限授予 default 组）：

```text
/lp group default permission set fluxmenu.common true
/lp group default permission set fluxmenu.menu.controls true
```

## reload 语义

- 立即重读 `config.yml`、重建图片资源包。
- 递归扫描 menus/themes 后，仅对**新增或修改（mtime+size）**的文件重新校验；删除的文件清理缓存；未变化的使用缓存。
- 图片定义变化时会清空菜单缓存以重新计算 image 元素自然尺寸（其余情况不会全量重校验）。
- 不关闭、不刷新已打开的菜单会话；下次打开使用新内容。
