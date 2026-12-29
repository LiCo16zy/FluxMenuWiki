---
sidebar_position: 11
title: hover-zone 悬停区域
---

# hover-zone

`type: hover-zone` 是一个不可点击的区域控件：准星在矩形内时其 state 为 `true`，离开为 `false`。

- 状态键 = 控件 id；适用于 `{state.*}` 文本绑定、`visible`、`on-change`。
- 触发 `hover` / `unhover` 动画与音效（可用主题 animation 别名）。
- 共享菜单（`visibility: all`）中按任一查看者悬停聚合（当前有任一查看者悬停即为 true）。
- 有 `matrix` 时沿用 hover 逆变换判定。
- `hover-zone` 本身不参与右键点击层（`detect-use-with-interaction`）。

```yaml
elements:
  - type: hover-zone
    id: zoneA
    width: 1.8
    height: 0.8
    text: "A"
    on-change:
      - {type: message, text: "A -> {state.zoneA}"}
    animation:
      hover: expand
      unhover: fade
```

演示菜单：`/fluxmenu open hover-zone`。