---
slug: /
sidebar_position: 1
title: 简介
---

# FluxMenu

FluxMenu 是 Paper 服务端的 YAML 驱动界面运行时：基于 [FluxUI](https://github.com/wiyuka-owo/FluxUI) 的 TextDisplay 渲染能力，把菜单布局、控件、状态、主题、动画与图片放在 YAML 里。

- 目标平台：Paper **26.3**，Java **25**
- 当前版本：0.1.0（V2 核心 + V3 效果层 + 权限/目录 + 图片 + matrix）
- 插件源码：ss-server 仓库 `plugins-src/FluxMenu`（分支 `feat/fluxmenu`）
- 约束：纯服务端插件、无客户端 mod、YAML 驱动、兼容 ViaVersion 1.21.8 客户端

## 能做什么

- 流式/绝对布局、多窗口（元素超出 window 直接显示）；文本、矩形、三角形、图片与全部常见交互控件
- 状态（state）驱动刷新、条件显隐、动作与触发消息
- 主题 YAML：批量替换控件类型/默认字段，定义动画别名
- 动画（fade/expand/自定义 SPI）与音效
- hover-zone、右键点击层（可选 Interaction 实体）
- 菜单/主题分文件夹管理、权限节点与普通玩家可打开名单
- 图片资源（CE 风格 YAML，自动 256 切块；软依赖 CraftEngine 合包，独立 zip 兜底）
- 元素 `matrix` 四元数/矩阵变换

从 [安装](install.md) 开始。
