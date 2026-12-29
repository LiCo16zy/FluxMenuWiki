---
sidebar_position: 15
title: 完整示例
---

# 完整示例

演示菜单可在游戏内用 `/fluxmenu open <id>` 打开：

| 菜单 | 内容 |
| --- | --- |
| `hello` | 基础文本/窗口 |
| `welcome` | 欢迎页 |
| `profile` | light 主题 |
| `controls` | checkbox/switch/radio/segmented/slider/slider_rt/stepper/chat/dialog |
| `effects` | V3 动画/音效/hover-zone 效果 |
| `list` | radio 8 项 `visible-rows: 3` 滚动、segmented 溢出滚动 |
| `visible` | checkbox + `visible: "{state.*}"` + `toggle-state` |
| `hover-zone` | A/B 悬停区与 on-change 消息 |
| `image` | 图片演示（内联 `<image:fluxmenu:icon>` + `type: image` 横幅） |
| `matrix` | 旋转/缩放/平移矩阵与矩阵按钮 |

## 一个完整菜单片段

```yaml
theme: default
distance: 4.0
max-distance: 24
visibility: person
detect-use-with-interaction: true
window:
  width: 5.2
  height: 3.2
elements:
  - type: window
    id: main
    title: "示例"
    x: 0.25
    y: 0.25
    width: 4.7
    height: 2.7
    start-x: 0.3
    start-y: 0.8
    step-y: 0.15
  - {type: text, id: title, layout: main, width: 4.2, height: 0.3, text: "<bold>示例</bold>", scale: 0.5}
  - {type: checkbox, id: enable, layout: main, width: 2.4, height: 0.4, text: "启用", default: true}
  - {type: button, id: ok, layout: main, width: 1.8, height: 0.4, text: "确定", actions: [{type: close}]}
  - {type: text, id: status, layout: main, width: 4.0, height: 0.3, text: "状态: {state.enable}", scale: 0.4}
```

## 常用页面

- 菜单/主题/图片 YAML 字段：[菜单 YAML](menu-yaml.md)、[元素类型](elements.md)、[图片](images.md)、[matrix](matrix.md)。
- 命令与权限：[命令、目录与权限](commands-permissions.md)。
