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
- 任意一边超过 256 像素时自动切块：`cellW = min(256, W)`、`cellH = min(256, H)`，列/行数向上取整，每边最多 16 块（整体 ≤ 4096 像素）。每块生成一张贴图和一个 bitmap 字形；边缘块补透明像素。
- **水平无缝**：Minecraft 位图字形按墨迹右边界算步进（`floor(0.5 + inkWidth × height/cellH) + 1`），且每个字形多 1 像素；FluxMenu 在同一 `font` 里生成 `space` 字距字形，逐块把推进量纠正为 `cellW × height/cellH`，所以同一行图块无空隙。
- **垂直重组**：整图只生成**一个** TextDisplay，多行图的 tile 行用 `\n` 叠加。Minecraft 文本行高固定为 10 字体像素，所以多行图内部固定字形度量 `height=10/ascent=7`（让字形顶端贴行顶、行间无缝）；作者的 `height/ascent` 对多行图不再生效，单行图仍使用作者值。每行像素缩放 = `10/cellH`。
- 字形贴图生成到 `assets/fluxmenu/textures/font/images/<ns>/<name>_<r>_<c>.png`；字体 JSON 合并同一 `font` 的 bitmap providers 与 space provider（`type: space, advances`）。
- **布局尺寸按原图宽高比**，与 `height` 等字体度量解耦：只写 `width` → 高度 = `width / aspect`；只写 `height` → 宽度 = `height * aspect`；都不写默认高 1 格；都写取更严约束等比缩放、左上对齐。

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

  元素超出 `window` 直接溢出显示（不裁剪、不滚动）。`height`/`ascent` 只影响字形分辨率/基线，不再放大布局尺寸。

内联 `<image:ns:id>` 仅支持**单行图**（`rows == 1`，含宽横幅，水平字距已无缝）；多行图请用 `type: image`，其内联标签保持原文。FluxMenu 组件文本不自动换行（超出不折行），需要换行请手写 `\n`。

## 资源包与分发

- 启动或 `/fluxmenu reload` 时重建 `plugins/FluxMenu/resourcepacks/fluxmenu-resourcepack.zip`（`pack.mcmeta` + 字体 + 贴图）。
- 检测到 CraftEngine（软依赖）时，通过其 `AsyncResourcePackCacheEvent#registerExternalResourcePack(Path zip)` 在 CE 构建资源包时合入；本服 CE 自带 self-host（`port: auto` 共享 MC 端口）。修改图片或首次使用后执行 CE 的资源包重建/下发流程（如 `/ce workflow default`）或让玩家重新获取资源包。
- 没有 CE 时仅导出独立 zip 到 `plugins/FluxMenu/resourcepacks/`，**不做自动分发**；由服主上传外链/放进 `server.properties` 的 resource-pack，或让玩家手动安装。
- 客户端未加载资源包时不保证显示字形（不做回执检测与降级占位）。

## 限制与错误

- 重复的图片 id：reload 报错并忽略后出现的定义（保留首次定义）。
- 同一 `font` 下字符冲突：报错并跳过该图片。
- 目前仅静态 PNG，不支持 GIF/着色器/`grid-size` 精灵表；大图自动切块。
- 大图 `height` 建议显式设置（如 64/100）；切块图默认取 `cellH`。多行图的 `height/ascent` 仅用于单行图；多行图内部固定 10/7。
