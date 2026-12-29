---
sidebar_position: 12
title: 图片
---

# 图片

图片资源由 FluxMenu 自己管理并生成字形资源；PNG 放在 `plugins/FluxMenu/images/<namespace>/<path>.png`，定义放在 `plugins/FluxMenu/images/` 下任意 `*.yml` 的 `images:` 下（一个文件可定义多个 `namespace:id`，字段风格贴 CraftEngine）：

```yaml
images:
  fluxmenu:icon:
    file: fluxmenu:demo/icon.png   # 对应 images/fluxmenu/demo/icon.png
    height: 16                     # 字形高度（字体像素）；省略时单图用 PNG 高度、切块图用 256
    ascent: 14                     # 基线偏移，默认 height-1，必须 ≤ height
    font: fluxmenu:demo            # 生成的字体 assets/<ns>/font/<path>.json，默认 fluxmenu:images
    char: '\ue000'               # 可选；多块图为首块字符，后续块连续；省略自动分配 PUA 字符
```

- 资源 id、`file`、`font` 使用小写资源定位（`namespace:path`）；`file` 必须带 `.png` 后缀并指向 `images/<namespace>/<path>`。`char` 可写单个字符或 `\uXXXX` / `U+XXXX` / `0x..`，允许非控制、非代理的 BMP 字符（例如 `\ub100`）；自动分配从 U+E000 起（PUA）。
- 任意一边超过 256 像素时自动切块：`cellW = min(256, W)`、`cellH = min(256, H)`，列/行数向上取整，每边最多 16 块（整体 ≤ 4096 像素、0.25..16 MiB 级别参考）。每块生成一张贴图和一个 bitmap 字形；边缘块补透明像素。
- 字形贴图生成到 `assets/fluxmenu/textures/font/images/<ns>/<name>_<r>_<c>.png`；字体 JSON 合并同一 `font` 的 providers（`type: bitmap, file, height, ascent, chars`）。
- 渲染时字形按行拼接为多行字符（行间换行），自然重组为大图；`width`/`height` 按重组后的整图尺寸计算（`assembled font pixels × 0.025` 方块），不做额外 contain/居中。

## 引用方式

- 任意 MiniMessage 文本字段内联：`<image:fluxmenu:icon>`，展开为 `<font:fluxmenu:demo>字形</font>`；可用于文本/按钮文字等。
- `type: image` 元素：

```yaml
- type: image
  id: logo
  image: fluxmenu:icon
  width: 1.2      # 可选；只写 width/height 之一则只按它等比缩放；都写取更严约束
  opacity: 255
```

  不写 `width/height` 时使用图片自然尺寸；`width/height` 决定缩放约束，图片按字形自然排列（左上对齐，不额外居中）。

## 资源包与分发

- 启动或 `/fluxmenu reload` 时重建 `plugins/FluxMenu/resourcepacks/fluxmenu-resourcepack.zip`（`pack.mcmeta` + 字体 + 贴图）。
- 检测到 CraftEngine（软依赖）时，通过其 `AsyncResourcePackCacheEvent#registerExternalResourcePack(Path zip)` 在 CE 构建资源包时合入；本服 CE 自带 self-host（`port: auto` 共享 MC 端口）。修改图片或首次使用后执行 CE 的资源包重建/下发流程（如 `/ce workflow default`）或让玩家重新获取资源包。
- 没有 CE 时仅导出独立 zip 到 `plugins/FluxMenu/resourcepacks/`，**不做自动分发**；由服主上传外链/放进 `server.properties` 的 resource-pack，或让玩家手动安装。
- 客户端未加载资源包时不保证显示字形（不做回执检测与降级占位）。

## 限制与错误

- 重复的图片 id：reload 报错并忽略后出现的定义（保留首次定义）。
- 同一 `font` 下字符冲突：报错并跳过该图片。
- 目前仅静态 PNG，不支持 GIF/着色器/`grid-size` 精灵表；大图自动切块。
