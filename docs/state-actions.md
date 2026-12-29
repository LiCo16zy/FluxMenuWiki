---
sidebar_position: 7
title: 状态、占位符与动作
---

# 状态、占位符与动作

## 状态与占位符

- 控件状态键 = 控件 `id`；dialog 输入项为 `{state.<dialogId>.<inputKey>}`。
- 文本中引用 `{state.<key>}` 时，状态变化会立即重算相关文本并刷新（事件驱动，不受 `refresh` 限制）。
- 其他上下文占位符由 `PlayerContexts` 提供（如 `{player.name}`）；PlaceholderAPI `%...%` 在会话打开时于 `visibility: person` 菜单解析一次。
- 周期刷新：菜单根 `refresh` 为默认；元素 `refresh` 正数覆盖、`0` 跟随菜单/类型默认、`-1` 强制静态。周期刷新只重算文本/占位符，不重读 YAML；值未变化不通知、不更新。
- `visible: true|false` 或 `visible: "{state.<key>}"` 控制显隐。

## 动作（actions）

按钮与 `on-change` 的动作列表，每项是映射：

| `type` | 字段 | 说明 |
| --- | --- | --- |
| `close` | - | 关闭当前菜单（会延迟播放 close 动画） |
| `open` | `menu` | 打开另一个菜单；玩家触发时校验目标菜单权限 |
| `message` | `text` | 给玩家发送一条 MiniMessage 消息 |
| `player-command` | `command` | 以玩家身份执行命令 |
| `console-command` | `command` | 以控制台身份执行命令 |
| `set-state` | `key`, `value` | 设置状态（数值/布尔/字符串） |
| `add-state` | `key`, `delta` | 数值状态增加 delta |
| `toggle-state` | `key` | 布尔状态取反 |

`on-change` 支持交互控件与 `hover-zone`；`button` 只有 `actions`。

## 触发消息与日志

- 点击控件触发 `click`（左键）/ `use`（右键）动画触发器并执行动作。
- 元素状态变化触发依赖 `{state.*}` 的元素刷新。
- 调试日志：启动参数 `-Dfluxmenu.debug=true` 时输出 open/click/state/scroll/interaction layer 等日志。
