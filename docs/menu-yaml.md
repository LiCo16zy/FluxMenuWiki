---
sidebar_position: 4
title: 菜单 YAML 顶层
---

# 菜单 YAML

```yaml
theme: default
distance: 4.0
max-distance: 24
visibility: person        # person | all
z-order: true             # 默认 true；false 时重叠的可交互元素全部响应
detect-use-with-interaction: true   # 可选，默认 false；开启空手右键 Interaction 点击层
refresh: 0                # 菜单默认刷新周期，-1 强制静态、正整数 tick；0 跟随内置默认
window:                   # 顶层布局根（纯布局，无视觉字段）
  width: 8.0
  height: 4.9
  start-x: 0
  start-y: 0
  step-x: 0.12
  step-y: 0.08
  scale: 1.0
  same-line: [id-b]
elements:
  - type: window
    id: main
    title: "标题"
    x: 0.25
    y: 0.25
    width: 3.6
    height: 4.4
    start-x: 0.25
    start-y: 0.75
    step-x: 0.12
    step-y: 0.08
    scale: 1.0
    same-line: [id-c]
```

## 顶层字段

| 字段 | 说明 |
| --- | --- |
| `theme` | 主题 id，默认 `default`；对应 `themes/<id>.yml` |
| `distance` | 菜单屏幕离玩家眼睛的期望距离（格），默认 3.6 |
| `max-distance` | 超过该距离自动关闭；不能小于 distance |
| `visibility` | `person`（按玩家解析占位符、独立状态）或 `all`（共享会话） |
| `z-order` | 默认 `true`：按声明顺序，后声明的可交互元素在上；`false` 时重叠的可交互元素全部响应 |
| `detect-use-with-interaction` | 默认 `false`；为 `true` 时空手悬停可右键控件启用 Interaction 点击层，详见 [交互](interaction.md) |
| `refresh` | 菜单默认刷新周期；`-1` 静态、正整数 tick；`0` 跟随类型默认 |
| `window` | 顶层布局根：`width/height` 决定画布尺寸；可写 `start-x/start-y/step-x/step-y/scale/same-line` |
| `canvas` | 不使用顶层 `window` 时必须写 `canvas: {width, height}`，元素只能用显式 x/y |
| `elements` | 元素列表，不能为空 |
| `id` / `name` / `description` | 可选元数据；`id` 如写必须等于相对路径菜单 id |
