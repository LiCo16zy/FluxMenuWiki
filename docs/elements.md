---
sidebar_position: 6
title: 元素类型与控件
---

# 元素类型与控件

所有元素通用字段：`type`、`id`、`layout`、`x`、`y`、`width`、`height`、`visible`、`refresh`、`animation`、`matrix`。

## 基础元素

- `window`：`title`、`background`、`border`、`border-width`，以及标题栏 `titlebar-background/color/scale/opacity/spacing/accent/accent-height/height/padding` + 布局字段 `start-x/start-y/step-x/step-y/scale/same-line`。
- `text`：`text`（MiniMessage）、`color`、`scale`、`opacity`（0..255）、`align`（left/center/right）、`spacing`。
- `rect`：`color`、`border`、`border-width`、`spacing`。
- `triangle`：`points: [[x,y],[x,y],[x,y]]`（相对元素左上角）、`color`、`spacing`。
- `image`：`image: namespace:id`、`opacity`、可选 `width`/`height` 显示约束；详见 [图片](images.md)。非交互。
- `button`：`text`、`background`、`hover`、`border`、`border-width`、`text-color`、`text-scale`、`text-opacity`、`spacing`、`actions`。

颜色可写 `#RRGGBB` 或 `#RRGGBBAA`。

## 交互控件

- `checkbox` / `switch`：`text`、`default: false`、`box-color`、`accent`、`border`、`border-width`、`hover`、`text-color`、`text-scale`、`text-opacity`、`spacing`、`on-change`。状态为布尔。
- `radio` / `segmented`：`options`（字符串列表或 `{label, value}` 列表）、`default`、`background`、`selected-background`、`hover`、`border`、`border-width`、`row-height`（0.42）、`visible-rows`、`gap`（0.04）、`text-color`、`text-scale`、`text-opacity`、`spacing`、`on-change`。`radio` 超过 `visible-rows` 时可悬停滚动；`segmented` 宽度放不下选项时自动转为纵向可滚动列表。
- `slider` / `slider_rt`：`min`、`max`、`step`、`default`、`format`（可含 `{value}`）、`track-color`、`fill-color`、`knob-color`、`hover`、`border`、`border-width`、`text-color`、`text-scale`、`text-opacity`、`spacing`、`on-change`。
  - 左键点轨道/把手：跳到该位置并抓起，视线移动实时改值，左键再点放下提交，右键取消并恢复起抓前的值。
  - 非拖拽态右键点轨道：直接跳值并提交。
  - 拖拽中视线超出轨道端点夹取端值；离开屏幕或关闭菜单取消并恢复。
  - `slider` 的 `on-change` 仅在放下提交时触发；`slider_rt` 在拖拽中值变化时每 tick 最多触发一次。
  - `visibility: all` 共享菜单中，滑块左键抓起期间由该玩家独占。
- `stepper`：`min`、`max`、`step`、`default`、`format`、`button-color`、`hover`、`border`、`border-width`、`text-color`、`text-scale`、`text-opacity`、`spacing`、`on-change`；点击左右两端按钮加减。
- `chat`：`text`（按钮文字）、`message`（点击后作为单独聊天消息发给玩家，支持 MiniMessage）、`max-length`（默认 256）、`default`、按钮外观字段（`background/hover/border/border-width/text-color/text-scale/text-opacity/spacing`）、`on-change`。点击后拦截下一条聊天消息；输入 `!`、超过 60 秒或空消息取消且不写；`/` 开头的命令不拦截；提交后写入 `{state.<id>}`。
- `dialog`：按钮外观字段 + `text`（点击打开）、`title`、`body`、`inputs`（`key/type/label/default/max-length`）、`buttons`（`text/value/actions`）。目前原生 Paper Dialog 只实现 `type: text` 输入项；提交按钮先写入所有输入项到 `{state.<dialogId>.<inputKey>}` 再执行该按钮的 actions；`value: cancel` 或文字为“取消”的按钮与 Esc 只关闭不写入；未写 buttons 时默认“确定/取消”。
- `hover-zone`：`text`、`text-color`、`text-scale`、`text-opacity`、`spacing`、`background`、`hover`、`border`、`border-width`、`on-change`；视线在矩形内 state 为 true，否则 false。详见 [hover-zone](hover-zone.md)。
- 第三方控件：`type: 命名空间:id`，实现 `CustomElementType` SPI，详见 [API](api.md)。

控件必须有唯一 `id`（即 state 键）；`button`、`text` 等非状态元素可省略 id（自动生成）。所有文本字段支持 MiniMessage 与占位符。
