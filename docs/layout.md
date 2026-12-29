---
sidebar_position: 5
title: 布局规则
---

# 布局规则

- 有顶层 `window` 块时启用自动布局；没有顶层 `window` 时必须写 `canvas: {width, height}`，元素只能写绝对 `x/y`。
- 元素用 `layout: <窗口id>` 归属该视觉窗口的布局；不写 `layout` 时跟随顶层 `window`。
- 不写 `x/y` 的元素按流式光标自上而下排；`same-line` 里的 id 跟在上一元素同行（间距 `step-x`），换行时行高取本行最高元素再加 `step-y`。
- 写 `x/y` 的元素在所属布局内独立定位：最终坐标 = 父窗口左上角 + 布局起点（`start-x/start-y`） + `x/y`；`x` 和 `y` 必须同时写或同时省略。
- `scale` 沿父链相乘，作用于坐标、宽高、字号与命中区域；`window` 元素自身也是其父布局中的普通元素，同时作为子元素的布局父级。
- 宽高可省略：控件使用类型默认尺寸；`text/button/chat/dialog` 按纯文本近似测量宽度；`image` 使用图片重组后的自然尺寸（`assembled font pixels × 0.025` 方块）。
- 窗口内流式元素超出窗口高度时形成滚动视口：只显示完整落入视口的行，悬停该最上层窗口时用滚轮/数字键（`PlayerItemHeldEvent`）上下滚动，并取消原版切栏；每查看者偏移独立。写死 x/y 的固定子元素不随滚动移动。
- 元素可写 `visible: true|false` 或 `visible: "{state.<key>}"`（布尔 state）；隐藏时不渲染、不参与命中，但保留流式布局占位。
- 所有元素可选 `matrix`（矩阵变换，只影响绘制与命中逆变换，不影响布局流），见 [matrix](matrix.md)。
