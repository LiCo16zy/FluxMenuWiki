---
sidebar_position: 2
title: 安装与构建
---

# 安装与构建

## 构建

在仓库根目录：

```powershell
.\plugins-src\gradlew.bat :FluxMenu:test :FluxMenu:jar
```

产物在 `plugins-src/FluxMenu/build/libs/FluxMenu-0.1.0.jar`。把 jar 复制到服务端 `plugins/` 后重启。

## 数据目录

首次启用会在 `plugins/FluxMenu/` 生成默认文件：

```text
plugins/FluxMenu/
├─ config.yml          # 全局配置（common.can-open）
├─ menus/              # 菜单 YAML，可建子目录
├─ themes/             # 主题 YAML，可建子目录
├─ images/             # 图片 PNG 与定义 YAML
└─ resourcepacks/      # 自动生成的资源包 zip（运行时产物）
```

- `menus/`、`themes/` 递归扫描，最多 8 层目录；只识别 `.yml`。
- `images/` 下 PNG 放在 `images/<namespace>/<path>.png`，定义放在任意 `*.yml` 的 `images:` 段。
- 依赖：PlaceholderAPI 可选；CraftEngine 可选（用于合入资源包构建，见 [图片](images.md)）。
