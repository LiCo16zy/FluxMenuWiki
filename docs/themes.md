---
sidebar_position: 8
title: 主题 YAML
---

# 主题 YAML

主题文件位于 `plugins/FluxMenu/themes/<id>.yml`（支持子目录，如 `themes/dark/blue.yml` → `theme: dark/blue`）。菜单通过顶层 `theme: <id>` 引用，默认 `default`。

```yaml
id: light
description: 浅色主题
theme:
  - type: controller
    window:
      type: window
      background: "#F8FAFC"
      titlebar-background: "#DBEAFE"
    button:
      type: button
      background: "#3B82F6"
      hover: "#2563EB"
  - type: animation
    appear:
      type: fade
      duration: 8
      sound: {type: "block.note_block.bell", pitch: 1.5}
```

- `controller` 指令：把基础 type（或已在主题中声明的类型名）替换为另一个已注册类型并合并字段；元素字段 > 主题替换字段 > 目标类型默认值；只替换一次、不递归；`window` 的布局字段也可一起覆盖。
- `animation` 指令：定义动画别名 → `{type?, sound?, duration?, direction?, params?}`；元素/主题动画配置可引用别名。
- 主题中 `id:` 仅供阅读，不参与校验；引用以文件相对路径 id 为准。
