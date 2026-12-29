---
sidebar_position: 9
title: 动画与音效
---

# 动画与音效

## 元素上声明

```yaml
animation:
  hover:
    type: expand
    direction: left-to-right   # left-to-right | right-to-left | top-to-bottom | bottom-to-top
    duration: 8                # tick，默认 8
    sound:
      type: "ui.button.click"
      volume: [0.5, 1.0]       # 数字或 [min, max]
      pitch: 1.2
  unhover: fade
```

也可只写 `sound:`（无 type）或只写 `type:`。

## 触发器

- 所有元素：`open`、`close`、`appear`、`disappear`
- 可交互控件与 `hover-zone`：`hover`、`unhover`、`click`（左键）、`use`（右键）
- `slider`/`slider_rt` 额外：`grab`、`slide`、`jump`、`cancel`、`release`

出向触发（`close`/`disappear`/`unhover`/`cancel`）反向播放对应入场动画；隐藏元素（`visible`/滚动隐藏）先播 `disappear` 淡出再移除；`window` 的 `open/close/appear/disappear` 会传播到其布局后代。

通过 `close` 动作关闭菜单会先播放 close 动画（window 同步作用于子元素），动画时长结束后销毁；`/fluxmenu close`、API `close()`、退出/切世界/超距立即销毁。

## 内置动画

- `fade`：透明度渐变。
- `expand`：四方向展开/收起，`direction` 控制方向。
- 自定义：实现 `io.github.lico16zy.fluxmenu.api.CustomAnimationType`（id 带命名空间，如 `myplugin:spin`），`frame(Input)` 返回 `Frame(alpha, scaleX, scaleY, offsetX, offsetY)`；`api.registerAnimationType(type)` 注册后在元素/主题动画中作为 `type` 使用。

## 音效

`sound: {type, volume, pitch}`；交互触发给触发者播放，窗口触发给所有查看者播放。`slide` 每 tick 最多触发一次。
